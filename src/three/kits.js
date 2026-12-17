// ユニフォームの色：クラブの2色から作る（エンブレムと実際のデザインは使わない）。試合・試合を見る・練習で共通
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const lum = (h) => { const [r, g, b] = rgb(h); return 0.299 * r + 0.587 * g + 0.114 * b; };
const dist = (a, b) => { const x = rgb(a), y = rgb(b); return Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]); };
const ink = (h) => (lum(h) > 0.6 ? '#141821' : '#f4f6fa');
export function kitFor(colors, away) {
  const [a, b = '#ffffff'] = colors;
  if (!away) return { shirt: a, trim: b, sleeve: a, shorts: dist(a, b) > 0.35 ? b : '#1a1a1e', shortsTrim: a, socks: a, sockTrim: b, ink: dist(a, b) > 0.5 ? b : ink(a) };
  const base = lum(a) > 0.7 ? '#1b2a4a' : '#f4f6fa';
  return { shirt: base, trim: a, sleeve: base, shorts: base, shortsTrim: a, socks: base, sockTrim: a, ink: lum(base) > 0.6 ? (lum(a) > 0.7 ? '#141821' : a) : '#f4f6fa' };
}
// J1 20クラブの実際の配色（デザインではなく色の組み合わせだけ。シャツ・パンツ・ソックス・背番号の文字）。2026-12-17、ゆうてぃー「ユニフォームの配色は本物と合わせよう」
// 1st は各クラブの伝統の配色（例：横浜FM＝青のシャツ・白のパンツ・赤のソックス、文字は白）。2nd は白が多い（広島 26/27 はシルバー）。
// shirt2＋pattern：縦じま（FC東京の青赤、G大阪の青黒）。trim：えり・わきの線
const W = '#f4f6fa';
const away = (ink, trim = ink, o = {}) => ({ shirt: W, trim, shorts: W, socks: W, sockTrim: trim, ink, ...o });
export const CLUB_KITS = {
  kashima:    { home: { shirt: '#a8102b', trim: '#0e1d3f', shorts: '#a8102b', socks: '#a8102b', sockTrim: '#0e1d3f', ink: '#ffffff' }, away: away('#a8102b') },
  mito:       { home: { shirt: '#1c3f94', trim: '#ffffff', shorts: '#1c3f94', socks: '#1c3f94', ink: '#ffffff' }, away: away('#1c3f94') },
  urawa:      { home: { shirt: '#e50012', trim: '#111111', shorts: W, shortsTrim: '#e50012', socks: '#111111', sockTrim: '#e50012', ink: '#ffffff' }, away: away('#e50012', '#111111') },
  chiba:      { home: { shirt: '#ffd800', trim: '#00703c', shorts: '#00703c', shortsTrim: '#ffd800', socks: '#ffd800', sockTrim: '#00703c', ink: '#00703c' }, away: away('#00703c') },
  kashiwa:    { home: { shirt: '#ffe100', trim: '#111111', shorts: '#111111', shortsTrim: '#ffe100', socks: '#ffe100', sockTrim: '#111111', ink: '#111111' }, away: away('#111111', '#ffe100') },
  ftokyo:     { home: { shirt: '#0f3c93', shirt2: '#d7000f', pattern: 'stripes', trim: '#0a1e4a', shorts: '#0a1e4a', shortsTrim: '#d7000f', socks: '#0a1e4a', sockTrim: '#d7000f', ink: '#ffffff' }, away: away('#0a1e4a', '#d7000f') },
  tokyov:     { home: { shirt: '#00874a', trim: '#ffffff', shorts: '#00874a', socks: '#00874a', ink: '#ffffff' }, away: away('#00874a') },
  machida:    { home: { shirt: '#0b2f7a', trim: '#c9a227', shorts: '#0b2f7a', socks: '#0b2f7a', sockTrim: '#c9a227', ink: '#ffffff' }, away: away('#0b2f7a', '#c9a227') },
  kawasakif:  { home: { shirt: '#2b9bd8', trim: '#111111', shorts: '#111111', shortsTrim: '#2b9bd8', socks: '#2b9bd8', sockTrim: '#111111', ink: '#ffffff' }, away: away('#2b9bd8', '#111111') },
  yokohamafm: { home: { shirt: '#0046a0', trim: '#e60012', shorts: W, shortsTrim: '#0046a0', socks: '#e60012', sockTrim: W, ink: '#ffffff' }, away: away('#0046a0', '#e60012') },
  shimizu:    { home: { shirt: '#f39800', trim: '#14284b', shorts: '#f39800', socks: '#f39800', sockTrim: '#14284b', ink: '#ffffff' }, away: away('#f39800', '#14284b') },
  nagoya:     { home: { shirt: '#d7000f', trim: '#f5b800', shorts: '#d7000f', socks: '#d7000f', sockTrim: '#f5b800', ink: '#ffffff' }, away: away('#d7000f', '#f5b800') },
  kyoto:      { home: { shirt: '#4b2a7b', trim: '#ffffff', shorts: '#4b2a7b', socks: '#4b2a7b', ink: '#ffffff' }, away: away('#4b2a7b') },
  gosaka:     { home: { shirt: '#0050a0', shirt2: '#111111', pattern: 'stripes', trim: '#111111', shorts: '#111111', shortsTrim: '#0050a0', socks: '#111111', sockTrim: '#0050a0', ink: '#ffffff' }, away: away('#0050a0', '#111111') },
  cosaka:     { home: { shirt: '#e4007f', trim: '#14284b', shorts: '#14284b', shortsTrim: '#e4007f', socks: '#e4007f', sockTrim: '#14284b', ink: '#ffffff' }, away: away('#e4007f', '#14284b') },
  kobe:       { home: { shirt: '#8b0d2c', trim: '#111111', shorts: '#8b0d2c', socks: '#8b0d2c', sockTrim: '#111111', ink: '#ffffff' }, away: away('#8b0d2c') },
  okayama:    { home: { shirt: '#9b1b30', trim: '#ffffff', shorts: '#9b1b30', socks: '#9b1b30', ink: '#ffffff' }, away: away('#9b1b30') },
  hiroshima:  { home: { shirt: '#5c2d91', trim: '#c9a227', shorts: '#5c2d91', socks: '#5c2d91', ink: '#ffffff' }, away: { shirt: '#b9bec6', trim: '#5c2d91', shorts: '#b9bec6', socks: '#b9bec6', sockTrim: '#5c2d91', ink: '#5c2d91' } },
  fukuoka:    { home: { shirt: '#0a2352', trim: '#b5b5b5', shorts: '#0a2352', socks: '#0a2352', sockTrim: '#b5b5b5', ink: '#ffffff' }, away: away('#0a2352', '#b5b5b5') },
  nagasaki:   { home: { shirt: '#0a56a8', trim: '#f08300', shorts: '#0a56a8', socks: '#0a56a8', sockTrim: '#f08300', ink: '#ffffff' }, away: { ...away('#0a56a8', '#f08300'), shirt: '#efe8d8', shorts: '#efe8d8', socks: '#efe8d8' } },
};
const fill = (k) => ({ sleeve: k.shirt, shortsTrim: k.trim, sockTrim: k.trim, ...k });
// クラブのユニフォーム（team：{ club, colors } か、色の配列）。表にないクラブ（カップ戦の仮名クラブなど）はクラブの2色から作る
export function clubKit(team, isAway) {
  const id = Array.isArray(team) ? null : team?.club ?? team?.id, K = id && CLUB_KITS[id];
  if (K) return fill(isAway ? K.away : K.home);
  return kitFor((Array.isArray(team) ? team : team?.colors) || ['#888888', '#ffffff'], isAway);
}
const GK_KITS = [
  { shirt: '#e3c21a', trim: '#1a1a1e', shorts: '#1a1a1e', socks: '#e3c21a', sockTrim: '#1a1a1e', ink: '#1a1a1e', gk: 1 },
  { shirt: '#2e7d32', trim: '#0f2a12', shorts: '#2e7d32', socks: '#2e7d32', ink: '#f4f6fa', gk: 1 },
  { shirt: '#ff7a1a', trim: '#1a1a1e', shorts: '#1a1a1e', socks: '#ff7a1a', ink: '#1a1a1e', gk: 1 },
  { shirt: '#7b2cbf', trim: '#f4f6fa', shorts: '#7b2cbf', socks: '#7b2cbf', ink: '#f4f6fa', gk: 1 },
];
// 2チームのユニフォームを、ぶつからないように選ぶ。a・b：{ club, colors, home } か色の配列。ホームのチームが 1st、アウェイは色が近ければ 2nd
// （キャリアでは自分のクラブがいつも a なので、home の印でどちらがホームかを見る）
export function teamKits(a, b) {
  const bHome = b && !Array.isArray(b) && b.home && !(a && !Array.isArray(a) && a.home);
  const [H, A] = bHome ? [b, a] : [a, b];
  const k0 = clubKit(H, false); let k1 = clubKit(A, false);
  const clash = (x, y) => dist(x.shirt, y.shirt) < 0.45 || (dist(x.shirt, y.shirt) < 0.6 && dist(x.shorts, y.shorts) < 0.3);
  if (clash(k0, k1)) k1 = clubKit(A, true);
  if (clash(k0, k1)) k1 = { ...k1, shirt: '#141821', shirt2: null, pattern: null, sleeve: '#141821', shorts: '#141821', socks: '#141821', ink: '#f4f6fa' };
  const used = [k0.shirt, k1.shirt, k0.shirt2, k1.shirt2].filter(Boolean), gks = [];
  for (const g of GK_KITS) { if (used.every((u) => dist(u, g.shirt) > 0.45) && gks.every((x) => dist(x.shirt, g.shirt) > 0.45)) gks.push(g); if (gks.length === 2) break; }
  while (gks.length < 2) gks.push(GK_KITS[gks.length]);
  const out = [{ field: k0, gk: gks[0] }, { field: k1, gk: gks[1] }];
  return bHome ? [out[1], out[0]] : out;
}

