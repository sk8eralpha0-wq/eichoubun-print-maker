// 用紙1枚を、B4 の半分の大きさの白黒画像にする（スマホで PDF を作るため）。
// 画面に組んだ用紙から、文字・線・ぬりの位置を読み取って canvas に描く。行の分かれ目は必ずプレビューと同じになる。
// （用紙の HTML を SVG に入れて描かせる方法は、Safari で position のある要素の位置と大きさがくずれるので使わない）
import { B4, b4Scale } from './core/b4.js';

const DPI = 300, PX = 96 / 25.4;
const clear = (c) => c === 'transparent' || /,\s*0\)$/.test(c);

async function pack(gray, canvas) {
  if (typeof CompressionStream === 'function') {
    const data = await new Response(new Blob([gray]).stream().pipeThrough(new CompressionStream('deflate'))).arrayBuffer();
    return { filter: 'FlateDecode', data: new Uint8Array(data) };
  }
  // 古いブラウザー：JPEG はカラーになるので、色の指定も変える
  const blob = await new Promise((r) => canvas.toBlob(r, 'image/jpeg', 0.9));
  return { filter: 'DCTDecode', space: 'DeviceRGB', data: new Uint8Array(await blob.arrayBuffer()) };
}

/** 要素のぬりと枠線。 */
function drawBox(g, r, s) {
  const rad = parseFloat(s.borderTopLeftRadius) || 0;
  if (!clear(s.backgroundColor)) { g.fillStyle = s.backgroundColor; g.beginPath(); if (rad && g.roundRect) g.roundRect(r.left, r.top, r.width, r.height, rad); else g.rect(r.left, r.top, r.width, r.height); g.fill(); }
  const side = ['Top', 'Right', 'Bottom', 'Left'].map((n) => ({ w: s[`border${n}Style`] === 'none' ? 0 : parseFloat(s[`border${n}Width`]) || 0, color: s[`border${n}Color`], style: s[`border${n}Style`] }));
  if (side.every((x) => !x.w)) return;
  const pen = (x) => { g.strokeStyle = x.color; g.lineWidth = x.w; g.setLineDash(x.style === 'dotted' ? [x.w, x.w * 1.5] : []); g.beginPath(); };
  if (rad && g.roundRect && side.every((x) => x.w === side[0].w)) {
    const h = side[0].w / 2;
    pen(side[0]);
    g.roundRect(r.left + h, r.top + h, r.width - h * 2, r.height - h * 2, Math.max(0, rad - h));
    g.stroke();
  } else side.forEach((x, i) => {
    if (!x.w) return;
    const h = x.w / 2, [x1, y1, x2, y2] = [[r.left, r.top + h, r.right, r.top + h], [r.right - h, r.top, r.right - h, r.bottom], [r.left, r.bottom - h, r.right, r.bottom - h], [r.left + h, r.top, r.left + h, r.bottom]][i];
    pen(x);
    g.moveTo(x1, y1);
    g.lineTo(x2, y2);
    g.stroke();
  });
  g.setLineDash([]);
}
/** 文字の行の箱から、文字をのせる線の高さを出す。 */
function setFont(g, s) {
  g.font = `${s.fontStyle} ${s.fontWeight} ${s.fontSize} ${s.fontFamily}`;
  const m = g.measureText('あ'), up = m.fontBoundingBoxAscent, all = up + m.fontBoundingBoxDescent;
  return (r) => r.top + r.height * (up / all);
}
function drawText(g, node, s) {
  const range = document.createRange(), text = node.data, base = setFont(g, s);
  g.fillStyle = s.color;
  const rects = (from, to) => { range.setStart(node, from); range.setEnd(node, to); return [...range.getClientRects()].filter((r) => r.width > 0); };
  // 空白で区切ったかたまりごとに置く。行をまたぐものは、行の分かれ目で切る
  for (const m of text.matchAll(/[^ \t\r\n]+/g)) {
    const end = m.index + m[0].length;
    let from = m.index;
    while (from < end) {
      const [first, ...more] = rects(from, end);
      if (!first) break;
      let to = end, box = first;
      if (more.some((r) => Math.abs(r.top - first.top) > 2)) {
        to = from + 1;
        while (to < end && rects(to, to + 1).every((r) => Math.abs(r.top - first.top) <= 2)) to += 1;
        [box = first] = rects(from, to);
      }
      g.fillText(text.slice(from, to), box.left, base(box));
      from = to;
    }
  }
}
function draw(g, el) {
  const s = getComputedStyle(el);
  if (s.display === 'none') return;
  if (s.display === 'inline') { if (parseFloat(s.borderBottomWidth) || !clear(s.backgroundColor)) for (const r of el.getClientRects()) drawBox(g, r, s); } else drawBox(g, el.getBoundingClientRect(), s);
  if (s.textDecorationLine.includes('underline')) {
    const base = setFont(g, s), h = parseFloat(s.textDecorationThickness) || 1, gap = parseFloat(s.textUnderlineOffset) || 2;
    g.fillStyle = s.color;
    for (const r of el.getClientRects()) g.fillRect(r.left, base(r) + gap, r.width, h);
  }
  for (const n of el.childNodes) { if (n.nodeType === 3) drawText(g, n, s); else if (n.nodeType === 1) draw(g, n); }
}

/** sheet: 画面の中に組んである用紙（#measure の中）、size: 用紙の大きさ（mm） */
export async function sheetImage(sheet, size) {
  const w = Math.round(B4[0] / 2 / 25.4 * DPI), h = Math.round(B4[1] / 25.4 * DPI), k = b4Scale(size) * DPI / 96;
  const canvas = document.createElement('canvas'), at = sheet.getBoundingClientRect();
  canvas.width = w;
  canvas.height = h;
  const g = canvas.getContext('2d', { willReadFrequently: true });
  if (!at.width || !g) throw new Error('cannot draw');
  g.fillStyle = '#fff';
  g.fillRect(0, 0, w, h);
  g.setTransform(k, 0, 0, k, (w - size[0] * PX * k) / 2 - at.left * k, (h - size[1] * PX * k) / 2 - at.top * k);
  draw(g, sheet);
  const rgba = g.getImageData(0, 0, w, h).data, gray = new Uint8Array(w * h);
  for (let i = 0, j = 0; i < gray.length; i += 1, j += 4) gray[i] = (rgba[j] * 77 + rgba[j + 1] * 150 + rgba[j + 2] * 29) >> 8;
  const out = { w, h, ...(await pack(gray, canvas)) };
  canvas.width = canvas.height = 0;   // スマホのメモリーをすぐ空ける
  return out;
}
