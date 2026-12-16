// 練習ミニゲーム4種のロジック検証（画面なし・node 実行）：node tests/practice_sim.mjs
// 各ゲーム 100 回 × ボット3種（何もしない／ふつう／うまい）＋ 能力 55 vs 80（同じ入力）＋ 決定性・コンディション・時間・エラー確認
import { createShootLogic } from '../src/practice/shoot/logic.js';
import { createPassLogic } from '../src/practice/pass/logic.js';
import { createDuelLogic } from '../src/practice/duel/logic.js';
import { createGkLogic } from '../src/practice/gk/logic.js';
import { makeRng, dist2 } from '../src/practice/common/rng.js';
import { DT, GOAL_HW } from '../src/match/const.js';

const RUNS = 100;
const KEYS = ['spd', 'acc', 'sta', 'phy', 'jmp', 'drb', 'ctl', 'spa', 'lpa', 'sht', 'pow', 'hed', 'crv', 'def', 'tkl', 'off', 'cmp', 'gkr', 'gkc', 'gko', 'gkp', 'gkk'];

function makeMe(val, cond = 3, pos = 'CF') {
  const attrs = {};
  for (const k of KEYS) attrs[k] = val;
  return { pos, foot: 'R', attrs, ovr: val, cond, age: 20, num: 9, name: 'ボット' };
}

// ---- シュート練習のボット ----
function runShoot(me, seed, bot) {
  const g = createShootLogic(me, seed);
  const st = g.state;
  const brng = makeRng(seed ^ 0xaaa1);
  let lastIdx = -1, aimDelay = 0;
  let steps = 0;
  while (st.phase !== 'done' && steps < 30 * 90) {
    if (st.phase === 'ready') {
      if (st.idx !== lastIdx) {
        lastIdx = st.idx;
        aimDelay = bot === 'skilled' ? 0.65 + brng() * 0.45 : 1.4 + brng() * 1.1;
      }
      if (bot !== 'idle') {
        aimDelay -= DT;
        if (aimDelay <= 0) {
          // GK と逆サイドを狙う
          const openSide = st.gk.x >= 0 ? -1 : 1;
          if (bot === 'skilled') {
            const tx = openSide * (2.65 + brng() * 0.55);
            const ty = 1.45 + brng() * 0.55;
            const curve = -openSide * (0.14 + brng() * 0.1);
            g.shoot({ tx, ty, curve, loft: st.idx === 2 });
          } else {
            // ふつう：やや甘めのコース、少しばらつく
            const side = brng() < 0.72 ? openSide : -openSide;
            const tx = side * (1.2 + brng() * 1.7) + (brng() - 0.5) * 0.9;
            const ty = 0.65 + brng() * 1.05;
            const curve = (brng() - 0.5) * 0.08;
            g.shoot({ tx, ty, curve, loft: false });
          }
        }
      }
    }
    g.step(DT);
    steps++;
  }
  return { res: g.result(), steps, elapsed: st.elapsed, stuck: st.phase !== 'done' };
}

// ---- パス回しのボット ----
function segDist(ax, az, bx, bz, px, pz) {
  const dx = bx - ax, dz = bz - az, l2 = dx * dx + dz * dz || 1;
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / l2));
  return Math.hypot(px - (ax + dx * t), pz - (az + dz * t));
}

function runPass(me, seed, bot) {
  const g = createPassLogic(me, seed);
  const st = g.state;
  const brng = makeRng(seed ^ 0xbbb2);
  let waitT = 0, wasHolder = false;
  let steps = 0;
  while (st.phase !== 'done' && steps < 30 * 60) {
    const isHolder = st.phase === 'play' && st.holder === 0;
    if (isHolder && !wasHolder) {
      waitT = bot === 'skilled' ? 0.06 + brng() * 0.14 : 0.48 + brng() * 0.45;
    }
    wasHolder = isHolder;
    if (isHolder && bot !== 'idle') {
      waitT -= DT;
      if (waitT <= 0 && st.trapLeft <= 0) {
        const meP = st.mates[0];
        const cands = [1, 2, 3].map((id) => {
          const m = st.mates[id];
          const clear = Math.min(...st.opps.map((o) => segDist(meP.x, meP.z, m.x, m.z, o.x, o.z)));
          return { id, m, clear };
        }).sort((a, b) => b.clear - a.clear);

        if (bot === 'skilled') {
          const pick = cands[0];
          const loft = pick.clear < 2.2;
          g.sendPass({ targetId: pick.id, tx: pick.m.x, tz: pick.m.z, loft, curve: loft ? 0 : (pick.id === 1 ? -0.1 : pick.id === 3 ? 0.1 : 0) });
        } else {
          // ふつう：1番目か2番目に空いた味方を選ぶ（浮き球はほぼ使わない）
          const pick = brng() < 0.58 ? cands[0] : cands[1];
          g.sendPass({ targetId: pick.id, tx: pick.m.x, tz: pick.m.z, loft: false, curve: 0 });
        }
      }
    }
    g.step(DT);
    steps++;
  }
  return { res: g.result(), steps, elapsed: st.elapsed, stuck: st.phase !== 'done' };
}

// ---- 1対1のボット ----
function runDuel(me, seed, bot) {
  const g = createDuelLogic(me, seed);
  const st = g.state;
  const brng = makeRng(seed ^ 0xccc3);
  let lastRound = -1, feintDone = false, shotDone = false, reactT = 0;
  let steps = 0;
  while (st.phase !== 'done' && steps < 30 * 90) {
    if (st.idx !== lastRound) {
      lastRound = st.idx; feintDone = false; shotDone = false; reactT = 0.25 + brng() * 0.25;
    }
    if (st.phase === 'play' && bot !== 'idle') {
      const m = st.me, o = st.opp;
      const d = dist2(m.x, m.z, o.x, o.z);
      if (st.mode === 'atk') {
        const side = o.x >= 0 ? -1 : 1;
        if (bot === 'skilled') {
          if (!st.beat) {
            g.setStick(side * 0.45, 0.9, true);
            if (!feintDone && d < 4.8) {
              feintDone = true;
              g.flick(side * 55, 0); // またぎでかわす
            } else if (feintDone && o.stunT > 0.1 && d < 3.6) {
              g.flick(0, -55); // 持ち出し
            }
          } else {
            g.setStick(0, 0.9, true);
            if (!shotDone && m.z < -36.5) {
              shotDone = true;
              const open = st.gk.x >= 0 ? -1 : 1;
              g.shoot({ tx: open * 2.65, ty: 1.35, curve: -open * 0.12, loft: false });
            }
          }
        } else {
          // ふつう：スティックで前へ運び、たまにフェイント、近づいたらシュート
          g.setStick(side * 0.25, 0.85, false);
          if (!feintDone && d < 3.6 && brng() < 0.45) {
            feintDone = true;
            g.flick(side * 45, 0);
          }
          if (!shotDone && (st.beat || m.z < -35.5)) {
            reactT -= DT;
            if (reactT <= 0) {
              shotDone = true;
              g.shoot({ tx: (brng() - 0.5) * 4.8, ty: 0.85, curve: 0, loft: false });
            }
          }
        }
      } else {
        // 守り
        const dx = o.x - m.x, dz = o.z - m.z;
        if (bot === 'skilled') {
          // ゴール側（o.z + 1.4）を保ちつつ横を合わせる
          const wantX = o.x;
          const wantZ = o.z + 1.35;
          const sx = Math.max(-1, Math.min(1, (wantX - m.x) * 0.8));
          const sy = Math.max(-1, Math.min(1, -(wantZ - m.z) * 0.8));
          g.setStick(sx, sy, Math.abs(dx) > 1.2);
          if (d < 1.95 && m.z >= o.z - 0.1) g.tap();
          else if (d < 2.55 && m.z >= o.z + 0.1 && Math.abs(dx) < 2.2) g.flick(dx * 25, dz * 25);
        } else {
          // ふつう：少し遅れて追いかけてタップで寄せる
          const sx = Math.max(-1, Math.min(1, dx * 0.35));
          const sy = Math.max(-1, Math.min(1, -((o.z + 1.8) - m.z) * 0.35));
          g.setStick(sx, sy, false);
          reactT -= DT;
          if (d < 2.1 && reactT <= 0) {
            reactT = 0.75;
            if (brng() < 0.72) g.tap();
            else g.flick(dx * 20, dz * 20);
          }
        }
      }
    }
    g.step(DT);
    steps++;
  }
  return { res: g.result(), steps, elapsed: st.elapsed, stuck: st.phase !== 'done' };
}

// ---- GK セービングのボット ----
function runGk(me, seed, bot) {
  const g = createGkLogic(me, seed);
  const st = g.state;
  const brng = makeRng(seed ^ 0xddd4);
  let lastIdx = -1, delay = 0;
  let steps = 0;
  while (st.phase !== 'done' && steps < 30 * 90) {
    if (st.phase === 'flight') {
      if (st.idx !== lastIdx) {
        lastIdx = st.idx;
        delay = bot === 'skilled' ? 0.12 + brng() * 0.08 : 0.28 + brng() * 0.22;
      }
      if (bot !== 'idle' && !st.gk.acted) {
        delay -= DT;
        if (delay <= 0) {
          if (st.kind === 'shot' && st.shotPlan) {
            const p = st.shotPlan;
            if (bot === 'skilled') {
              const dxWorld = (p.tx - st.gk.x) + (brng() - 0.5) * 0.35;
              const targetY = p.ty + (brng() - 0.5) * 0.28;
              g.dive({ dxWorld, targetY });
            } else {
              // ふつう：方向はおおよそ合うが距離と高さが甘め
              const rightDir = brng() < 0.80 ? 1 : -1;
              const dxWorld = rightDir * ((p.tx - st.gk.x) * (0.60 + brng() * 0.50)) + (brng() - 0.5) * 1.45;
              const targetY = 1.05 + (p.ty - 1.05) * 0.38 + (brng() - 0.5) * 0.95;
              g.dive({ dxWorld, targetY });
            }
          } else if (st.kind === 'cross' && st.crossPlan) {
            const c = st.crossPlan;
            if (bot === 'skilled') {
              g.rushTo(c.lx + (brng() - 0.5) * 0.5, c.lz + (brng() - 0.5) * 0.5);
            } else {
              if (brng() < 0.72) g.rushTo(c.lx + (brng() - 0.5) * 2.4, c.lz + (brng() - 0.5) * 2.2);
            }
          }
        }
      }
    }
    g.step(DT);
    steps++;
  }
  return { res: g.result(), steps, elapsed: st.elapsed, stuck: st.phase !== 'done' };
}

const GAMES = [
  { id: 'shoot', name: 'シュート練習', fn: runShoot, pos: 'CF' },
  { id: 'pass', name: 'パス回し', fn: runPass, pos: 'CMF' },
  { id: 'duel', name: '1対1', fn: runDuel, pos: 'WG' },
  { id: 'gk', name: 'セービング', fn: runGk, pos: 'GK' },
];

const avg = (arr) => arr.reduce((a, b) => a + b, 0) / arr.length;
let allOk = true;
const check = (label, ok, detail) => {
  if (!ok) allOk = false;
  console.log(`${ok ? 'OK ' : 'NG '} ${label}  (${detail})`);
};

console.log('=== 練習ミニゲーム ロジック検証（各100回） ===');
console.log('ゲーム         | 何もしない | ふつう(65) | うまい(65) | 能力55 | 能力80 | 55-80差 | 平均時間 | 止まり');
console.log('---------------|------------|------------|------------|--------|--------|---------|----------|-------');

const summaryRows = [];
for (const gm of GAMES) {
  const scores = { idle: [], normal: [], skilled: [], a55: [], a80: [], c1: [], c5: [] };
  const times = [];
  let stuck = 0;

  for (let i = 0; i < RUNS; i++) {
    const seed = 1000 + i * 37;
    const rIdle = gm.fn(makeMe(65, 3, gm.pos), seed, 'idle');
    const rNorm = gm.fn(makeMe(65, 3, gm.pos), seed, 'normal');
    const rSkil = gm.fn(makeMe(65, 3, gm.pos), seed, 'skilled');
    const r55 = gm.fn(makeMe(55, 3, gm.pos), seed, 'normal');
    const r80 = gm.fn(makeMe(80, 3, gm.pos), seed, 'normal');
    const rC1 = gm.fn(makeMe(65, 1, gm.pos), seed, 'normal');
    const rC5 = gm.fn(makeMe(65, 5, gm.pos), seed, 'normal');
    scores.idle.push(rIdle.res.score);
    scores.normal.push(rNorm.res.score);
    scores.skilled.push(rSkil.res.score);
    scores.a55.push(r55.res.score);
    scores.a80.push(r80.res.score);
    scores.c1.push(rC1.res.score);
    scores.c5.push(rC5.res.score);
    times.push(rNorm.elapsed);
    if (rIdle.stuck || rNorm.stuck || rSkil.stuck || r55.stuck || r80.stuck) stuck++;
  }

  // 決定性チェック（同じシード・同じ入力で一致）
  const d1 = gm.fn(makeMe(65, 3, gm.pos), 7777, 'normal').res;
  const d2 = gm.fn(makeMe(65, 3, gm.pos), 7777, 'normal').res;
  const det = JSON.stringify(d1) === JSON.stringify(d2);

  const mIdle = avg(scores.idle), mNorm = avg(scores.normal), mSkil = avg(scores.skilled);
  const m55 = avg(scores.a55), m80 = avg(scores.a80), diff = m80 - m55;
  const mC1 = avg(scores.c1), mC5 = avg(scores.c5);
  const mTime = avg(times);

  console.log(
    `${gm.id.padEnd(14)} | ${mIdle.toFixed(1).padStart(10)} | ${mNorm.toFixed(1).padStart(10)} | ${mSkil.toFixed(1).padStart(10)} | ${m55.toFixed(1).padStart(6)} | ${m80.toFixed(1).padStart(6)} | ${diff.toFixed(1).padStart(7)} | ${mTime.toFixed(1).padStart(6)}秒 | ${String(stuck).padStart(5)}`,
  );

  summaryRows.push({ id: gm.id, mIdle, mNorm, mSkil, m55, m80, diff, mC1, mC5, mTime, stuck, det });
}

console.log('');
for (const r of summaryRows) {
  check(`${r.id}: 何もしない <= 15`, r.mIdle <= 15, `${r.mIdle.toFixed(1)}`);
  check(`${r.id}: ふつう 40〜65`, r.mNorm >= 40 && r.mNorm <= 65, `${r.mNorm.toFixed(1)}`);
  check(`${r.id}: うまい >= 85`, r.mSkil >= 85, `${r.mSkil.toFixed(1)}`);
  check(`${r.id}: 能力55と80の差 8〜18`, r.diff >= 8 && r.diff <= 18, `${r.diff.toFixed(1)} (${r.m55.toFixed(1)} → ${r.m80.toFixed(1)})`);
  check(`${r.id}: 調子1→5の小さな効き`, r.mC5 > r.mC1 && r.mC5 - r.mC1 <= 10, `+${(r.mC5 - r.mC1).toFixed(1)}`);
  check(`${r.id}: 止まりなし＆決定性`, r.stuck === 0 && r.det, `stuck=${r.stuck}, det=${r.det}`);
}

console.log(allOk ? '\nALL OK' : '\nSOME CHECKS FAILED');
process.exit(allOk ? 0 : 1);
