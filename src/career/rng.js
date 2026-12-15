// 乱数（シード付き）。キャリアの状態に「いまの位置」を保存するので、セーブから再開しても同じ流れになる
// mulberry32。state() で位置を取り出し、makeRng(位置) で続きから
export function makeRng(seed = Date.now()) {
  let s = seed >>> 0;
  const r = () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  r.state = () => s;
  return r;
}

export const randInt = (r, a, b) => a + Math.floor(r() * (b - a + 1));          // a〜b（両端を含む）
export const chance = (r, p) => r() < p;
export function normal(r) {                                                         // 標準正規分布
  let u = 0; while (u === 0) u = r();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r());
}
export function poisson(r, lam) {
  if (lam <= 0) return 0;
  const L = Math.exp(-lam); let k = 0, p = 1;
  do { k++; p *= r(); } while (p > L);
  return k - 1;
}
export function pick(r, list) { return list[Math.floor(r() * list.length)]; }
// 重みつきで1つ選ぶ（重みがすべて 0 なら null）
export function pickWeighted(r, list, weight) {
  let sum = 0; const w = list.map((x) => { const v = Math.max(0, weight(x)); sum += v; return v; });
  if (sum <= 0) return null;
  let t = r() * sum;
  for (let i = 0; i < list.length; i++) { t -= w[i]; if (t < 0) return list[i]; }
  return list[list.length - 1];
}
export function shuffle(r, list) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
