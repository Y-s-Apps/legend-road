// GK セービング練習のロジック（シュート6本＋クロス2本。three.js・DOM を使わない）
import { makeBall, stepBall, aim, loftV0 } from '../../match/ball.js';
import { HZ, GOAL_HW, GOAL_H, BALL_R, DT } from '../../match/const.js';
import { makeRng, clamp, lerp, dist2, effAttr, attr01 } from '../common/rng.js';

// ゴールは z = +52.5。GK は z = 50.2 から -z（ペナルティエリア）を見る
const GK_BASE_Z = 50.2;
const POST_DIVE = 2.3;   // 横っ飛びのあと次の球まで（着地 → 0.3 秒 → 起き上がり 1.07 秒。早めに跳ぶと横っ飛びがゆっくりになるぶん、起き上がりの終わりは 1.8〜2.3 秒）

export const GK_DELIVERIES = [
  { kind: 'shot', from: [0.0, 35.5], label: '正面シュート' },
  { kind: 'shot', from: [-8.5, 38.2], label: '左からのシュート' },
  { kind: 'shot', from: [8.8, 38.0], label: '右からのシュート' },
  { kind: 'cross', from: [15.8, 41.2], land: [-1.4, 46.2], label: '右クロス' },
  { kind: 'shot', from: [-4.8, 36.4], label: '左斜めシュート' },
  { kind: 'shot', from: [4.6, 36.2], label: '右斜めシュート' },
  { kind: 'cross', from: [-15.8, 41.0], land: [1.6, 46.0], label: '左クロス' },
  { kind: 'shot', from: [0.4, 34.8], label: '正面ミドル' },
];

export function createGkLogic(me, seed = 12345) {
  const rng = makeRng(seed ^ 0x4004);
  const gkr = effAttr(me, 'gkr');
  const gkc = effAttr(me, 'gkc');
  const gkp = effAttr(me, 'gkp');

  const gkr01 = attr01(gkr), gkc01 = attr01(gkc), gkp01 = attr01(gkp);
  const total = GK_DELIVERIES.length;

  const st = {
    phase: 'windup', // 'windup' | 'flight' | 'post' | 'done'
    idx: 0,
    total,
    kind: 'shot',
    timeLeft: total * 4.0,
    elapsed: 0,
    gk: {
      x: 0, y: 0, z: GK_BASE_Z,
      vx: 0, vz: 0,
      fx: 0, fz: -1,
      diveDir: 0, diveT: 0, diving: false,
      targetX: 0, targetY: 1.0, targetZ: GK_BASE_Z,
      rushActive: false,
      acted: false,
    },
    shooter: { x: 0, z: 35.5, fx: 0, fz: 1, v: 0 },
    striker: { x: -1.5, z: 43.0, fx: 0, fz: 1, v: 0, visible: false },
    ball: makeBall(),
    shotPlan: null,   // { tx, ty, speed, spin }
    crossPlan: null,  // { lx, lz, flightT, elapsed }
    windupT: 0,
    postT: 0,
    postDur: 0,
    pts: 0,
    catches: 0,
    parries: 0,
    claims: 0,
    conceded: 0,
    events: [],
  };

  function setupDelivery(i) {
    st.idx = i;
    const d = GK_DELIVERIES[i];
    st.kind = d.kind;
    st.phase = 'windup';
    st.windupT = 1.15;
    st.postT = 0;

    const sx = d.from[0] + (rng() - 0.5) * 1.2;
    const sz = d.from[1] + (rng() - 0.5) * 0.8;
    st.shooter = { x: sx, z: sz, fx: -sx / 18, fz: (HZ - sz) / 18, v: 2.2 };
    const sl = Math.hypot(st.shooter.fx, st.shooter.fz) || 1;
    st.shooter.fx /= sl; st.shooter.fz /= sl;

    st.ball = makeBall();
    st.ball.x = sx + st.shooter.fx * 0.55;
    st.ball.z = sz + st.shooter.fz * 0.55;
    st.ball.y = BALL_R;

    // gkp が高いほどシュート角度に対して良い初期位置へ自動調整
    const idealX = clamp(sx * 0.20, -1.65, 1.65);
    const posAcc = lerp(0.32, 0.92, gkp01);
    const startX = idealX * posAcc + (rng() - 0.5) * lerp(0.95, 0.2, gkp01);

    st.gk = {
      x: clamp(startX, -2.0, 2.0), y: 0, z: GK_BASE_Z,
      vx: 0, vz: 0, fx: 0, fz: -1,
      diveDir: 0, diveT: 0, diving: false,
      targetX: clamp(startX, -2.0, 2.0), targetY: 1.0, targetZ: GK_BASE_Z,
      rushActive: false, acted: false,
    };

    if (d.kind === 'shot') {
      st.striker.visible = false;
      // 枠内の左右・高さを狙うシュート（何もしないとほとんど止められないコースへ）
      const side = rng() < 0.5 ? -1 : 1;
      const tx = side * rng.range(1.25, GOAL_HW - 0.35);
      const ty = rng.range(0.28, GOAL_H - 0.28);
      const speed = rng.range(18.5, 23.0);
      const spin = (rng() - 0.5) * 2.4;
      st.shotPlan = { tx, ty, speed, spin };
      st.crossPlan = null;
    } else {
      const lx = d.land[0] + (rng() - 0.5) * 2.2;
      const lz = d.land[1] + (rng() - 0.5) * 1.4;
      st.striker = { x: lx + (sx > 0 ? -3.0 : 3.0), z: lz - 3.5, fx: 0, fz: 1, v: 0, visible: true };
      st.crossPlan = { lx, lz, flightT: 1.45, elapsed: 0 };
      st.shotPlan = null;
    }

    st.events.push({ type: 'ready', idx: i, kind: d.kind, label: d.label });
  }

  setupDelivery(0);

  function launchDelivery() {
    st.phase = 'flight';
    st.shooter.v = 0;
    if (st.kind === 'shot') {
      const p = st.shotPlan;
      const sol = aim(st.ball, p.tx, p.ty, HZ, p.speed, p.spin);
      if (sol) {
        st.ball.vx = sol.vx; st.ball.vy = sol.vy; st.ball.vz = sol.vz; st.ball.spin = p.spin;
      } else {
        const dx = p.tx - st.ball.x, dz = HZ - st.ball.z, d = Math.hypot(dx, dz) || 1;
        st.ball.vx = (dx / d) * p.speed; st.ball.vz = (dz / d) * p.speed; st.ball.vy = 3.2;
      }
      st.events.push({ type: 'shot', tx: p.tx, ty: p.ty });
    } else {
      const c = st.crossPlan;
      const dx = c.lx - st.ball.x, dz = c.lz - st.ball.z, d = Math.max(4, Math.hypot(dx, dz));
      const el = 0.52;
      const { v0, t } = loftV0(d, el, 1.4);
      st.ball.vx = (dx / d) * v0 * Math.cos(el);
      st.ball.vz = (dz / d) * v0 * Math.cos(el);
      st.ball.vy = v0 * Math.sin(el);
      c.flightT = t;
      c.elapsed = 0;
      st.events.push({ type: 'cross', lx: c.lx, lz: c.lz });
    }
  }

  // シュート時：スワイプでダイブ（dxWorld: 横の移動量 -3.6〜3.6, targetY: 高さ 0.2〜2.4）
  function dive({ dxWorld, targetY }) {
    if (st.kind !== 'shot' || (st.phase !== 'flight' && st.phase !== 'windup')) return false;
    if (st.gk.acted) return false;
    st.gk.acted = true;
    st.gk.diving = true;
    const maxDist = lerp(2.25, 3.65, gkr01);
    const moveX = clamp(dxWorld, -maxDist, maxDist);
    st.gk.targetX = clamp(st.gk.x + moveX, -GOAL_HW - 0.2, GOAL_HW + 0.2);
    st.gk.targetY = clamp(targetY, 0.2, GOAL_H);
    st.gk.diveDir = Math.abs(moveX) < 0.28 ? 0 : Math.sign(moveX);
    st.gk.diveT = 0;
    st.events.push({ type: 'dive', dir: st.gk.diveDir, targetX: st.gk.targetX, targetY: st.gk.targetY });
    return true;
  }

  // クロス時：落下点をタップして飛び出し
  function rushTo(gx, gz) {
    if (st.kind !== 'cross' || (st.phase !== 'flight' && st.phase !== 'windup')) return false;
    if (st.gk.acted) return false;
    st.gk.acted = true;
    st.gk.rushActive = true;
    st.gk.targetX = clamp(gx, -10, 10);
    st.gk.targetZ = clamp(gz, 40, 51);
    st.events.push({ type: 'rush', x: st.gk.targetX, z: st.gk.targetZ });
    return true;
  }

  function finishDelivery(outcome) {
    st.phase = 'post';
    // 横っ飛びのあとは起き上がり（gk_getup。着地の 0.3 秒後から 1.07 秒）を最後まで見せる（2026-12-17、ゆうてぃー「見せる」）。ほかは今までどおり
    st.postDur = st.gk.diving && st.gk.diveDir !== 0 ? POST_DIVE : 1.18;
    st.postT = st.postDur;
    if (outcome === 'catch') {
      st.catches++;
      st.pts += 14.9;
    } else if (outcome === 'parry') {
      st.parries++;
      st.pts += 9.1;
    } else if (outcome === 'claim') {
      st.claims++;
      st.catches++;
      st.pts += 14.9;
    } else if (outcome === 'punch') {
      st.claims++;
      st.parries++;
      st.pts += 9.1;
    } else {
      st.conceded++;
    }
    st.events.push({ type: 'outcome', outcome, kind: st.kind });
  }

  function step(dt = DT) {
    if (st.phase === 'done') return;
    st.elapsed += dt;
    st.timeLeft = Math.max(0, (total - st.idx) * 3.8 - (st.phase === 'windup' ? 0.85 - st.windupT : 1.5 + (st.phase === 'post' ? Math.min(2, st.postDur - st.postT) : 0)));   // post のあいだも時計を進める（横っ飛びのあとは次の球とつながる）

    if (st.phase === 'windup') {
      st.windupT -= dt;
      // キッカーの助走
      st.shooter.x += st.shooter.fx * 1.1 * dt;
      st.shooter.z += st.shooter.fz * 1.1 * dt;
      st.ball.x = st.shooter.x + st.shooter.fx * 0.55;
      st.ball.z = st.shooter.z + st.shooter.fz * 0.55;
      if (st.windupT <= 0) launchDelivery();
      return;
    }

    if (st.phase === 'flight') {
      const prevZ = st.ball.z;
      const ev = stepBall(st.ball, dt);

      if (st.kind === 'shot') {
        if (st.gk.diving) {
          const diveSpd = lerp(6.2, 9.2, gkr01);
          const dx = st.gk.targetX - st.gk.x;
          const mv = clamp(dx, -diveSpd * dt, diveSpd * dt);
          st.gk.x += mv;
          st.gk.vx = mv / Math.max(dt, 1e-4);
          st.gk.diveT = Math.min(1, st.gk.diveT + dt * 2.2);
          st.gk.y = Math.sin(st.gk.diveT * Math.PI) * clamp(st.gk.targetY * 0.55, 0.12, 1.1);
        }

        // ボールが GK_BASE_Z を通過した瞬間（セーブ判定）
        if (prevZ <= GK_BASE_Z && st.ball.z >= GK_BASE_Z) {
          const f = clamp((GK_BASE_Z - prevZ) / (st.ball.z - prevZ || -1e-6), 0, 1);
          const bx = lerp(st.ball.x - st.ball.vx * dt, st.ball.x, f);
          const by = lerp(st.ball.y - st.ball.vy * dt, st.ball.y, f);

          const reachX = st.gk.diving ? lerp(0.84, 1.36, gkr01) : lerp(0.45, 0.65, gkr01);
          const reachY = st.gk.diving ? lerp(0.80, 1.26, gkr01) : 0.94;
          const centerY = st.gk.diving ? clamp(st.gk.targetY, 0.35, 2.08) : 1.02;

          const nx = Math.abs(bx - st.gk.x) / reachX;
          const ny = Math.abs(by - centerY) / reachY;
          const norm = nx * nx + ny * ny;

          if (norm <= 1.0) {
            const centerFit = clamp(1 - Math.sqrt(norm), 0, 1);
            const catchP = clamp(lerp(0.22, 0.78, gkc01) + centerFit * 0.65 - (st.shotPlan.speed - 20) * 0.02, 0.12, 0.99);
            if (rng() < catchP) {
              st.ball.vx = st.ball.vy = st.ball.vz = 0;
              st.ball.x = st.gk.x; st.ball.y = Math.max(0.5, by); st.ball.z = GK_BASE_Z;
              finishDelivery('catch');
            } else {
              st.ball.vz = -Math.abs(st.ball.vz) * 0.32 - 2.0;
              st.ball.vx = (bx - st.gk.x) * 3.8 + (st.gk.diveDir || 1) * 2.5;
              st.ball.vy = 2.6;
              finishDelivery('parry');
            }
            return;
          }
        }

        if (ev?.type === 'goal' && ev.side === 1) {
          finishDelivery('goal');
          return;
        }
        if (ev?.type === 'out' || st.ball.z > HZ + 0.5) {
          finishDelivery('goal');
        }
        return;
      }

      // クロス処理
      const c = st.crossPlan;
      c.elapsed += dt;
      // 相手FWが落下点へ走り込む
      const sdx = c.lx - st.striker.x, sdz = c.lz - st.striker.z, sd = Math.hypot(sdx, sdz) || 1;
      const smv = Math.min(sd, 4.9 * dt);
      st.striker.x += (sdx / sd) * smv; st.striker.z += (sdz / sd) * smv;
      st.striker.v = smv / Math.max(dt, 1e-4);

      if (st.gk.rushActive) {
        const rushSpd = lerp(5.2, 7.6, 0.5 * gkr01 + 0.5 * gkp01);
        const dx = st.gk.targetX - st.gk.x, dz = st.gk.targetZ - st.gk.z, d = Math.hypot(dx, dz);
        if (d > 0.15) {
          const mv = Math.min(d, rushSpd * dt);
          st.gk.x += (dx / d) * mv; st.gk.z += (dz / d) * mv;
          st.gk.vx = (dx / d) * (mv / Math.max(dt, 1e-4));
          st.gk.vz = (dz / d) * (mv / Math.max(dt, 1e-4));
        } else {
          st.gk.vx = st.gk.vz = 0;
        }
      }

      // クロス到達タイミング（ボールが頭〜手の高さまで降りてきたら判定）
      const dBall = dist2(st.gk.x, st.gk.z, st.ball.x, st.ball.z);
      const claimReach = lerp(1.45, 2.20, 0.55 * gkp01 + 0.45 * gkr01);
      if (st.gk.rushActive && c.elapsed > c.flightT * 0.6 && dBall < claimReach && st.ball.y < 2.65) {
        const tapErr = dist2(st.gk.targetX, st.gk.targetZ, c.lx, c.lz);
        const catchP = clamp(lerp(0.28, 0.82, gkc01) - tapErr * 0.16, 0.15, 0.96);
        st.gk.y = 0.65;
        if (rng() < catchP) {
          st.ball.vx = st.ball.vy = st.ball.vz = 0;
          st.ball.x = st.gk.x; st.ball.y = 1.9; st.ball.z = st.gk.z;
          finishDelivery('claim');
        } else {
          st.ball.vx = (st.gk.x - c.lx) * 2 + (rng() - 0.5) * 4;
          st.ball.vz = -10.5; st.ball.vy = 4.2;
          finishDelivery('punch');
        }
        return;
      }

      if (c.elapsed >= c.flightT + 0.12 || (st.ball.y <= BALL_R + 0.1 && c.elapsed > 0.5)) {
        // 間に合わなければ相手FWがヘディングでゴールへ
        st.ball.x = c.lx; st.ball.z = c.lz; st.ball.y = 1.6;
        st.ball.vx = (0 - c.lx) * 1.2; st.ball.vz = 14.0; st.ball.vy = -0.8;
        finishDelivery('cross_goal');
      }
      return;
    }

    if (st.phase === 'post') {
      stepBall(st.ball, dt);
      st.gk.y = Math.max(0, st.gk.y - dt * 1.8);
      st.postT -= dt;
      if (st.postT <= 0) {
        if (st.idx + 1 < total) setupDelivery(st.idx + 1);
        else st.phase = 'done';
      }
    }
  }

  function result() {
    const score = Math.round(clamp(st.pts, 0, 100));
    const saved = st.catches + st.parries;
    const stats = { saved, total, catches: st.catches, parries: st.parries, claims: st.claims, conceded: st.conceded };
    let summary;
    if (saved >= 7 && st.catches >= 4) summary = `${total}本中${saved}本を止めた。キャッチも安定している`;
    else if (saved >= 5) summary = `${total}本中${saved}本をセーブ。コースへの反応が良い`;
    else if (saved >= 3) summary = `${total}本中${saved}本。クロスと隅の対応を上げたい`;
    else summary = `${st.conceded}失点。打つ瞬間に素早く跳びたい`;
    return {
      score,
      stats,
      summary,
      displayStats: [
        ['セーブ', `${saved}/${total}`],
        ['キャッチ', `${st.catches}本`],
        ['失点', `${st.conceded}`],
      ],
    };
  }

  return { state: st, dive, rushTo, step, result };
}
