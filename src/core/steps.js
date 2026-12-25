// 3ステップ読み：同じ長文を、ヒントを減らしながら3回読む。答えはすべて記号で、1文ずつの訳から自動で作る。
import { random, shuffle } from './random.js';

// ---- 区切り（/）----
const set = (s) => new Set(s.split(' '));
const PREP = set('in on at to for with from by after before during without about near under into through around between behind until since over along across against');
const CLAUSE = set('because when if while although though');
const SUBJ = set('i you he she it we they there');
// 前の語と結びつきが強く、間で切ると意味がとりにくいもの
const TIGHT = set(`closer far connected known look looks looked looking listen listens listened listening wait waits waited waiting talk talks talked talking think thinks thought thinking hear heard know knew worry worried worries care depend depends arrive arrived arrives belong belongs laugh laughed ask asked asks
  good interested afraid famous different full proud late ready sorry close next kind because out up down off away back over more much most lot come came comes go goes went gone going get gets got getting live lives lived living is are was were am be been not of and or but the a an my your his her its our their this that
  want wants wanted need needs needed have has had like likes liked love loves loved try tries tried trying hope hopes hoped decide decided start started starts begin began begins learn learned learning how what where which when able used forget forgot remember remembered plan planned plans supposed happy glad sad surprised excited easy hard difficult important fun
  take takes took taking put puts turn turned turns pick picked from about at in on to for with by as than so very too just only even right all before after until`);
const bare = (t) => t.toLowerCase().replace(/[^a-z'’]/g, '').replace(/’/g, "'");

/** 1文を、前から読める意味のまとまりに分ける。迷うところでは切らない。 */
export function slash(en) {
  const words = en.split(' '), out = [];
  let buf = [], quote = false;
  words.forEach((w, i) => {
    const b = bare(w), prev = bare(words[i - 1] ?? ''), next = bare(words[i + 1] ?? ''), left = words.length - i;
    const comma = /[,;:—]["”]?$/.test(words[i - 1] ?? '') || /[.?!]["”]?$/.test(words[i - 1] ?? '');
    const cut = buf.length && !(
      left < 2 ? true
        : comma ? buf.length < (/:$/.test(buf[0]) ? 3 : 2) || (left < 3 && buf.length < 4)
          : CLAUSE.has(b) ? /^\W/.test(w) || buf.length < 2 || left < 3 || TIGHT.has(prev) && b !== 'because' && !['happy', 'sad', 'glad', 'surprised', 'excited', 'back', 'up', 'out', 'down', 'fun', 'hard'].includes(prev)
            : b === 'and' || b === 'but' ? buf.length < 3 || left < 3 || !SUBJ.has(next)
              : PREP.has(b) ? buf.length < 3 || /[^\w]$/.test(w) || (PREP.has(next) && b !== 'from') || /ly$/.test(next) || TIGHT.has(prev) || (b === 'to' && buf.some((x) => bare(x) === 'from')) || /[-—]$/.test(words[i - 1])
                : true);
    if (cut) { out.push(buf.join(' ')); buf = []; }
    buf.push(w);
  });
  if (buf.length) out.push(buf.join(' '));
  return out;
}

// ---- ひとくち（3〜6文のかたまり）----
/** 段落の切れ目を優先して、文を小さなかたまりに分ける。 */
export function bites(p) {
  const out = [];
  for (const para of p.paras) {
    const n = Math.max(1, Math.round(para.length / 5)), size = Math.ceil(para.length / n);
    for (let i = 0; i < para.length; i += size) {
      const part = para.slice(i, i + size), last = out.at(-1);
      if (last && (part.length < 3 || last.length < 3) && last.length + part.length <= 7) last.push(...part);
      else out.push([...part]);
    }
  }
  return out;
}

const pairs = (s) => { const t = s.replace(/[\s、。「」！？!?・：（）]/g, ''); return new Set([...t].slice(1).map((c, i) => t[i] + c)); };
/** 2つの訳文がまぎらわしいか。 */
export function alike(a, b) {
  const x = pairs(a), y = pairs(b), both = [...x].filter((k) => y.has(k)).length;
  return both / Math.max(1, Math.min(x.size, y.size)) > 0.5;
}
const usable = (s) => s.ja && s.ja.length >= 7;
const KANA = 'アイウエオカ';
const mixed = (list, rnd) => { let out = shuffle(list, rnd); for (let i = 0; i < 20 && list.length > 1 && out.every((x, n) => x === list[n]); i += 1) out = shuffle(list, rnd); return out.every((x, n) => x === list[n]) ? [...list.slice(1), list[0]] : out; };
const inOrder = (list) => [...list].sort((a, b) => a.i - b.i);

export const canStep = (p) => !p.custom || p.jaAligned;

/** 同じ番号なら同じ問題になる。訳のない英文では、問題なしで本文だけを返す。 */
export function buildSteps(p, seed) {
  const parts = bites(p), rnd = (k) => random(`${p.id}|${seed}|step-${k}`), ok = canStep(p);
  const pick = (from, n, r, taken = []) => { const got = []; for (const s of shuffle(from.filter(usable), r)) { if (got.length >= n) break; if (![...got, ...taken].some((x) => alike(x.ja, s.ja))) got.push(s); } return got; };
  let no = 0;
  const one = parts.map((list, k) => {
    const r = rnd(`1-${k}`), got = ok ? inOrder(pick(list, list.length >= 6 ? 3 : 2, r)) : [];
    if (got.length < 2) return { list, blanks: new Map(), shown: [] };
    const shown = mixed(got, r);
    return { list, shown, blanks: new Map(got.map((s) => [s.i, { no: (no += 1), answer: KANA[shown.indexOf(s)] }])) };
  });
  const two = parts.map((list, k) => {
    const r = rnd(`2-${k}`), blanked = one[k].blanks;
    // ①で答えた文は、できるだけ避ける
    const right = ok && (pick(list.filter((s) => !blanked.has(s.i)), 1, r)[0] ?? pick(list, 1, r)[0]);
    const others = right ? pick(p.sentences.filter((s) => !list.includes(s) && !list.some((x) => alike(x.ja, s.ja))), 2, r) : [];
    if (others.length < 2) return { list, shown: [] };
    const shown = shuffle([right, ...others], r);
    return { list, shown, right, answer: KANA[shown.indexOf(right)] };
  });
  // ③は、はなれた場所から4文
  const r = rnd('3'), got = [];
  if (ok) for (const list of shuffle(parts, r)) { if (got.length < 4) got.push(...pick(list, 1, r, got)); }
  if (ok && got.length < 4) got.push(...pick(p.sentences.filter((s) => !got.includes(s)), 4 - got.length, r, got));
  const flow = got.length >= 3 ? inOrder(got) : [], cards = flow.length ? mixed(flow, r) : [];
  return { one, two, three: { cards, answer: flow.map((s) => KANA[cards.indexOf(s)]) }, totals: [no, two.filter((x) => x.right).length, flow.length ? 1 : 0] };
}
