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
const GK_KITS = [
  { shirt: '#e3c21a', trim: '#1a1a1e', shorts: '#1a1a1e', socks: '#e3c21a', sockTrim: '#1a1a1e', ink: '#1a1a1e', gk: 1 },
  { shirt: '#2e7d32', trim: '#0f2a12', shorts: '#2e7d32', socks: '#2e7d32', ink: '#f4f6fa', gk: 1 },
  { shirt: '#ff7a1a', trim: '#1a1a1e', shorts: '#1a1a1e', socks: '#ff7a1a', ink: '#1a1a1e', gk: 1 },
  { shirt: '#7b2cbf', trim: '#f4f6fa', shorts: '#7b2cbf', socks: '#7b2cbf', ink: '#f4f6fa', gk: 1 },
];
// 2チームのユニフォームを、ぶつからないように選ぶ
export function teamKits(c0, c1) {
  const k0 = kitFor(c0, false); let k1 = kitFor(c1, false);
  if (dist(k0.shirt, k1.shirt) < 0.45) k1 = kitFor(c1, true);
  if (dist(k0.shirt, k1.shirt) < 0.45) k1 = { ...kitFor(c1, true), shirt: '#141821', sleeve: '#141821', shorts: '#141821', socks: '#141821', ink: '#f4f6fa' };
  const used = [k0.shirt, k1.shirt], gks = [];
  for (const g of GK_KITS) { if (used.every((u) => dist(u, g.shirt) > 0.45) && gks.every((x) => dist(x.shirt, g.shirt) > 0.45)) gks.push(g); if (gks.length === 2) break; }
  while (gks.length < 2) gks.push(GK_KITS[gks.length]);
  return [{ field: k0, gk: gks[0] }, { field: k1, gk: gks[1] }];
}

