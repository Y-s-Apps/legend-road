// ボールの物理：重力・空気の抵抗・曲がり（マグヌス）・バウンド・転がり・ポストとバー。ゴールとラインの外も見る
// パスの強さを決める式（グラウンダーは閉じた式、浮き球とシュートは数値で解く）もここ
import { HX, HZ, GOAL_HW, GOAL_H, POST_R, BALL_R, G, SUB, BALLP } from './const.js';

const { drag: KD, curve: KC, spinDecay: SPD, postRest: PREST } = BALLP;
// 芝の状態（天気。engine.js の step が試合ごとに setSurface で入れる）：転がりの抵抗・はねたときの縦の戻り・横の速さの残り
let KR = BALLP.roll, REST = BALLP.rest, SKID = BALLP.skid, surf = null;
export function setSurface(f) {
  if (f === surf) return;
  surf = f; KR = f?.roll ?? BALLP.roll; REST = f?.rest ?? BALLP.rest; SKID = f?.skid ?? BALLP.skid;
  A = KR; SAB = Math.sqrt(A * B); RBA = Math.sqrt(B / A);
}

export function makeBall() {
  return { x: 0, y: BALL_R, z: 0, vx: 0, vy: 0, vz: 0, spin: 0, top: 0, owner: null, last: null, lastTeam: -1, held: false, frozen: false };
}

// 1つの小さな刻み（h 秒）。b は x,y,z,vx,vy,vz,spin を持つもの（予測にも使う）
function integrate(b, h) {
  const sp = Math.hypot(b.vx, b.vy, b.vz), air = b.y > BALL_R + 0.005 || b.vy > 0.05;
  let ax = -KD * sp * b.vx, ay = -KD * sp * b.vy, az = -KD * sp * b.vz;
  if (b.spin) { ax += b.spin * KC * -b.vz; az += b.spin * KC * b.vx; }   // 進む向きの右へ曲がる（spin>0）
  if (b.top && air) ay -= b.top * KC * Math.hypot(b.vx, b.vz);           // 縦の回転（top>0＝順回転）：下へ曲がって落ちる（FK の壁を越えて落ちるボール）
  if (air) ay -= G;
  b.vx += ax * h; b.vy += ay * h; b.vz += az * h;
  b.x += b.vx * h; b.y += b.vy * h; b.z += b.vz * h;
  b.spin *= 1 - SPD * h * (air ? 1 : 6);
  if (b.top) b.top *= 1 - SPD * h;
  if (b.y <= BALL_R) {
    b.y = BALL_R;
    if (b.vy < -0.9) { b.vy = -b.vy * REST; b.vx *= SKID; b.vz *= SKID; b.spin *= 0.6; b.top = 0; }
    else b.vy = 0;
  }
  if (b.y <= BALL_R + 0.001 && b.vy === 0) {           // 転がり
    const hs = Math.hypot(b.vx, b.vz);
    if (hs > 0) { const k = Math.max(0, hs - KR * h) / hs; b.vx *= k; b.vz *= k; }
  }
}

// ポスト（縦の円柱）とバー（横の円柱）。ぶつかったら true
const PZ = HZ - POST_R;
function hitFrame(b) {
  let hit = false;
  for (const sz of [-1, 1]) {
    if (Math.abs(b.z - sz * PZ) > 0.5) continue;
    for (const sx of [-1, 1]) {
      if (b.y > GOAL_H + 2 * POST_R + BALL_R) continue;
      const cx = sx * (GOAL_HW + POST_R), cz = sz * PZ, dx = b.x - cx, dz = b.z - cz, d = Math.hypot(dx, dz), m = BALL_R + POST_R;
      if (d < m && d > 1e-6) { const nx = dx / d, nz = dz / d, vn = b.vx * nx + b.vz * nz; b.x = cx + nx * m; b.z = cz + nz * m; if (vn < 0) { b.vx -= (1 + PREST) * vn * nx; b.vz -= (1 + PREST) * vn * nz; } hit = true; }
    }
    if (Math.abs(b.x) <= GOAL_HW + 2 * POST_R) {
      const cy = GOAL_H + POST_R, cz = sz * PZ, dy = b.y - cy, dz = b.z - cz, d = Math.hypot(dy, dz), m = BALL_R + POST_R;
      if (d < m && d > 1e-6) { const ny = dy / d, nz = dz / d, vn = b.vy * ny + b.vz * nz; b.y = cy + ny * m; b.z = cz + nz * m; if (vn < 0) { b.vy -= (1 + PREST) * vn * ny; b.vz -= (1 + PREST) * vn * nz; } hit = true; }
    }
  }
  return hit;
}

// 1コマぶん動かす。戻り値：null か { type:'goal', side: 1（+z のゴール＝チーム1 の守るゴール）| -1 } / { type:'out', line:'side'|'end', x, z } / { type:'post' }
export function stepBall(b, dt) {
  if (b.frozen) return null;
  let ev = null;
  const h = dt / SUB;
  for (let i = 0; i < SUB; i++) {
    integrate(b, h);
    if (hitFrame(b)) ev = ev || { type: 'post' };
    if (Math.abs(b.z) > HZ + BALL_R) {
      const side = Math.sign(b.z);
      if (Math.abs(b.x) < GOAL_HW && b.y < GOAL_H) return { type: 'goal', side };
      return { type: 'out', line: 'end', x: b.x, z: side * HZ, side };
    }
    if (Math.abs(b.x) > HX + BALL_R) return { type: 'out', line: 'side', x: Math.sign(b.x) * HX, z: b.z };
  }
  return ev;
}

// これからの道すじ（選手は考えない）。every 秒ごとに { t, x, y, z, s（横の速さ） }。止まるか外へ出たら終わり
export function predict(b, T = 4, every = 0.05) {
  const q = { x: b.x, y: b.y, z: b.z, vx: b.vx, vy: b.vy, vz: b.vz, spin: b.spin, top: b.top || 0 }, out = [{ t: 0, x: q.x, y: q.y, z: q.z, s: Math.hypot(q.vx, q.vz) }];
  const h = 1 / 60, per = Math.round(every / h);
  for (let i = 1, t = 0; t < T; i++) {
    integrate(q, h); t += h;
    if (i % per === 0) {
      const s = Math.hypot(q.vx, q.vz);
      out.push({ t, x: q.x, y: q.y, z: q.z, s });
      if (s < 0.3 && q.y <= BALL_R + 0.01) break;
      if (Math.abs(q.x) > HX + 1 || Math.abs(q.z) > HZ + 1) break;
    }
  }
  return out;
}

// ---- グラウンダー（転がり：減速 = roll + drag·v²）。閉じた式 ----
const B = KD;
let A = KR, SAB = Math.sqrt(A * B), RBA = Math.sqrt(B / A);
// 距離 d で速さ va になる最初の速さ
export const groundV0 = (d, va) => Math.sqrt(((A + B * va * va) * Math.exp(2 * B * d) - A) / B);
// 最初の速さ v0 で距離 d まで転がったときの速さ（届かないときは 0）
export function groundVAt(v0, d) { const s = ((A + B * v0 * v0) * Math.exp(-2 * B * d) - A) / B; return s > 0 ? Math.sqrt(s) : 0; }
// v0 から va になるまでの時間
export const groundT = (v0, va) => (Math.atan(v0 * RBA) - Math.atan(va * RBA)) / SAB;
// 最初の速さ v0 で止まるまでに転がる距離
export const groundReach = (v0) => Math.log((A + B * v0 * v0) / A) / (2 * B);

// ---- 浮き球：仰角 el（ラジアン）、横の距離 d の地点で高さ hEnd（落ちてくるところ）になる速さを二分法で ----
function flight(v0, el, hEnd, dMax, top = 0) {
  const q = { x: 0, y: BALL_R, z: 0, vx: 0, vy: v0 * Math.sin(el), vz: -v0 * Math.cos(el), spin: 0, top };
  const h = 1 / 60;
  for (let t = 0; t < 6; t += h) {
    const py = q.y, pz = q.z;
    integrate(q, h);
    if (py > hEnd && q.y <= hEnd + 0.001) { const f = Math.min(1, (py - hEnd) / Math.max(1e-6, py - q.y)); return { d: -(pz + (q.z - pz) * f), t: t + h * f }; }
    if (t > 0.05 && q.y <= BALL_R + 0.001 && q.vy <= 0) return { d: 0, t };     // 落ちる高さまで上がらずに地面に着いた：届かない（短い）
    if (-q.z > dMax + 30) break;
  }
  return { d: -q.z, t: 6 };
}
const LOFT = new Map();
// top：縦の回転（負＝逆回転。浮き上がって、遠くまで長く飛ぶ）
export function loftV0(d, el, hEnd = BALL_R, top = 0) {
  const key = `${Math.round(d * 2)}|${el.toFixed(2)}|${hEnd.toFixed(2)}|${top.toFixed(2)}`, c = LOFT.get(key);
  if (c) return c;
  const r = loftSolve(Math.round(d * 2) / 2, el, hEnd, top);
  if (LOFT.size < 20000) LOFT.set(key, r);
  return r;
}
function loftSolve(d, el, hEnd, top) {
  let lo = 3, hi = 45;
  for (let i = 0; i < 22; i++) { const mid = (lo + hi) / 2; if (flight(mid, el, hEnd, d, top).d < d) lo = mid; else hi = mid; }
  const v0 = (lo + hi) / 2;
  return { v0, t: flight(v0, el, hEnd, d, top).t };
}
// 蹴る種類ごとの浮き球（仰角・逆回転・落ちる高さ）：'loft'（浮き球のパス）・'long'（ゴールキック・パント）・'cross'
// 実際の目安：30m の浮き球 20 m/s 前後・最高 4〜5m、50m のロング 26 m/s 前後・最高 10m 前後、60m のゴールキック 28〜30 m/s・最高 13〜16m、クロス 20〜25 m/s・最高 3〜5m
export function loftFor(kind, d, el) {
  const L = LOFTK[kind] || LOFTK.loft, e = el ?? (kind === 'loft' && d > 35 ? L.elFar : L.el);
  return { ...loftV0(d, e, L.hEnd, L.top), el: e, top: L.top };
}
const LOFTK = { loft: { el: 0.46, elFar: 0.54, top: -0.6, hEnd: 0.6 }, long: { el: 0.6, top: -0.8, hEnd: 0.6 }, cross: { el: 0.4, top: -0.3, hEnd: 1.5 } };

// ---- シュートなど：from から速さ v・曲がり spin（縦の回転 top）で、ゴールの面（z = tz）の (tx, ty) を通るように向きを決める ----
// 戻り値 { vx, vy, vz, t }（t は面に着くまでの時間）。届かないときは null
export function aim(from, tx, ty, tz, v, spin = 0, top = 0) {
  const dirZ = Math.sign(tz - from.z) || -1;
  let yaw = Math.atan2(tx - from.x, Math.abs(tz - from.z));           // 0 が まっすぐ z の向き、+ が +x の側
  const dist = Math.hypot(tx - from.x, tz - from.z);
  let el = Math.atan2(ty - from.y, dist) + 0.5 * G * dist / (v * v);  // 重力ぶん少し上へ
  let res = null;
  for (let it = 0; it < 4; it++) {
    const q = { x: from.x, y: from.y, z: from.z, vx: v * Math.cos(el) * Math.sin(yaw), vy: v * Math.sin(el), vz: dirZ * v * Math.cos(el) * Math.cos(yaw), spin, top };
    const v0 = { vx: q.vx, vy: q.vy, vz: q.vz };
    const h = 1 / 120; let t = 0, ok = false;
    while (t < 4) {
      const pz = q.z, px = q.x, py = q.y;
      integrate(q, h); t += h;
      if ((q.z - tz) * dirZ >= 0) { const f = (tz - pz) / (q.z - pz || 1e-6); q.x = px + (q.x - px) * f; q.y = py + (q.y - py) * f; t -= h * (1 - f); ok = true; break; }
    }
    if (!ok) return null;
    res = { ...v0, t };
    const ex = tx - q.x, ey = ty - q.y;
    if (Math.abs(ex) < 0.03 && Math.abs(ey) < 0.03) break;
    yaw += Math.atan2(ex, dist);
    el += Math.atan2(ey, dist);
  }
  return res;
}
