// 長文を「文の並び」と「設問の候補」にする。内蔵の長文は本文の印から、貼り付けた英文は自動で候補を作る。
import { STOP, lemmas, norm, tokenize } from './vocab.js';

const MARK = /\{([fvor]):([^|}]*)(?:\|([^}]*))?\}/g;
const lowerFirst = (s, keep) => (keep ? s : s[0].toLowerCase() + s.slice(1));

/** 印つきの1文 → { en, cands } */
export function parseMarked(source) {
  const trans = source.startsWith('*');
  const src = trans ? source.slice(1) : source;
  const cands = [];
  let en = '', last = 0;
  for (const m of src.matchAll(MARK)) {
    en += src.slice(last, m.index);
    const [, type, raw, arg] = m;
    const chunks = type === 'o' ? raw.split(' ').map((c) => c.replace(/_/g, ' ')) : null;
    let text = raw.replace(/_/g, ' ');
    if (type === 'o' && /(^|: |[.?!] )["“]?$/.test(en)) text = text[0].toUpperCase() + text.slice(1);
    cands.push({ type, start: en.length, end: en.length + text.length, text, arg, chunks });
    en += text;
    last = m.index + m[0].length;
  }
  en += src.slice(last);
  const label = en.match(/^[A-Z][A-Za-z. ]{0,11}: /)?.[0].length ?? 0;
  if (trans) cands.push({ type: 't', start: label, end: en.length, text: en.slice(label) });
  return { en, cands };
}

function finish(passage, paras) {
  let i = 0;
  const all = paras.map((p) => p.map((s) => ({ ...s, i: i++ })));
  const sentences = all.flat();
  const pool = { f: [], v: [], o: [], r: [], t: [], tf: [], mc: [], qa: [], desc: [] };
  for (const s of sentences) for (const c of s.cands) pool[c.type].push({ ...c, key: `${c.type}:${s.i}:${c.start}`, si: s.i, ja: /^[A-Z][A-Za-z. ]{0,11}: /.test(s.en) ? s.ja.replace(/^[^：]{1,10}：/, '') : s.ja });
  (passage.tf ?? []).forEach(([q, ok, note], n) => pool.tf.push({ type: 'tf', key: `tf:${n}`, q, ok: !!ok, note: note ?? '' }));
  (passage.mc ?? []).forEach(([q, options], n) => pool.mc.push({ type: 'mc', key: `mc:${n}`, q, options }));
  (passage.qa ?? []).forEach(([q, a], n) => pool.qa.push({ type: 'qa', key: `qa:${n}`, q, a }));
  (passage.desc ?? []).forEach(([q, a, clue], n) => pool.desc.push({ type: 'desc', key: `desc:${n}`, q, a, clue: clue ?? '' }));
  const text = sentences.map((s) => s.en).join(' ');
  return { ...passage, paras: all, sentences, pool, wordCount: tokenize(text).length };
}

export function openPassage(p) {
  return finish(p, p.text.map((para) => para.map(([src, ja]) => ({ ...parseMarked(src), ja }))));
}

// ---- 貼り付けた英文 ----
const ABBR = /\b(Mr|Mrs|Ms|Dr|St|Mt|Prof|No|U\.S|a\.m|p\.m|etc|vs)\.$/;
/** 英語の段落を文に分ける（Mr. などの略語と、かぎかっこの中の終わりに対応）。 */
export function splitEnglish(para) {
  const out = [];
  let buf = '';
  for (const piece of para.replace(/\s+/g, ' ').trim().split(/(?<=[.?!]["”’')]?)\s+(?=["“‘'(]?[A-Z0-9])/)) {
    buf = buf ? `${buf} ${piece}` : piece;
    if (ABBR.test(buf)) continue;
    out.push(buf);
    buf = '';
  }
  if (buf) out.push(buf);
  return out.filter(Boolean);
}
/** 日本語の段落を文に分ける。英文の数（want）に合う分け方があれば、それを使う。 */
export function splitJapanese(para, want) {
  const text = para.replace(/\s*\n\s*/g, '');
  const cut = (insideQuotes) => {
    const out = [];
    let buf = '', depth = 0;
    for (let i = 0; i < text.length; i += 1) {
      const c = text[i];
      buf += c;
      if (/[「『（]/.test(c)) depth += 1;
      if (/[」』）]/.test(c)) depth = Math.max(0, depth - 1);
      const next = text[i + 1] ?? '';
      const stop = /[。！？!?]/.test(c) ? !/[。！？!?」』）]/.test(next) && (depth === 0 || insideQuotes)
        : /[」』]/.test(c) && /[。！？!?]/.test(text[i - 1]) && depth === 0 && !/[とって、。]/.test(next);
      if (stop) { out.push(buf.trim()); buf = ''; }
    }
    if (buf.trim()) out.push(buf.trim());
    return out;
  };
  const plain = cut(false);
  return plain.length === want ? plain : [cut(true)].find((x) => x.length === want) ?? plain;
}
const paragraphs = (text) => String(text ?? '').replace(/\r/g, '').split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);

// 自動では問題にしない活用形（別の意味の語と見分けがつかないもの）
const AMBIGUOUS = new Set('left felt found saw lay read put cut let set hit hurt shut cost better best lives leaves used being during morning evening interesting interested excited exciting tired something anything nothing everything building feeling meaning red bed need hundred its this always news is as was has does thus yes bus others another other sometimes'.split(' '));

function autoCands(en, vocab, counts) {
  const cands = [];
  const toks = tokenize(en);
  const quoted = /["“”]/.test(en);
  for (const [n, { w, at }] of toks.entries()) {
    const low = norm(w);
    if (/^[A-Z]/.test(w) || /['’-]/.test(w)) continue;
    // 語形変化：過去形・ing形などで、もとの形が単語データにある動詞
    if (!AMBIGUOUS.has(low)) {
      const base = lemmas(low).slice(1).find((l) => l !== low && vocab.lookup(l)?.key === l);
      const word = base && vocab.lookup(base)?.word;
      if (word && /(ed|ing)$|^(?!.*s$)/.test(low) && /(する|す|く|ぐ|む|ぶ|ぬ|う|つ|る)([、（;；，,\n]|$)/.test(word.ja)) cands.push({ type: 'f', start: at, end: at + w.length, text: w, arg: base });
    }
    // 語群から選ぶ空所：本文に1回だけ出る、4文字以上の語
    if (n > 0 && low.length >= 4 && !STOP.has(low) && counts.get(low) === 1) {
      const hit = vocab.lookup(low);
      if (hit && hit.key.length >= 4 && hit.word.grade >= 1) cands.push({ type: 'v', start: at, end: at + w.length, text: w });
    }
  }
  const plain = en.replace(/[.?!]$/, '');
  if (!quoted && toks.length >= 5 && toks.length <= 10 && !/[,;:()—]/.test(plain) && !/\d/.test(plain) && !/[.?!]/.test(plain)) {
    const chunks = plain.split(' ');
    const first = chunks[0];
    const keep = /^I(['’]|$)/.test(first) || !vocab.known(first);
    cands.push({ type: 'o', start: 0, end: plain.length, text: plain, chunks: [lowerFirst(first, keep), ...chunks.slice(1)] });
  }
  if (toks.length >= 6 && toks.length <= 25) cands.push({ type: 't', start: 0, end: en.length, text: en });
  return cands;
}

/** 自作の問いの書き方：「○ 文」「× 文」は内容に合うか、「Q: 問い」の次の行の「A: 答え」は記述。 */
export function parseCustomQuestions(text) {
  const out = { tf: [], qa: [], desc: [] };
  let q = null;
  for (const line of String(text ?? '').split(/\r?\n/).map((l) => l.trim()).filter(Boolean)) {
    let m;
    if ((m = line.match(/^([○〇◯×✕✖])\s*(.+)$/))) { out.tf.push([m[2], /[○〇◯]/.test(m[1]) ? 1 : 0, '']); q = null; }
    else if ((m = line.match(/^[QＱ][:：.．]\s*(.+)$/i))) { q = [m[1], '']; out[/[ぁ-んァ-ヶ一-龠]/.test(q[0]) ? 'desc' : 'qa'].push(q); }
    else if (q && (m = line.match(/^[AＡ][:：.．]\s*(.+)$/i))) { q[1] = m[1]; q = null; }
  }
  return out;
}

/** { id, grade, title, en, ja, questions, units } → 長文。訳は、文の数が合う段落だけ1文ずつ対応させる。 */
export function openCustom(c, vocab) {
  const en = paragraphs(c.en).map(splitEnglish);
  const jaParas = paragraphs(c.ja);
  const counts = new Map();
  for (const { w } of tokenize(c.en ?? '')) counts.set(norm(w), (counts.get(norm(w)) ?? 0) + 1);
  const aligned = en.map((p, n) => { const ja = splitJapanese(jaParas[n] ?? '', p.length); return ja.length === p.length && jaParas.length === en.length ? ja : null; });
  const paras = en.map((p, n) => p.map((s, k) => ({ en: s, ja: aligned[n]?.[k] ?? '', cands: autoCands(s, vocab, counts) })));
  const passage = finish({
    id: c.id, custom: true, grade: c.grade, title: c.title || '（無題）', ja: '', genre: '手持ちの英文', units: c.units ?? [], notes: {}, gloss: {},
    ...parseCustomQuestions(c.questions),
  }, paras);
  return { ...passage, fullJa: jaParas, jaAligned: aligned.length > 0 && aligned.every(Boolean) };
}
