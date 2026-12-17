// 試合の AI：チームの立ち位置（攻め・守り）、守りの役目（寄せる・カバー・マーク）、ボールを持った選手の判断（パス・シュート・ドリブル）
// 考えるときは「チームの向き」（自分たちは −z へ攻める）に直す。T.k = 1（チーム0）/ −1（チーム1）を x と z にかける
import { HX, HZ, GOAL_HW, BOX_D, BOX_HW, BALL_R, TUNE } from './const.js';
import { groundV0, groundT, groundVAt, loftV0 } from './ball.js';
import { shapeTarget, gkTarget } from './team.js';

// ---- 選手の動きの力（能力 × 疲れ × ホーム） ----
// 能力の効き：60 を中心に TUNE.spread 倍に広げる（チームの戦力差が結果に出るように。1対1は beatP などで別に控えめにしてある）
export const ab = (p, k) => (60 + ((p.a[k] ?? 50) - 60) * TUNE.spread) * p.mult;
const lin = (v, lo, hi) => lo + (hi - lo) * Math.max(0, Math.min(1, (v - 40) / 55));
export const vmax = (p) => lin(ab(p, 'spd'), 6.3, 8.9) * (p.owner ? 0.86 + 0.0018 * (ab(p, 'drb') - 60) : 1);
export const accel = (p) => lin(ab(p, 'acc'), 3.0, 5.2);
export const sk = (p, k) => Math.max(0.2, Math.min(1.05, ab(p, k) / 100));

// その点まで走って着く時間（いまの速さ・加速を考える）
export function reachT(p, x, z, react = 0) {
  const dx = x - p.x, dz = z - p.z, d = Math.hypot(dx, dz);
  if (d < 0.4) return react;
  const u = Math.max(-1, (p.vx * dx + p.vz * dz) / d), a = accel(p), vm = vmax(p);
  const t1 = (vm - u) / a, d1 = (vm * vm - u * u) / (2 * a);
  const t = d <= d1 ? (-u + Math.sqrt(u * u + 2 * a * d)) / a : t1 + (d - d1) / vm;
  return t + react + (u < 0 ? 0.15 : 0);
}

// ---- 場所の価値（チームの向き。ゴールに近く、真ん中ほど高い）と、そこで失ったときの痛さ ----
// サイドの深い所（クロスを上げられる所）は、ゴールラインに近いほど高い（ゴールラインから TUNE.wideZ m で 0、10m で TUNE.wideV）
export const V = (x, z) => { const dg = Math.hypot(x, z + HZ), wide = Math.abs(x) > 9 && z < -HZ + TUNE.wideZ ? TUNE.wideV * Math.min(1, (Math.abs(x) - 9) / 8) * Math.min(1, (-HZ + TUNE.wideZ - z) / (TUNE.wideZ - 10)) : 0; return 0.004 + 0.6 * xgEst(x, z) + 0.045 * Math.exp(-dg / 22) + wide; };
export const LOSS = (x, z) => V(-x, -z);
// 守りが厚いと価値が下がる：その点からゴールへの向きの近くにいる相手（GK 以外）1人ごとに 0.8 倍
export function Vd(x, z, opps) {
  let n = 0; const gx = -x, gz = -HZ - z, gd = Math.hypot(gx, gz) || 1;
  for (const { o, q } of opps) { if (o.role.g === 'GK') continue; const dx = q.x - x, dz = q.z - z, d = Math.hypot(dx, dz); if (d > 14 || d < 0.5) continue; if ((dx * gx + dz * gz) / (d * gd) > 0.85) n++; }
  return V(x, z) * Math.pow(0.8, n);
}
// そこでボールを持ったら打てるシュートの値（判断と同じものさし。m が P で受ける／運ぶ。head＝頭で合わせる）
// ゴールまでの通り道にいる相手（GK も）1人ごとに TUNE.laneK 倍、まわりの寄せで最大 0.75 倍。遠いと 0
export function shotLook(m, P, opps, head = false) {
  const dg = Math.hypot(P.x, P.z + HZ); if (dg > 26 || P.z < -HZ + 0.5) return 0;
  let block = 0, pr = 0;
  for (const { o, q } of opps) {
    const d = Math.hypot(q.x - P.x, q.z - P.z);
    if (o.role.g !== 'GK' && d < 4) pr += 1 - d / 4;
    if (q.z < P.z && d < 12 && segDist(q.x, q.z, P.x, P.z, 0, -HZ) < 1.1) block++;
  }
  const skill = 0.75 + 0.5 * (sk(m, head ? 'hed' : 'sht') - 0.6);
  const xg = xgEst(P.x, P.z) * skill * Math.pow(TUNE.laneK, block) * (1 - 0.25 * Math.min(1, pr)) * (head ? 0.55 : 1);
  return shotV(xg, dg);
}
// シュートの値（判断のものさし）：xG の目安 × TUNE.shotMul。ゴールから TUNE.longFrom m をこえると、遠いほど損（1.5乗）
export const shotV = (xg, dg) => xg * TUNE.shotMul + 0.014 + TUNE.shootBias - TUNE.longShot * Math.pow(Math.max(0, dg - TUNE.longFrom), 1.5);
// シュートが入りそうな度合い（判断用の目安）：ゴールの見える角度から
export function xgEst(x, z) {
  const dz = z + HZ; if (dz <= 0.3) return 0.01;
  const a1 = Math.atan2(GOAL_HW - x, dz), a2 = Math.atan2(-GOAL_HW - x, dz), th = Math.abs(a1 - a2);
  return Math.min(0.75, 0.9 * Math.pow(th, 2.2));
}

// チームの向きへの変換
export const tf = (T, p) => ({ x: T.k * p.x, z: T.k * p.z });
// 人が操作している選手（スティック・指示のあと1秒）：AI はこの選手を寄せ・追いかけの役に数えない
export const manual = (M, p) => p === M.me && !!M.hin && (M.t - M.hin.last < 1.0 || M.hin.press || M.hin.chase);
const W = (T, x, z) => ({ x: T.k * x, z: T.k * z });

// 相手の最終ラインから2人目（チームの向きの z）。オフサイドの線は min(それ, 0, ボール)
export function offLine(M, T) {
  const opp = M.teams[1 - T.i].on.map((o) => T.k * o.z).sort((a, b) => a - b);
  return opp.length > 1 ? opp[1] : -HZ;
}

// ---- チームの AI（0.1 秒ごと）----
export function teamAI(M, T) {
  const ball = M.ball, O = M.teams[1 - T.i];
  const att = M.poss === T.i;
  const bp = tf(T, ball.owner ? ball.owner : ball);
  const off = Math.min(offLine(M, T), 0, bp.z);
  const st = T.st;
  const pass = M.pass && M.pass.team === T.i && !ball.owner ? M.pass : null;
  const loose = !ball.owner && !(M.pass && !M.pass.done);
  // 形の目安
  for (const p of T.on) {
    if (p.role.g === 'GK') continue;
    const s = shapeTarget(p.role, att, bp, off, st), w = W(T, s.x, s.z);
    p.tx = w.x; p.tz = w.z; p.run = 1; p.task = 'shape';
  }
  gkAI(M, T);
  // ボールが自由（パスでない・こぼれ球）：いちばん早く着ける選手が追う
  if (!ball.owner && (loose || (M.pass && M.pass.team !== T.i))) chase(M, T, 1);
  if (pass && pass.to && pass.to.on) { const m = pass.to; const ip = intercept(M, m); m.tx = ip.x; m.tz = ip.z; m.run = 2; m.task = 'recv'; }
  if (att) attackAI(M, T, bp, off); else if (ball.owner && ball.owner.team !== T.i) defendAI(M, T, ball.owner);
  // 動きのそろえ：近すぎる味方は少し離す
  for (const p of T.on) {
    if (p.task !== 'shape') continue;
    p.tx = Math.max(-HX + 0.5, Math.min(HX - 0.5, p.tx)); p.tz = Math.max(-HZ + 0.5, Math.min(HZ - 0.5, p.tz));
    const d = Math.hypot(p.tx - p.x, p.tz - p.z); p.run = d > 10 ? 2 : d > 2.5 ? 1 : 0.5;
  }
}

// ボールの道すじの上で、この選手がいちばん早く届く点（届かなければ止まる点）
export function intercept(M, p, react = TUNE.reaction) {
  const b = M.ball, path = b.path, t0 = M.t - b.pathT;
  if (!path || Math.hypot(b.vx, b.vy, b.vz) < 0.8) return { x: b.x, z: b.z, t: reachT(p, b.x, b.z, react) };
  for (const s of path) {
    if (s.t < t0) continue;
    if (s.y > 2.6) continue;
    if (reachT(p, s.x, s.z, react) <= s.t - t0) return { x: s.x, z: s.z, t: s.t - t0 };
  }
  const e = path[path.length - 1]; return { x: e.x, z: e.z, t: e.t - t0 };
}
function chase(M, T, n) {
  const c = T.on.filter((p) => p.role.g !== 'GK' && p.state !== 'down' && !manual(M, p)).map((p) => ({ p, ip: intercept(M, p) })).sort((a, b) => a.ip.t - b.ip.t);
  for (const { p, ip } of c.slice(0, n)) { p.tx = ip.x; p.tz = ip.z; p.run = 2; p.task = 'chase'; }
  // 2人目は少し近づく
  if (c[n]) { const { p, ip } = c[n]; p.tx = (p.tx + ip.x) / 2; p.tz = (p.tz + ip.z) / 2; p.run = 1.5; p.task = 'chase2'; }
}

// ---- 守り：寄せる・カバー・マーク ----
function defendAI(M, T, c) {
  const st = T.st, cp = tf(T, c), gz = HZ;   // 自分のゴール（チームの向き）
  // GK が手でボールを持っている：寄せずに離れる
  if (M.ball.held) { for (const p of T.on) { if (p.role.g === 'GK') continue; const d = Math.hypot(p.tx - c.x, p.tz - c.z); if (d < 7) { const k = 7 / (d || 1); p.tx = c.x + (p.tx - c.x) * k; p.tz = c.z + (p.tz - c.z) * k; } } return; }
  const toG = (q, k) => { const dx = 0 - q.x, dz = gz - q.z, d = Math.hypot(dx, dz) || 1; return { x: q.x + (dx / d) * k, z: q.z + (dz / d) * k }; };
  const field = T.on.filter((p) => p.role.g !== 'GK' && p.state !== 'down' && !manual(M, p));
  const gs = toG(cp, 1.1), gsW = W(T, gs.x, gs.z);
  // 寄せる・カバーの役は、前のコマと同じ選手を少しひいきする（毎コマ入れかわって、2人とも立ちどまるのを防ぐ）
  const order = field.map((p) => ({ p, t: reachT(p, gsW.x, gsW.z) - (p === T.pressP ? 0.35 : p === T.coverP ? 0.2 : 0) })).sort((a, b) => a.t - b.t);
  T.pressP = T.coverP = null;
  // 寄せるかどうか：相手が深い（相手のゴール前）なら、近い選手だけ
  const deep = cp.z < -18, pressOK = !deep || order[0]?.t < 1.1 * st.press || st.press > 1.2;
  const used = new Set();
  // ゴールから 30m 以内（シュートを打たれる所）
  const shotZone = Math.hypot(cp.x, gz - cp.z) < 30;
  if (order[0] && pressOK) {
    let pick = order[0];
    // ゴール前では、ゴール側（ボールより自分のゴールに近い所）にいる選手が前へ出て寄せる（シュートの前に立つ）。
    // 後ろから追っている選手は、そのまま追いかける（chase：近づけばタックル）
    if (shotZone && TUNE.gsPress) {
      const gsd = order.find((o) => tf(T, o.p).z > cp.z + 0.5 && o.t < order[0].t + TUNE.gsPress);
      if (gsd && gsd !== order[0]) { const b = order[0].p; b.tx = c.x; b.tz = c.z; b.run = 2; b.task = 'chase'; used.add(b); pick = gsd; }
    }
    const p = pick.p, d = Math.hypot(p.x - c.x, p.z - c.z);
    // 構えて遅らせる：ゴールから 24〜40m で、ボールよりゴール側に味方が 6人以上そろっているときは、飛びこまずに少し離れて前に立つ（タックルはしない）
    const dg = Math.hypot(cp.x, gz - cp.z), set = TUNE.contain && dg > 24 && dg < 40 && field.filter((q) => tf(T, q).z > cp.z + 1).length >= 6;
    const k = set ? TUNE.contain : d > 3 ? 1.6 : TUNE.pressK, g = toG(cp, k), w = W(T, g.x, g.z);
    p.tx = w.x; p.tz = w.z; p.run = d > 2 ? 2 : 1; p.task = set ? 'contain' : 'press'; used.add(p); T.pressP = p;
  }
  // カバー：ふだんは寄せる選手の 6.5m 後ろ（寄せる選手の次に早く着く選手）。
  // ゴールから 30m 以内では、シュートの通り道（ボールから TUNE.laneD m 先）に立つ。いちばん早くその点に着ける選手（寄せる選手のほか）が入る
  if (shotZone && order.length > 1) {
    const g = toG(cp, TUNE.laneD), w = W(T, g.x, g.z);
    const b = order.filter((o) => !used.has(o.p)).map((o) => ({ p: o.p, t: reachT(o.p, w.x, w.z) - (o.p === T.coverP0 ? 0.25 : 0) })).sort((a, c) => a.t - c.t)[0];
    if (b && b.t < 2.5) { const p = b.p; p.tx = w.x; p.tz = w.z; p.run = 2; p.task = 'cover'; used.add(p); T.coverP = p; }
  } else if (order[1]) {
    const p = order[1].p, g = toG(cp, 6.5), w = W(T, g.x * 0.85, g.z);
    if (Math.hypot(p.x - w.x, p.z - w.z) < 25) { p.tx = w.x; p.tz = w.z; p.run = 1.6; p.task = 'cover'; used.add(p); T.coverP = p; }
  }
  T.coverP0 = T.coverP;
  // マーク：自分の持ち場（形の目安）の近くの、いちばん危ない相手
  const O = M.teams[1 - T.i], taken = new Set([c]);
  const att = O.on.filter((o) => o !== c && o.role.g !== 'GK').map((o) => ({ o, q: tf(T, o) })).sort((a, b) => b.q.z - a.q.z);
  for (const p of field) {
    if (used.has(p)) continue;
    const home = tf(T, { x: p.tx, z: p.tz });
    let best = null, bd = 9 + (p.role.g === 'CB' ? 2 : 0);
    // 前のコマと同じ相手は 2.5m ぶんひいきする（マークの相手がころころ変わらないように）
    for (const a of att) { if (taken.has(a.o)) continue; const d = Math.hypot(a.q.x - home.x, a.q.z - home.z) - (a.o === p.markO ? 2.5 : 0); if (d < bd) { bd = d; best = a; } }
    p.markO = best ? best.o : null;
    if (!best) continue;
    // 最終ラインより後ろ（オフサイドの位置）にいる相手は追わない
    if (p.role.g === 'CB' || p.role.g === 'SB') { if (best.q.z > home.z + 7) continue; }
    taken.add(best.o);
    // 自分のゴール前はぴったり、中盤はゆるく（持ち場に半分残る）
    // ペナルティエリアの中はぴったり。その外（ゴールから 30m まで）は TUNE.markGap m 空けて、持ち場へ少し残る（ゾーン）
    const inBox = best.q.z > HZ - BOX_D - 1, nearBox = best.q.z > HZ - 30;
    const tight = inBox ? 1.3 : nearBox ? 1.3 + TUNE.markGap : 3.5, k = inBox ? 0.8 : nearBox ? 0.8 - 0.1 * TUNE.markGap : 0.5;
    const g = toG(best.q, tight), mx = k * g.x + (1 - k) * home.x, mz = k * g.z + (1 - k) * home.z, w = W(T, mx, mz);
    p.tx = w.x; p.tz = w.z; p.task = 'mark'; p.run = 1.4;
  }
}

// ---- 攻め：サポート・裏への走り・外の上がり ----
function attackAI(M, T, bp, off) {
  const c = M.ball.owner, O = M.teams[1 - T.i];
  if (!c || c.team !== T.i) return;
  const cp = tf(T, c);
  const others = T.on.filter((p) => p !== c && p.role.g !== 'GK' && p.task === 'shape');
  // 近い2人がパスの通り道を作る
  const near = others.map((p) => ({ p, d: Math.hypot(p.x - c.x, p.z - c.z) - (M.t < (p.supUntil || 0) + 0.6 ? 4 : 0) })).sort((a, b) => a.d - b.d).slice(0, 2);
  for (const { p } of near) {
    if (M.t < (p.supUntil || 0)) { p.tx = p.supX; p.tz = p.supZ; p.task = 'support'; continue; }
    const h = tf(T, { x: p.tx, z: p.tz }), cand = [[h.x, h.z]];
    for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; cand.push([h.x + Math.cos(a) * 6, h.z + Math.sin(a) * 6]); }
    let best = cand[0], bv = -1e9;
    for (const [x, z] of cand) {
      if (Math.abs(x) > HX - 1.5 || z < Math.min(off, cp.z) + 0.5 || z > HZ - 3) continue;
      const dc = Math.hypot(x - cp.x, z - cp.z); if (dc < 6 || dc > 28) continue;
      let lane = 9, near2 = 9;
      for (const o of O.on) { const q = tf(T, o); lane = Math.min(lane, segDist(q.x, q.z, cp.x, cp.z, x, z)); near2 = Math.min(near2, Math.hypot(q.x - x, q.z - z)); }
      const v = Math.min(lane, 4) * 1.0 + Math.min(near2, 6) * 0.6 - Math.hypot(x - h.x, z - h.z) * 0.12 + (cp.z - z) * 0.05;
      if (v > bv) { bv = v; best = [x, z]; }
    }
    const w = W(T, best[0], best[1]); p.supX = w.x; p.supZ = w.z; p.supUntil = M.t + 0.7;
    p.tx = w.x; p.tz = w.z; p.task = 'support'; p.run = 1.3;
  }
  // サイドの深い位置にボール：ゴール前へ走りこむ（ニア・ファー・PK のあたり・こぼれ球）
  if (cp.z < -HZ + TUNE.crossZ + 2 && Math.abs(cp.x) > 8) {
    const sx = Math.sign(cp.x), zones = [[sx * 2.5, -HZ + 6], [-sx * 4, -HZ + 7.5], [0, -HZ + 11], [-sx * 2, -HZ + 17]];
    const pool = others.filter((p) => ['CF', 'WG', 'AM'].includes(p.role.g) || (p.role.g === 'CM' && zones.length));
    const used = new Set();
    for (const [zx, zz] of zones) {
      let best = null, bd = 1e9;
      for (const p of pool) { if (used.has(p)) continue; const q = tf(T, p), d = Math.hypot(q.x - zx, q.z - zz); if (d < bd) { bd = d; best = p; } }
      if (!best || bd > 30) continue;
      used.add(best); const w = W(T, zx + (M.r() - 0.5) * 2, Math.max(zz, off + 0.4));
      best.tx = w.x; best.tz = w.z; best.run = 2; best.task = 'box';
    }
  }
  // 裏への走り：持っている選手が前を向いていて、寄せが弱いとき
  const fwd = T.k * c.fz < -0.2, free = pressure(M, c) < 0.6;
  for (const p of others) {
    if (p.task === 'box') continue;
    if (p.running && M.t < p.runUntil) { const g = tf(T, { x: p.rx, z: p.rz }); const w = W(T, g.x, g.z); p.tx = w.x; p.tz = w.z; p.run = 2; p.task = 'run'; continue; }
    p.running = false;
    if (!(p.role.run || (p.role.ov && Math.abs(cp.x) > 10 && Math.sign(cp.x) === Math.sign(p.role.x)))) continue;
    if (!fwd || !free || cp.z > 25) continue;
    const q = tf(T, p);
    if (q.z > off + 6 || q.z < off - 1) continue;                  // 線の近くから走りだす
    if (M.r() > 0.12 * (ab(p, 'off') / 70) * TUNE.tempo * T.st.direct) continue;
    const tx = q.x * 0.7 + (M.r() - 0.5) * 8, tz = Math.max(-HZ + 7, off - 12 - M.r() * 6), w = W(T, tx, tz);
    p.running = true; p.runUntil = M.t + 2.2; p.rx = w.x; p.rz = w.z; p.tx = w.x; p.tz = w.z; p.run = 2; p.task = 'run';
  }
}
export function segDist(px, pz, ax, az, bx, bz) {
  const vx = bx - ax, vz = bz - az, l2 = vx * vx + vz * vz || 1, t = Math.max(0, Math.min(1, ((px - ax) * vx + (pz - az) * vz) / l2));
  return Math.hypot(px - (ax + vx * t), pz - (az + vz * t));
}
export function pressure(M, p) {
  let s = 0; for (const o of M.teams[1 - p.team].on) { const d = Math.hypot(o.x - p.x, o.z - p.z); if (d < 4) s += 1 - d / 4; }
  return Math.min(1.5, s);
}

// ---- ゴールキーパー ----
function gkAI(M, T) {
  const g = T.on.find((p) => p.role.g === 'GK'); if (!g || g.state === 'dive' || g.state === 'down' || g.gkPlan) return;
  // ボールが飛んでいるときは、少し先（0.7 秒後）の位置を見て立つ
  let src = M.ball.owner || M.ball;
  if (!M.ball.owner && M.ball.path) { const t = M.t - M.ball.pathT + 0.7, q = M.ball.path.find((s) => s.t >= t) || M.ball.path[M.ball.path.length - 1]; src = q; }
  const b = tf(T, src);
  let t = gkTarget(b, g.a.gkp);
  // 1対1：相手がボールを持ってペナルティエリアに入り、間に味方がいない
  const c = M.ball.owner;
  if (c && c.team !== T.i) {
    const cq = tf(T, c);
    if (cq.z > HZ - BOX_D - 2 && Math.abs(cq.x) < BOX_HW) {
      const cover = T.on.some((p) => p !== g && tf(T, p).z > cq.z + 0.5 && Math.abs(tf(T, p).x - cq.x) < 3);
      if (!cover) { const k = Math.min(1, (ab(g, 'gko') - 30) / 60); t = { x: cq.x * k + t.x * (1 - k), z: cq.z * k + t.z * (1 - k) + 1.0 }; g.run = 2; g.task = 'rush'; }
    }
  }
  // こぼれ球がゴール前（6m の箱の近く）に来たら取りに出る
  if (!c && M.ball.y < 2 && Math.abs(b.x) < 11 && b.z > HZ - 9) { const ip = intercept(M, g); const q = tf(T, ip); if (q.z > HZ - 12) t = q; }
  const w = W(T, t.x, t.z); g.tx = w.x; g.tz = w.z; if (g.task !== 'rush') { g.run = 1.2; g.task = 'gk'; }
}

// ============ ボールを持った選手の判断 ============
// 戻り値：{ type:'pass'|'shot'|'carry'|'takeon'|'clear'|'hold', ... }
const WINDUP = { pass: 0.26, loft: 0.34, shot: 0.36, cross: 0.34, clear: 0.3 };
export { WINDUP };
export function decide(M, p) {
  const T = M.teams[p.team], O = M.teams[1 - p.team], me = tf(T, p), st = T.st;
  const pr = pressure(M, p), opps = O.on.map((o) => ({ o, q: tf(T, o) }));
  const opts = [];
  const lossHere = LOSS(me.x, me.z);
  // シュート
  const dGoal = Math.hypot(me.x, me.z + HZ);
  if (dGoal < 36 && me.z < -HZ + 36 && p.role.g !== 'GK') {
    let block = 0; for (const { q } of opps) { if (q.z < me.z && segDist(q.x, q.z, me.x, me.z, 0, -HZ) < 1.1 && Math.hypot(q.x - me.x, q.z - me.z) < 12) block++; }
    const skill = 0.75 + 0.5 * (sk(p, 'sht') - 0.6);
    let xg = xgEst(me.x, me.z) * skill * Math.pow(TUNE.laneK, block) * (1 - 0.25 * Math.min(1, pr));
    if (dGoal > 22) xg *= 0.7 + 0.6 * (sk(p, 'pow') - 0.5);
    // 遠いほど損（ゴールから 18m をこえた分）：ペナルティエリアの近くまで運んでから打つ
    opts.push({ type: 'shot', v: shotV(xg, dGoal) + (me.z < -HZ + BOX_D && Math.abs(me.x) < BOX_HW ? TUNE.boxShot : 0), xg });   // 箱の中では打てるときに打つ
  }
  // パス
  const mates = T.on.filter((m) => m !== p && m.state !== 'down');
  const off = Math.min(offLine(M, T), 0, me.z);
  for (const m of mates) {
    const mq = tf(T, m);
    if (mq.z < off - 0.3 - (M.r() < 0.25 ? 1.6 : 0)) continue;      // オフサイドの位置にいる味方には出さない（ときどき見誤る）
    const d = Math.hypot(mq.x - me.x, mq.z - me.z);
    if (d < 3 || d > 62) continue;
    if (m.role.g === 'GK' && (pr < 0.8 || d > 30)) continue;
    // 足もと（受け手が着くころの位置。速さ 13〜14 m/s で届く目安）
    const lead = Math.max(0.3, Math.min(1.3, d / 13 + 0.2)), tgt = { x: mq.x + T.k * m.vx * lead, z: mq.z + T.k * m.vz * lead };
    if (d < 38) opts.push(evalPass(M, p, me, m, tgt, 'ground', opps, T));
    if (d > 18) opts.push(evalPass(M, p, me, m, tgt, 'loft', opps, T));
    // 裏へ（走っている味方・前の選手）
    const mv = { x: T.k * m.vx, z: T.k * m.vz }, sp = Math.hypot(mv.x, mv.z);
    const onLine = m.role.run && Math.abs(mq.z - off) < 4;
    if ((m.running || onLine) && mq.z < 10) {                        // 裏へ走っている・ラインの上で待つ選手だけ
      const dir = sp > 2 && mv.z < -1 ? { x: mv.x / sp, z: mv.z / sp } : { x: -mq.x * 0.02, z: -1 };
      for (const L of [6, 10, 15, 20]) {
        const P = { x: mq.x + dir.x * L, z: mq.z + dir.z * L };
        if (Math.abs(P.x) > HX - 2 || P.z < -HZ + 6.5) continue;
        if (P.z > off - 2) continue;                                  // スルーパスは相手の最終ラインの裏へ（手前のスペースは足もとのパス）
        if (Math.hypot(P.x, P.z + HZ) < 9) continue;                // GK が先に取る場所
        opts.push(evalPass(M, p, me, m, P, 'through', opps, T));
      }
    }
  }
  // クロス：サイドの深い位置から
  if (Math.abs(me.x) > 10 && me.z < -HZ + TUNE.crossZ) {
    const sx = Math.sign(me.x);
    for (const [P, kind] of [[{ x: sx * 2.5, z: -HZ + 5.5 }, 'cross'], [{ x: 0, z: -HZ + 11 }, 'cross'], [{ x: -sx * 3, z: -HZ + 6.5 }, 'cross'], [{ x: sx * 4, z: -HZ + 13 }, 'cutback']]) {
      let best = null, bt = 1e9;
      for (const m of mates) { if (m.role.g === 'GK') continue; const t = reachT(m, T.k * P.x, T.k * P.z); if (t < bt) { bt = t; best = m; } }
      if (best) opts.push(evalCross(M, p, me, best, P, kind, opps, T, bt));
    }
  }
  // ドリブルで運ぶ
  let bestCarry = null;
  // 向き：前（−z）から 0・±0.5・±1.1・±1.8。ゴールラインから 20m 以内では、ゴールの向き（±0.4）も（サイドの選手は縦へも中へも運べる）
  // a は dx＝sin(a)、dz＝−cos(a) の向き。ゴールの向きは atan2(−x, z＋HZ)
  const goalA = Math.atan2(-me.x, me.z + HZ), angs = [0, 0.5, -0.5, 1.1, -1.1, 1.8, -1.8];
  if (me.z < -HZ + 20) angs.push(goalA, goalA + 0.4, goalA - 0.4);
  for (const a of angs) {
    const dx = Math.sin(a), dz = -Math.cos(a), L = 4;
    const Q = { x: me.x + dx * L, z: me.z + dz * L };
    if (Math.abs(Q.x) > HX - 1.2 || Math.abs(Q.z) > HZ - 1) continue;
    let open = 9; for (const { q } of opps) open = Math.min(open, Math.hypot(q.x - Q.x, q.z - Q.z));
    const pl = 1 / (1 + Math.exp((open - 2.4) / 0.6)) * 0.45;
    // 運ぶのは遅い：前が空いているときだけ得（寄せられていると損）
    const vq = TUNE.lookCarry ? Math.max(Vd(Q.x, Q.z, opps), TUNE.lookCarry * shotLook(p, Q, opps)) : Vd(Q.x, Q.z, opps);   // 運んだ先で打てるシュート
    const v = vq * (1 - pl) - pl * lossHere - 0.0045 - 0.004 * Math.min(1, pr) + (me.z - Q.z) * 0.0004 * (open > 5 ? 1 : 0.3);
    if (!bestCarry || v > bestCarry.v) bestCarry = { type: 'carry', v, dx: T.k * dx, dz: T.k * dz };
  }
  if (bestCarry) opts.push(bestCarry);
  // 1対1：前に相手がひとり
  let front = null, fd = 3.2;
  for (const { o, q } of opps) { const d = Math.hypot(q.x - me.x, q.z - me.z); if (d < fd && q.z < me.z + 0.5) { fd = d; front = o; } }
  if (front && me.z < 10 && p.role.g !== 'GK') {
    const pb = beatP(p, front);
    const ahead = { x: me.x, z: me.z - 6 };
    const wide = p.role.g === 'WG' || p.role.g === 'AM' ? 1.15 : 1;
    const bonus = (me.z < -HZ + 40 ? 1.35 + (sk(p, 'drb') - 0.65) * 1.8 : 1.0) * wide;
    opts.push({ type: 'takeon', v: pb * V(ahead.x, ahead.z) * bonus - (1 - pb) * lossHere - 0.003, def: front, pb });
  }
  // クリア：自分のゴール前で寄せられているとき
  if (me.z > HZ - 22 && pr > 0.55) opts.push({ type: 'clear', v: -lossHere * 0.35 + 0.002 });
  // えらぶ（少しのゆらぎ）
  let best = null, bv = -1e9;
  for (const o of opts) { if (!o) continue; const v = o.v + (M.r() - 0.5) * 0.006; if (v > bv) { bv = v; best = o; } }
  if (M.dlog && best) { const by = {}; for (const o of opts) { if (!o) continue; const k = o.type === 'pass' ? o.kind : o.type; if (!by[k] || o.v > by[k]) by[k] = o.v; } best.alt = by; }
  return best || { type: 'hold' };
}

// 決まった味方 m へのパス（人が「パスをちょうだい」と呼んだとき）。足もとと浮き球のうち、通る見込みの高いほう。出せなければ null
export function passTo(M, p, m) {
  const T = M.teams[p.team], O = M.teams[1 - p.team], me = tf(T, p), mq = tf(T, m), opps = O.on.map((o) => ({ o, q: tf(T, o) }));
  const d = Math.hypot(mq.x - me.x, mq.z - me.z);
  if (d < 3 || d > 55 || m.state === 'down') return null;
  const lead = Math.max(0.3, Math.min(1.3, d / 13 + 0.2)), tgt = { x: mq.x + T.k * m.vx * lead, z: mq.z + T.k * m.vz * lead };
  let best = null;
  for (const kind of d < 38 ? (d > 18 ? ['ground', 'loft'] : ['ground']) : ['loft']) { const o = evalPass(M, p, me, m, tgt, kind, opps, T); if (o && (!best || o.ps > best.ps)) best = o; }
  return best;
}

// 1対1で抜ける見込み（能力差10で6割ほど）
export function beatP(p, d) {
  const atk = (ab(p, 'drb') * 0.6 + ab(p, 'acc') * 0.25 + ab(p, 'spd') * 0.15), def = (ab(d, 'def') * 0.5 + ab(d, 'tkl') * 0.35 + ab(d, 'acc') * 0.15);
  return Math.max(0.2, Math.min(0.8, 0.5 + 0.0125 * (atk - def) * TUNE.abil));
}
// パスの精度（ずれの角度の標準偏差、ラジアン）
export function passSigma(p, kind, pr) {
  const s = kind === 'loft' || kind === 'cross' || kind === 'clear' ? sk(p, 'lpa') : sk(p, 'spa');
  return (0.012 + 0.07 * (1 - s)) * (1 + 0.7 * Math.min(1, pr)) * (p.weak ? 1.35 : 1);
}

function evalPass(M, p, me, m, P, kind, opps, T) {
  const d = Math.hypot(P.x - me.x, P.z - me.z); if (d < 2) return null;
  const pr = pressure(M, p), wind = kind === 'loft' ? WINDUP.loft : WINDUP.pass;
  let v0, tb, ground = kind !== 'loft';
  const tr = reachT(m, T.k * P.x, T.k * P.z, 0.05);
  if (ground) {
    const kickMax = 18 + 0.14 * (ab(p, 'pow') - 50);
    if (kind === 'through') {
      // スペースへ：受け手が着いたすぐあと（0.15 秒）にボールが着く強さ。その点での速さは 4.5〜11 m/s（遅いと、ラインの選手の間を通る前に追いつかれる）
      let va = 4.5; const want = tr + 0.15 - wind;
      for (const v of [11, 9.5, 8, 6.5, 5.5]) if (groundT(groundV0(d, v), v) >= want) { va = v; break; }
      v0 = groundV0(d, va);
      if (v0 > kickMax) return null;
      tb = groundT(v0, va) + wind;
      if (tr > tb - 0.1) return null;
      // 止まるところがピッチの外なら出さない
      const ux = (P.x - me.x) / d, uz = (P.z - me.z) / d, rest = 9;
      if (Math.abs(P.x + ux * rest) > HX - 0.5 || P.z + uz * rest < -HZ + 0.5) return null;
    } else {
      const va = Math.min(10.5, TUNE.passArrive + 0.08 * d); v0 = groundV0(d, va);
      if (v0 > kickMax) return null;
      tb = groundT(v0, va) + wind;
    }
  } else {
    const r = loftV0(d, d > 35 ? 0.62 : 0.5, 0.6); v0 = r.v0; tb = r.t + wind;
    if (v0 > 32) return null;
  }
  if (kind !== 'through' && tr > tb + 0.45) return null;
  // 相手に取られる見込み
  let pint = 0;
  if (ground) {
    let keep = 1;
    for (const f of [0.25, 0.45, 0.65, 0.85, 1]) {
      const Q = { x: me.x + (P.x - me.x) * f, z: me.z + (P.z - me.z) * f }, va = groundVAt(v0, d * f), tq = groundT(v0, Math.max(0.1, va)) + wind;
      // スルーパスの終わりのほう：受け手が先に走りこんでいれば、ボールを待つあいだは受け手のもの（相手は受け手より先に着かないと取れない）
      const tq2 = kind === 'through' && f >= 0.85 ? Math.min(tq, reachT(m, T.k * Q.x, T.k * Q.z, 0.05) + 0.3) : tq;
      for (const { o, q } of opps) {
        if (Math.abs(q.x - Q.x) > 12 || Math.abs(q.z - Q.z) > 12) continue;
        const to = reachT(o, T.k * Q.x, T.k * Q.z, TUNE.reaction), m2 = tq2 - to;
        if (m2 > -0.35) keep *= 1 - 0.85 / (1 + Math.exp(-(m2 + 0.1) / 0.12)) * (f === 1 ? 0.8 : 1);
      }
    }
    pint = 1 - keep;
  } else {
    let best = 9; for (const { o } of opps) best = Math.min(best, reachT(o, T.k * P.x, T.k * P.z, TUNE.reaction));
    pint = 0.9 / (1 + Math.exp(-(tr - best + 0.15) / 0.25));
    if (best < tr + 0.9) pint = pint + (1 - pint) * 0.5;            // 競り合い
  }
  // ずれ
  const sig = passSigma(p, kind, pr) * (ground ? 1 : 1.5), lat = sig * d, tol = 1.3 + 0.8 * sk(m, 'ctl');
  const pacc = 1 / (1 + (lat / tol) * (lat / tol));
  const pctl = ground ? 0.95 : 0.72;
  const ps = (1 - pint) * pacc * pctl;
  if (kind === 'through' && ps < TUNE.thMin) return null;           // 通る見込みの低いスルーパスは出さない
  // 受けたあとの価値：まわりの空き
  let sp = 9; for (const { q } of opps) sp = Math.min(sp, Math.hypot(q.x - P.x, q.z - P.z) - 0.6 * Math.min(tb, 1.5) * 6);
  const room = Math.max(0, Math.min(1, (sp + 1) / 5));
  let val = Vd(P.x, P.z, opps) * (0.75 + 0.35 * room);
  // 受けたら打てる（箱の中・近く）：受けて打つシュートの値。まわりが空いているほど高い
  if (TUNE.look) val = Math.max(val, TUNE.look * shotLook(m, P, opps, !ground) * (0.55 + 0.45 * room));
  const risk = (1 - ps) * (LOSS((P.x + me.x) / 2, (P.z + me.z) / 2) * 0.6 * (T.st.direct < 1 ? 1.2 : 1) + TUNE.turnover);   // 失うと攻撃が終わる（どこでも少し損）
  // 前へ急ぐ：前へのパスをひいき（後ろへのパスは少し下げる）
  const prog = (me.z - P.z) * 0.0007 * TUNE.tempo * T.st.direct;
  return { type: 'pass', kind, v: ps * (val + prog) - risk - (ground ? 0 : 0.016 / T.st.direct), to: m, P: { x: T.k * P.x, z: T.k * P.z }, v0, ps, d };
}
function evalCross(M, p, me, m, P, kind, opps, T, tr) {
  const d = Math.hypot(P.x - me.x, P.z - me.z);
  const low = kind === 'cutback';
  const r = low ? null : loftV0(d, 0.42, 1.5);
  const tb = low ? 1.0 + d / 14 : r.t + WINDUP.cross;
  if (!low && r.v0 > 31) return null;
  let td = 9; for (const { o, q } of opps) { const t = reachT(o, T.k * P.x, T.k * P.z, TUNE.reaction) - (o.role.g === 'GK' && q.z < -HZ + 7 ? 0.35 : 0); td = Math.min(td, t); }
  const win = (1 / (1 + Math.exp(-(td - Math.max(tr, tb - 0.2)) / 0.3))) * (low ? 0.85 : 0.75);
  const hx = xgEst(P.x, P.z) * (low ? 0.9 : 0.45) * TUNE.crossK;
  const v = win * hx + (1 - win) * 0.006 - 0.004;
  return { type: 'pass', kind: low ? 'ground' : 'cross', v, to: m, P: { x: T.k * P.x, z: T.k * P.z }, v0: low ? groundV0(d, 9) : r.v0, ps: win, d, cross: !low };
}
