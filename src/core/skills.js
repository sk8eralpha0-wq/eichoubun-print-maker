// 読解スキル。設問1つに1つ付ける。下の表にないものは、聞き方（なぜ・Why など）で決め、残りは「情報を見つける」。
export const SKILLS = [
  { id: 'info', label: '情報を見つける', note: 'いつ・だれが・何を など、書いてあることを見つける' },
  { id: 'ref', label: '指示語', note: 'it・they・you などが指すものをつかむ' },
  { id: 'order', label: '順序・変化', note: '出来事の順番や、前とあとのちがいを追う' },
  { id: 'why', label: '理由・因果', note: 'なぜそうしたか、その結果どうなったかをつかむ' },
  { id: 'infer', label: '推論', note: '書いてあることを手がかりに、はっきり書かれていないことを考える' },
  { id: 'gist', label: '言いたいこと', note: '筆者の考えや、たとえ・言葉の意味をつかむ' },
  { id: 'form', label: '語い・文法・和訳', note: '語形・空所・並べかえ・和訳' },
];
export const CONTENT = ['tf', 'mc', 'qa', 'desc'];
// 長文の番号: 設問（t=○×、m=選択式、q=英語で答える、d=日本語で説明。番号は0から）
const TABLE = {
  order: `g1-u02-2:m0 g1-u04-1:d0 g1-u05-2:d0 g1-u11-2:d0,t1 g1-u14-3:m0,q0 g2-u01-4:m1 g2-u03-2:d0 g2-u04-1:t1 g2-u04-3:t0 g2-u04-4:t3 g2-u09-3:t1 g2-u14-4:t2
    g3-u02-1:m0 g3-u02-3:t1 g3-u03-1:t1 g3-u03-2:t1,q0 g3-u04-1:q1 g3-u04-3:m1 g3-u04-4:t1,q0 g3-u05-1:t0 g3-u05-4:m0 g1-cat:t4 g1-sports:d1 g2-library:d1 g3-clock:m2,t1,t3`,
  why: 'g1-u06-4:d0 g1-u14-3:t0 g1-u14-4:d0 g2-u01-1:d0 g2-u06-2:d0 g2-u09-1:d0,t3 g2-u10-4:t2 g3-u03-1:d0 g3-u06-1:d0',
  infer: 'g1-u04-2:d0 g1-u12-3:d0 g1-u16-2:m1,d0 g1-u17-4:d0 g2-u14-4:d0 g3-u07-3:d0',
  gist: `g1-u05-4:m1 g1-u09-4:d0 g1-u11-3:d0 g1-u14-1:d0 g1-u17-3:d0 g2-u02-1:m1 g2-u02-3:d0 g2-u04-4:d0 g2-u05-3:d0 g2-u06-4:d0 g2-u08-3:d0 g2-u09-2:d0 g2-u11-2:d0 g2-u11-3:d0
    g2-u11-4:d0 g2-u12-3:m1,d0 g2-u13-1:d0 g2-u13-3:d0 g2-u14-3:d0 g3-u01-1:d0 g3-u01-3:d0 g3-u02-2:d0 g3-u03-1:t3 g3-u04-1:d0 g3-u05-3:d0 g3-u05-4:d0 g3-u06-2:d0 g3-u06-3:d0
    g3-u09-3:d0 g2-class-survey:d1,t3 g3-clock:d2 g3-foodloss:m2 g3-words:m2,t5 g3-robot:m2`,
};
const LONG = { t: 'tf', m: 'mc', q: 'qa', d: 'desc' };
export const TAGS = new Map(Object.entries(TABLE).flatMap(([skill, text]) => text.trim().split(/\s+/).flatMap((x) => {
  const [id, list] = x.split(':');
  return list.split(',').map((k) => [`${id}|${LONG[k[0]]}:${k.slice(1)}`, skill]);
})));

export function skillOf(passage, cand) {
  if (cand.type === 'r') return 'ref';
  if (!CONTENT.includes(cand.type)) return 'form';
  const tag = TAGS.get(`${passage.id}|${cand.key}`);
  if (tag) return tag;
  if (/考えられますか/.test(cand.q)) return 'infer';
  return cand.type !== 'tf' && /なぜ|何のため|^Why\b/.test(cand.q) ? 'why' : 'info';
}
/** その長文に、そのスキルの設問がいくつあるか。 */
export const skillCount = (passage, skill) => Object.values(passage.pool).flat().filter((c) => skillOf(passage, c) === skill).length;
/** プリントの設問をスキルごとにまとめる → [{ label, items: ['問6(1)', …] }] */
export function skillRows(passage, groups) {
  const all = groups.flatMap((g) => g.items.map((i) => ({ skill: skillOf(passage, i), no: g.no, mark: i.mark })));
  return SKILLS.map((s) => {
    const mine = all.filter((x) => x.skill === s.id), nos = [...new Set(mine.map((x) => x.no))];
    return { label: s.label, count: mine.length, items: nos.map((no) => { const l = mine.filter((x) => x.no === no); return `問${no}${l.length === groups.find((g) => g.no === no).items.length ? '' : l.map((x) => x.mark).join('')}`; }) };
  }).filter((r) => r.count);
}
