// 設問・文法問題を選ぶ。選んだものは key の配列（picks）で持ち、同じ番号なら同じプリントになる。
import { CONTENT, skillOf } from './skills.js';
import { random, scramble, shuffle } from './random.js';

export const TYPES = [
  { id: 'f', label: '語形変化', group: '本文の中の問題' },
  { id: 'v', label: '空所補充（語群）', group: '本文の中の問題' },
  { id: 'o', label: '並べかえ', group: '本文の中の問題' },
  { id: 'r', label: '下線部が指すもの', group: '本文の中の問題' },
  { id: 't', label: '下線部和訳', group: '本文の中の問題' },
  { id: 'tf', label: '内容に合うか（○×）', group: '内容を読み取る問題' },
  { id: 'mc', label: '選択式の質問（ア〜エ）', group: '内容を読み取る問題' },
  { id: 'qa', label: '英語の質問（英語で答える）', group: '内容を読み取る問題' },
  { id: 'desc', label: '日本語で説明', group: '内容を読み取る問題' },
];
export const TYPE_IDS = TYPES.map((t) => t.id);
const INLINE = ['o', 't', 'r', 'v', 'f'];   // 候補の少なくなりやすい形式から先に文を取る
const isInline = (t) => INLINE.includes(t);

/** 本文の順（内容の問題は番号順）に並べる。 */
const order = (pool, keys) => pool.filter((c) => keys.includes(c.key)).sort((a, b) => (a.si ?? 0) - (b.si ?? 0) || (a.start ?? 0) - (b.start ?? 0)).map((c) => c.key);

const usedSentences = (passage, picks) => new Set(INLINE.flatMap((t) => (picks[t] ?? []).map((k) => passage.pool[t].find((c) => c.key === k)?.si)));

/** その候補をいま加えてよいか（1文1問、語群の語は重ねない）。 */
function free(passage, picks, type, cand) {
  if ((picks[type] ?? []).includes(cand.key)) return false;
  if (!isInline(type)) return true;
  if (usedSentences(passage, picks).has(cand.si)) return false;
  if (type === 'v') return !(picks.v ?? []).some((k) => passage.pool.v.find((c) => c.key === k)?.text.toLowerCase() === cand.text.toLowerCase());
  return true;
}

/**
 * counts に合わせて picks を増減する。すでに選んだ問題は残す。
 * 1文1問なので、取り合いで数が足りなくなることがある。そのときは並びを変えて選び直し、いちばん多くそろう組を使う。
 */
export function fillPicks(passage, counts, seed, picks = {}, focus = '') {
  const size = (p) => TYPE_IDS.reduce((n, t) => n + p[t].length, 0);
  const goal = TYPE_IDS.reduce((n, t) => n + Math.min(counts[t] ?? 0, passage.pool[t].length), 0);
  let best = null;
  for (let i = 0; i < 80; i += 1) {
    const p = fillOnce(passage, counts, i ? `${seed}~${i}` : seed, picks, focus);
    if (!best || size(p) > size(best)) best = p;
    if (size(best) >= goal) break;
  }
  return best;
}
function fillOnce(passage, counts, seed, picks, focus) {
  const next = {};
  for (const t of TYPE_IDS) next[t] = (picks[t] ?? []).filter((k) => passage.pool[t].some((c) => c.key === k)).slice(0, counts[t] ?? 0);
  for (const t of [...INLINE, ...TYPE_IDS.filter((x) => !isInline(x))]) {
    const cands = shuffle(passage.pool[t], random(`${passage.id}|${seed}|${t}`));
    // 重点スキルがあるときは、内容の問題をそのスキルから先に取る
    if (focus && CONTENT.includes(t)) cands.sort((a, b) => (skillOf(passage, b) === focus) - (skillOf(passage, a) === focus));
    for (const cand of cands) {
      if (next[t].length >= (counts[t] ?? 0)) break;
      if (free(passage, next, t, cand)) next[t].push(cand.key);
    }
  }
  for (const t of TYPE_IDS) next[t] = order(passage.pool[t], next[t]);
  return next;
}

/** 1問を、まだ出していない別の候補に替える。替えられないときは null。seen は出したことのある key。 */
export function swapPick(passage, picks, type, key, seed, seen = new Set()) {
  const rest = { ...picks, [type]: picks[type].filter((k) => k !== key) };
  const cands = shuffle(passage.pool[type], random(`${passage.id}|${seed}|${type}`)).filter((c) => c.key !== key && free(passage, rest, type, c));
  const cand = cands.find((c) => !seen.has(c.key)) ?? cands[0];
  if (!cand) return null;
  return { ...rest, [type]: order(passage.pool[type], [...rest[type], cand.key]) };
}

const MARKS = {
  f: (n) => '①②③④⑤⑥⑦⑧⑨⑩'[n], v: (n) => 'アイウエオカキクケコ'[n], o: (n) => 'ＡＢＣＤＥＦ'[n], r: (n) => `(${'abcdefgh'[n]})`, t: (n) => `(${'あいうえおか'[n]})`,
};
export const MAX_COUNT = { f: 8, v: 8, o: 5, r: 5, t: 5, tf: 8, mc: 5, qa: 5, desc: 5 };

/** 選択式の質問が日本語か英語か（中1のはじめの長文は日本語）。 */
export const mcLanguage = (passage) => { const n = passage.pool.mc.filter((c) => /[ぁ-んァ-ヶ一-龠]/.test(c.q)).length; return !passage.pool.mc.length ? '' : n === passage.pool.mc.length ? '日本語' : n ? '日本語と英語' : '英語'; };

/** picks から、印刷する設問の並びを作る。oldOrder は、選択肢の並べ方を変える前に印刷したプリントを開くとき。 */
export function buildQuestions(passage, picks, seed, oldOrder = false) {
  const places = shuffle([0, 1, 2, 3], random(`${passage.id}|${seed}|mc-place`));
  const groups = [];
  const inline = new Map();
  for (const { id } of TYPES) {
    const items = (picks[id] ?? []).map((k) => passage.pool[id].find((c) => c.key === k)).filter(Boolean).map((c, n) => {
      const item = { ...c, mark: MARKS[id]?.(n) ?? `(${n + 1})` };
      const rnd = random(`${passage.id}|${seed}|${c.key}`);
      if (id === 'o') item.tokens = scramble(c.chunks, rnd);
      if (id === 'mc') {
        item.shown = shuffle(c.options, rnd);
        // 正解の記号がかたよらないよう、問題ごとに正解の場所を変える（4問までは重ならない）
        if (!oldOrder) { const at = places[passage.pool.mc.findIndex((x) => x.key === c.key) % 4], now = item.shown.indexOf(c.options[0]); [item.shown[at], item.shown[now]] = [item.shown[now], item.shown[at]]; }
        item.answer = 'アイウエ'[item.shown.indexOf(c.options[0])];
      }
      if (isInline(id)) inline.set(c.si, item);
      return item;
    });
    if (items.length) groups.push({ type: id, no: groups.length + 1, items, bank: id === 'v' ? scramble(items.map((i) => i.text), random(`${passage.id}|${seed}|bank`)) : null });
  }
  return { groups, inline, total: groups.reduce((n, g) => n + g.items.length, 0) };
}

/** 本文の文法単元から、準備の問題を選ぶ（単元と形式を順ぐりに）。 */
export function pickGrammar(grammar, units, count, seed, picks = []) {
  const byId = new Map(grammar.questions.map((q) => [q.id, q]));
  const out = picks.filter((id) => units.includes(byId.get(id)?.unit)).slice(0, count);
  const ens = new Set(out.map((id) => byId.get(id).en));
  const types = ['choice_inline', 'fill_blank', 'reorder'];
  const pools = types.map((t) => units.map((u) => shuffle(grammar.questions.filter((q) => q.unit === u && q.type === t), random(`${seed}|${u}|${t}`))));
  for (let round = 0; out.length < count && round < 200; round += 1) {
    if (!units.length) break;
    const t = Math.floor(round / units.length) % 3, u = round % units.length;
    const q = pools[t][u].find((x) => !out.includes(x.id) && !ens.has(x.en));
    if (q) { out.push(q.id); ens.add(q.en); }
  }
  const rank = (id) => types.indexOf(byId.get(id).type);
  return out.sort((a, b) => rank(a) - rank(b) || units.indexOf(byId.get(a).unit) - units.indexOf(byId.get(b).unit));
}
export function swapGrammar(grammar, picks, id, seed, seen = new Set()) {
  const q = grammar.questions.find((x) => x.id === id);
  const ens = new Set(picks.map((p) => grammar.questions.find((x) => x.id === p).en));
  const cands = shuffle(grammar.questions.filter((x) => x.unit === q.unit && x.type === q.type && !ens.has(x.en)), random(`${seed}|${q.unit}|${q.type}`));
  const cand = cands.find((c) => !seen.has(c.id)) ?? cands[0];
  return cand ? picks.map((p) => (p === id ? cand.id : p)) : null;
}
/** 文法の準備問題を、印刷できる形にする。 */
export function grammarItems(grammar, ids, seed, vocab) {
  return ids.map((id) => {
    const q = grammar.questions.find((x) => x.id === id);
    const rnd = random(`${seed}|${id}`);
    if (q.type === 'choice_inline') return { ...q, shown: shuffle(q.choices, rnd) };
    if (q.type !== 'reorder') return q;
    const [first, ...rest] = q.tokens;
    const keep = /^I(['’]|$)/.test(first) || !vocab.known(first) || /^[A-Z]/.test(vocab.lookup(first)?.word.en ?? '');
    return { ...q, shown: scramble([keep ? first : first[0].toLowerCase() + first.slice(1), ...rest], rnd) };
  });
}
