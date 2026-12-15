// 設定（端末内に保存。保存できない環境ではその場かぎり）
const KEY = 'legend-road.settings.v1';
const DEFAULTS = { quality: 'auto', volume: 70, muted: false, control: 'standard', slow: 'normal', matchMin: 3, difficulty: 'normal', installHintClosed: false };
// matchMin：前半・後半それぞれの分（仕様書：90分を前後半 各3分に。2〜5分）。difficulty：相手の反応の速さと寄せの強さ（能力値は変えない）

let data = { ...DEFAULTS };
try { data = { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { /* 保存できない環境 */ }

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
