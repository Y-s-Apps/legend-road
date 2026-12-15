// 能力値：項目、ポジションの型、総合力（ポジションごとの重みつき平均）、成長に必要なポイント
// 型（総合力からの差）は scripts/build_data.py の T と同じ。選手データの能力はこの型から作ってあるので、
// 総合力は「型を引いた能力」の重みつき平均で戻せる（型どおりの選手なら、元の総合力とぴったり同じ）
import { clamp } from './rng.js';

export const FIELD = ['spd', 'acc', 'sta', 'phy', 'jmp', 'drb', 'ctl', 'spa', 'lpa', 'sht', 'pow', 'hed', 'crv', 'def', 'tkl', 'off', 'cmp'];
export const GKA = ['gkr', 'gkc', 'gko', 'gkp', 'gkk'];
export const ALL = [...FIELD, ...GKA];
export const JA = {
  spd: 'スピード', acc: '加速', sta: 'スタミナ', phy: 'フィジカル', jmp: 'ジャンプ', drb: 'ドリブル', ctl: 'ボールコントロール',
  spa: 'ショートパス', lpa: 'ロングパス', sht: 'シュート', pow: 'キック力', hed: 'ヘディング', crv: 'カーブ', def: '守備意識',
  tkl: 'ボール奪取', off: '攻撃センス', cmp: '落ち着き', gkr: 'GK反応', gkc: 'GKキャッチ', gko: 'GK飛び出し', gkp: 'GKポジショニング', gkk: 'GKキック',
};
// 画面でまとめて見せるときの分け方
export const GROUPS = [
  ['体', ['spd', 'acc', 'sta', 'phy', 'jmp']],
  ['技術', ['drb', 'ctl', 'spa', 'lpa', 'crv']],
  ['攻撃', ['sht', 'pow', 'hed', 'off', 'cmp']],
  ['守備', ['def', 'tkl']],
  ['GK', GKA],
];

// 選手作成で選べるポジション（データには SS もある）
export const POSITIONS = [
  { id: 'GK', name: 'ゴールキーパー', line: 'GK' },
  { id: 'CB', name: 'センターバック', line: 'DF' },
  { id: 'SB', name: 'サイドバック', line: 'DF' },
  { id: 'DMF', name: '守備的MF', line: 'MF' },
  { id: 'CMF', name: 'セントラルMF', line: 'MF' },
  { id: 'OMF', name: '攻撃的MF', line: 'MF' },
  { id: 'WG', name: 'ウイング', line: 'FW' },
  { id: 'CF', name: 'センターフォワード', line: 'FW' },
];
export const lineOf = (pos) => (pos === 'GK' ? 'GK' : ['CB', 'SB'].includes(pos) ? 'DF' : ['DMF', 'CMF', 'OMF'].includes(pos) ? 'MF' : 'FW');

const T = {
  CB: { spd: -6, acc: -6, sta: 0, phy: 6, jmp: 6, drb: -14, ctl: -8, spa: -4, lpa: -2, sht: -20, pow: -4, hed: 6, crv: -14, def: 8, tkl: 8, off: -16, cmp: 0 },
  SB: { spd: 4, acc: 4, sta: 6, phy: -2, jmp: -4, drb: -4, ctl: -2, spa: 0, lpa: 0, sht: -14, pow: -4, hed: -6, crv: 0, def: 4, tkl: 4, off: -2, cmp: -2 },
  DMF: { spd: -4, acc: -4, sta: 6, phy: 4, jmp: 0, drb: -6, ctl: 0, spa: 4, lpa: 4, sht: -8, pow: 0, hed: -2, crv: -4, def: 6, tkl: 6, off: -4, cmp: 2 },
  CMF: { spd: -2, acc: 0, sta: 6, phy: 0, jmp: -4, drb: -2, ctl: 2, spa: 6, lpa: 4, sht: -4, pow: 0, hed: -6, crv: 0, def: 0, tkl: 0, off: 2, cmp: 2 },
  OMF: { spd: 2, acc: 4, sta: 0, phy: -6, jmp: -8, drb: 6, ctl: 6, spa: 4, lpa: 0, sht: 0, pow: -2, hed: -10, crv: 4, def: -14, tkl: -12, off: 6, cmp: 0 },
  WG: { spd: 8, acc: 8, sta: 0, phy: -6, jmp: -8, drb: 6, ctl: 2, spa: -2, lpa: -6, sht: 2, pow: 0, hed: -10, crv: 2, def: -18, tkl: -16, off: 6, cmp: -2 },
  SS: { spd: 2, acc: 4, sta: -2, phy: -2, jmp: -4, drb: 4, ctl: 4, spa: 0, lpa: -6, sht: 4, pow: 0, hed: -4, crv: 0, def: -18, tkl: -16, off: 8, cmp: 2 },
  CF: { spd: -2, acc: -2, sta: -4, phy: 6, jmp: 4, drb: -4, ctl: 0, spa: -6, lpa: -10, sht: 6, pow: 6, hed: 6, crv: -6, def: -20, tkl: -18, off: 8, cmp: 4 },
};
// GK：GK の5項目と、ジャンプ・落ち着きだけを見る（ほかの能力は総合力に入れない）
const GKT = { gkr: 3, gkc: 1, gko: -2, gkp: 2, gkk: -6, jmp: -6, cmp: -4 };
const GKW = { gkr: 2, gkc: 1.6, gko: 1.2, gkp: 1.6, gkk: 0.6, jmp: 0.4, cmp: 0.6 };
// フィールド：型で高い項目ほど重く（その位置で大事な能力）
const W = Object.fromEntries(Object.entries(T).map(([p, t]) => [p, Object.fromEntries(FIELD.map((k) => [k, clamp(1 + t[k] / 10, 0.15, 1.9)]))]));

export function overall(attrs, pos) {
  let s = 0, w = 0;
  if (pos === 'GK') { for (const k in GKW) { s += GKW[k] * (attrs[k] - GKT[k]); w += GKW[k]; } }
  else { const t = T[pos] || T.CMF, ww = W[pos] || W.CMF; for (const k of FIELD) { s += ww[k] * (attrs[k] - t[k]); w += ww[k]; } }
  return Math.round(s / w);
}
// 1 上げたとき総合力がどれだけ動くか（成長の画面で「この能力は総合力に効く」を見せる）
export function weightOf(key, pos) {
  if (pos === 'GK') return (GKW[key] || 0) / Object.values(GKW).reduce((a, b) => a + b, 0);
  const ww = W[pos] || W.CMF; return (ww[key] || 0) / FIELD.reduce((a, k) => a + ww[k], 0);
}

// 選手作成：ポジションの型＋身長。base＝総合力の目安（高卒 52、大卒 60）
export function makeAttrs(pos, base, height) {
  const a = {};
  if (pos === 'GK') {
    for (const k of FIELD) a[k] = clamp(base - 28, 20, 70);
    for (const k in GKT) a[k] = base + GKT[k];
    a.jmp += Math.round((height - 186) * 0.5); a.gkr += Math.round((height - 186) * 0.25); a.gkc += Math.round((height - 186) * 0.25);
  } else {
    for (const k of FIELD) a[k] = base + T[pos][k];
    a.hed += Math.round((height - 178) * 0.5); a.jmp += Math.round((height - 178) * 0.5);
    a.spd -= Math.round((height - 178) * 0.25); a.acc -= Math.round((height - 178) * 0.25);
    for (const k of GKA) a[k] = clamp(base - 34, 15, 45);
  }
  for (const k of ALL) a[k] = clamp(a[k], 10, 99);
  return a;
}
// その位置で見せる能力（GK は GK の項目を先に）
export const shownAttrs = (pos) => (pos === 'GK' ? [...GKA, 'jmp', 'cmp', 'lpa', 'spd', 'phy'] : FIELD);

// 成長：1 上げるのに必要なポイント
export const COST = [4, 6, 10, 20, 40];  // 〜59・60台・70台・80台・90台（仕様書は 80台16・90台25。それだと高卒で23歳・総合90になるので重くした）
export const costOf = (v) => COST[v < 60 ? 0 : v < 70 ? 1 : v < 80 ? 2 : v < 90 ? 3 : 4];
// GK の総合力は 7 項目だけで決まり、1 上げたときの伸びがフィールドの約 2.4 倍。そのぶん GK の項目は必要なポイントを 2 倍に
const GK_KEYS = new Set([...GKA, 'jmp', 'cmp']);
export const costFor = (key, v, pos) => costOf(v) * (pos === 'GK' && GK_KEYS.has(key) ? 2 : 1);
// 年齢による成長ポイントの倍率
export const ageMult = (age) => (age <= 23 ? 1.2 : age <= 29 ? 1 : age <= 32 ? 0.8 : age <= 34 ? 0.5 : 0.3);
