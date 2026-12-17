// PK ストップ（GK ダイブ）練習のロジック（6本。three.js・DOM を使わない）
// BRIEF2.md §1-2：
//   ・助走（1.2〜2.0秒）の最後の 1.2 秒（実時間）は 0.3 倍スロー
//   ・蹴ってからも枠内シュートとして 0.3 倍・最長 0.8 秒（実時間）
//   ・蹴る前にスワイプ＝先に跳ぶ（遠くまで届くが、キッカーの落ち着き 0〜40% で逆を蹴られる）
//   ・蹴ってからスワイプ＝反応のダイブ（gkr と残り時間で届く範囲が決まる）
//   ・読みの手がかり：助走角度と軸足つま先の向き（gkp で 55〜80% の確かさ）
//   ・キャッチかはじくかは gkc・球速・高さで自動
import { makeBall, stepBall, aim } from '../../match/ball.js';
import { HZ, GOAL_HW, GOAL_H, BALL_R, DT } from '../../match/const.js';
import { makeRng, clamp, lerp, effAttr, attr01 } from '../common/rng.js';

export const PK_GK_Z = 52.0;       // ゴールライン（52.5）のすぐ前
export const PK_SPOT_Z = 41.5;     // ペナルティスポット（ゴールラインから 11m）
const TOTAL_PKS = 6;
const SLOW_RATE = 0.3;
const RUNUP_SLOW_REAL = 1.2;       // 助走終盤のスロー実時間（秒） → シム時間 0.36 秒
const RUNUP_SLOW_SIM = RUNUP_SLOW_REAL * SLOW_RATE;
const FLIGHT_SLOW_MAX_REAL = 0.8;  // 蹴った後のスロー最長実時間（秒）

export function createPkLogic(me, seed = 12345) {
  const rng = makeRng(seed ^ 0x70c3);
  const gkr = effAttr(me, 'gkr');
  const gkc = effAttr(me, 'gkc');
  const gkp = effAttr(me, 'gkp');
  const gkr01 = attr01(gkr), gkc01 = attr01(gkc), gkp01 = attr01(gkp);

  const st = {
    phase: 'runup', // 'runup' | 'flight' | 'post' | 'done'
    idx: 0,
    total: TOTAL_PKS,
    elapsed: 0,      // 実時間（秒）
    simElapsed: 0,   // シム時間（秒）
    timeLeft: TOTAL_PKS * 4.8,
    slowActive: false,
    slowPhase: 'none', // 'none' | 'runup' | 'flight'
    flightSlowReal: 0,
    gk: {
      x: 0, y: 0, z: PK_GK_Z,
      vx: 0, fx: 0, fz: -1,
      diveDir: 0, diveT: 0, diving: false, earlyDive: false,
      targetX: 0, targetY: 1.0,
      acted: false,
      diveReactRemain: 0.45,
    },
    kicker: {
      x: 0, z: 36.8,
      startX: 0, startZ: 36.8,
      fx: 0, fz: 1, v: 0,
      plantYaw: 0,        // 軸足・体の向き（3D 手がかり）
      tellSide: 1,        // 手がかりが示す側 (-1 | 0 | 1)
      tellReliable: true, // 手がかりが本当か
      composure: 0.2,     // 先に跳んだときに逆を蹴る確率（0〜0.40）
    },
    ball: makeBall(),
    shotPlan: null, // { side, tx, ty, speed, spin, switched }
    runupDur: 1.5,
    runupRemain: 1.5,
    postT: 0,
    pts: 0,
    saved: 0,
    catches: 0,
    parries: 0,
    conceded: 0,
    wrongFooted: 0,
    events: [],
  };

  function setupPk(i) {
    st.idx = i;
    st.phase = 'runup';
    st.slowActive = false;
    st.slowPhase = 'none';
    st.flightSlowReal = 0;
    st.postT = 0;

    // コース決定：何もしない（真ん中立ち）が 15 点以下になるよう真ん中は低確率（11%）
    const rCourse = rng();
    const trueSide = rCourse < 0.11 ? 0 : rCourse < 0.555 ? -1 : 1;
    const tx = trueSide === 0
      ? (rng() - 0.5) * 0.72
      : trueSide * rng.range(1.65, GOAL_HW - 0.34);
    const ty = rng.range(0.28, GOAL_H - 0.30);
    const speed = rng.range(22.2, 26.8);
    const spin = (rng() - 0.5) * 1.8;

    // gkp による読みの手がかりの確かさ（55〜80%）
    const reliableP = lerp(0.55, 0.80, gkp01);
    const tellReliable = rng() < reliableP;
    let tellSide;
    if (tellReliable) {
      tellSide = trueSide;
    } else {
      tellSide = trueSide === 0 ? (rng() < 0.5 ? -1 : 1) : -trueSide;
    }

    // 助走の開始位置：ななめに入るほど逆の隅へ蹴りやすい（左から入ると右隅、右から入ると左隅）
    const startZ = PK_SPOT_Z - rng.range(4.3, 5.2);
    const startX = tellSide === 0
      ? (rng() - 0.5) * 0.5
      : -tellSide * rng.range(1.45, 2.35);

    const runupDur = rng.range(1.22, 1.92);
    st.runupDur = runupDur;
    st.runupRemain = runupDur;

    const dx0 = -startX, dz0 = PK_SPOT_Z - startZ, d0 = Math.hypot(dx0, dz0) || 1;
    st.kicker = {
      x: startX, z: startZ,
      startX, startZ,
      fx: dx0 / d0, fz: dz0 / d0, v: 2.6,
      plantYaw: tellSide * 0.30, // 軸足のつま先・腰の開き（3D 手がかり）
      tellSide,
      tellReliable,
      composure: rng.range(0.0, 0.40),
    };

    st.shotPlan = { side: trueSide, tx, ty, speed, spin, switched: false };

    st.gk = {
      x: 0, y: 0, z: PK_GK_Z,
      vx: 0, fx: 0, fz: -1,
      diveDir: 0, diveT: 0, diving: false, earlyDive: false,
      targetX: 0, targetY: 1.0,
      acted: false,
      diveReactRemain: 0.45,
    };

    st.ball = makeBall();
    st.ball.x = 0; st.ball.z = PK_SPOT_Z; st.ball.y = BALL_R;

    st.events.push({ type: 'ready', idx: i, tellSide, trueSide });
  }

  setupPk(0);

  function launchKick() {
    st.phase = 'flight';
    st.flightSlowReal = 0;
    st.kicker.v = 0;

    const p = st.shotPlan;
    // 先に跳んでいた場合、キッカーの落ち着き（0〜40%）で逆隅へ蹴り替える
    if (st.gk.earlyDive && st.gk.diveDir !== 0 && rng() < st.kicker.composure) {
      const oppSide = -st.gk.diveDir;
      p.side = oppSide;
      p.tx = oppSide * rng.range(1.85, GOAL_HW - 0.42);
      p.switched = true;
    }

    const sol = aim(st.ball, p.tx, p.ty, HZ, p.speed, p.spin);
    if (sol) {
      st.ball.vx = sol.vx; st.ball.vy = sol.vy; st.ball.vz = sol.vz; st.ball.spin = p.spin;
    } else {
      const dx = p.tx - st.ball.x, dz = HZ - st.ball.z, d = Math.hypot(dx, dz) || 1;
      st.ball.vx = (dx / d) * p.speed; st.ball.vz = (dz / d) * p.speed; st.ball.vy = 2.6;
    }
    st.events.push({ type: 'kick', tx: p.tx, ty: p.ty, switched: p.switched });
  }

  // スワイプでダイブ（dxWorld: 横移動量 -3.8〜3.8、targetY: 高さ 0.2〜2.4）
  function dive({ dxWorld, targetY }) {
    if (st.phase !== 'runup' && st.phase !== 'flight') return false;
    if (st.gk.acted) return false;
    st.gk.acted = true;
    st.gk.diving = true;
    st.gk.earlyDive = st.phase === 'runup';

    let maxDist;
    if (st.gk.earlyDive) {
      // 山をはる：遠くまで届く
      maxDist = lerp(2.75, 3.85, gkr01);
      st.gk.diveReactRemain = 0.55;
    } else {
      // 蹴ってから反応：gkr と残りの時間で届く範囲が決まる
      const vz = Math.max(8, st.ball.vz);
      const tRemain = clamp((PK_GK_Z - st.ball.z) / vz, 0.08, 0.55);
      st.gk.diveReactRemain = tRemain;
      const timeFactor = clamp(tRemain / 0.36, 0.42, 1.05);
      maxDist = lerp(2.05, 3.55, gkr01) * timeFactor;
    }

    const moveX = clamp(dxWorld, -maxDist, maxDist);
    st.gk.targetX = clamp(st.gk.x + moveX, -GOAL_HW - 0.15, GOAL_HW + 0.15);
    st.gk.targetY = clamp(targetY, 0.22, GOAL_H);
    st.gk.diveDir = Math.abs(moveX) < 0.28 ? 0 : Math.sign(moveX);
    st.gk.diveT = 0;

    st.events.push({
      type: 'dive',
      dir: st.gk.diveDir,
      early: st.gk.earlyDive,
      targetX: st.gk.targetX,
      targetY: st.gk.targetY,
    });
    return true;
  }

  function finishPk(outcome) {
    st.phase = 'post';
    st.slowActive = false;
    st.slowPhase = 'none';
    st.gk.vx = 0;
    st.postT = 1.95; // ダイブ着地 → 0.3秒待機 → 起き上がりがしっかり見える時間
    if (outcome === 'catch') {
      st.saved++;
      st.catches++;
      st.pts += 18.2;
    } else if (outcome === 'parry') {
      st.saved++;
      st.parries++;
      st.pts += 15.0;
    } else {
      st.conceded++;
      if (st.shotPlan?.switched) st.wrongFooted++;
    }
    st.events.push({ type: 'outcome', outcome, switched: !!st.shotPlan?.switched });
  }

  // realDt（実時間）を受け取り、スロー倍率を反映して1コマ進める
  function step(realDt = DT) {
    if (st.phase === 'done') return { simDt: 0, slowActive: false };
    st.elapsed += realDt;
    st.timeLeft = Math.max(0, (TOTAL_PKS - st.idx) * 4.8 - (st.phase === 'post' ? 3.8 : st.phase === 'flight' ? 2.6 : 1.0));

    // スロー判定
    let slowRate = 1.0;
    if (st.phase === 'runup') {
      if (st.runupRemain <= RUNUP_SLOW_SIM) {
        slowRate = SLOW_RATE;
        st.slowActive = true;
        st.slowPhase = 'runup';
      } else {
        st.slowActive = false;
        st.slowPhase = 'none';
      }
    } else if (st.phase === 'flight') {
      if (!st.gk.acted && st.flightSlowReal < FLIGHT_SLOW_MAX_REAL) {
        slowRate = SLOW_RATE;
        st.flightSlowReal += realDt;
        st.slowActive = true;
        st.slowPhase = 'flight';
      } else {
        st.slowActive = false;
        st.slowPhase = 'none';
      }
    } else {
      st.slowActive = false;
      st.slowPhase = 'none';
    }

    const simDt = realDt * slowRate;
    st.simElapsed += simDt;

    if (st.phase === 'runup') {
      st.runupRemain -= simDt;
      const u = clamp(1 - st.runupRemain / st.runupDur, 0, 1);
      // キッカーがペナルティスポット手前（z = 40.9）まで助走
      const endZ = PK_SPOT_Z - 0.58;
      const endX = st.kicker.startX * 0.14;
      const nx = lerp(st.kicker.startX, endX, u);
      const nz = lerp(st.kicker.startZ, endZ, u);
      const vx = (nx - st.kicker.x) / Math.max(simDt, 1e-4);
      const vz = (nz - st.kicker.z) / Math.max(simDt, 1e-4);
      st.kicker.x = nx; st.kicker.z = nz;
      st.kicker.v = Math.hypot(vx, vz);

      // 終盤（軸足を置くタイミング）では、つま先・体の向きが tellSide 方向へ開く
      const baseDx = 0 - st.kicker.x, baseDz = PK_SPOT_Z - st.kicker.z;
      const baseAng = Math.atan2(baseDx, baseDz);
      const plantWeight = clamp((u - 0.62) / 0.38, 0, 1);
      const ang = baseAng + st.kicker.plantYaw * plantWeight;
      st.kicker.fx = Math.sin(ang);
      st.kicker.fz = Math.cos(ang);

      // 先に跳んだ場合は、助走終盤から GK が動き始める
      if (st.gk.diving && st.runupRemain <= 0.28) {
        const diveSpd = lerp(5.4, 7.6, gkr01);
        const dx = st.gk.targetX - st.gk.x;
        const mv = clamp(dx, -diveSpd * simDt, diveSpd * simDt);
        st.gk.x += mv;
        st.gk.diveT = Math.min(1, st.gk.diveT + simDt * 1.4);
      }

      if (st.runupRemain <= 0) {
        launchKick();
      }
      return { simDt, slowActive: st.slowActive };
    }

    if (st.phase === 'flight') {
      const prevZ = st.ball.z;
      const ev = stepBall(st.ball, simDt);

      if (st.gk.diving) {
        const diveSpd = lerp(6.8, 10.2, gkr01);
        const dx = st.gk.targetX - st.gk.x;
        const mv = clamp(dx, -diveSpd * simDt, diveSpd * simDt);
        st.gk.x += mv;
        st.gk.vx = mv / Math.max(simDt, 1e-4);
        st.gk.diveT = Math.min(1, st.gk.diveT + simDt * 2.1);
        st.gk.y = Math.sin(st.gk.diveT * Math.PI) * clamp(st.gk.targetY * 0.5, 0.1, 1.0);
      }

      // ゴールライン到達時のセーブ判定
      if (prevZ <= PK_GK_Z && st.ball.z >= PK_GK_Z) {
        const f = clamp((PK_GK_Z - prevZ) / (st.ball.z - prevZ || 1e-6), 0, 1);
        const bx = lerp(st.ball.x - st.ball.vx * simDt, st.ball.x, f);
        const by = lerp(st.ball.y - st.ball.vy * simDt, st.ball.y, f);

        const reactFactor = st.gk.earlyDive ? 1.04 : clamp(st.gk.diveReactRemain / 0.34, 0.55, 1.04);
        const reachX = st.gk.diving ? lerp(0.86, 1.38, gkr01) * reactFactor : lerp(0.46, 0.62, gkr01);
        const reachY = st.gk.diving ? lerp(0.82, 1.24, gkr01) : 0.98;
        const centerY = st.gk.diving ? clamp(st.gk.targetY, 0.35, 2.08) : 1.02;

        const nx = Math.abs(bx - st.gk.x) / reachX;
        const ny = Math.abs(by - centerY) / reachY;
        const norm = nx * nx + ny * ny;

        if (norm <= 1.0) {
          const centerFit = clamp(1 - Math.sqrt(norm), 0, 1);
          const highPen = Math.max(0, by - 1.35) * 0.24;
          const spdPen = Math.max(0, st.shotPlan.speed - 22.0) * 0.045;
          const catchP = clamp(lerp(0.16, 0.68, gkc01) + centerFit * 0.48 - highPen - spdPen, 0.08, 0.94);

          if (rng() < catchP) {
            st.ball.vx = st.ball.vy = st.ball.vz = 0;
            st.ball.x = st.gk.x; st.ball.y = Math.max(0.45, by); st.ball.z = PK_GK_Z;
            finishPk('catch');
          } else {
            // ゴール外へはじき出す
            const deflectDir = st.gk.diveDir || (bx >= 0 ? 1 : -1);
            st.ball.vz = -Math.abs(st.ball.vz) * 0.28 - 2.6;
            st.ball.vx = deflectDir * rng.range(4.2, 6.8);
            st.ball.vy = rng.range(2.2, 3.8);
            finishPk('parry');
          }
          return { simDt, slowActive: st.slowActive };
        }
      }

      if (ev?.type === 'goal' && ev.side === 1) {
        finishPk('goal');
        return { simDt, slowActive: st.slowActive };
      }
      if (ev?.type === 'out' || st.ball.z > HZ + 0.6) {
        finishPk('goal');
      }
      return { simDt, slowActive: st.slowActive };
    }

    if (st.phase === 'post') {
      stepBall(st.ball, realDt);
      st.gk.y = Math.max(0, st.gk.y - realDt * 1.8);
      st.postT -= realDt;
      if (st.postT <= 0) {
        if (st.idx + 1 < TOTAL_PKS) setupPk(st.idx + 1);
        else st.phase = 'done';
      }
    }
    return { simDt: realDt, slowActive: false };
  }

  function result() {
    const score = Math.round(clamp(st.pts, 0, 100));
    const stats = {
      saved: st.saved,
      total: TOTAL_PKS,
      catches: st.catches,
      parries: st.parries,
      conceded: st.conceded,
      wrongFooted: st.wrongFooted,
    };
    let summary;
    if (st.saved >= 5) summary = `${TOTAL_PKS}本中${st.saved}本をストップ！圧巻の読みと反応だ`;
    else if (st.saved >= 3) summary = `${TOTAL_PKS}本中${st.saved}本を止めた。コースをよく見極めている`;
    else if (st.saved >= 1) summary = `${TOTAL_PKS}本中${st.saved}本。助走の角度と軸足を見て跳びたい`;
    else summary = `${st.conceded}失点。スローでキッカーの動きを見てスワイプしよう`;

    return {
      score,
      stats,
      summary,
      displayStats: [
        ['セーブ', `${st.saved}/${TOTAL_PKS}`],
        ['キャッチ', `${st.catches}本`],
        ['失点', `${st.conceded}`],
      ],
    };
  }

  return { state: st, dive, step, result };
}
