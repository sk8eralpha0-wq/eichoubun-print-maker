// B4（横）1枚に、プリントを2枚ずつ並べる計算と、それを1つの PDF にまとめる処理。画面には触らない。
export const B4 = [364, 257];

/** 2枚ずつの組にする。問題と解答は同じ紙にのせない（問題だけ先に配れるように）。 */
export function pairs(pages, groupOf = (p) => p.dataset.group) {
  const out = [];
  for (const p of pages) {
    const last = out.at(-1);
    if (last?.length === 1 && groupOf(last[0]) === groupOf(p)) last.push(p); else out.push([p]);
  }
  return out;
}

/** 用紙（mm）を B4 の半分に収める縮小率。A4 は約87%、B5 はそのまま。 */
export const b4Scale = ([w, h]) => Math.min(1, B4[0] / 2 / w, B4[1] / h);

/** sheets: [[左の画像, 右の画像?]]、画像は { w, h, filter, data }（白黒8ビット。JPEG は space も付ける）→ PDF のバイト列 */
export function b4Pdf(sheets) {
  const enc = new TextEncoder(), parts = [], at = [], pt = (mm) => (mm * 72 / 25.4).toFixed(2);
  let size = 0;
  const put = (x) => { const b = typeof x === 'string' ? enc.encode(x) : x; parts.push(b); size += b.length; };
  const obj = (n, dict, data) => { at[n] = size; put(`${n} 0 obj\n`); if (data) { put(`<<${dict}/Length ${data.length}>>\nstream\n`); put(data); put('\nendstream'); } else put(`<<${dict}>>`); put('\nendobj\n'); };
  put('%PDF-1.4\n');
  put(new Uint8Array([37, 226, 227, 207, 211, 10]));   // 中身がバイナリーだと知らせる行
  let next = 3;
  const kids = [];
  for (const sheet of sheets) {
    const page = next, draw = next + 1;
    next += 2;
    const names = sheet.map((im, i) => { obj(next, `/Type/XObject/Subtype/Image/Width ${im.w}/Height ${im.h}/ColorSpace/${im.space ?? 'DeviceGray'}/BitsPerComponent 8/Filter/${im.filter}`, im.data); next += 1; return `/P${i} ${next - 1} 0 R`; });
    obj(draw, '', enc.encode(sheet.map((_, i) => `q ${pt(B4[0] / 2)} 0 0 ${pt(B4[1])} ${pt(i * B4[0] / 2)} 0 cm /P${i} Do Q`).join('\n')));
    obj(page, `/Type/Page/Parent 2 0 R/MediaBox[0 0 ${pt(B4[0])} ${pt(B4[1])}]/Resources<</XObject<<${names.join('')}>>>>/Contents ${draw} 0 R`);
    kids.push(`${page} 0 R`);
  }
  obj(1, '/Type/Catalog/Pages 2 0 R');
  obj(2, `/Type/Pages/Count ${kids.length}/Kids[${kids.join(' ')}]`);
  const start = size;
  put(`xref\n0 ${next}\n0000000000 65535 f \n${Array.from({ length: next - 1 }, (_, i) => `${String(at[i + 1]).padStart(10, '0')} 00000 n \n`).join('')}trailer\n<</Size ${next}/Root 1 0 R>>\nstartxref\n${start}\n%%EOF\n`);
  const out = new Uint8Array(size);
  let pos = 0;
  for (const b of parts) { out.set(b, pos); pos += b.length; }
  return out;
}
