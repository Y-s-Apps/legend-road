// 1対1（攻め3回・守り2回）のロジック（three.js・DOM を使わない）
import { makeBall, stepBall, predict, aim } from '../../match/ball.js';
import { HZ, GOAL_HW, GOAL_H, BALL_R, DT } from '../../match/const.js';
import { makeRng, clamp, lerp, dist2, effAttr, attr01 } from '../common/rng.js';

const ROUNDS = ['atk', 'atk', 'atk', 'def', 'def'];
const ROUND_TIME = 6.8;
const GK_Z = -50.8;

export function createDuelLogic(me, seed = 12345) {
  const rng = makeRng(seed ^ 0x3003);
  const drb = effAttr(me, 'drb');
  const acc = effAttr(me, 'acc');
  const tkl = effAttr(me, 'tkl');
  const sht = effAttr(me, 'sht');

  const drb01 = attr01(drb), acc01 = attr01(acc), tkl01 = attr01(tkl), sht01 = attr01(sht);

  const st = {
    phase: 'play', // 'play' | 'shot' | 'post' | 'done'
    idx: 0,
    totalRounds: ROUNDS.length,
    mode: 'atk', // 'atk' | 'def'
    roundClock: ROUND_TIME,
    timeLeft: ROUNDS.length * ROUND_TIME,
    elapsed: 0,
    me: { x: 0, z: -22, vx: 0, vz: 0, fx: 0, fz: -1, v: 0, burstT: 0, feintT: 0, slideT: 0, slideDirX: 0, slideDirZ: -1, pressT: 0, tackleCd: 0, tried: false, jockey: false },
    opp: { x: 0, z: -34, vx: 0, vz: 0, fx: 0, fz: 1, v: 0, stunT: 0, wrongX: 0, cutT: 0, cutDir: 1, jockey: false },
    gk: { x: 0, y: 0, z: GK_Z, vx: 0, diveDir: 0, diveT: 0, targetX: 0, reactLeft: 0, saved: false },
    ball: makeBall(),
    stick: { x: 0, y: 0, dash: false },
    beat: false,
    postTimer: 0,
    pts: 0,
    atkWins: 0,
    atkGoals: 0,
    defWins: 0,
    fouls: 0,
    events: [],
  };

  function setupRound(i) {
    st.idx = i;
    st.mode = ROUNDS[i];
    st.phase = 'play';
    st.roundClock = ROUND_TIME;
    st.beat = false;
    st.stick = { x: 0, y: 0, dash: false };

    const jitterX = (rng() - 0.5) * 4.0;
    st.ball = makeBall();

    if (st.mode === 'atk') {
      st.me = { x: jitterX, z: -20.0, vx: 0, vz: 0, fx: 0, fz: -1, v: 0, burstT: 0, feintT: 0, slideT: 0, slideDirX: 0, slideDirZ: -1, pressT: 0, tackleCd: 0, tried: false, jockey: false };
      st.opp = { x: jitterX * 0.65, z: -33.5, vx: 0, vz: 0, fx: 0, fz: 1, v: 0, stunT: 0, wrongX: 0, cutT: 0, cutDir: 1, jockey: true };
      st.gk = { x: 0, y: 0, z: GK_Z, vx: 0, diveDir: 0, diveT: 0, targetX: 0, reactLeft: 0, saved: false };
      st.ball.x = st.me.x; st.ball.z = st.me.z - 0.55; st.ball.y = BALL_R;
    } else {
      // 守り：自分の背後（+z）にゴール。相手は手前（-z 側）から +z 方向へ仕掛けてくる
      st.me = { x: jitterX * 0.4, z: 37.5, vx: 0, vz: 0, fx: 0, fz: -1, v: 0, burstT: 0, feintT: 0, slideT: 0, slideDirX: 0, slideDirZ: -1, pressT: 0, tackleCd: 0, tried: false, jockey: true };
      st.opp = { x: jitterX, z: 20.5, vx: 0, vz: 0, fx: 0, fz: 1, v: 0, stunT: 0, wrongX: 0, cutT: 1.0 + rng() * 0.8, cutDir: rng() < 0.5 ? -1 : 1, jockey: false };
      st.gk = { x: 0, y: 0, z: 50.8, vx: 0, diveDir: 0, diveT: 0, targetX: 0, reactLeft: 0, saved: false };
      st.ball.x = st.opp.x; st.ball.z = st.opp.z + 0.55; st.ball.y = BALL_R;
    }
    st.events.push({ type: 'round', idx: i, mode: st.mode });
  }

  setupRound(0);

  function setStick(x, y, dash = false) {
    st.stick.x = clamp(x, -1, 1);
    st.stick.y = clamp(y, -1, 1);
    st.stick.dash = !!dash;
  }

  // 攻め：ダブルタップ＝大きく持ち出して加速
  function doubleTap() {
    if (st.phase !== 'play' || st.mode !== 'atk') return false;
    if (st.me.burstT > 0) return false;
    st.me.burstT = 0.5;
    st.events.push({ type: 'burst' });
    return true;
  }

  // 攻め：弾く（後ろ＝切り返し／横＝またぎ／前＝持ち出し）
  // 守り：弾く（相手へスライディング。後ろからは反則）
  function flick(dx, dy) {
    if (st.phase !== 'play') return false;
    const len = Math.hypot(dx, dy) || 1;
    const nx = dx / len, ny = dy / len; // 画面座標：x右＋、y下＋

    if (st.mode === 'atk') {
      if (st.me.feintT > 0.05) return false;
      const dToOpp = dist2(st.me.x, st.me.z, st.opp.x, st.opp.z);
      let kind = 'carry';
      if (ny > 0.45 && Math.abs(ny) >= Math.abs(nx)) {
        // 後ろへ弾く：切り返し
        kind = 'cutback';
        const side = st.me.x >= st.opp.x ? 1 : -1;
        st.me.vx = side * lerp(4.6, 6.4, drb01);
        st.me.vz = 1.2;
        st.me.feintT = 0.42;
        if (dToOpp < 5.6) {
          st.opp.stunT = Math.max(st.opp.stunT, lerp(0.42, 0.80, drb01));
          st.opp.wrongX = -side * 2.4;
        }
      } else if (Math.abs(nx) > Math.abs(ny)) {
        // 横へ弾く：またぎ
        kind = 'stepover';
        const side = Math.sign(nx) || 1;
        st.me.vx = side * lerp(5.2, 7.0, drb01);
        st.me.vz = -lerp(4.6, 6.2, acc01);
        st.me.feintT = 0.44;
        if (dToOpp < 6.2) {
          st.opp.stunT = Math.max(st.opp.stunT, lerp(0.42, 0.78, drb01));
          st.opp.wrongX = -side * 2.8;
        }
      } else {
        // 前へ弾く：持ち出し
        kind = 'carry';
        st.me.burstT = 0.55;
        st.me.feintT = 0.35;
        st.me.vz = -lerp(6.4, 8.6, acc01);
        if (dToOpp < 5.0 && (st.opp.stunT > 0 || Math.abs(st.me.x - st.opp.x) > 1.15)) {
          st.opp.stunT = Math.max(st.opp.stunT, lerp(0.35, 0.65, acc01));
        }
      }
      st.events.push({ type: 'feint', kind });
      return true;
    }

    // 守り：スライディング
    if (st.me.slideT > 0 || st.me.tackleCd > 0) return false;
    // 画面の向き→ピッチ座標（上が -z, 右が +x）
    st.me.slideDirX = nx;
    st.me.slideDirZ = ny;
    st.me.slideT = 0.52;
    st.me.tried = false;
    st.events.push({ type: 'slide' });
    checkTackle(true);
    return true;
  }

  // 守り：タップ＝相手へ寄せる（近ければタックル）
  function tap() {
    if (st.phase !== 'play' || st.mode !== 'def') return false;
    if (st.me.slideT > 0 || st.me.tackleCd > 0) return false;
    st.me.pressT = 0.36;
    st.me.tried = false;
    st.events.push({ type: 'press' });
    checkTackle(false);
    return true;
  }

  function checkTackle(isSlide) {
    if (st.me.tried) return false;
    const d = dist2(st.me.x, st.me.z, st.opp.x, st.opp.z);
    const reach = isSlide ? lerp(1.95, 2.85, tkl01) : lerp(1.40, 2.20, tkl01);
    if (d > reach) return false;
    st.me.tried = true;
    st.me.tackleCd = isSlide ? 0.85 : 0.60;

    // 後ろからのスライディングは反則（相手は +z へ進んでいるので、me.z < opp.z - 0.55 が背後）
    const fromBehind = st.me.z < st.opp.z - 0.55;
    if (isSlide && fromBehind) {
      st.fouls++;
      finishRound('foul');
      return true;
    }

    const baseWin = isSlide ? lerp(0.42, 0.78, tkl01) : lerp(0.38, 0.74, tkl01);
    const angleBonus = st.me.z >= st.opp.z - 0.1 ? 0.08 : -0.18;
    if (rng() < clamp(baseWin + angleBonus, 0.28, 0.92)) {
      st.defWins++;
      st.pts += 20;
      st.ball.vx = (st.me.x - st.opp.x) * 3 + (rng() - 0.5) * 2;
      st.ball.vz = -5.5;
      finishRound('tackle_win');
      return true;
    }
    // 失敗したら相手が加速してかわす
    st.opp.vz = Math.max(st.opp.vz, 6.8);
    return false;
  }

  // 攻め：なぞってシュート
  function shoot({ tx, ty = 1.0, curve = 0, loft = false }) {
    if (st.phase !== 'play' || st.mode !== 'atk') return false;
    const sigma = lerp(0.75, 0.18, sht01);
    const aimX = clamp(tx, -6.0, 6.0) + rng.normal() * sigma;
    const aimY = clamp(ty + rng.normal() * 0.22, 0.22, 2.6);
    const speed = loft ? 18.0 : lerp(21.0, 27.5, sht01);
    const spin = -clamp(curve, -0.35, 0.35) * 3.5;

    const sol = aim(st.ball, aimX, aimY, -HZ, speed, spin);
    if (sol) {
      st.ball.vx = sol.vx; st.ball.vy = sol.vy; st.ball.vz = sol.vz; st.ball.spin = spin;
    } else {
      const dx = aimX - st.ball.x, dz = -HZ - st.ball.z, d = Math.hypot(dx, dz) || 1;
      st.ball.vx = (dx / d) * speed; st.ball.vz = (dz / d) * speed; st.ball.vy = 3.5;
    }

    // DF のブロック判定（まだ抜けていなくて正面にいるとブロックされやすい）
    if (!st.beat && st.opp.z < st.me.z && Math.abs(st.opp.x - st.me.x) < 1.35 && Math.abs(st.opp.z - st.me.z) < 4.5 && !loft) {
      st.ball.vz = 4.0; st.ball.vx = (rng() - 0.5) * 6; st.ball.vy = 2.0;
      finishRound('blocked');
      return true;
    }

    const path = predict(st.ball, 2.5, 0.04);
    let cx = 0;
    for (let i = 1; i < path.length; i++) {
      if (path[i].z <= GK_Z) { cx = path[i].x; break; }
    }
    st.gk.targetX = clamp(cx, -GOAL_HW, GOAL_HW);
    st.gk.reactLeft = 0.29;
    st.gk.diveDir = 0; st.gk.diveT = 0; st.gk.saved = false;

    st.phase = 'shot';
    st.events.push({ type: 'kick', foot: me?.foot || 'R' });
    return true;
  }

  function finishRound(outcome) {
    if (st.phase === 'post' || st.phase === 'done') return;
    st.phase = 'post';
    st.postTimer = 2.25;
    st.events.push({ type: 'outcome', outcome, mode: st.mode });
  }

  function stepAttack(dt) {
    const m = st.me, o = st.opp;
    const maxSpd = lerp(6.0, 6.75, 0.55 * drb01 + 0.45 * acc01) * (st.stick.dash ? 1.13 : 0.90) * (m.burstT > 0 ? 1.24 : 1);
    const accel = lerp(14, 19, acc01);

    if (m.burstT > 0) m.burstT = Math.max(0, m.burstT - dt);
    if (m.feintT > 0) {
      m.feintT = Math.max(0, m.feintT - dt);
      // フェイント中は設定速度を維持しつつ減衰
      m.vx *= Math.pow(0.25, dt);
      m.vz = lerp(m.vz, -maxSpd * 0.8, dt * 3);
    } else {
      const tx = st.stick.x * maxSpd;
      const tz = -st.stick.y * maxSpd; // スティック上＝-z
      m.vx += clamp(tx - m.vx, -accel * dt, accel * dt);
      m.vz += clamp(tz - m.vz, -accel * dt, accel * dt);
    }

    m.x = clamp(m.x + m.vx * dt, -16, 16);
    m.z = clamp(m.z + m.vz * dt, -49.0, -18.0);
    m.v = Math.hypot(m.vx, m.vz);
    if (m.v > 0.3) { m.fx = m.vx / m.v; m.fz = m.vz / m.v; }

    // ボールを足元に運ぶ
    st.ball.x = m.x + m.fx * 0.55;
    st.ball.z = m.z + m.fz * 0.55;
    st.ball.y = BALL_R;

    // 突破判定（DF より前へ出た）
    if (!st.beat && m.z < o.z - 0.85) {
      st.beat = true;
      st.atkWins++;
      st.pts += 7.0;
      st.events.push({ type: 'beat' });
    }

    // DF の動き
    if (o.stunT > 0) {
      o.stunT = Math.max(0, o.stunT - dt);
      o.vx = o.wrongX * (o.stunT > 0.15 ? 0.9 : 0.2);
      o.vz = 0.6;
    } else {
      const targetX = m.x;
      const targetZ = st.beat ? m.z - 0.2 : Math.min(m.z - 1.2, Math.max(-44.5, m.z - 1.8));
      const dx = targetX - o.x, dz = targetZ - o.z, d = Math.hypot(dx, dz) || 1;
      const dfSpd = d < 4.0 ? 5.20 : 4.75;
      o.vx = (dx / d) * Math.min(dfSpd, d * 3.8);
      o.vz = (dz / d) * Math.min(dfSpd, d * 3.8);
    }
    o.x = clamp(o.x + o.vx * dt, -18, 18);
    o.z = clamp(o.z + o.vz * dt, -48.5, -20.0);
    o.v = Math.hypot(o.vx, o.vz);
    const bdx = m.x - o.x, bdz = m.z - o.z, bdl = Math.hypot(bdx, bdz) || 1;
    o.fx = bdx / bdl; o.fz = bdz / bdl;
    o.jockey = o.stunT <= 0 && bdl < 6.0 && !st.beat;

    // DF のタックル（スタン中・突破後は取られにくい）
    if (o.stunT <= 0 && dist2(m.x, m.z, o.x, o.z) < 1.32 && m.feintT <= 0.12) {
      const resist = lerp(0.18, 0.46, 0.6 * drb01 + 0.4 * acc01);
      if (rng() > resist) {
        st.ball.vx = (o.x - m.x) * 4; st.ball.vz = 6.0;
        finishRound('tackled');
        return;
      }
      // かわした！
      o.stunT = 0.45;
      o.wrongX = (o.x >= m.x ? 1 : -1) * 1.8;
    }

    // GK はボールに合わせて左右へ
    st.gk.x += clamp(clamp(m.x * 0.24, -1.8, 1.8) - st.gk.x, -3.5 * dt, 3.5 * dt);
  }

  function stepDefense(dt) {
    const m = st.me, o = st.opp;
    const maxSpd = lerp(5.8, 6.6, acc01) * (st.stick.dash ? 1.14 : 0.90);
    const accel = lerp(14, 19, acc01);

    if (m.tackleCd > 0) m.tackleCd = Math.max(0, m.tackleCd - dt);
    if (m.slideT > 0) {
      m.slideT = Math.max(0, m.slideT - dt);
      const sp = m.slideT > 0.16 ? 7.6 : 1.5;
      m.vx = m.slideDirX * sp;
      m.vz = m.slideDirZ * sp;
      if (m.slideT > 0.16) {
        if (checkTackle(true)) return;
      }
    } else if (m.pressT > 0) {
      m.pressT = Math.max(0, m.pressT - dt);
      const dx = o.x - m.x, dz = o.z - m.z, d = Math.hypot(dx, dz) || 1;
      const sp = lerp(5.8, 7.4, acc01);
      m.vx = (dx / d) * sp;
      m.vz = (dz / d) * sp;
      if (checkTackle(false)) return;
    } else {
      const tx = st.stick.x * maxSpd;
      const tz = -st.stick.y * maxSpd;
      m.vx += clamp(tx - m.vx, -accel * dt, accel * dt);
      m.vz += clamp(tz - m.vz, -accel * dt, accel * dt);
    }

    m.x = clamp(m.x + m.vx * dt, -16, 16);
    m.z = clamp(m.z + m.vz * dt, 22.0, 48.0);
    m.v = Math.hypot(m.vx, m.vz);
    const toOppX = o.x - m.x, toOppZ = o.z - m.z, toOppL = Math.hypot(toOppX, toOppZ) || 1;
    m.fx = toOppX / toOppL; m.fz = toOppZ / toOppL;
    m.jockey = m.slideT <= 0 && toOppL < 7.0 && m.v < 4.5;

    // 相手アタッカーのドリブル（+z のゴールへ向かい、近づいたら左右へ切り返す）
    o.cutT -= dt;
    if (o.cutT <= 0) {
      o.cutT = 1.0 + rng() * 0.9;
      o.cutDir = m.x > o.x ? -1 : 1;
    }
    const close = toOppL < 5.5;
    const lat = close ? o.cutDir * 2.9 : Math.sin(st.elapsed * 1.8) * 1.6;
    const fwd = close && m.z > o.z ? 4.4 : 5.4;
    o.vx += clamp(lat - o.vx, -10 * dt, 10 * dt);
    o.vz += clamp(fwd - o.vz, -10 * dt, 10 * dt);
    o.x = clamp(o.x + o.vx * dt, -14, 14);
    o.z += o.vz * dt;
    o.v = Math.hypot(o.vx, o.vz);
    if (o.v > 0.2) { o.fx = o.vx / o.v; o.fz = o.vz / o.v; }

    st.ball.x = o.x + o.fx * 0.55;
    st.ball.z = o.z + o.fz * 0.55;
    st.ball.y = BALL_R;

    // 抜かれてゴール前まで運ばれたら失点
    if (o.z > 45.2 || (o.z > m.z + 3.2 && o.z > 40.5)) {
      finishRound('beaten');
    }
  }

  function stepShot(dt) {
    const prevZ = st.ball.z;
    const ev = stepBall(st.ball, dt);
    if (st.gk.reactLeft > 0) {
      st.gk.reactLeft -= dt;
    } else {
      const dx = st.gk.targetX - st.gk.x;
      if (!st.gk.diveDir && Math.abs(dx) > 0.5 && st.ball.z < -41) { st.gk.diveDir = Math.sign(dx); st.gk.diveT = 0; }
      const mv = clamp(dx, -3.5 * dt, 3.5 * dt);
      st.gk.x += mv;
      st.gk.vx = mv / Math.max(dt, 1e-4);
      if (st.gk.diveDir) { st.gk.diveT = Math.min(1, st.gk.diveT + dt * 2.2); st.gk.y = Math.sin(st.gk.diveT * Math.PI) * 0.6; }
    }
    if (!st.gk.saved && prevZ >= GK_Z && st.ball.z <= GK_Z) {
      const f = clamp((GK_Z - prevZ) / (st.ball.z - prevZ || -1e-6), 0, 1);
      const bx = lerp(st.ball.x - st.ball.vx * dt, st.ball.x, f);
      const by = lerp(st.ball.y - st.ball.vy * dt, st.ball.y, f);
      if (Math.abs(bx - st.gk.x) < (st.gk.diveDir ? 0.80 : 0.62) && by < 1.88) {
        st.gk.saved = true;
        st.ball.vz = Math.abs(st.ball.vz) * 0.3 + 2.5;
        st.pts += st.beat ? 2.5 : 1.5;
        finishRound('saved');
        return;
      }
    }
    if (ev?.type === 'goal' && ev.side === -1) {
      st.atkGoals++;
      st.pts += st.beat ? 14.0 : 9.0;
      finishRound('goal');
      return;
    }
    if (ev?.type === 'out' || (Math.hypot(st.ball.vx, st.ball.vz) < 1.2 && st.ball.y <= BALL_R + 0.05)) {
      finishRound('miss');
    }
  }

  function step(dt = DT) {
    if (st.phase === 'done') return;
    st.elapsed += dt;

    if (st.phase === 'play') {
      st.roundClock -= dt;
      st.timeLeft = Math.max(0, (ROUNDS.length - 1 - st.idx) * ROUND_TIME + st.roundClock);
      if (st.mode === 'atk') stepAttack(dt);
      else stepDefense(dt);
      if (st.phase === 'play' && st.roundClock <= 0) {
        if (st.mode === 'def') {
          // 時間まで守りきった
          st.pts += 9.0;
          finishRound('held');
        } else {
          finishRound('timeout');
        }
      }
      return;
    }

    if (st.phase === 'shot') {
      stepShot(dt);
      return;
    }

    if (st.phase === 'post') {
      stepBall(st.ball, dt);
      st.postTimer -= dt;
      if (st.postTimer <= 0) {
        if (st.idx + 1 < ROUNDS.length) setupRound(st.idx + 1);
        else st.phase = 'done';
      }
    }
  }

  function result() {
    const score = Math.round(clamp(st.pts, 0, 100));
    const stats = { atkWins: st.atkWins, atkGoals: st.atkGoals, defWins: st.defWins, fouls: st.fouls };
    let summary;
    if (score >= 85) summary = `攻めで${st.atkWins}回突破・${st.atkGoals}得点、守備も${st.defWins}回奪取`;
    else if (score >= 55) summary = `突破${st.atkWins}回・奪取${st.defWins}回。攻守の切り替えが光った`;
    else if (st.fouls > 0) summary = `反則${st.fouls}回。正面からタイミングを合わせて奪いたい`;
    else summary = `突破${st.atkWins}回・奪取${st.defWins}回。フェイントと寄せを磨きたい`;
    return {
      score,
      stats,
      summary,
      displayStats: [
        ['突破/得点', `${st.atkWins}/${st.atkGoals}`],
        ['ボール奪取', `${st.defWins}/2`],
        ['反則', `${st.fouls}回`],
      ],
    };
  }

  return { state: st, setStick, doubleTap, flick, tap, shoot, step, result };
}
