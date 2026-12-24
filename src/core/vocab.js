// 英単語テストアプリの単語データ（統合英単語）と本文を照合する。
const IRREGULAR = `am be|is be|are be|was be|were be|been be|has have|had have|does do|did do|done do|goes go|went go|gone go|came come|saw see|seen see|took take|taken take|gave give|given give|got get|gotten get|made make|said say|told tell|thought think|knew know|known know|found find|left leave|felt feel|kept keep|heard hear|met meet|ran run|sat sit|stood stand|spoke speak|spoken speak|wrote write|written write|read read|brought bring|bought buy|taught teach|caught catch|built build|sent send|spent spend|lost lose|won win|began begin|begun begin|became become|chose choose|chosen choose|ate eat|eaten eat|drank drink|drunk drink|drove drive|driven drive|rode ride|ridden ride|sang sing|sung sing|swam swim|swum swim|slept sleep|broke break|broken break|fell fall|fallen fall|flew fly|flown fly|grew grow|grown grow|drew draw|drawn draw|threw throw|thrown throw|wore wear|worn wear|held hold|hid hide|hidden hide|sold sell|paid pay|put put|cut cut|let let|set set|hit hit|hurt hurt|shut shut|cost cost|forgot forget|forgotten forget|showed show|shown show|woke wake|woken wake|understood understand|meant mean|led lead|lent lend|rose rise|risen rise|stole steal|stolen steal|shook shake|shaken shake|dug dig|fed feed|fought fight|hung hang|laid lay|lay lie|lain lie|rang ring|rung ring|sank sink|sunk sink|stuck stick|struck strike|swept sweep|tore tear|torn tear|wept weep|burnt burn|children child|men man|women woman|feet foot|teeth tooth|mice mouse|lives live|leaves leave|knives knife|wives wife|shelves shelf|wolves wolf|better good|best good|worse bad|worst bad|dying die|lying lie|tying tie`
  .split('|').map((p) => p.split(' '));
const irregular = new Map(IRREGULAR);
const irregularForms = new Set(IRREGULAR.map(([f]) => f));

// 単語データの見出しに別の語としてのっていても、もとの動詞として扱う形
const FORCE = new Map([['used', 'use'], ['thinking', 'think'], ['closed', 'close'], ['lives', 'live'], ['playing', 'play'], ['writing', 'write']]);
// 単語データの意味が長文の読解に合いにくい語。長文プリントの中だけで、次の意味を使う（もとのデータは変えない）
const READING_GLOSS = {
  give: '与える、あげる', hear: '聞く、～が聞こえる', move: '動く、動かす；引っ越す', show: '見せる、示す', smell: '～のにおいがする；におい',
  plan: '計画（する）', practice: '練習（する）', waste: 'むだにする；むだ', around: '～のまわりに［を］', close: '閉じる、閉まる；近い',
  live: '住む、生きる', back: 'もどって；後ろ、背中', like: '～が好きだ；～のような', class: '授業、クラス', enough: '十分な、十分に', wish: '願う、～であればいいのにと思う',
  take: '取る、持っていく；（乗り物に）乗る；（時間が）かかる', read: '読む', while: '～している間に；しばらくの間', stand: '立つ、立っている', rare: 'めずらしい', pretty: 'かわいい、きれいな；とても', cross: 'わたる、横切る', desert: '砂漠',
  fan: 'ファン；うちわ', raise: '上げる', garden: '庭、畑', clean: 'きれいな；掃除する', field: '野原、畑、競技場', sign: '看板、標識；しるし', root: '根', serve: '（食べ物を）出す',
  shade: '日かげ', taste: '～の味がする；味', video: '動画', thick: '太い、厚い', thin: '細い、うすい、やせた', afraid: 'こわがって、恐れて', call: '電話をかける；呼ぶ', hurry: '急ぐ；急ぐこと',
  hurt: '痛む、傷つける', welcome: 'ようこそ；歓迎する', fall: '落ちる；秋', iron: '鉄；アイロン', guide: 'ガイド、案内（する）', grow: '育つ、育てる；～になる', plant: '植物；植える', pick: 'つむ、拾う、選ぶ',
  connect: 'つなぐ', quickly: 'すばやく、すぐに', rock: '岩；ロック（音楽）', thank: '感謝する', hard: '難しい、かたい；一生懸命に', rise: '上がる、昇る', perfect: '完ぺきな', shy: '内気な、恥ずかしがりの',
};
export const STOP = new Set(`a an the i you he she it we they me him her us them my your his its our their mine yours hers ours theirs myself yourself himself herself itself ourselves themselves this that these those be am is are was were been being do does did have has had can could will would shall should may might must not no cannot yes and or but so if as at by for from in into of off on onto out over to up with about after before than then there here who whom whose which what when where why how very too also just only oh hi hello mr ms mrs dr ok let some any one two three four five six seven eight nine ten many much`.split(' '));

export const norm = (s) => s.replace(/[’‘]/g, "'").toLowerCase();

/** 活用形から、もとの形の候補を（可能性の高い順に）返す。先頭は本文の形そのもの。 */
export function lemmas(token) {
  let w = norm(token).replace(/'s$|s'$|'$/, (m) => (m === "s'" ? 's' : ''));
  const out = [w];
  if (irregular.has(w)) out.push(irregular.get(w));
  const add = (...x) => out.push(...x);
  if (/ies$/.test(w)) add(`${w.slice(0, -3)}y`);
  if (/(s|x|z|ch|sh|o)es$/.test(w)) add(w.slice(0, -2));
  if (/[^s]s$/.test(w)) add(w.slice(0, -1));
  if (/ied$/.test(w)) add(`${w.slice(0, -3)}y`);
  for (const end of ['ed', 'ing', 'er', 'est']) {
    if (!w.endsWith(end) || w.length < end.length + 2) continue;
    const base = w.slice(0, -end.length);
    if (/(.)\1$/.test(base)) add(base.slice(0, -1), base);
    if (/(er|est)$/.test(end) && /i$/.test(base)) add(`${base.slice(0, -1)}y`);
    add(base, `${base}e`);
  }
  if (/[^aeiou]ily$/.test(w)) add(`${w.slice(0, -3)}y`);
  if (/ly$/.test(w)) add(w.slice(0, -2));
  return [...new Set(out)].filter((x) => x.length > 0);
}

export const tokenize = (text) => [...text.matchAll(/[A-Za-z]+(?:['’][A-Za-z]+)*(?:-[A-Za-z]+(?:['’][A-Za-z]+)*)*/g)].map((m) => ({ w: m[0], at: m.index }));

const FORM_NOTE = /^([a-z]+)\s*(?:（[^）]*）)?\s*の(?:過去形|過去分詞|複数形|過去形・過去分詞|過去形、過去分詞)/i;

export function createVocab(words) {
  const single = new Map();
  const phrases = [];
  for (const w of words) {
    for (const form of w.en.split(/[/／]/).map((x) => x.trim())) {
      if (/^[A-Za-z][A-Za-z'’-]*\.?$/.test(form)) {
        const key = norm(form).replace(/\.$/, '');
        // march・may のように大文字・小文字で別の語があるときは、小文字の語を優先する
        if (!single.has(key) || form === form.toLowerCase()) single.set(key, w);
      } else if (/[\s~～]/.test(form) && !/[?!.]$/.test(form.replace(/\.\.\.$/, ''))) {
        const parts = norm(form).replace(/\([^)]*\)/g, ' ').split(/\s+/).filter(Boolean)
          .map((p) => (/^(~|～|…|\.{2,}|a$|b$)/.test(p) && p !== 'a' ? null : p));
        while (parts.length && parts[0] === null) parts.shift();
        while (parts.length && parts.at(-1) === null) parts.pop();
        const literal = parts.filter(Boolean);
        if (literal.length >= 2 && literal.some((p) => !STOP.has(p))) phrases.push({ parts, w });
      }
    }
  }
  /** 1語を引く。「find の過去形」のような見出しは、もとの語に置きかえる。 */
  function lookup(token) {
    const forced = FORCE.get(norm(token));
    if (forced && single.has(forced)) return { key: forced, word: single.get(forced) };
    for (const l of lemmas(token)) {
      const hit = single.get(l);
      if (!hit) continue;
      const base = hit.ja.match(FORM_NOTE)?.[1]?.toLowerCase();
      if (base && base !== l && single.has(base)) return { key: base, word: single.get(base) };
      if (irregularForms.has(l) && l === norm(token) && irregular.get(l) !== l && single.has(irregular.get(l)) && !/、|・/.test(hit.ja)) return { key: irregular.get(l), word: single.get(irregular.get(l)) };
      return { key: l, word: hit };
    }
    return null;
  }
  const same = (part, token) => part === "one's" ? /^(my|your|his|her|its|our|their)$/.test(norm(token)) : lemmas(token).includes(part) || (part === 'be' && /^(am|is|are|was|were|been)$/.test(norm(token)));
  function phraseAt(parts, toks, i) {
    let at = i;
    for (let p = 0; p < parts.length; p += 1) {
      if (parts[p] === null) {
        const next = parts.slice(p + 1).find(Boolean);
        let gap = at + 1;
        while (gap <= at + 4 && gap < toks.length && !same(next, toks[gap].w)) gap += 1;
        if (gap > at + 4 || gap >= toks.length) return false;
        at = gap;
      } else {
        if (at >= toks.length || !same(parts[p], toks[at].w)) return false;
        at += 1;
      }
    }
    return true;
  }

  /**
   * 本文に出てくる語を、出てきた順に返す。
   * lines: 英文の配列／gloss: 本文での意味（あれば優先。'leaf:葉' のように見出し語も指定できる）／skip: 出さない見出し語
   * 戻り値 { found: [{ en, ja, kana, grade, si }], unknown: [{ en, si }] }
   */
  function scan(lines, gloss = {}, skip = []) {
    const sentences = lines.map((s) => s.replace(/^[A-Z][A-Za-z. ]{0,11}: /, ''));   // 会話の「話し手: 」は語として数えない
    const found = new Map(), unknown = new Map();
    // 文の途中でも大文字で始まる語は、固有名詞とみなす
    const proper = new Set();
    for (const s of sentences) for (const { w, at } of tokenize(s)) if (/^[A-Z]/.test(w) && w !== 'I' && at > 0 && !/[.?!:"“]\s*["“]?$/.test(s.slice(0, at))) proper.add(norm(w).replace(/'s$/, ''));
    sentences.forEach((s, si) => {
      const toks = tokenize(s);
      toks.forEach((t, i) => {
        for (const { parts, w } of phrases) {
          if (!same(parts[0], t.w)) continue;
          if (skip.includes(w.en) || !phraseAt(parts, toks, i)) continue;
          if (!found.has(w.en)) found.set(w.en, { en: w.en, ja: w.ja, kana: w.kana, grade: w.grade, si, phrase: true });
        }
        const low = norm(t.w).replace(/'s$/, '');
        if (STOP.has(low) || /'/.test(low) || (/^[A-Z]/.test(t.w) && proper.has(low))) return;
        const hit = lookup(t.w);
        if (hit) {
          if (STOP.has(hit.key)) return;
          const own = gloss[low] ?? gloss[hit.key], named = own?.match(/^([a-z]+):(.+)$/);
          const en = named ? named[1] : /^[A-Z]/.test(hit.word.en) ? hit.word.en : hit.key;
          if (skip.includes(en)) return;
          if (!found.has(en)) found.set(en, { en, ja: named?.[2] ?? own ?? READING_GLOSS[hit.key] ?? hit.word.ja, kana: hit.word.kana, grade: hit.word.grade, si });
        } else if (low.length > 2 && !low.includes('-')) {
          if (!unknown.has(low)) unknown.set(low, { en: low, si });
          if (/^[a-z]/.test(t.w)) unknown.get(low).lower = true;   // いつも大文字で始まる語は名前とみなして出さない
        }
      });
    });
    // 長い表現にふくまれる短い表現・単語は出さない（junior high school と high school など）
    const inner = (en) => ` ${norm(en).replace(/\([^)]*\)|[~～…]|\.{2,}/g, ' ').replace(/\s+/g, ' ').trim()} `;
    const phraseTexts = [...found.values()].filter((w) => w.phrase).map((w) => inner(w.en));
    for (const [k, w] of found) if (phraseTexts.some((t) => t !== inner(w.en) && t.includes(inner(w.en)))) found.delete(k);
    return { found: [...found.values()], unknown: [...unknown.values()].filter((u) => !proper.has(u.en) && u.lower) };
  }
  return { lookup, scan, known: (t) => !!lookup(t) || STOP.has(norm(t)) };
}

/** 準備で覚える語を選ぶ。その学年で習う目安より上の語から優先し、本文に出てくる順に並べる。 */
export function chooseVocab(found, grade, count, off = new Set()) {
  const target = grade + 1;   // 単語データの schoolGrade：1＝小6、2＝中1、3＝中2、4＝中3、5＝高校以降
  const score = (w) => (w.grade >= target ? 100 : 0) + w.grade * 10 + (w.phrase ? 3 : 0);
  return found.filter((w) => !off.has(w.en)).map((w, i) => ({ w, i }))
    .sort((a, b) => score(b.w) - score(a.w) || a.i - b.i).slice(0, count)
    .sort((a, b) => a.i - b.i).map((x) => x.w);
}
