// 練習ミニゲーム共通の乱数・能力計算・評価（three.js・DOM を使わない）

export function makeRng(seed = 12345) {
  let x = (seed >>> 0) || 1;
  const next = () => {
    x = (x + 0x6d2b79f5) >>> 0;
    let t = Math.imul(x ^ (x >>> 15), 1 | x);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  next.range = (a, b) => a + (b - a) * next();
  next.int = (a, b) => a + Math.floor(next() * (b - a + 1));
  next.normal = () => {
    const u = Math.max(1e-7, next()), v = next();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  };
  return next;
}

export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, t) => a + (b - a) * t;
export const dist2 = (ax, az, bx, bz) => Math.hypot(bx - ax, bz - az);

// 能力値（コンディション 1〜5 は 1段あたり ±2 の小さな効き）
export function effAttr(me, key, fallback = 65) {
  const base = me?.attrs?.[key] ?? fallback;
  const cond = clamp(me?.cond ?? 3, 1, 5);
  return clamp(base + (cond - 3) * 2, 10, 99);
}

// 0〜1 に正規化（55→0.375, 80→0.79 付近で素直に効く）
export const attr01 = (v) => clamp((v - 35) / 60, 0, 1);

export function gradeOf(score) {
  if (score >= 85) return { g: 'S', cls: 'gold', note: 'キレ抜群の出来！' };
  if (score >= 70) return { g: 'A', cls: 'lime', note: 'いい手ごたえ。' };
  if (score >= 50) return { g: 'B', cls: '', note: 'まずまずの仕上がり。' };
  if (score >= 30) return { g: 'C', cls: 'sub', note: 'もう一歩つめたい。' };
  return { g: 'D', cls: 'sub', note: '次はねらいを定めて。' };
}
