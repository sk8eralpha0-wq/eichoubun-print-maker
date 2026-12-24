// ブロックの高さを測って、用紙1枚ずつに分ける。画面のプレビューと印刷は同じものを使う。
const SIZE = { A4: [210, 297], B5: [182, 257] };
export const paperSize = (paper) => SIZE[paper];

/** sections: [{ kind, title, sub, score, name, blocks, group }] → 用紙の要素の配列 */
export function paginate(host, sections, { paper, size, footer, space: wish = 'normal' }) {
  host.className = `measure paper-${paper} size-${size}`;
  const all = [];
  let space = wish;
  const lay = (sec, tight, mini = false) => {
    const pages = [];
    let page, body, count = 0;
    const open = () => {
      page = document.createElement('section');
      page.className = `sheet sheet-${sec.kind}${tight ? ' tight' : ''}${mini ? ' mini' : ''}${space === 'normal' ? '' : ` ${space}`}`;
      page.dataset.group = sec.group;
      page.innerHTML = `<header class="sheet-head${count ? ' small' : ''}"><div><small>${sec.sub}</small><h2>${sec.title}</h2></div>${sec.name && !count ? `<dl><div><dt>日付</dt><dd>　　月　　日</dd></div><div class="nm"><dt>名前</dt><dd></dd></div>${sec.score ? `<div><dt>得点</dt><dd class="sc">／${sec.score}</dd></div>` : ''}</dl>` : ''}</header><div class="sheet-body"></div><footer class="sheet-foot"><span>${footer}</span><span class="pg"></span></footer>`;
      host.append(page);
      body = page.querySelector('.sheet-body');
      pages.push(page);
      count += 1;
    };
    // 下の端ぎりぎりだと解答らんの線が切れるので、少し余裕をみる
    const full = () => body.scrollHeight > body.clientHeight + 1 || (body.lastElementChild?.getBoundingClientRect().bottom ?? 0) > body.getBoundingClientRect().bottom - 3;
    const add = (html) => { body.insertAdjacentHTML('beforeend', html); return body.lastElementChild; };
    open();
    for (let i = 0; i < sec.blocks.length; i += 1) {
      const b = sec.blocks[i];
      let el = add(b.html);
      if (!full()) {
        // 見出しだけがページの下に残らないようにする
        if (b.keep && sec.blocks[i + 1]) { const probe = add(sec.blocks[i + 1].html); const over = full(); probe.remove(); if (over && body.children.length > 1) { el.remove(); open(); add(b.html); } }
        continue;
      }
      el.remove();
      if (!b.split) { if (body.children.length) open(); add(b.html); continue; }
      // 長い段落は、入るところまで文ごとに置いて、残りを次のページへ
      let rest = b.split, cont = false;
      while (rest.length) {
        let n = rest.length;
        for (; n > 0; n -= 1) { el = add(b.make(rest.slice(0, n), cont)); if (!full()) break; el.remove(); }
        if (n === 0) { if (body.children.length) { open(); continue; } n = 1; add(b.make(rest.slice(0, 1), cont)); }
        rest = rest.slice(n);
        cont = true;
        if (rest.length) open();
      }
    }
    return pages;
  };
  for (const sec of sections) {
    space = wish === 'write' && sec.kind !== 'reading' ? 'normal' : wish;   // 書き込みで広げるのは長文読解だけ
    let pages = lay(sec, space === 'save');
    // 最後の紙に少しだけあふれるときは、行間（省紙では文字も）をつめて1枚減らせるか試す
    if (space !== 'write' && pages.length > 1) {
      const small = lay(sec, true, space === 'save'), drop = small.length < pages.length ? pages : small;
      drop.forEach((x) => x.remove());
      if (drop === pages) pages = small;
    }
    all.push(...pages);
  }
  return all;
}

/** 本文の行番号（5行ごと）。 */
export function numberLines(pages) {
  let line = 0;
  for (const p of pages.flatMap((s) => [...s.querySelectorAll('.sheet-body > .passage:not(.plain)')])) {
    const height = parseFloat(getComputedStyle(p).lineHeight);
    const lines = Math.round(p.clientHeight / height);
    for (let i = 0; i < lines; i += 1) {
      line += 1;
      if (line % 5) continue;
      const tag = document.createElement('span');
      tag.className = 'ln';
      tag.textContent = line;
      tag.style.top = `${i * height}px`;
      tag.style.height = `${height}px`;
      p.append(tag);
    }
  }
}
