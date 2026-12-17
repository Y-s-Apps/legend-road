// 布陣・先発の選び方・チームの形（ボールの位置と攻守で、各選手の立ち位置の目安を決める）
// 立ち位置は「チームの向き」で考える：自分たちは −z へ攻め、自分のゴールは +z（z = +52.5）。チーム1 は x・z を反転して使う
import { HX, HZ, TUNE } from './const.js';

// 役割：g＝グループ（GK CB SB CM AM WG CF）、x＝ふだんの左右、d＝守るときの深さ（0＝最終ライン、1＝最前線）、da＝攻めるときの深さ、
// w＝攻めるときの幅の倍率、run＝裏へ走る、ov＝外を上がる（サイドバック）
const R = (k, g, x, d, da, w = 1.12, flags = {}) => ({ k, g, x, d, da, w, ...flags });
export const FORMATIONS = {
  '4-4-2': [R('GK', 'GK', 0, 0, 0), R('LB', 'SB', -21, 0, 0.42, 1.15, { ov: 1 }), R('LCB', 'CB', -7.5, 0, 0), R('RCB', 'CB', 7.5, 0, 0), R('RB', 'SB', 21, 0, 0.42, 1.15, { ov: 1 }),
    R('LM', 'WG', -21, 0.46, 0.78, 1.2), R('LCM', 'CM', -7, 0.42, 0.5), R('RCM', 'CM', 7, 0.42, 0.55), R('RM', 'WG', 21, 0.46, 0.78, 1.2),
    R('LF', 'CF', -6, 0.95, 1, 1.1, { run: 1 }), R('RF', 'CF', 6, 0.95, 1, 1.1, { run: 1 })],
  '4-2-3-1': [R('GK', 'GK', 0, 0, 0), R('LB', 'SB', -21, 0, 0.42, 1.15, { ov: 1 }), R('LCB', 'CB', -7.5, 0, 0), R('RCB', 'CB', 7.5, 0, 0), R('RB', 'SB', 21, 0, 0.42, 1.15, { ov: 1 }),
    R('LDM', 'CM', -6.5, 0.3, 0.35), R('RDM', 'CM', 6.5, 0.32, 0.42), R('LW', 'WG', -21, 0.6, 0.88, 1.2, { run: 1 }), R('AM', 'AM', 0, 0.62, 0.78), R('RW', 'WG', 21, 0.6, 0.88, 1.2, { run: 1 }),
    R('CF', 'CF', 0, 0.95, 1, 1, { run: 1 })],
  '4-3-3': [R('GK', 'GK', 0, 0, 0), R('LB', 'SB', -21, 0, 0.42, 1.15, { ov: 1 }), R('LCB', 'CB', -7.5, 0, 0), R('RCB', 'CB', 7.5, 0, 0), R('RB', 'SB', 21, 0, 0.42, 1.15, { ov: 1 }),
    R('DM', 'CM', 0, 0.28, 0.32), R('LCM', 'CM', -9, 0.46, 0.62), R('RCM', 'CM', 9, 0.46, 0.62), R('LW', 'WG', -22, 0.62, 0.92, 1.2, { run: 1 }), R('CF', 'CF', 0, 0.95, 1, 1, { run: 1 }),
    R('RW', 'WG', 22, 0.62, 0.92, 1.2, { run: 1 })],
  '3-4-2-1': [R('GK', 'GK', 0, 0, 0), R('LCB', 'CB', -11, 0, 0, 1.25), R('CB', 'CB', 0, -0.04, 0), R('RCB', 'CB', 11, 0, 0, 1.25),
    R('LWB', 'SB', -24, 0.08, 0.72, 1.18, { ov: 1 }), R('LCM', 'CM', -6, 0.4, 0.45), R('RCM', 'CM', 6, 0.4, 0.5), R('RWB', 'SB', 24, 0.08, 0.72, 1.18, { ov: 1 }),
    R('LAM', 'AM', -10, 0.7, 0.86, 1.15, { run: 1 }), R('RAM', 'AM', 10, 0.7, 0.86, 1.15, { run: 1 }), R('CF', 'CF', 0, 0.95, 1, 1, { run: 1 })],
};

// データのポジション → グループ。近いグループに入るときの差し引き（キャリアの ALT と同じ考え）
export const GROUP = { GK: 'GK', CB: 'CB', SB: 'SB', DMF: 'CM', CMF: 'CM', OMF: 'AM', SS: 'AM', WG: 'WG', CF: 'CF' };
const ALT = { CB: { SB: -4, CM: -3 }, SB: { WG: -3, CB: -4 }, CM: { AM: -2, CB: -3 }, AM: { CM: -2, WG: -2, CF: -3 }, WG: { AM: -1, SB: -3, CF: -3 }, CF: { AM: -2, WG: -3 } };
const fit = (p, g) => (GROUP[p.pos_detail] === g ? 0 : ALT[GROUP[p.pos_detail]]?.[g] ?? (g === 'GK' || GROUP[p.pos_detail] === 'GK' ? null : -8));

// 先発11人とベンチ7人を選ぶ（試合エンジンのテスト用。キャリアではメンバー発表の結果を渡す）
// score(p)：選手の序列（なければ総合力＋出場の割合）
export function autoLineup(roster, formation, score = (p) => p.ovr + 6 * (p.share ?? 0.5)) {
  const roles = FORMATIONS[formation] || FORMATIONS['4-4-2'], used = new Set(), xi = [];
  // 人の少ないグループから埋める
  const order = roles.map((r, i) => [r, i]).sort((a, b) => roster.filter((p) => GROUP[p.pos_detail] === a[0].g).length - roster.filter((p) => GROUP[p.pos_detail] === b[0].g).length);
  for (const [role, i] of order) {
    let best = null, bv = -1e9;
    for (const p of roster) { if (used.has(p.id)) continue; const f = fit(p, role.g); if (f == null) continue; const v = score(p) + f; if (v > bv) { bv = v; best = p; } }
    if (best) { used.add(best.id); xi[i] = { p: best, role }; }
  }
  const bench = [], gk = roster.filter((p) => !used.has(p.id) && p.pos_detail === 'GK').sort((a, b) => score(b) - score(a))[0];
  if (gk) { bench.push(gk); used.add(gk.id); }
  for (const p of roster.filter((p) => !used.has(p.id) && p.pos_detail !== 'GK').sort((a, b) => score(b) - score(a)).slice(0, 6)) bench.push(p);
  return { xi: xi.filter(Boolean), bench };
}

// ---- チームの形 ----
// att：攻めているか。b：ボール（チームの向き）。off：相手の最終ラインから2人目（オフサイドの線。チームの向きの z）。style：クラブの戦い方
const STYLE = {
  'バランス': { line: 0, width: 1, press: 1, direct: 1 },
  'ハイプレス': { line: -5, width: 1, press: 1.35, direct: 1.1 },
  'ポゼッション': { line: -2, width: 1.06, press: 1.1, direct: 0.8 },
  'カウンター': { line: 5, width: 0.95, press: 0.8, direct: 1.3 },
};
export const styleOf = (s) => STYLE[s] || STYLE['バランス'];

export function shapeTarget(role, att, b, off, st) {
  const clampX = (x) => Math.max(-HX + 2, Math.min(HX - 2, x));
  if (att) {
    // 最前線は相手の最終ラインまで（ボールから 40m 先まで）。最終ラインはボールの 20m ほど後ろ
    const back = Math.max(-6, Math.min(40, 0.62 * b.z + 22 + st.line * 0.5));
    const front = Math.max(off + 0.8, Math.min(back - 30, b.z - 40));
    const z = back - Math.min(0.95, role.da + (role.g === 'SB' ? TUNE.sbUp : 0)) * (back - front);
    return { x: clampX(role.x * role.w * st.width + b.x * 0.22), z: Math.max(off + 0.6, z) };
  }
  const back = Math.max(4, Math.min(45 + TUNE.defLine, 0.58 * b.z + 22 + st.line + TUNE.defLine));
  const len = 27;
  const z = back - role.d * len;
  // ボールがゴールに近い（30m 以内）ほど内へしぼる（ゴール前を固める）
  const nr = 1 - TUNE.narrow * Math.max(0, Math.min(1, (b.z - 18) / 14));
  return { x: clampX(role.x * 0.78 * nr + b.x * 0.42), z };
}

// ゴールキーパーの立ち位置：ボールとゴールの中心を結ぶ線の上（ボールが遠いと前へ）
export function gkTarget(b, gkp = 70) {
  const gx = 0, gz = HZ, dx = b.x - gx, dz = b.z - gz, d = Math.hypot(dx, dz) || 1;
  // 遠いときは前へ（裏のボールに備える）。シュートの届く距離（35m 以内）では ゴールラインから 1〜2.5m
  // 近いシュート（〜20m）では前に出て角度を消す（TUNE.gkOut m まで）
  let k = d > 50 ? 14 : d > 38 ? 2.5 + (d - 38) * 0.9 : Math.max(0.8 + TUNE.gkOut * Math.max(0, Math.min(1, (20 - Math.abs(d - 10)) / 10)), Math.min(2.5, 0.5 + d * 0.06));
  k *= 0.9 + (gkp - 50) * 0.004;
  return { x: Math.max(-4.5, Math.min(4.5, gx + (dx / d) * k * 1.2)), z: gz + (dz / d) * k };
}
