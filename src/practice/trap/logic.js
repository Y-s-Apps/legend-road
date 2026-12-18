// トラップ練習のロジック（8本：転がる×4・はずむ×2・胸×2。three.js・DOM を使わない）
// 操作ルールは BRIEF2.md §3（試合と共通）：
//   弾く（来る1.5秒前〜届いて0.25秒後）：カメラ基準の向きへ 1.5〜3.0m 持ち出すファーストタッチ
//   何もしない：足もとに止める（止まってから 1.0 秒以内に弾けば持ち出し可能、遅いと DF に奪われる）
//   なぞる：ダイレクトでゲートの先の味方へパス（終点が味方から 3m 以内で成功判定）
import { makeBall, stepBall, groundV0 } from '../../match/ball.js';
import { BALL_R, DT, G } from '../../match/const.js';
import { makeRng, clamp, lerp, dist2, effAttr, attr01 } from '../common/rng.js';

export const ME_POS = { x: 0, z: -14.0 };
const GATE_HALF_W = 1.25; // 幅 2.5m

// 8本の種類（転がる×4・はずむ×2・胸×2）をシードでシャッフルして出題
const KINDS_BASE = ['ground', 'ground', 'bounce', 'chest', 'ground', 'bounce', 'chest', 'ground'];
// 味方の出し手の配置パターン（前・ななめ前・横）
const PASSER_SPOTS = [
  [0.0, -27.5],
  [-7.8, -25.2],
  [7.8, -25.2],
  [-11.8, -17.2],
  [11.8, -17.2],
  [-4.5, -26.8],
  [4.5, -26.8],
  [0.8, -27.2],
];

// 線分 AB と線分 CD が交差するか（ボールがゲートを通過した判定）
function segIntersect(ax, az, bx, bz, cx, cz, dx, dz) {
  const cross = (ux, uz, vx, vz) => ux * vz - uz * vx;
  const rx = bx - ax, rz = bz - az;
  const sx = dx - cx, sz = dz - cz;
  const den = cross(rx, rz, sx, sz);
  if (Math.abs(den) < 1e-7) return false;
  const t = cross(cx - ax, cz - az, sx, sz) / den;
  const u = cross(cx - ax, cz - az, rx, rz) / den;
  return t >= 0 && t <= 1 && u >= 0 && u <= 1;
}

// 1回はずんで届く初速を ball.js の物理に合わせて求める
function solveBouncePass(fromX, fromZ, toX, toZ, rng) {
  const dx = toX - fromX, dz = toZ - fromZ;
  const dist = Math.hypot(dx, dz) || 1;
  const ux = dx / dist, uz = dz / dist;
  // 距離の約 65% で1回バウンドし、ひざ下（0.25〜0.52m）で届く初速を数値チェック
  const speedH = rng.range(11.5, 14.2);
  const tFlight = dist / speedH;
  const vy = 0.5 * G * (tFlight * 0.66);
  const b = makeBall();
  b.x = fromX; b.z = fromZ; b.y = BALL_R;
  b.vx = ux * speedH; b.vz = uz * speedH; b.vy = vy;
  let t = 0;
  while (t < 2.5) {
    const px = b.x, pz = b.z;
    stepBall(b, 1 / 60);
    t += 1 / 60;
    const dNow = Math.hypot(b.x - fromX, b.z - fromZ);
    if (dNow >= dist) {
      const dPrev = Math.hypot(px - fromX, pz - fromZ);
      const frac = clamp((dist - dPrev) / Math.max(1e-5, dNow - dPrev), 0, 1);
      return { vx: ux * speedH, vy, vz: uz * speedH, flightT: t - (1 / 60) * (1 - frac), arriveH: b.y };
    }
  }
  return { vx: ux * speedH, vy, vz: uz * speedH, flightT: tFlight, arriveH: 0.35 };
}

// 胸の高さ（1.02〜1.40m）へノーバウンドで届く浮き球の初速を ball.js 物理に合わせて求める
function solveChestPass(fromX, fromZ, toX, toZ, rng) {
  const dx = toX - fromX, dz = toZ - fromZ;
  const dist = Math.hypot(dx, dz) || 1;
  const ux = dx / dist, uz = dz / dist;
  const speedH = rng.range(11.4, 13.6);
  const hEnd = rng.range(1.05, 1.38);
  const estT = dist / speedH;
  let lo = 4.2, hi = 9.5;
  let bestVy = (hEnd - BALL_R + 0.5 * G * estT * estT) / Math.max(0.5, estT);
  for (let iter = 0; iter < 12; iter++) {
    const mid = (lo + hi) * 0.5;
    const b = makeBall();
    b.x = fromX; b.z = fromZ; b.y = BALL_R;
    b.vx = ux * speedH; b.vz = uz * speedH; b.vy = mid;
    let yAt = 0;
    for (let t = 0; t < 2.2; t += 1 / 60) {
      stepBall(b, 1 / 60);
      if (Math.hypot(b.x - fromX, b.z - fromZ) >= dist - 0.55) { yAt = b.y; break; }
    }
    bestVy = mid;
    if (yAt < hEnd) lo = mid; else hi = mid;
  }
  return { vx: ux * speedH, vy: bestVy, vz: uz * speedH, speed: Math.hypot(speedH, bestVy), arriveH: hEnd };
}

export function createTrapLogic(me, seed = 12345) {
  const rng = makeRng(seed ^ 0x51a9);
  const ctl = effAttr(me, 'ctl');
  const drb = effAttr(me, 'drb');
  const cmp = effAttr(me, 'cmp');
  const ctl01 = attr01(ctl), drb01 = attr01(drb), cmp01 = attr01(cmp);
  const foot = me?.foot === 'L' ? 'L' : 'R';

  // 出題順をシードで軽く混ぜる（1本目は分かりやすい転がるパスに固定）
  const kinds = KINDS_BASE.slice();
  for (let i = kinds.length - 1; i > 1; i--) {
    const j = 1 + Math.floor(rng() * i);
    const tmp = kinds[i]; kinds[i] = kinds[j]; kinds[j] = tmp;
  }
  const total = kinds.length;

  const st = {
    phase: 'windup', // 'windup' | 'incoming' | 'stopped' | 'carry' | 'direct' | 'post' | 'done'
    idx: 0,
    total,
    kind: 'ground',
    elapsed: 0,
    timeLeft: total * 3.8,
    me: { x: ME_POS.x, z: ME_POS.z, fx: 0, fz: -1, v: 0 },
    passer: { x: 0, z: -27, fx: 0, fz: 1, v: 0 },
    df: { x: 5, z: -15, fx: -1, fz: 0, v: 0, side: 1 },
    mate: { x: -7, z: -22, fx: 0.5, fz: 0.8, v: 0 }, // ゲートの先の味方（ダイレクト先）
    gate: { cx: -3.2, cz: -17.8, ax: -4.2, az: -17.0, bx: -2.2, bz: -18.6, openSide: -1, dirX: -0.65, dirZ: -0.76 },
    ball: makeBall(),
    windupT: 0,
    flightT: 1.0,
    arriveT: 0,        // 到着予定時刻（elapsed 基準）
    inSpeed: 12.0,
    arriveH: BALL_R,
    stoppedT: 0,
    carryT: 0,
    postT: 0,
    wasFirstTouch: false,
    // 入力の予約（届く 1.5 秒前から記憶し、あとの入力で上書き）
    queuedFlick: null,  // { dx, dy, distPx, queuedAt }
    queuedDirect: null, // { tx, tz, snapMate, curve, loft, power }
    carryDir: { x: 0, z: -1 },
    carryDist: 2.2,
    meHasBall: false,
    touchErrDeg: 0,
    // 記録
    pts: 0,
    passed: 0,
    firstTouchPasses: 0,
    directPasses: 0,
    stolen: 0,
    missed: 0,
    errSum: 0,
    errCount: 0,
    events: [],
  };

  function setupDelivery(i) {
    st.idx = i;
    st.kind = kinds[i];
    st.phase = 'windup';
    st.windupT = 0.48;
    st.stoppedT = 0;
    st.carryT = 0;
    st.postT = 0;
    st.wasFirstTouch = false;
    st.queuedFlick = null;
    st.queuedDirect = null;
    st.meHasBall = false;
    st.touchErrDeg = 0;

    st.me = { x: ME_POS.x, z: ME_POS.z, fx: 0, fz: -1, v: 0 };

    const spot = PASSER_SPOTS[i % PASSER_SPOTS.length];
    const px = spot[0] + (rng() - 0.5) * 1.4;
    const pz = spot[1] + (rng() - 0.5) * 1.0;
    const toMeX = ME_POS.x - px, toMeZ = ME_POS.z - pz;
    const toMeD = Math.hypot(toMeX, toMeZ) || 1;
    st.passer = { x: px, z: pz, fx: toMeX / toMeD, fz: toMeZ / toMeD, v: 0 };

    // DF は左右どちらかから寄せる（届くときに 3.2〜4.8m の距離）
    const dfSide = rng() < 0.5 ? -1 : 1;
    const openSide = -dfSide;
    const dfStartDist = rng.range(6.4, 8.2);
    const dfStartZ = ME_POS.z + rng.range(-2.4, 1.2);
    st.df = {
      x: ME_POS.x + dfSide * dfStartDist,
      z: dfStartZ,
      fx: -dfSide, fz: 0, v: 0, side: dfSide,
    };

    // ゲート：空いている側の少し前（自分から 4.4〜5.6m、幅 2.5m）
    const gateDist = rng.range(4.4, 5.6);
    const gateAng = openSide * rng.range(0.55, 0.98); // -z を 0 とした角度
    const dirX = Math.sin(gateAng);
    const dirZ = -Math.cos(gateAng);
    const cx = ME_POS.x + dirX * gateDist;
    const cz = ME_POS.z + dirZ * gateDist;
    // ゲート線分は進行方向に垂直
    const perpX = -dirZ, perpZ = dirX;
    st.gate = {
      cx, cz,
      ax: cx - perpX * GATE_HALF_W, az: cz - perpZ * GATE_HALF_W,
      bx: cx + perpX * GATE_HALF_W, bz: cz + perpZ * GATE_HALF_W,
      openSide, dirX, dirZ, dist: gateDist,
    };

    // ゲートの先の味方（ダイレクトパス先：自分から 10.5〜12.5m）
    const mateDist = gateDist + rng.range(5.8, 7.2);
    st.mate = {
      x: ME_POS.x + dirX * mateDist,
      z: ME_POS.z + dirZ * mateDist,
      fx: -dirX, fz: -dirZ, v: 0,
    };

    st.ball = makeBall();
    st.ball.x = px + st.passer.fx * 0.5;
    st.ball.z = pz + st.passer.fz * 0.5;
    st.ball.y = BALL_R;

    const label = st.kind === 'ground' ? 'グラウンダー' : st.kind === 'bounce' ? 'はずむボール' : '胸の浮き球';
    st.events.push({ type: 'ready', idx: i, kind: st.kind, label, openSide });
  }

  setupDelivery(0);

  function launchPass() {
    st.phase = 'incoming';
    const b = st.ball;
    const dx = ME_POS.x - b.x, dz = ME_POS.z - b.z;
    const dist = Math.hypot(dx, dz) || 1;
    const ux = dx / dist, uz = dz / dist;

    if (st.kind === 'ground') {
      const targetSpd = rng.range(10.5, 15.8);
      const v0 = clamp(groundV0(dist, Math.max(6.0, targetSpd * 0.72)), 10.2, 16.2);
      b.vx = ux * v0; b.vz = uz * v0; b.vy = 0;
      st.inSpeed = v0;
      st.arriveH = BALL_R;
    } else if (st.kind === 'bounce') {
      const sol = solveBouncePass(b.x, b.z, ME_POS.x, ME_POS.z, rng);
      b.vx = sol.vx; b.vy = sol.vy; b.vz = sol.vz;
      st.inSpeed = Math.hypot(sol.vx, sol.vz);
      st.arriveH = sol.arriveH;
    } else {
      // 胸の高さの浮き球（届くとき 1.05〜1.38m、ノーバウンド）
      const sol = solveChestPass(b.x, b.z, ME_POS.x, ME_POS.z, rng);
      b.vx = sol.vx; b.vy = sol.vy; b.vz = sol.vz;
      st.inSpeed = sol.speed;
      st.arriveH = sol.arriveH;
    }

    // 空気抵抗・バウンド込みで実際の到達判定と完全一致する到着時刻を求める
    const sim = { ...b };
    let tSim = 0;
    let prevSimD = dist2(sim.x, sim.z, ME_POS.x, ME_POS.z);
    while (tSim < 2.8) {
      stepBall(sim, 1 / 60);
      tSim += 1 / 60;
      const curSimD = dist2(sim.x, sim.z, ME_POS.x, ME_POS.z);
      if (curSimD <= 0.58 || (curSimD > prevSimD && prevSimD < 1.05)) break;
      prevSimD = curSimD;
    }
    st.flightT = clamp(tSim, 0.55, 2.2);
    st.arriveT = st.elapsed + st.flightT;
    st.events.push({ type: 'pass', kind: st.kind, flightT: st.flightT, arriveT: st.arriveT });
  }

  // 弾く（カメラ基準：dx>0 は右 +x、dy<0 は奥 -z）。届く 1.5 秒前から記憶し上書き。
  function flick({ dx, dy, distPx = 45 }) {
    const l = Math.hypot(dx, dy);
    if (l < 1e-3) return false;
    const ndx = dx / l, ndz = dy / l; // 画面上(-y) = ピッチ奥(-z)、画面右(+x) = ピッチ右(+x)
    const dPx = clamp(distPx || l, 12, 80);

    if (st.phase === 'incoming') {
      const tRemain = st.arriveT - st.elapsed;
      if (tRemain > 1.55) return false;
      st.queuedFlick = { dx: ndx, dz: ndz, distPx: dPx, queuedAt: st.elapsed, late: false };
      st.queuedDirect = null;
      st.events.push({ type: 'queued_trap', dx: ndx, dz: ndz });
      return true;
    }
    if (st.phase === 'stopped') {
      // 届いて 0.25 秒以内＝少し遅れたトラップ、1.0 秒以内＝足もと停止後の持ち出し
      if (st.stoppedT <= 1.0) {
        const isLateTrap = st.stoppedT <= 0.25;
        executeTrapPush(ndx, ndz, dPx, isLateTrap, !isLateTrap);
        return true;
      }
    }
    return false;
  }

  // なぞる（ダイレクトパス）
  function directPass({ tx, tz, curve = 0, loft = false, power = 1.0 }) {
    if (st.phase !== 'incoming') return false;
    const tRemain = st.arriveT - st.elapsed;
    if (tRemain > 1.55) return false;
    const dMate = dist2(tx, tz, st.mate.x, st.mate.z);
    st.queuedDirect = { tx, tz, snapMate: dMate <= 3.0, curve, loft, power };
    st.queuedFlick = null;
    st.events.push({ type: 'queued_direct', snapMate: dMate <= 3.0 });
    return true;
  }

  // トラップ持ち出しの実行（BRIEF2 §3 のずれ式）
  function executeTrapPush(reqDx, reqDz, distPx, isLateTrap, afterStop, earlyLead = 0) {
    const pushDist = lerp(1.5, 3.0, clamp((distPx - 12) / (80 - 12), 0, 1));
    const dfDist = dist2(st.me.x, st.me.z, st.df.x, st.df.z);

    // 来た向きへ戻す（後ろへ出す）ほど難しい
    const toPasserX = st.passer.x - st.me.x, toPasserZ = st.passer.z - st.me.z;
    const tpL = Math.hypot(toPasserX, toPasserZ) || 1;
    const backAlign = clamp((reqDx * toPasserX + reqDz * toPasserZ) / tpL, 0, 1);
    const backwardExtra = clamp(reqDz, 0, 1); // 完全に後ろ(+z)方向

    // ずれ（ラジアン＆距離比）：ctl が主、球速・高さ・角度・DF 距離（cmp で軽減）・タイミング
    const baseAng = lerp(0.23, 0.06, ctl01);
    const spdPen = Math.max(0, (st.inSpeed - 11.0) / 8.0) * lerp(0.08, 0.025, cmp01);
    const heightPen = st.kind === 'chest' ? lerp(0.085, 0.025, ctl01) : st.kind === 'bounce' ? lerp(0.045, 0.015, ctl01) : 0;
    const anglePen = (backAlign * 0.14 + backwardExtra * 0.10) * lerp(1.15, 0.55, ctl01);
    const dfPen = clamp((4.8 - dfDist) / 2.2, 0, 1) * lerp(0.09, 0.02, cmp01);
    const earlyPen = earlyLead > 0.7 ? clamp((earlyLead - 0.7) * 0.09, 0, 0.06) : 0;
    const latePen = isLateTrap ? 0.14 : 0;
    const totalAngSpread = baseAng + spdPen + heightPen + anglePen + dfPen + earlyPen + latePen;

    const angErr = (rng() - 0.5) * 2 * totalAngSpread;
    const ca = Math.cos(angErr), sa = Math.sin(angErr);
    const actDx = reqDx * ca - reqDz * sa;
    const actDz = reqDx * sa + reqDz * ca;

    const distSpread = lerp(0.28, 0.06, ctl01) + (isLateTrap ? 0.14 : 0) + (st.kind === 'chest' ? 0.06 : 0);
    const actDist = clamp(pushDist * (1 + (rng() - 0.5) * 2 * distSpread), 1.0, 3.6);

    st.carryDir = { x: actDx, z: actDz };
    st.carryDist = actDist;
    st.wasFirstTouch = !afterStop;
    st.touchErrDeg = Math.abs(angErr) * (180 / Math.PI);
    st.errSum += st.touchErrDeg;
    st.errCount++;

    // ボールを持ち出し方向へ転がす（ball.js の物理）
    const b = st.ball;
    b.x = st.me.x + actDx * 0.35;
    b.z = st.me.z + actDz * 0.35;
    b.y = BALL_R;
    const v0 = clamp(groundV0(actDist + 0.8, 1.6), 4.2, 11.2);
    b.vx = actDx * v0; b.vz = actDz * v0; b.vy = 0; b.spin = 0;

    st.phase = 'carry';
    st.carryT = 0;
    st.meHasBall = false;
    st.me.fx = actDx; st.me.fz = actDz;

    const clipKind = st.kind === 'chest' ? 'trap_chest'
      : (actDx > 0.15 ? 'trap_r' : actDx < -0.15 ? 'trap_l' : (foot === 'L' ? 'trap_l' : 'trap_r'));
    st.events.push({
      type: 'trap_touch',
      kind: st.kind,
      clipKind,
      firstTouch: st.wasFirstTouch,
      late: isLateTrap,
      errDeg: st.touchErrDeg,
      dx: actDx, dz: actDz, dist: actDist,
    });
  }

  function executeDirectPass(qd) {
    const b = st.ball;
    const tx = qd.snapMate ? st.mate.x : qd.tx;
    const tz = qd.snapMate ? st.mate.z : qd.tz;
    const dx = tx - st.me.x, dz = tz - st.me.z;
    const dist = Math.max(2.0, Math.hypot(dx, dz));
    const ux = dx / dist, uz = dz / dist;

    // ダイレクトパスのずれ（ctl + cmp）
    const spread = lerp(0.18, 0.03, ctl01) + (st.kind === 'chest' ? 0.06 : 0) + lerp(0.06, 0.01, cmp01);
    const err = (rng() - 0.5) * 2 * spread;
    const ca = Math.cos(err), sa = Math.sin(err);
    const vxDir = ux * ca - uz * sa, vzDir = ux * sa + uz * ca;

    b.x = st.me.x + vxDir * 0.4; b.z = st.me.z + vzDir * 0.4; b.y = BALL_R;
    if (qd.loft) {
      const sol = loftV0(dist, 0.44, BALL_R);
      b.vx = vxDir * sol.v0 * Math.cos(0.44);
      b.vz = vzDir * sol.v0 * Math.cos(0.44);
      b.vy = sol.v0 * Math.sin(0.44);
    } else {
      const v0 = clamp(groundV0(dist, 5.5) * clamp(qd.power || 1, 0.8, 1.25), 11.0, 21.0);
      b.vx = vxDir * v0; b.vz = vzDir * v0; b.vy = 0;
    }
    b.spin = clamp((qd.curve || 0) * 6, -3, 3);
    st.me.fx = vxDir; st.me.fz = vzDir;
    st.phase = 'direct';
    st.carryT = 0;
    st.events.push({ type: 'direct_kick', snapMate: qd.snapMate, foot });
  }

  function finishDelivery(outcome, detail = {}) {
    st.phase = 'post';
    st.postT = 0.75;
    st.me.v = 0;
    st.df.v = 0;
    if (outcome === 'gate_first') {
      st.passed++;
      st.firstTouchPasses++;
      const accBonus = clamp(1 - st.touchErrDeg / 20, 0, 1) * 1.8;
      st.pts += 11.9 + accBonus;
    } else if (outcome === 'gate_stop') {
      st.passed++;
      const accBonus = clamp(1 - st.touchErrDeg / 20, 0, 1) * 1.0;
      st.pts += 8.2 + accBonus;
    } else if (outcome === 'direct_ok') {
      st.passed++;
      st.directPasses++;
      st.pts += 12.2;
    } else if (outcome === 'stolen') {
      st.stolen++;
      st.pts = Math.max(0, st.pts - 2.0);
    } else {
      st.missed++;
    }
    st.events.push({ type: 'outcome', outcome, ...detail });
  }

  function step(dt = DT) {
    if (st.phase === 'done') return;
    st.elapsed += dt;
    st.timeLeft = Math.max(0, (total - st.idx) * 3.6 - (st.phase === 'post' ? 3.2 : st.phase === 'carry' ? 2.2 : 0.8));

    if (st.phase === 'windup') {
      st.windupT -= dt;
      if (st.windupT <= 0) launchPass();
      return;
    }

    if (st.phase === 'incoming') {
      const prevD = dist2(st.ball.x, st.ball.z, ME_POS.x, ME_POS.z);
      stepBall(st.ball, dt);
      const curD = dist2(st.ball.x, st.ball.z, ME_POS.x, ME_POS.z);

      // DF が片側からじわっと寄せてくる（到着時に 3.2〜4.8m になる速さ）
      const dfDist = dist2(st.df.x, st.df.z, st.me.x, st.me.z);
      const wantDfDist = 3.6;
      if (dfDist > wantDfDist) {
        const ddx = st.me.x - st.df.x, ddz = st.me.z - st.df.z;
        const spd = clamp((dfDist - wantDfDist) / Math.max(0.25, st.arriveT - st.elapsed), 2.2, 5.2);
        const mv = Math.min(dfDist - wantDfDist, spd * dt);
        st.df.x += (ddx / dfDist) * mv;
        st.df.z += (ddz / dfDist) * mv;
        st.df.fx = ddx / dfDist; st.df.fz = ddz / dfDist;
        st.df.v = mv / Math.max(dt, 1e-4);
      } else {
        st.df.v = 0;
      }

      // 自分は来るボールの方向へ自然に向きを合わせる
      const bdx = st.ball.x - st.me.x, bdz = st.ball.z - st.me.z;
      const bd = Math.hypot(bdx, bdz) || 1;
      st.me.fx = bdx / bd; st.me.fz = bdz / bd;

      // ボールが自分に届いた判定（半径 0.58m 以内、または通り過ぎた）
      const passedMe = curD > prevD && prevD < 1.05;
      if (curD <= 0.58 || passedMe || st.elapsed >= st.arriveT + 0.12) {
        st.ball.x = st.me.x; st.ball.z = st.me.z;
        if (st.queuedDirect) {
          executeDirectPass(st.queuedDirect);
        } else if (st.queuedFlick) {
          const q = st.queuedFlick;
          const lead = Math.max(0, st.elapsed - q.queuedAt);
          executeTrapPush(q.dx, q.dz, q.distPx, false, false, lead);
        } else {
          // 何もしない → 足もとに止める
          st.ball.vx = st.ball.vy = st.ball.vz = 0;
          st.ball.y = BALL_R;
          st.phase = 'stopped';
          st.stoppedT = 0;
          const clipKind = st.kind === 'chest' ? 'trap_chest' : (foot === 'L' ? 'trap_l' : 'trap_r');
          st.events.push({ type: 'trap_stop', kind: st.kind, clipKind });
        }
      }
      return;
    }

    if (st.phase === 'stopped') {
      st.stoppedT += dt;
      // 足もとに止めると DF が寄せてくる（1.0 秒以内に弾けば持ち出せる、遅いと奪われる）
      const ddx = st.me.x - st.df.x, ddz = st.me.z - st.df.z;
      const d = Math.hypot(ddx, ddz) || 1;
      const dfSpd = 3.2;
      const mv = Math.min(d, dfSpd * dt);
      st.df.x += (ddx / d) * mv; st.df.z += (ddz / d) * mv;
      st.df.fx = ddx / d; st.df.fz = ddz / d; st.df.v = mv / Math.max(dt, 1e-4);

      if (st.stoppedT >= 1.02 || d <= 0.95) {
        // 奪われた
        st.ball.vx = -st.df.fx * 6; st.ball.vz = -st.df.fz * 6;
        finishDelivery('stolen', { reason: 'slow' });
      }
      return;
    }

    if (st.phase === 'carry') {
      st.carryT += dt;
      const prevBx = st.ball.x, prevBz = st.ball.z;
      stepBall(st.ball, dt);

      // 自分が持ち出したボールを追って運ぶ（drb が効く。最初の 0.22 秒はトラップのフォロー）
      const meSpd = lerp(5.4, 7.6, drb01);
      const toBx = st.ball.x - st.me.x, toBz = st.ball.z - st.me.z;
      const dBall = Math.hypot(toBx, toBz);

      if (st.carryT < 0.22) {
        st.me.v = 0;
      } else if (!st.meHasBall && dBall > 0.55) {
        const mv = Math.min(dBall - 0.35, meSpd * dt);
        st.me.x += (toBx / dBall) * mv;
        st.me.z += (toBz / dBall) * mv;
        st.me.fx = toBx / dBall; st.me.fz = toBz / dBall;
        st.me.v = mv / Math.max(dt, 1e-4);
      } else {
        st.meHasBall = true;
        // 持ち出した方向のまま走り抜ける（自動補正はしない＝§3 遵守）
        const mv = meSpd * 0.92 * dt;
        st.me.x += st.carryDir.x * mv;
        st.me.z += st.carryDir.z * mv;
        st.me.fx = st.carryDir.x; st.me.fz = st.carryDir.z;
        st.me.v = mv / Math.max(dt, 1e-4);
        st.ball.x = st.me.x + st.carryDir.x * 0.55;
        st.ball.z = st.me.z + st.carryDir.z * 0.55;
        st.ball.vx = st.carryDir.x * (meSpd * 0.92);
        st.ball.vz = st.carryDir.z * (meSpd * 0.92);
      }

      // DF はボールを全力で追う
      const dfToBx = st.ball.x - st.df.x, dfToBz = st.ball.z - st.df.z;
      const dfBallD = Math.hypot(dfToBx, dfToBz) || 1;
      const dfSpd = 6.35;
      const dfMv = Math.min(dfBallD, dfSpd * dt);
      st.df.x += (dfToBx / dfBallD) * dfMv;
      st.df.z += (dfToBz / dfBallD) * dfMv;
      st.df.fx = dfToBx / dfBallD; st.df.fz = dfToBz / dfBallD;
      st.df.v = dfMv / Math.max(dt, 1e-4);

      // ゲート通過判定
      const g = st.gate;
      if (segIntersect(prevBx, prevBz, st.ball.x, st.ball.z, g.ax, g.az, g.bx, g.bz)) {
        finishDelivery(st.wasFirstTouch ? 'gate_first' : 'gate_stop', { errDeg: st.touchErrDeg });
        return;
      }

      // DF に取られた判定
      const newDfD = dist2(st.df.x, st.df.z, st.ball.x, st.ball.z);
      if (newDfD <= 1.05) {
        st.ball.vx = st.df.fx * 5; st.ball.vz = st.df.fz * 5;
        finishDelivery('stolen', { reason: 'df' });
        return;
      }

      // ゲート距離を超えたのに通っていない、または時間切れ
      const distFromStart = dist2(st.ball.x, st.ball.z, ME_POS.x, ME_POS.z);
      if (distFromStart > g.dist + 2.2 || st.carryT > 1.75) {
        finishDelivery('miss');
      }
      return;
    }

    if (st.phase === 'direct') {
      st.carryT += dt;
      const prevBx = st.ball.x, prevBz = st.ball.z;
      const ev = stepBall(st.ball, dt);
      // DF がインターセプトを試みる
      const dfD = dist2(st.df.x, st.df.z, st.ball.x, st.ball.z);
      if (dfD < 0.95 && st.ball.y < 1.85) {
        st.ball.vx *= -0.3; st.ball.vz *= -0.3;
        finishDelivery('stolen', { reason: 'intercept' });
        return;
      }
      // 味方（半径 2.4m）またはゲート通過＋味方方向へ届けばダイレクト成功
      const dMate = dist2(st.ball.x, st.ball.z, st.mate.x, st.mate.z);
      if (dMate < 2.3) {
        st.ball.vx = st.ball.vy = st.ball.vz = 0;
        finishDelivery('direct_ok');
        return;
      }
      if (ev?.type === 'out' || st.carryT > 1.6 || (dist2(prevBx, prevBz, st.mate.x, st.mate.z) < dMate && dMate < 4.5 && st.carryT > 0.35)) {
        finishDelivery(dMate < 3.0 ? 'direct_ok' : 'miss');
      }
      return;
    }

    if (st.phase === 'post') {
      stepBall(st.ball, dt);
      st.postT -= dt;
      if (st.postT <= 0) {
        if (st.idx + 1 < total) setupDelivery(st.idx + 1);
        else st.phase = 'done';
      }
    }
  }

  function result() {
    const score = Math.round(clamp(st.pts, 0, 100));
    const avgErr = st.errCount > 0 ? +(st.errSum / st.errCount).toFixed(1) : 0;
    const stats = {
      passed: st.passed,
      total,
      firstTouch: st.firstTouchPasses,
      direct: st.directPasses,
      stolen: st.stolen,
      avgErrDeg: avgErr,
    };
    let summary;
    if (st.passed >= 7 && st.firstTouchPasses + st.directPasses >= 6) {
      summary = `${total}本中${st.passed}本成功。ファーストタッチが正確だ`;
    } else if (st.passed >= 5) {
      summary = `${total}本中${st.passed}本を通した。空いた側へ運べている`;
    } else if (st.passed >= 3) {
      summary = `${total}本中${st.passed}本。来る前に弾いて先へ持ち出したい`;
    } else {
      summary = `${st.stolen}回奪われた。DFと逆側へ素早く弾こう`;
    }
    return {
      score,
      stats,
      summary,
      displayStats: [
        ['成功', `${st.passed}/${total}`],
        ['1stタッチ', `${st.firstTouchPasses + st.directPasses}本`],
        ['奪われ', `${st.stolen}回`],
      ],
    };
  }

  return { state: st, flick, directPass, step, result };
}
