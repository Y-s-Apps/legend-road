// 設定（端末内に保存。保存できない環境ではその場かぎり）
const KEY = 'legend-road.settings.v1';
const DEFAULTS = { quality: 'auto', volume: 70, muted: false, control: 'standard', slow: 'normal', matchMin: 4, difficulty: 'normal', installHintClosed: false, awayVoice: 'b' };
// awayVoice：アウェイ席の観客の声の案（'a'＝YleArkisto・'b'＝ミラントア）。ゆうてぃーが耳で決めるまでの聞き比べ用。画面には出さない（tests/dev/crowd_rec.py が切りかえて録る）
// matchMin：前半・後半それぞれの分（2〜5分。既定は4分：2026-12-16 ゆうてぃー。3分だとシュートが1チーム7本ほどで少ない）。difficulty：相手の反応の速さと寄せの強さ（能力値は変えない）

let data = { ...DEFAULTS };
try {
  const saved = JSON.parse(localStorage.getItem(KEY) || '{}');
  // 版2：試合時間の既定を3分から4分へ。まだ3D の試合で使っていないので、3分のままの人も4分にそろえる
  if ((saved.ver ?? 1) < 2 && saved.matchMin === 3) saved.matchMin = 4;
  data = { ...DEFAULTS, ...saved, ver: 2 };
} catch { /* 保存できない環境 */ }

const listeners = new Set();
export const settings = {
  get: (k) => data[k],
  set(k, v) {
    data[k] = v;
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { /* 保存できない環境 */ }
    listeners.forEach((fn) => fn(k, v));
  },
  onChange: (fn) => listeners.add(fn),
};
