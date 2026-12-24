// 同じプリント番号からは、いつも同じ並びを作る乱数。
export function random(key) {
  let h = 2166136261;
  for (const c of String(key)) h = Math.imul(h ^ c.codePointAt(0), 16777619);
  return () => {
    h = (h + 0x6d2b79f5) | 0;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export function shuffle(list, rnd) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i -= 1) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
/** もとの並びと同じにならないように並べかえる。 */
export function scramble(list, rnd) {
  for (let i = 0; i < 20; i += 1) { const a = shuffle(list, rnd); if (a.join(' ') !== list.join(' ')) return a; }
  return [...list].reverse();
}
