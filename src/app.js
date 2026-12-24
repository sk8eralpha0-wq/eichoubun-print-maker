// 画面。左＝作り方、中央＝選ぶ・プリントを見る、右＝プリントの設定。
import { PASSAGES } from '../data/passages.js';
import { MAX_COUNT, TYPES, TYPE_IDS, buildQuestions, fillPicks, grammarItems, pickGrammar, swapGrammar, swapPick } from './core/build.js';
import { openCustom, openPassage } from './core/passage.js';
import { chooseVocab, createVocab } from './core/vocab.js';
import { answerBlocks, esc, grammarBlocks, head, passageBlocks, questionBlocks, translationBlocks, vocabBlocks } from './core/sheets.js';
import { numberLines, paginate, paperSize } from './paginate.js';

const $ = (s, el = document) => el.querySelector(s);
const root = $('#app');
const store = {
  get(key, fallback) { try { return JSON.parse(localStorage.getItem(`choubun:${key}`)) ?? fallback; } catch { return fallback; } },
  set(key, value) { try { localStorage.setItem(`choubun:${key}`, JSON.stringify(value)); return true; } catch { toast('このブラウザーに保存できませんでした'); return false; } },
};
const PRESETS = [
  { id: 'basic', label: '基礎', note: '記号と短い答えが中心', counts: { f: 2, v: 4, o: 1, r: 1, t: 0, tf: 4, mc: 2, qa: 0, desc: 0 } },
  { id: 'standard', label: '標準', note: 'いろいろな形式を少しずつ', counts: { f: 2, v: 4, o: 2, r: 1, t: 1, tf: 4, mc: 2, qa: 2, desc: 1 } },
  { id: 'exam', label: '入試対策', note: '書いて答える問題を多めに', counts: { f: 3, v: 0, o: 2, r: 2, t: 2, tf: 4, mc: 3, qa: 3, desc: 3 } },
];
const SECTIONS = [
  ['vocab', '単語の準備', '本文の語を英単語データから'],
  ['grammar', '文法の準備', '本文の文法を総合文法から'],
  ['reading', '長文と読解問題', '本文・設問'],
  ['translation', '本文と全訳', '読み終えたあとの確認用'],
  ['answer', '解答', '読解・文法・単語'],
];
const DEFAULTS = { sections: { vocab: true, grammar: true, reading: true, translation: true, answer: true }, vocabCount: 20, vocabMode: 'list', grammarCount: 6, counts: { ...PRESETS[1].counts }, paper: 'A4', size: 'm', lineNo: true, notes: true };
const saved = store.get('settings', {});
const set = { ...DEFAULTS, ...saved, sections: { ...DEFAULTS.sections, ...saved.sections }, counts: { ...DEFAULTS.counts, ...saved.counts } };

const newSeed = () => 100001 + Math.floor(Math.random() * 899999);
const st = { view: 'library', tab: 'pick', grade: 1, passage: null, seed: newSeed(), picks: {}, gpicks: [], seen: new Set(), draft: null, pages: [], built: null };
let customs = store.get('customs', []);
let history = store.get('history', []);
let edits = store.get('word-edits', {});   // { 長文ID: { off: [語], ja: { 語: 意味 } } }
let vocab, grammar;

function toast(text) { const t = $('#toast'); t.textContent = text; t.classList.add('on'); clearTimeout(toast.timer); toast.timer = setTimeout(() => t.classList.remove('on'), 3200); }
const unit = (id) => grammar.units.find((u) => u.id === id);
const unitLabel = (id) => { const u = unit(id); return u ? `中${u.grade}・${u.title}` : ''; };
const load = (id) => { const c = customs.find((x) => x.id === id); if (c) return openCustom(c, vocab); const p = PASSAGES.find((x) => x.id === id); return p ? openPassage(p) : null; };

// ---- プリントを組み立てる ----
function refill() {
  if (!st.passage) return;
  st.picks = fillPicks(st.passage, set.counts, st.seed, st.picks);
  st.gpicks = pickGrammar(grammar, st.passage.units.filter(unit), set.grammarCount, st.seed, st.gpicks);
  [...Object.values(st.picks).flat(), ...st.gpicks].forEach((k) => st.seen.add(k));
}
function choose(id, opt = {}) {
  const p = load(id);
  if (!p) return toast('この長文は見つかりませんでした');
  Object.assign(st, { passage: p, picks: opt.picks ?? {}, gpicks: opt.gpicks ?? [], seed: opt.seed ?? newSeed(), seen: new Set() });
  refill();
  layout();
}
function words() {
  const p = st.passage, e = edits[p.id] ?? { off: [], ja: {} };
  const scan = vocab.scan(p.sentences.map((s) => s.en), p.gloss, p.skip);
  const extra = scan.unknown.filter((u) => e.ja[u.en] || p.notes[u.en]).map((u) => ({ en: u.en, ja: p.notes[u.en] ?? '', kana: '', grade: 5, si: u.si }));
  const found = [...scan.found, ...extra].sort((a, b) => a.si - b.si).map((w) => ({ ...w, ja: e.ja[w.en] ?? w.ja }));
  return { found, unknown: scan.unknown.filter((u) => !extra.some((x) => x.en === u.en)), chosen: chooseVocab(found, p.grade, set.vocabCount, new Set(e.off)), off: new Set(e.off) };
}
/** 本文の下の（注）：長文に付けた注と、その学年より上の語。空所の答えになる語は出さない。 */
function notesOf(p, w, inline) {
  const hidden = new Set([...inline.values()].filter((i) => i.type === 'v' || i.type === 'f').flatMap((i) => [i.text.toLowerCase(), i.arg]));
  const notes = new Map(Object.entries(p.notes));
  for (const x of w.found) if (x.grade > p.grade + 1 && !w.off.has(x.en) && !notes.has(x.en) && ![...notes.keys()].some((k) => k.includes(x.en))) notes.set(x.en, x.ja.replace(/\n/g, ' '));
  return [...notes].filter(([k, ja]) => ja && !hidden.has(k)).slice(0, 14);
}
function layout() {
  const p = st.passage, host = $('#measure');
  host.replaceChildren();
  st.pages = [];
  if (!p) return;
  const w = words();
  const q = buildQuestions(p, st.picks, st.seed);
  const items = grammarItems(grammar, st.gpicks, st.seed, vocab);
  const on = set.sections, secs = [];
  const sub = `中${p.grade}・${esc(p.genre)}`;
  // 単語と文法の準備は続けて置き、入るなら1枚にまとめる
  const prep = [];
  if (on.vocab && w.chosen.length) prep.push(head('単', '単語の準備', set.vocabMode === 'test' ? '意味を日本語で書きましょう' : '読む前に、意味を確かめましょう'), ...vocabBlocks(w.chosen, set.vocabMode));
  if (on.grammar && items.length) prep.push(head('文', '文法の準備', esc([...new Set(items.map((i) => unit(i.unit).title))].join('、'))), ...grammarBlocks(items));
  if (prep.length) secs.push({ kind: 'prep', group: 'q', sub: `${sub}・${esc(p.title)}`, title: '読む前の準備', name: true, score: (on.vocab && set.vocabMode === 'test' ? w.chosen.length : 0) + (on.grammar ? items.length : 0), blocks: prep });
  if (on.reading) secs.push({ kind: 'reading', group: 'q', sub: `${sub}・${p.wordCount}語`, title: '長文読解', name: true, score: q.total, blocks: [
    head('読', esc(p.title), q.total ? '次の英文を読んで、あとの問いに答えなさい' : '次の英文を読みましょう'),
    ...passageBlocks(p, q.inline, set.notes ? notesOf(p, w, q.inline) : []), ...questionBlocks(q.groups)] });
  if (on.translation) secs.push({ kind: 'translation', group: 'a', sub, title: '本文と全訳', blocks: [head('訳', esc(p.title), esc(p.ja)), ...translationBlocks(p)] });
  if (on.answer) { const blocks = answerBlocks({ groups: on.reading ? q.groups : [], items: on.grammar ? items : [], words: on.vocab ? w.chosen : [], wordTest: set.vocabMode === 'test' }); if (blocks.length) secs.push({ kind: 'answer', group: 'a', sub, title: '解答', blocks }); }
  st.pages = paginate(host, secs, { paper: set.paper, size: set.size, footer: `${esc(p.title)}　No.${st.seed}` });
  st.pages.forEach((s, i) => { $('.pg', s).textContent = `${i + 1} / ${st.pages.length}`; });
  if (set.lineNo) numberLines(st.pages);
  st.built = { q, w, items };
}
const pagesCount = (g) => st.pages.filter((p) => !g || p.dataset.group === g).length;

// ---- 描画 ----
const navItem = (id, label, n) => `<button type="button" class="nav-item${st.view === id ? ' on' : ''}" data-view="${id}"${st.view === id ? ' aria-current="page"' : ''}>${label}${n ? `<span class="badge">${n}</span>` : ''}</button>`;
function draw() {
  const scroll = $('.main-scroll')?.scrollTop ?? 0, side = $('.side-scroll')?.scrollTop ?? 0, key = `${st.view}|${st.tab}`;
  root.innerHTML = `
    <aside class="nav" aria-label="メニュー">
      <div class="brand"><img src="icons/icon.svg" alt="" width="32" height="32"><div><b>英語長文</b><small>プリントメーカー</small></div></div>
      <p class="nav-label">プリントを作る</p>${navItem('library', '内蔵の長文から')}${navItem('custom', '手持ちの英文から', customs.length)}
      <p class="nav-label">記録</p>${navItem('history', '作ったプリント', history.length)}
    </aside>
    <main class="main">
      <div class="tabs" role="tablist"><button type="button" role="tab" aria-selected="${st.tab === 'pick'}" data-tab="pick">① 長文を選ぶ</button><button type="button" role="tab" aria-selected="${st.tab === 'paper'}" data-tab="paper"${st.passage ? '' : ' disabled'}>② プリントを見る</button></div>
      <div class="main-scroll">${st.tab === 'paper' && st.passage ? paperView() : { library: libraryView, custom: customView, history: historyView }[st.view]()}</div>
    </main>
    <aside class="side" aria-label="プリントの設定">${sideView()}</aside>`;
  if (st.tab === 'paper' && st.passage) mountPages();
  if (draw.key === key) $('.main-scroll').scrollTop = scroll;
  draw.key = key;
  $('.side-scroll').scrollTop = side;
}
const chips = (list) => list.map((u) => `<span class="chip">${esc(unit(u)?.title ?? '')}</span>`).join('');
const selected = (id) => st.passage?.id === id;

function libraryView() {
  const printed = new Set(history.map((h) => h.pid));
  const units = grammar.units.filter((u) => u.grade === st.grade);
  const card = (p, n) => `<button type="button" class="card${selected(p.id) ? ' on' : ''}" data-choose="${p.id}" aria-pressed="${selected(p.id)}">
      <span class="card-top"><b class="g g${p.grade}">${n + 1}</b><span>${esc(p.genre)}・${openPassage(p).wordCount}語</span>${printed.has(p.id) ? '<span class="done">印刷ずみ</span>' : ''}</span>
      <strong class="en">${esc(p.title)}</strong><span class="card-ja">${esc(p.ja)}</span></button>`;
  return `<h1>内蔵の長文から作る</h1><p class="lead">単元の文法を習い終えたら、その単元の長文を練習します。どの長文も、その単元までに習う文法で書いてあります。</p>
    <div class="unit-bar"><div class="seg" role="group" aria-label="学年">${[1, 2, 3].map((g) => `<button type="button" data-grade="${g}" aria-pressed="${st.grade === g}">中${g}</button>`).join('')}</div>
    <label>単元へ移動<select data-jump><option value="">選ぶ</option>${units.map((u, i) => `<option value="${u.id}">${i + 1}. ${esc(u.title)}</option>`).join('')}</select></label></div>
    ${units.map((u, i) => { const list = PASSAGES.filter((p) => p.unit === u.id); return `<section class="unit" id="unit-${u.id}"><h2><b>${i + 1}</b>${esc(u.title)}<small>${list.length}本</small></h2><div class="cards">${list.map(card).join('')}</div></section>`; }).join('')}`;
}

const blankDraft = () => ({ id: '', title: '', grade: 2, en: '', ja: '', questions: '', units: [] });
function customView() {
  if (st.draft) return editView();
  return `<h1>手持ちの英文から作る</h1><p class="lead">英文を貼り付けると、本文の中の問題・単語の準備・解答を自動で作ります。英文はこのブラウザーの中だけに保存されます。</p>
    <div class="actions"><button type="button" class="btn primary" data-do="new">英文を追加する</button><button type="button" class="btn" data-do="export"${customs.length ? '' : ' disabled'}>ファイルに書き出す</button><label class="btn">ファイルから読み込む<input type="file" accept=".json,application/json" data-do="import" hidden></label></div>
    ${customs.length ? `<div class="cards">${customs.map((c) => `<div class="card wrap${selected(c.id) ? ' on' : ''}"><button type="button" class="card-main" data-choose="${esc(c.id)}" aria-pressed="${selected(c.id)}"><span class="card-top"><b class="g g${c.grade}">中${c.grade}</b><span>${openCustom(c, vocab).wordCount}語</span></span><strong class="en">${esc(c.title || '（無題）')}</strong><span class="card-ja">${esc(c.en.slice(0, 90))}…</span></button><div class="card-foot"><button type="button" class="link" data-edit="${esc(c.id)}">直す</button><button type="button" class="link danger" data-delete="${esc(c.id)}">削除</button></div></div>`).join('')}</div>` : '<p class="empty">まだありません。「英文を追加する」から始めてください。</p>'}`;
}
function editView() {
  const d = st.draft;
  return `<h1>${d.id ? '英文を直す' : '英文を追加する'}</h1>
    <form class="form" data-form="custom">
      <div class="two"><label>題名<input name="title" value="${esc(d.title)}" placeholder="A Letter from Kyoto"></label>
      <label>学年の目安<select name="grade">${[1, 2, 3].map((g) => `<option value="${g}"${d.grade === g ? ' selected' : ''}>中${g}</option>`).join('')}</select></label></div>
      <label>英文<small>段落の間は1行あけてください</small><textarea name="en" rows="11" required spellcheck="false" class="en">${esc(d.en)}</textarea></label>
      <label>日本語訳（なくても作れます）<small>英文と同じ段落・同じ文の数にすると、和訳・並べかえの解答にも使われます</small><textarea name="ja" rows="7">${esc(d.ja)}</textarea></label>
      <label>内容についての問題（なくても作れます）<small>1行ずつ書きます。○・× は「内容に合うか」、Q: と A: は記述の問題になります</small><textarea name="questions" rows="6" placeholder="○ ケンは京都に行った。&#10;× ケンは一人で行った。&#10;Q: Where did Ken go?&#10;A: He went to Kyoto.">${esc(d.questions)}</textarea></label>
      <fieldset><legend>文法の準備に出す単元<small>（3つくらいまでがおすすめ）</small></legend>${[1, 2, 3].map((g) => `<details${d.grade === g || d.units.some((u) => unit(u)?.grade === g) ? ' open' : ''}><summary>中${g}</summary><div class="checks">${grammar.units.filter((u) => u.grade === g).map((u) => `<label><input type="checkbox" name="units" value="${u.id}"${d.units.includes(u.id) ? ' checked' : ''}>${esc(u.title)}</label>`).join('')}</div></details>`).join('')}</fieldset>
      <p class="tip">問題集・教科書・入試などの英文には著作権があります。使える範囲を確かめてから印刷・配布してください。</p>
      <div class="actions sticky"><button class="btn primary">保存してプリントを作る</button><button type="button" class="btn" data-do="cancel">やめる</button></div>
    </form>`;
}
function historyView() {
  return `<h1>作ったプリント</h1><p class="lead">印刷したプリントの記録です。同じ問題・同じ並びで開けます（このブラウザーに100件まで）。</p>
    ${history.length ? `<ul class="log">${history.map((h, i) => `<li><div><strong class="en">${esc(h.title)}</strong><small>${esc(h.at)}・No.${esc(h.seed)}</small></div><button type="button" class="btn small" data-reopen="${i}">同じプリントを開く</button><button type="button" class="link danger" data-forget="${i}">消す</button></li>`).join('')}</ul>` : '<p class="empty">まだありません。印刷すると、ここに残ります。</p>'}`;
}
function paperView() {
  const { w } = st.built, p = st.passage, chosen = new Set(w.chosen.map((x) => x.en));
  return `<div class="paper-bar"><div><h1 class="en">${esc(p.title)}</h1><p class="lead">問題にカーソルを合わせる（スマホはタップする）と「替える」「外す」が出ます。</p></div><button type="button" class="btn" data-do="reseed">問題をすべて替える</button></div>
    <details class="words-edit"${st.wordsOpen ? ' open' : ''}><summary>単語の意味を直す・外す<small>${w.found.length}語${w.unknown.length ? `（ほかに意味が登録されていない語 ${w.unknown.length}）` : ''}</small></summary>
      <p class="tip">意味は単語データから自動で付けています。本文での意味とちがうときは、ここで直してください。「出題中」はいまのプリントにのっている語です。</p>
      <div class="word-rows">${[...w.found, ...w.unknown.map((u) => ({ ...u, ja: '', none: true }))].map((x) => `<div class="word-row${w.off.has(x.en) ? ' off' : ''}"><label><input type="checkbox" data-word="${esc(x.en)}"${w.off.has(x.en) ? '' : ' checked'}${x.none ? ' disabled' : ''}><span class="en">${esc(x.en)}</span></label><input data-mean="${esc(x.en)}" value="${esc(x.ja.replace(/\n/g, ' '))}" aria-label="${esc(x.en)}の意味"${x.none ? ' placeholder="意味を入れると単語に加わります"' : ''}>${chosen.has(x.en) ? '<small>出題中</small>' : '<small></small>'}</div>`).join('')}</div></details>
    ${p.custom ? '<p class="tip check-note">この英文の「語形変化・空所補充・並べかえ・和訳」は自動で作っています。並べかえなどは別の答えも成り立つことがあるので、印刷の前に確かめて、合わない問題は「替える」「外す」で直してください。</p>' : ''}
    <div class="pages"></div>`;
}
function mountPages() {
  const box = $('.pages');
  const [mm] = paperSize(set.paper);
  const width = mm * 96 / 25.4, scale = Math.min(1, (box.clientWidth - 2) / width);
  box.className = `pages paper-${set.paper} size-${set.size}`;
  for (const p of st.pages) {
    const frame = document.createElement('div');
    frame.className = 'frame';
    const copy = p.cloneNode(true);
    copy.style.transform = `scale(${scale})`;
    frame.style.width = `${width * scale}px`;
    frame.style.height = `${paperSize(set.paper)[1] * 96 / 25.4 * scale}px`;
    frame.append(copy);
    box.append(frame);
  }
}
const step = (key, value, max, min = 0) => `<span class="step"><button type="button" data-step="${key}" data-by="-1" aria-label="減らす"${value <= min ? ' disabled' : ''}>−</button><output>${value}</output><button type="button" data-step="${key}" data-by="1" aria-label="増やす"${value >= max ? ' disabled' : ''}>＋</button></span>`;
const seg = (name, value, options) => `<div class="seg full" role="group">${options.map(([v, l]) => `<button type="button" data-set="${name}" data-value="${v}" aria-pressed="${String(value) === String(v)}">${l}</button>`).join('')}</div>`;
function sideView() {
  const p = st.passage, now = JSON.stringify(TYPE_IDS.map((t) => set.counts[t]));
  const rows = (group) => TYPES.filter((t) => t.group === group).map((t) => {
    const have = st.picks[t.id]?.length ?? 0, want = set.counts[t.id];
    return `<div class="opt"><span>${t.label}${p && have < want ? `<small class="short">この長文では${have}問</small>` : ''}</span>${step(t.id, want, MAX_COUNT[t.id])}</div>`;
  }).join('');
  return `<div class="side-scroll"><h2>プリントの設定</h2>
    <section><h3>入れるもの</h3>${SECTIONS.map(([id, l, n]) => `<label class="check"><input type="checkbox" data-section="${id}"${set.sections[id] ? ' checked' : ''}><span>${l}<small>${n}</small></span></label>`).join('')}</section>
    <section><h3>読解問題</h3><div class="seg full" role="group">${PRESETS.map((x) => `<button type="button" data-preset="${x.id}" title="${x.note}" aria-pressed="${JSON.stringify(TYPE_IDS.map((t) => x.counts[t])) === now}">${x.label}</button>`).join('')}</div>
      <h4>本文の中の問題</h4>${rows('本文の中の問題')}<h4>内容を読み取る問題</h4>${rows('内容を読み取る問題')}</section>
    <section><h3>準備</h3><div class="opt"><span>単語の数</span>${step('vocabCount', set.vocabCount, 40, 4)}</div>${seg('vocabMode', set.vocabMode, [['list', '意味をのせる'], ['test', '意味を書かせる']])}
      <div class="opt"><span>文法の問題数${p && !p.units.length ? '<small class="short">単元が選ばれていません</small>' : ''}</span>${step('grammarCount', set.grammarCount, 20, 1)}</div></section>
    <section><h3>用紙</h3>${seg('paper', set.paper, [['A4', 'A4'], ['B5', 'B5']])}<h4>文字の大きさ</h4>${seg('size', set.size, [['s', '小'], ['m', '中'], ['l', '大']])}
      <label class="check"><input type="checkbox" data-flag="lineNo"${set.lineNo ? ' checked' : ''}><span>行番号（5行ごと）</span></label><label class="check"><input type="checkbox" data-flag="notes"${set.notes ? ' checked' : ''}><span>本文の下に（注）</span></label></section>
    <section><h3>プリント番号</h3><form class="seed" data-form="seed"><input name="seed" inputmode="numeric" value="${st.seed}" aria-label="プリント番号"><button class="btn small">この番号で作る</button></form><p class="tip">長文・設定・番号が同じなら、同じ問題になります。</p></section></div>
    <div class="side-foot">${p ? `<p><b class="en">${esc(p.title)}</b><span>全${pagesCount()}ページ（問題${pagesCount('q')}・解答など${pagesCount('a')}）</span></p>` : '<p><span>長文を選ぶと印刷できます。</span></p>'}
      ${st.tab === 'pick' ? `<button type="button" class="btn primary big" data-tab="paper"${p ? '' : ' disabled'}>プリントを確認する</button>` : ''}
      <button type="button" class="btn ${st.tab === 'paper' ? 'primary ' : ''}big" data-print=""${pagesCount() ? '' : ' disabled'}>すべて印刷する</button>
      <div class="two"><button type="button" class="btn small" data-print="q"${pagesCount('q') ? '' : ' disabled'}>問題だけ</button><button type="button" class="btn small" data-print="a"${pagesCount('a') ? '' : ' disabled'}>解答・訳だけ</button></div></div>`;
}
const update = () => { store.set('settings', set); refill(); layout(); draw(); };

// ---- 印刷 ----
function preparePrint(group = '') {
  const box = $('#print-root');
  box.className = `paper-${set.paper} size-${set.size}`;
  box.replaceChildren(...st.pages.filter((p) => !group || p.dataset.group === group).map((p) => p.cloneNode(true)));
  let css = $('#page-size');
  if (!css) { css = document.createElement('style'); css.id = 'page-size'; document.head.append(css); }
  css.textContent = `@page{size:${paperSize(set.paper).map((x) => `${x}mm`).join(' ')};margin:0}`;
}
let printing = false;
function print(group) {
  preparePrint(group);
  const title = document.title, p = st.passage;
  document.title = `${p.title}_${{ q: '問題', a: '解答' }[group] ?? 'プリント'}_${st.seed}`.replace(/[\\/:*?"<>|]/g, '');
  printing = true;
  const entry = { pid: p.id, title: p.title, seed: st.seed, picks: st.picks, gpicks: st.gpicks, set: structuredClone(set), at: new Date().toLocaleString('ja-JP', { dateStyle: 'medium', timeStyle: 'short' }) };
  const same = (h) => h.pid === entry.pid && h.seed === entry.seed && JSON.stringify([h.picks, h.gpicks]) === JSON.stringify([entry.picks, entry.gpicks]);
  history = [entry, ...history.filter((h) => !same(h))].slice(0, 100);
  store.set('history', history);
  window.print();
  printing = false;
  document.title = title;
  draw();
}
addEventListener('beforeprint', () => { if (!printing) preparePrint(); });   // ⌘P で印刷したとき

// ---- 操作 ----
root.addEventListener('click', (ev) => {
  const el = ev.target.closest('button');
  if (!el) return;
  const d = el.dataset;
  if (d.view) { st.view = d.view; st.tab = 'pick'; st.draft = null; draw(); }
  else if (d.tab) { st.tab = d.tab; draw(); }
  else if (d.grade) { st.grade = Number(d.grade); draw(); }
  else if (d.choose) { if (!selected(d.choose)) choose(d.choose); draw(); }
  else if (d.edit) { st.draft = structuredClone(customs.find((c) => c.id === d.edit)); draw(); }
  else if (d.delete) removeCustom(d.delete);
  else if (d.reopen) reopen(history[d.reopen]);
  else if (d.forget) { history.splice(Number(d.forget), 1); store.set('history', history); draw(); }
  else if (d.preset) { set.counts = { ...PRESETS.find((p) => p.id === d.preset).counts }; update(); }
  else if (d.set) { set[d.set] = d.value; update(); }
  else if (d.step) {
    const by = Number(d.by);
    if (d.step === 'vocabCount') set.vocabCount = Math.min(40, Math.max(4, set.vocabCount + by * 2));
    else if (d.step === 'grammarCount') set.grammarCount = Math.min(20, Math.max(1, set.grammarCount + by));
    else set.counts[d.step] = Math.min(MAX_COUNT[d.step], Math.max(0, set.counts[d.step] + by));
    update();
    $(`[data-step="${d.step}"][data-by="${d.by}"]`)?.focus();
  }
  else if ('print' in d) print(d.print);
  else if (d.act) questionAction(d.act, el.closest('.q-tools').dataset);
  else if (d.do === 'reseed') { st.seed = newSeed(); st.picks = {}; st.gpicks = []; refill(); layout(); draw(); toast('新しい番号で作り直しました'); }
  else if (d.do === 'new') { st.draft = blankDraft(); draw(); }
  else if (d.do === 'cancel') { st.draft = null; draw(); }
  else if (d.do === 'export') exportCustoms();
});
function questionAction(act, { kind, key }) {
  if (kind === 'g') {
    if (act === 'swap') { const next = swapGrammar(grammar, st.gpicks, key, st.seed, st.seen); if (!next) return toast('替えられる問題がありません'); st.gpicks = next; next.forEach((k) => st.seen.add(k)); }
    else { if (set.grammarCount <= 1) return toast('すべて外すときは、右の「文法の準備」のチェックを外してください'); st.gpicks = st.gpicks.filter((k) => k !== key); set.grammarCount = st.gpicks.length; }
  } else if (act === 'swap') {
    const next = swapPick(st.passage, st.picks, kind, key, st.seed, st.seen);
    if (!next) return toast('この長文には、替えられる問題がもうありません');
    st.picks = next;
    next[kind].forEach((k) => st.seen.add(k));
  } else { st.picks = { ...st.picks, [kind]: st.picks[kind].filter((k) => k !== key) }; set.counts[kind] = st.picks[kind].length; }
  store.set('settings', set);
  layout();
  draw();
}
root.addEventListener('change', (ev) => {
  const { target: t } = ev, d = t.dataset;
  if ('jump' in d) document.getElementById(`unit-${t.value}`)?.scrollIntoView();
  else if (d.section) { set.sections[d.section] = t.checked; update(); }
  else if (d.flag) { set[d.flag] = t.checked; update(); }
  else if (d.word || d.mean) {
    const e = (edits[st.passage.id] ??= { off: [], ja: {} });
    if (d.word) e.off = t.checked ? e.off.filter((x) => x !== d.word) : [...new Set([...e.off, d.word])];
    else if (t.value.trim()) e.ja[d.mean] = t.value.trim(); else delete e.ja[d.mean];
    store.set('word-edits', edits);
    st.wordsOpen = true;
    layout();
    draw();
  } else if (d.do === 'import') importCustoms(t.files[0]);
});
root.addEventListener('toggle', (ev) => { if (ev.target.matches('.words-edit')) st.wordsOpen = ev.target.open; }, true);
root.addEventListener('submit', (ev) => {
  ev.preventDefault();
  const f = new FormData(ev.target);
  if (ev.target.dataset.form === 'seed') {
    const n = Number(String(f.get('seed')).normalize('NFKC'));
    if (!Number.isInteger(n) || n < 1 || n > 999999) return toast('番号は1〜999999の数字で入れてください');
    Object.assign(st, { seed: n, picks: {}, gpicks: [] });
    refill(); layout(); draw();
    return;
  }
  const en = String(f.get('en')).trim();
  if (!/[A-Za-z]{2}/.test(en)) return toast('英文を入れてください');
  const c = { id: st.draft.id || `my-${Date.now().toString(36)}`, title: String(f.get('title')).trim(), grade: Number(f.get('grade')), en, ja: String(f.get('ja')).trim(), questions: String(f.get('questions')), units: f.getAll('units') };
  customs = customs.some((x) => x.id === c.id) ? customs.map((x) => (x.id === c.id ? c : x)) : [c, ...customs];
  if (!store.set('customs', customs)) return;
  st.draft = null;
  choose(c.id);
  st.tab = 'paper';
  draw();
});
function removeCustom(id) {
  const c = customs.find((x) => x.id === id);
  if (!confirm(`「${c.title || '（無題）'}」を削除しますか。元に戻せません。`)) return;
  customs = customs.filter((x) => x.id !== id);
  store.set('customs', customs);
  if (selected(id)) { st.passage = null; layout(); }
  draw();
}
function reopen(h) {
  if (!load(h.pid)) return toast('この英文は削除されています');
  Object.assign(set, structuredClone(h.set));
  store.set('settings', set);
  choose(h.pid, { seed: h.seed, picks: h.picks, gpicks: h.gpicks });
  st.tab = 'paper';
  draw();
}
function exportCustoms() {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify({ app: 'choubun', version: 1, passages: customs }, null, 1)], { type: 'application/json' }));
  a.download = '長文プリント_手持ちの英文.json';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
async function importCustoms(file) {
  try {
    const { passages } = JSON.parse(await file.text());
    const ok = passages.filter((c) => typeof c?.en === 'string' && c.en.trim()).map((c, i) => ({
      id: /^my-[\w-]+$/.test(c.id) ? c.id : `my-${Date.now().toString(36)}-${i}`, title: String(c.title ?? ''), grade: [1, 2, 3].includes(c.grade) ? c.grade : 2,
      en: c.en, ja: String(c.ja ?? ''), questions: String(c.questions ?? ''), units: Array.isArray(c.units) ? c.units.filter(unit) : [] }));
    if (!ok.length) throw new Error('empty');
    const fresh = ok.filter((c) => !customs.some((x) => x.id === c.id));
    customs = [...fresh, ...customs];
    store.set('customs', customs);
    draw();
    toast(`${fresh.length}件を読み込みました${ok.length > fresh.length ? `（すでにある${ok.length - fresh.length}件はそのまま）` : ''}`);
  } catch { toast('読み込めませんでした。このアプリで書き出したファイルを選んでください'); }
}
let resize;
addEventListener('resize', () => { clearTimeout(resize); resize = setTimeout(() => { if (st.tab === 'paper' && st.passage && !printing) { $('.pages').replaceChildren(); mountPages(); } }, 150); });

try {
  const get = async (f) => { const r = await fetch(f); if (!r.ok) throw new Error(f); return r.json(); };
  const [w, g] = await Promise.all([get('data/words.json'), get('data/grammar.json')]);
  vocab = createVocab(w);
  grammar = g;
  draw();
} catch (error) {
  console.error(error);
  root.innerHTML = '<p class="loading">データを読み込めませんでした。ページを開き直してください（このMacのファイルを使うときは「起動する.command」から）。</p>';
}
