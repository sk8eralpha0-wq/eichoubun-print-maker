// プリントの中身（HTMLのかたまり＝ブロック）を作る。ページに分けるのは src/paginate.js。
import { TYPES } from './build.js';
import { STOP, norm } from './vocab.js';
import { slash } from './steps.js';

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const en = (s) => `<span class="en">${esc(s)}</span>`;
const line = (cls = '') => `<span class="line ${cls}"></span>`;
const hasJa = (s) => /[ぁ-んァ-ヶ一-龠]/.test(s);
const bank = (tokens) => `<span class="en bank">${tokens.map(esc).join('<i> / </i>')}</span>`;
const typeLabel = (id) => TYPES.find((t) => t.id === id).label;

/** 画面だけに出す「別の問題に替える／外す」。 */
const tools = (kind, key) => `<span class="q-tools" data-kind="${kind}" data-key="${esc(key)}"><button type="button" data-act="swap">替える</button><button type="button" data-act="drop">外す</button></span>`;

const block = (html, opt = {}) => ({ html, ...opt });
const head = (no, title, note = '') => block(`<h3 class="part"><b>${no}</b><span>${title}</span>${note ? `<small>${note}</small>` : ''}</h3>`, { keep: true });

function sentenceHtml(s, item) {
  if (!item) return esc(s.en);
  const pre = esc(s.en.slice(0, item.start)), post = esc(s.en.slice(item.end)), mid = esc(item.text);
  const mk = `<sup class="mk">${item.mark}</sup>`;
  if (item.type === 'f') return `${pre}<span class="nb"><b class="mk-in">${item.mark}</b>(&nbsp;${esc(item.arg)}&nbsp;)</span>${post}`;
  if (item.type === 'v') return `${pre}<span class="nb blank">(<b>${item.mark}</b>)</span>${post}`;
  if (item.type === 'o') return `${pre}${item.tokens.map((t, n) => `<span class="nb">${n ? '' : `[<b class="mk-in"> ${item.mark}</b> `}${esc(t)}${n < item.tokens.length - 1 ? ' /' : ' ]'}</span>`).join(' ')}${post}`;
  return `${pre}${mk}<u>${mid}</u>${post}`;
}

/** 本文。ブロックは段落ごと（長い段落は、ページに入らないとき文で分ける）。 */
export function passageBlocks(p, inline, notes) {
  const paras = p.paras.map((para) => {
    const parts = para.map((s) => sentenceHtml(s, inline.get(s.i)));
    const make = (list, cont) => `<p class="passage${cont ? ' cont' : ''}">${list.join(' ')}</p>`;
    return block(make(parts, false), { split: parts, make });
  });
  if (notes.length) paras.push(block(`<p class="notes"><b>（注）</b>${notes.map(([w, ja]) => `<span class="nb">${en(w)}　${esc(ja)}</span>`).join('　')}</p>`));
  return paras;
}

/** 速さをはかる欄。1分あたりの語数は 語数×60÷秒 で出せる。 */
export const timerBlock = (words) => [block(`<p class="timer">かかった時間 <u>　　　</u> 分 <u>　　　</u> 秒<span>1分あたりの語数（${words} × 60 ÷ 秒の合計）<u>　　　　</u> 語</span></p>`)];

const ASK = {
  f: '本文中の（　）内の語を、必要なら語を補って、適切な形に直しなさい。',
  v: '本文中の空所に入る最も適切な語を、下の語群から1つずつ選んで書きなさい。',
  o: '本文中の[　]内の語句を、次の日本語の意味になるように並べかえなさい。文のはじめにくる語も小文字にしてあります。',
  r: '本文中の下線部が指すものを、日本語で書きなさい。',
  t: '本文中の下線部を、日本語に直しなさい。',
  tf: '本文の内容に合うものには○、合わないものには×を書きなさい。',
  mc: '次の質問の答えとして最も適切なものを、ア〜エから1つずつ選びなさい。',
  qa: '本文の内容について、次の質問に英語で答えなさい。',
  desc: '本文の内容について、次の問いに答えなさい。',
};

export function questionBlocks(groups) {
  const out = [];
  for (const g of groups) {
    const lead = `<p class="ask"><b>問${g.no}</b><span>${ASK[g.type]}</span></p>`;
    const t = (i) => tools(g.type, i.key);
    if (g.type === 'f' || g.type === 'v') {
      const box = g.bank ? `<p class="bankbox">${bank(g.bank)}</p>` : '';
      out.push(block(`<div class="q">${lead}${box}<div class="slots">${g.items.map((i) => `<div class="slot"><b>${i.mark}</b>${line()}${t(i)}</div>`).join('')}</div></div>`));
      continue;
    }
    const rows = g.items.map((i) => {
      if (g.type === 'tf') return `<div class="row"><b>${i.mark}</b><span class="grow">${esc(i.q)}</span><span class="ox"></span>${t(i)}</div>`;
      if (g.type === 'mc') return `<div class="row"><b>${i.mark}</b><div class="grow">${hasJa(i.q) ? esc(i.q) : en(i.q)}<ol class="opts${Math.max(...i.shown.map((o) => o.length)) > 26 ? ' one' : ''}">${i.shown.map((o, n) => `<li><b>${'アイウエ'[n]}</b>${hasJa(o) ? `<span>${esc(o)}</span>` : en(o)}</li>`).join('')}</ol></div><span class="ox"></span>${t(i)}</div>`;
      if (g.type === 'o') return `<div class="row"><b>${i.mark}</b><div class="grow">${i.ja ? `<span class="hint">${esc(i.ja)}</span>` : ''}${line('full')}</div>${t(i)}</div>`;
      if (g.type === 'r') return `<div class="row"><b>${i.mark}</b><div class="grow r-line">${en(i.text)}<i>＝</i>${line('fill')}</div>${t(i)}</div>`;
      if (g.type === 't') return `<div class="row"><b>${i.mark}</b><div class="grow">${line('full')}${i.text.length > 45 ? line('full') : ''}</div>${t(i)}</div>`;
      return `<div class="row"><b>${i.mark}</b><div class="grow">${hasJa(i.q) ? esc(i.q) : en(i.q)}${line('full')}${g.type === 'desc' && i.a.length > 24 ? line('full') : ''}</div>${t(i)}</div>`;
    });
    out.push(block(`<div class="q">${lead}${rows[0]}</div>`));
    rows.slice(1).forEach((r) => out.push(block(`<div class="q next">${r}</div>`)));
  }
  return out;
}

const cell = (w, n, mode, show) => `<div class="word"><i>${n + 1}</i><span class="chk"></span><span class="w-en">${en(w.en)}</span><span class="w-ja">${mode === 'list' || show ? esc(w.ja.replace(/\n/g, ' ')) : ''}</span></div>`;
export function vocabBlocks(words, mode, show = false, per = 2) {
  const out = [];
  for (let i = 0; i < words.length; i += per) out.push(block(`<div class="words ${mode}${i ? '' : ' first'}${per === 3 ? ' three' : ''}">${Array.from({ length: per }, (_, k) => (words[i + k] ? cell(words[i + k], i + k, mode, show) : '<div class="word empty"></div>')).join('')}</div>`));
  return out;
}

/** 答えが内容語のときは、ほかの語でも通ってしまわないように最初の文字を示す。 */
function firstLetter(q) {
  const heads = [...new Set(q.answers.map((a) => a[0]))];
  return heads.length === 1 && q.answers.every((a) => !STOP.has(norm(a.split(' ')[0]))) ? ` ${esc(heads[0])}` : '';
}
const blankPrompt = (q) => esc(q.prompt).replace(/\(\s*\)|（\s*）/g, q.shown ? `<span class="nb">( ${q.shown.map(esc).join(' / ')} )</span>` : `(<span class="gap">${firstLetter(q)}</span>)`);
export function grammarBlocks(items) {
  const asks = { choice_inline: '（　）内から正しいものを選び、○で囲みなさい。', fill_blank: '日本語に合うように、（　）に適切な語を書きなさい。1語とは限りません。最初の文字が示してあるものもあります。', reorder: '日本語に合うように、語句を並べかえて英文を書きなさい。' };
  const out = [];
  let last = '';
  items.forEach((q, n) => {
    const lead = q.type !== last ? `<p class="ask"><span>${asks[q.type]}</span></p>` : '';
    last = q.type;
    const body = q.type === 'reorder' ? `<p class="en bank">[ ${q.shown.map(esc).join(' / ')} ]${esc(q.end)}</p>${line('full')}` : `<p class="en g-en">${blankPrompt(q)}</p>`;
    out.push(block(`<div class="q${lead ? '' : ' next'}">${lead}<div class="row"><b>(${n + 1})</b><div class="grow"><span class="hint">${esc(q.ja)}</span>${body}</div>${tools('g', q.id)}</div></div>`));
  });
  return out;
}

export function translationBlocks(p) {
  if (!p.custom || p.jaAligned) return p.paras.flatMap((para, n) => para.map((s, k) => block(`<div class="pair${k === 0 && n ? ' top' : ''}"><i>${s.i + 1}</i><p class="en">${esc(s.en)}</p><p>${esc(s.ja)}</p></div>`)));
  return [...p.paras.map((para) => block(`<p class="passage plain">${para.map((s) => esc(s.en)).join(' ')}</p>`)), ...p.fullJa.map((j) => block(`<p class="full-ja">${esc(j)}</p>`))];
}

function answerText(type, i) {
  const none = '<em>（解答は先生が確認）</em>';
  if (type === 'f' || type === 'v') return en(i.text);
  if (type === 'o') return `${en(i.text)}`;
  if (type === 'r') return esc(i.arg);
  if (type === 't') return i.ja ? esc(i.ja) : `${none} ${en(i.text)}`;
  if (type === 'tf') return `<b class="big">${i.ok ? '○' : '×'}</b>${i.note ? `<small>${esc(i.note)}</small>` : ''}`;
  if (type === 'mc') return `<b class="big">${i.answer}</b>${hasJa(i.options[0]) ? esc(i.options[0]) : en(i.options[0])}`;
  return i.a ? `${hasJa(i.a) ? esc(i.a) : en(i.a)}${i.clue ? `<small>手がかり：${esc(i.clue)}</small>` : ''}` : none;
}
/** 丸つけのあとに、スキルごとの正解数を書く表。 */
const skillBlock = (rows) => block(`<div class="skills"><b>読解スキル別の正解数</b><ul>${rows.map((r) => `<li><span>${r.label}<small>${r.items.join('・')}</small></span><i>／${r.count}</i></li>`).join('')}</ul></div>`);
export function answerBlocks({ groups, words, wordTest, items, skills = [] }) {
  const out = [];
  if (groups.length) out.push(head('答', '読解問題'));
  for (const g of groups) {
    const inlineRow = g.type === 'f' || g.type === 'v';
    const li = g.items.map((i) => `<li><b>${i.mark}</b><span>${answerText(g.type, i)}</span></li>`).join('');
    out.push(block(`<div class="ans${inlineRow ? ' wide' : ''}"><h4>問${g.no}<small>${typeLabel(g.type)}</small></h4><ul>${li}</ul></div>`));
  }
  if (skills.length) out.push(skillBlock(skills));
  if (items.length) {
    out.push(head('答', '文法の準備'));
    items.forEach((q, n) => out.push(block(`<div class="ans gram"><ul><li><b>(${n + 1})</b><span>${en(q.type === 'reorder' ? q.answers[0] : q.answers.slice(0, 3).join(' / '))}${q.type === 'reorder' ? '' : `　<small class="en">${esc(q.en)}</small>`}<small>${esc(q.note)}</small></span></li></ul></div>`)));
  }
  if (wordTest && words.length) { out.push(head('答', '単語の準備')); out.push(...vocabBlocks(words, 'list', true)); }
  return out;
}
// ---- 3ステップ読み ----
const KANA = 'アイウエオカ';
const NUM = '❶❷❸❹❺❻❼❽❾❿⓫⓬⓭⓮⓯⓰⓱⓲⓳⓴';
const cards = (list) => `<ol class="cards-ja">${list.map((s, n) => `<li><b>${KANA[n]}</b><span>${esc(s.ja)}</span></li>`).join('')}</ol>`;
const guide = (text) => block(`<p class="guide">${text}</p>`);
/** 読み終わりのふり返り。3回とも同じ欄にして、へり方が見えるようにする。 */
const lookBack = (n) => `<div class="look"><b>${n}回目をふり返ろう</b><span>すらすら読めた ・ だいたい読めた ・ まだむずかしい<small>（○でかこむ）</small></span><span>わからなかった文 <u></u> 文</span></div>`;
/** ふり返りだけが次の紙にのらないように、最後のかたまりに付ける。 */
const withLook = (n, blocks) => [...blocks.slice(0, -1), block(`<div>${blocks.at(-1).html}${lookBack(n)}</div>`)];
/** 英文を文ごとに番号つきで並べる。長いかたまりはページの途中で分けられる。 */
const bite = (k, rows, tail = '') => rows.map((r, n) => block(`<div class="bite${n ? '' : ' first'}">${n ? '<i></i>' : `<i>${NUM[k] ?? k + 1}</i>`}${r}</div>`, { keep: true })).concat(tail ? [block(tail)] : []);

export function stepOne(p, t) {
  if (!t.totals[0]) return [];
  return withLook(1, [guide('英文を読み、右の日本語で意味を確かめましょう。<br>□には、下の訳から合うものを選んで、記号を書きます。'),
    ...t.one.flatMap((b, k) => bite(k, b.list.map((s) => { const q = b.blanks.get(s.i); return `<p class="en">${esc(s.en)}</p>${q ? `<p class="hole"><b>(${q.no})</b><span class="ox"></span></p>` : `<p>${esc(s.ja)}</p>`}`; }), b.shown.length ? cards(b.shown) : ''))]);
}
/** hints: 文の番号 → [[語, 意味], …] */
export function stepTwo(p, t, hints) {
  let no = 0;
  return withLook(2, [guide(`<b>/</b> で区切りながら、前から順に意味をつかみましょう。${t.totals[1] ? '<br>❶❷…を1つ読むごとに、書いてあったことを選びます。' : ''}`),
    ...t.two.flatMap((b, k) => {
      const words = b.list.flatMap((s) => hints.get(s.i) ?? []).slice(0, 5);
      return [block(`<div class="chunk"><i>${NUM[k] ?? k + 1}</i><div><p class="en">${b.list.map((s) => slash(s.en).map((c) => `<span>${esc(c)}</span>`).join('<em> / </em>')).join(' <em>//</em> ')}</p>${words.length ? `<p class="hintbox"><b>ことばのヒント</b>${words.map(([w, ja]) => `<span class="nb">${en(w)} ${esc(ja)}</span>`).join('　')}</p>` : ''}</div></div>`, { keep: !!b.right }),
        ...(b.right ? [block(`<div class="pick"><p><b>(${no += 1})</b> この部分に書いてあるのは、どれですか。<span class="ox"></span></p>${cards(b.shown)}</div>`)] : [])];
    })]);
}
export function stepThree(p, t, notes) {
  const q = t.three.cards.length > 0, out = [guide('ヒントなしで、終わりまで通して読みましょう。<br>わからない文があっても止まらず、<b>線を引いて先へ</b>進みます。'),
    block(`<div class="laps"><b>読むのにかかった時間</b>${['1回目', '2回目', '3回目'].map((x) => `<span>${x} <u></u> 分 <u></u> 秒</span>`).join('')}<small>くり返して、1回目の自分とくらべましょう。声に出して読むのもよい練習です。</small></div>`),
    ...passageBlocks(p, new Map(), notes),
    ...(q ? [block(`<div class="q"><p class="ask"><span>本文に出てくる順に、記号を並べましょう。</span></p>${cards(t.three.cards)}<p class="flow">${t.three.cards.map(() => '<span class="ox"></span>').join('<i>→</i>')}</p></div>`)] : [])];
  return q ? withLook(3, out) : [...out, block(lookBack(3))];
}
export function stepAnswers(t, on) {
  const li = (list) => list.map(([m, a, note]) => `<li><b>${m}</b><span><b class="big">${a}</b>${note ? `<small class="en">${esc(note)}</small>` : ''}</span></li>`).join('');
  const row = (n, label, body, wide) => block(`<div class="ans${wide ? ' wide' : ''}"><h4>ステップ${'①②③'[n]}<small>${label}</small></h4><ul>${body}</ul></div>`);
  const out = [];
  if (on[0] && t.totals[0]) out.push(row(0, '日本語といっしょに読む', li(t.one.flatMap((b) => [...b.blanks.values()].map((x) => [`(${x.no})`, x.answer]))), true));
  if (on[1] && t.totals[1]) t.two.filter((b) => b.right).forEach((b, n) => out.push(row(1, `区切って読む (${n + 1})`, li([[`(${n + 1})`, b.answer, b.right.en]]))));
  if (on[2] && t.totals[2]) out.push(row(2, '自分の力で読む', li([['', t.three.answer.join(' → ')]])));
  return out.length ? [head('答', '3ステップ読み'), ...out] : [];
}
export { head };
