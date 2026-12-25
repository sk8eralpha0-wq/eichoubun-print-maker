// 単元別の長文を短く書くための書き方（data/passages-g*.js）。
//   # 番号 :: 英語の題 :: 日本語の題 :: 種類 :: 文法の準備に出すほかの単元（なければ空）
//   英文 :: 訳            … 1行に1文。空行で段落を分ける。英文の中の印は passages.js と同じ
//   ○ 文 :: 解説 ／ × 文 :: 解説
//   ? 質問 :: 正解 / ほか / ほか / ほか
//   Q 英語の質問 :: 答え ／ J 日本語の問い :: 答え :: 手がかりになる本文（推論の問い。なくてもよい）
//   ! 語=意味; 語=意味    … 本文の下の（注） ／ ~ 語=意味; …  … 本文での意味（leaves=leaf:葉 で見出し語も指定、語=- で単語の準備に出さない）
//   @g1-u01              … ここから先の長文の単元
export function readPassages(source) {
  const out = [];
  let unit = '', p = null, gap = false, turn = '';
  const pairs = (t) => Object.fromEntries(t.split(';').map((x) => x.split('=').map((y) => y.trim())).filter((x) => x[1]));
  for (const line of source.split('\n').map((l) => l.trim())) {
    if (!line) { gap = true; continue; }
    if (line[0] === '@') { unit = line.slice(1); continue; }
    const mark = /^[#○×?QJ!~] /.test(line) ? line[0] : '';
    const parts = (mark ? line.slice(2) : line).replace(/ ::$/, '').split(' :: ').map((x) => x.trim());
    if (mark === '#') {
      const [no, title, ja, genre, more = ''] = parts;
      p = { id: `${unit}-${no}`, unit, grade: Number(unit[1]), title, ja, genre, units: [unit, ...more.split(' ').filter(Boolean)], notes: {}, gloss: {}, text: [[]], tf: [], mc: [], qa: [], desc: [] };
      out.push(p);
      gap = false;
    } else if (mark === '○' || mark === '×') p.tf.push([parts[0], mark === '○' ? 1 : 0, parts[1]]);
    else if (mark === '?') p.mc.push([parts[0], parts[1].split(' / ').map((x) => x.trim())]);
    else if (mark === 'Q') p.qa.push(parts);
    else if (mark === 'J') p.desc.push(parts);
    else if (mark === '!') p.notes = pairs(parts[0]);
    else if (mark === '~') p.gloss = pairs(parts[0]);
    else {
      if (gap && p.text.at(-1).length) p.text.push([]);
      // 会話で同じ人が続けて話すときは、2文目から「話し手: 」を付けない
      const who = parts[0].match(/^\*?\s*([A-Z][A-Za-z. ]{0,11}): /)?.[1] ?? '';
      if (!p.text.at(-1).length) turn = who;
      else if (who && who === turn) { parts[0] = parts[0].replace(`${who}: `, ''); parts[1] = parts[1].replace(/^[^：「」。、]{1,12}：/, ''); }
      else if (who) turn = who;
      p.text.at(-1).push(parts);
    }
    gap = false;
  }
  // （注）につけた意味は、単語の準備でも使う（「～の過去形」のような説明は除く）。意味が - の語は単語の準備に出さない
  for (const x of out) {
    const notes = Object.entries(x.notes).filter(([, ja]) => !/の(過去形|過去分詞|複数形)$/.test(ja));
    const gloss = Object.entries({ ...Object.fromEntries(notes), ...x.gloss });
    x.skip = gloss.filter(([, ja]) => ja === '-').map(([k]) => k);
    x.gloss = Object.fromEntries(gloss.filter(([, ja]) => ja !== '-'));
  }
  return out;
}
