// シュート練習のロジック（three.js・DOM を使わない）
import { makeBall, stepBall, predict, aim } from '../../match/ball.js';
import { HZ, GOAL_HW, GOAL_H, BALL_R, DT } from '../../match/const.js';
import { makeRng, clamp, lerp, effAttr, attr01 } from '../common/rng.js';

export const SHOOT_SPOTS = [
  { x: -3.2, z: -35.8 },
  { x: 3.8, z: -36.4 },
  { x: 0.0, z: -33.6 },
  { x: -6.8, z: -39.2 },
  { x: 6.5, z: -38.8 },
  { x: -0.8, z: -37.5 },
];

const SHOT_TIME = 5.5;
const GK_Z = -50.8;

export function createShootLogic(me, seed = 12345) {
  const rng = makeRng(seed ^ 0x1001);
  const sht = effAttr(me, 'sht');
  const pow = effAttr(me, 'pow');
  const cmp = effAttr(me, 'cmp');
  const crv = effAttr(me, 'crv');

  const sht01 = attr01(sht), pow01 = attr01(pow), cmp01 = attr01(cmp), crv01 = attr01(crv);
  const totalShots = SHOOT_SPOTS.length;

  const st = {
    phase: 'ready', // 'ready' | 'windup' | 'flight' | 'post' | 'done'
    idx: 0,
    totalShots,
    timeLeft: totalShots * SHOT_TIME,
    shotClock: SHOT_TIME,
    elapsed: 0,
    me: { x: 0, z: -34, fx: 0, fz: -1, v: 0 },
    gk: { x: 0, y: 0, z: GK_Z, vx: 0, diveDir: 0, diveT: 0, diveTargetX: 0, diveTargetY: 1.0, reactLeft: 0, saved: false },
    ball: makeBall(),
    windup: null,
    postTimer: 0,
    pts: 0,
    goals: 0,
    corners: 0,
    saves: 0,
    misses: 0,
    quickSum: 0,
    events: [],
    lastOutcome: null,
  };

  function setupShot(i) {
    st.idx = i;
    const sp = SHOOT_SPOTS[i];
    const jx = (rng() - 0.5) * 0.8, jz = (rng() - 0.5) * 0.6;
    const bx = sp.x + jx, bz = sp.z + jz;
    const dx = -bx, dz = -HZ - bz, len = Math.hypot(dx, dz) || 1;
    // 助走の位置：ボールの 2.5m 後ろ、蹴る足と反対の側へ 0.8m（右足なら左から入る）
    const side = (me?.foot === 'L' ? -1 : 1) * 0.8, lx = dz / len, lz = -dx / len;
    st.me.x = bx - (dx / len) * 2.5 + lx * side;
    st.me.z = bz - (dz / len) * 2.5 + lz * side;
    st.me.fx = dx / len;
    st.me.fz = dz / len;
    st.me.v = 0;

    st.ball = makeBall();
    st.ball.x = bx; st.ball.y = BALL_R; st.ball.z = bz;

    st.gk.x = clamp(bx * 0.24 + (rng() - 0.5) * 0.35, -1.7, 1.7);
    st.gk.y = 0; st.gk.z = GK_Z; st.gk.vx = 0;
    st.gk.diveDir = 0; st.gk.diveT = 0; st.gk.saved = false; st.gk.reactLeft = 0;

    st.phase = 'ready';
    st.shotClock = SHOT_TIME;
    st.windup = null;
    st.lastOutcome = null;
    st.events.push({ type: 'ready', idx: i, bx, bz });
  }

  setupShot(0);

  // 入力：tx（ゴール面 x）, ty（高さ 0.2〜2.6）, curve（-0.35〜0.35）, loft（bool）
  function shoot({ tx, ty = 1.0, curve = 0, loft = false }) {
    if (st.phase !== 'ready') return false;
    const quick = clamp(1 - (SHOT_TIME - st.shotClock) / SHOT_TIME, 0, 1);
    // 能力によるぶれ（sht・cmp）
    const acc = 0.6 * sht01 + 0.4 * cmp01;
    const sigmaX = lerp(0.92, 0.16, acc);
    const sigmaY = lerp(0.55, 0.12, acc);
    const aimX = clamp(tx, -6.5, 6.5) + rng.normal() * sigmaX;
    const aimY = clamp(ty + rng.normal() * sigmaY, 0.18, 3.1);

    const cVal = clamp(curve, -0.35, 0.35);
    // ふくらみ 0.1 で 1〜1.5（22m で曲がり 0.45〜0.7m）、0.25 で 2.5〜3.8（1.1〜1.7m）。前は 6 倍までで、ほとんど曲がって見えなかった（ゆうてぃー）
    const spin = -cVal * lerp(10, 15, crv01);
    const speed = loft ? lerp(16.0, 20.5, pow01) : lerp(19.5, 29.0, pow01);

    const sol = aim(st.ball, aimX, aimY, -HZ, speed, spin);
    let vx, vy, vz;
    if (sol) {
      ({ vx, vy, vz } = sol);
    } else {
      const dx = aimX - st.ball.x, dz = -HZ - st.ball.z, d = Math.hypot(dx, dz) || 1;
      vx = (dx / d) * speed; vz = (dz / d) * speed; vy = 4.5;
    }

    // 向きを蹴る方向へ
    const dirL = Math.hypot(vx, vz) || 1;
    st.me.fx = vx / dirL; st.me.fz = vz / dirL;

    st.phase = 'windup';
    // 助走して蹴る（ゆうてぃー「ただ足を振っているだけ」）：軸足を置く所（ボールの 0.5m 後ろ・0.2m 横）まで 0.6 秒で走り、
    // 当たる 0.3 秒前に蹴る動きを始める（view が動きの当たる時刻を setHit で合わせる）
    const bl = Math.hypot(vx, vz) || 1, ux = vx / bl, uz = vz / bl, sd = (me?.foot === 'L' ? -1 : 1) * 0.2;
    const px = st.ball.x - ux * 0.5 + uz * sd, pz = st.ball.z - uz * 0.5 - ux * sd;
    st.windup = {
      t: 0,
      hit: 0.6, kicked: false, sx: st.me.x, sz: st.me.z, px, pz,
      vx, vy, vz, spin,
      aimX, aimY,
      curve: Math.abs(cVal),
      loft,
      quick,
    };
    return true;
  }
  // 蹴る動きの当たる時刻に、ボールが飛び出す時刻を合わせる（view から。t＝いまから当たるまでの秒数）
  function setHit(t) {
    if (st.phase !== 'windup' || !st.windup?.kicked) return;
    st.windup.hit = st.windup.t + clamp(t, 0.15, 0.6);
  }

  function launchBall() {
    const w = st.windup;
    st.ball.vx = w.vx; st.ball.vy = w.vy; st.ball.vz = w.vz; st.ball.spin = w.spin;
    st.phase = 'flight';

    // GK が弾道を予測して反応
    const path = predict(st.ball, 2.6, 0.033);
    let cross = null;
    for (let i = 1; i < path.length; i++) {
      if (path[i].z <= GK_Z) {
        const a = path[i - 1], b = path[i];
        const f = clamp((GK_Z - a.z) / (b.z - a.z || -1e-6), 0, 1);
        cross = { t: lerp(a.t, b.t, f), x: lerp(a.x, b.x, f), y: lerp(a.y, b.y, f) };
        break;
      }
    }
    const curveDelay = Math.min(0.14, Math.abs(w.spin) * 0.03) + (w.loft ? 0.06 : 0);
    st.gk.reactLeft = 0.27 + curveDelay + rng() * 0.05;
    if (cross && Math.abs(cross.x) < GOAL_HW + 1.4 && cross.y < GOAL_H + 1.0) {
      st.gk.diveTargetX = clamp(cross.x + rng.normal() * 0.24, -GOAL_HW + 0.15, GOAL_HW - 0.15);
      st.gk.diveTargetY = clamp(cross.y, 0.25, GOAL_H);
    } else {
      st.gk.diveTargetX = st.gk.x;
      st.gk.diveTargetY = 1.0;
    }
    st.gk.diveDir = 0;
    st.gk.diveT = 0;
    st.events.push({ type: 'launch' });
  }

  function finishShot(outcome, info = {}) {
    st.phase = 'post';
    st.postTimer = 1.35;
    st.lastOutcome = { outcome, ...info };
    if (outcome === 'goal') {
      st.goals++;
      const gx = Math.abs(info.x ?? 0), gy = info.y ?? 0.5;
      const cornerX = clamp((gx - 1.3) / 2.0, 0, 1);
      const cornerY = clamp((gy - 1.2) / 1.0, 0, 1);
      const isCorner = cornerX > 0.45 || cornerY > 0.55;
      if (isCorner) st.corners++;
      const cornerPts = (cornerX * 3.0 + cornerY * 1.4);
      const quickPts = (st.windup?.quick ?? 0) * 1.5;
      const techPts = ((st.windup?.curve ?? 0) > 0.04 ? 0.8 : 0) + (st.windup?.loft ? 0.8 : 0);
      st.pts += 12.6 + cornerPts + quickPts + techPts;
      st.quickSum += st.windup?.quick ?? 0;
      st.events.push({ type: 'goal', corner: isCorner, x: info.x, y: info.y });
    } else if (outcome === 'save') {
      st.saves++;
      st.pts += 2.5;
      st.events.push({ type: 'save' });
    } else if (outcome === 'post') {
      st.misses++;
      st.pts += 3.0;
      st.events.push({ type: 'post' });
    } else {
      st.misses++;
      st.events.push({ type: outcome });
    }
  }

  function step(dt = DT) {
    if (st.phase === 'done') return;
    st.elapsed += dt;

    if (st.phase === 'ready') {
      st.shotClock -= dt;
      st.timeLeft = Math.max(0, (totalShots - 1 - st.idx) * SHOT_TIME + st.shotClock);
      if (st.shotClock <= 0) {
        finishShot('timeout');
      }
      return;
    }

    if (st.phase === 'windup') {
      const w = st.windup;
      w.t += dt;
      // 助走：軸足を置く所へ（終わりだけ少しゆるめる）
      const runT = 0.6, f = clamp(w.t / runT, 0, 1), e = f < 0.8 ? f / 0.9 : 0.889 + (1 - (1 - (f - 0.8) / 0.2) ** 2) * 0.111;
      const nx = lerp(w.sx, w.px, e), nz = lerp(w.sz, w.pz, e);
      st.me.v = f < 1 ? Math.hypot(nx - st.me.x, nz - st.me.z) / Math.max(dt, 1e-4) : Math.max(0, st.me.v - dt * 8);
      st.me.x = nx; st.me.z = nz;
      if (!w.kicked && w.t >= w.hit - 0.3) { w.kicked = true; st.events.push({ type: 'kick', foot: me?.foot || 'R', power: w.loft ? 0.8 : 1 }); }
      if (w.t >= w.hit) launchBall();
      return;
    }

    if (st.phase === 'flight' || st.phase === 'post') st.me.v = Math.max(0, st.me.v - dt * 6);
    if (st.phase === 'flight') {
      const prevZ = st.ball.z;
      const ev = stepBall(st.ball, dt);

      // GK 移動＆ダイブ
      if (st.gk.reactLeft > 0) {
        st.gk.reactLeft -= dt;
      } else {
        const dx = st.gk.diveTargetX - st.gk.x;
        if (!st.gk.diveDir && Math.abs(dx) > 0.55 && st.ball.z < -41) {
          st.gk.diveDir = Math.sign(dx);
          st.gk.diveT = 0;
        }
        const spd = st.gk.diveDir ? 4.0 : 3.2;
        const mv = clamp(dx, -spd * dt, spd * dt);
        st.gk.x += mv;
        st.gk.vx = mv / Math.max(dt, 1e-4);
        if (st.gk.diveDir) {
          st.gk.diveT = Math.min(1, st.gk.diveT + dt * 2.1);
          st.gk.y = Math.sin(st.gk.diveT * Math.PI) * clamp(st.gk.diveTargetY * 0.42, 0.12, 0.8);
        }
      }

      // GK との接触判定（GK_Z を通過した瞬間）
      if (!st.gk.saved && prevZ >= GK_Z && st.ball.z <= GK_Z) {
        const f = clamp((GK_Z - prevZ) / (st.ball.z - prevZ || -1e-6), 0, 1);
        const bx = lerp(st.ball.x - st.ball.vx * dt, st.ball.x, f);
        const by = lerp(st.ball.y - st.ball.vy * dt, st.ball.y, f);
        const rx = st.gk.diveDir ? 0.92 : 0.68;
        const reachY = st.gk.diveDir ? 1.85 : 2.02;
        const distX = Math.abs(bx - st.gk.x);
        const distY = by - (st.gk.y + 0.92);
        const norm = (distX / rx) ** 2 + (distY / (reachY * 0.54)) ** 2;
        if (norm <= 1.0 && by <= reachY + 0.18) {
          st.gk.saved = true;
          st.ball.vz = Math.abs(st.ball.vz) * 0.32 + 2.5;
          st.ball.vx = (bx - st.gk.x) * 3.5 + (rng() - 0.5) * 2;
          st.ball.vy = Math.max(1.8, Math.abs(st.ball.vy) * 0.4 + 1.5);
          finishShot('save');
          return;
        }
      }

      if (ev?.type === 'goal' && ev.side === -1) {
        finishShot('goal', { x: st.ball.x, y: st.ball.y });
        return;
      }
      if (ev?.type === 'post') {
        st.events.push({ type: 'postHit' });
      }
      if (ev?.type === 'out') {
        finishShot(ev.type === 'out' && st.events.some((e) => e.type === 'postHit') ? 'post' : 'miss');
        return;
      }
      const sp = Math.hypot(st.ball.vx, st.ball.vz);
      if (sp < 1.2 && st.ball.y <= BALL_R + 0.05) {
        finishShot('miss');
      }
      return;
    }

    if (st.phase === 'post') {
      stepBall(st.ball, dt);
      if (st.gk.diveDir) {
        st.gk.diveT = Math.min(1, st.gk.diveT + dt * 1.4);
        st.gk.y = Math.max(0, Math.sin(st.gk.diveT * Math.PI) * 0.5);
      }
      st.postTimer -= dt;
      if (st.postTimer <= 0) {
        if (st.idx + 1 < totalShots) setupShot(st.idx + 1);
        else st.phase = 'done';
      }
    }
  }

  function result() {
    const score = Math.round(clamp(st.pts, 0, 100));
    const stats = { goals: st.goals, shots: totalShots, corners: st.corners, saves: st.saves };
    let summary;
    if (st.goals >= 5 && st.corners >= 3) summary = `${totalShots}本中${st.goals}本を決めた。隅を鋭く射抜いている`;
    else if (st.goals >= 4) summary = `${totalShots}本中${st.goals}本を決めた。コースを狙えている`;
    else if (st.goals >= 2) summary = `${totalShots}本中${st.goals}本。もう少し隅を意識したい`;
    else if (st.goals === 1) summary = `${totalShots}本中1本。落ち着いて枠へ流し込みたい`;
    else summary = `${totalShots}本とも決められず。なぞる線を見直したい`;
    return {
      score,
      stats,
      summary,
      displayStats: [
        ['ゴール', `${st.goals}/${totalShots}`],
        ['隅コース', `${st.corners}本`],
        ['セーブ', `${st.saves}本`],
      ],
    };
  }

  return { state: st, setHit, shoot, step, result };
}
