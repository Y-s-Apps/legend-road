// パス回し（ロンド）のロジック（three.js・DOM を使わない）
import { makeBall, stepBall, groundV0, loftV0 } from '../../match/ball.js';
import { BALL_R, DT } from '../../match/const.js';
import { makeRng, clamp, lerp, dist2, effAttr, attr01 } from '../common/rng.js';

export const RONDO_CENTER = { x: 0, z: -15.0 };
export const RONDO_R = 8.4;
const DURATION = 30.0;

// 味方4人（0番が自分、1〜3番が味方）の基準位置（縦画面の横幅に全員収まる配置）
const BASE_SLOTS = [
  { x: 0.0, z: -5.5 },    // 0: 自分（南）
  { x: -5.8, z: -15.8 },  // 1: 左
  { x: 0.0, z: -23.4 },   // 2: 奥
  { x: 5.8, z: -15.8 },   // 3: 右
];

export function createPassLogic(me, seed = 12345) {
  const rng = makeRng(seed ^ 0x2002);
  const spa = effAttr(me, 'spa');
  const ctl = effAttr(me, 'ctl');
  const off = effAttr(me, 'off');

  const spa01 = attr01(spa), ctl01 = attr01(ctl), off01 = attr01(off);
  const trapDur = lerp(0.84, 0.14, ctl01);

  const mates = BASE_SLOTS.map((b, i) => ({
    id: i,
    bx: b.x, bz: b.z,
    x: b.x, z: b.z,
    vx: 0, vz: 0,
    fx: (RONDO_CENTER.x - b.x) / 9, fz: (RONDO_CENTER.z - b.z) / 9,
    v: 0,
    isMe: i === 0,
  }));

  const opps = [
    { id: 0, x: -2.6, z: -12.8, vx: 0, vz: 0, fx: 0, fz: 1, v: 0, role: 'press' },
    { id: 1, x: 2.8, z: -15.6, vx: 0, vz: 0, fx: 0, fz: 1, v: 0, role: 'lane' },
  ];

  const st = {
    phase: 'play', // 'play' | 'reset' | 'done'
    timeLeft: DURATION,
    elapsed: 0,
    mates,
    opps,
    ball: makeBall(),
    holder: 0,       // 現在ボールを持つ味方 index（飛行中は -1）
    trapLeft: 0.1,   // トラップ完了までの残り秒数
    holdTime: 0,     // 保持してからの経過秒数
    queued: null,    // トラップ中に入力されたパス予約
    flight: null,    // { fromId, targetId, tx, tz, loft, quick, bypassed }
    mateThink: 0,    // 味方がパスを返すまでの待ち時間
    resetTimer: 0,
    completed: 0,
    steals: 0,
    quickCount: 0,
    quickSum: 0,
    pts: 0,
    events: [],
  };

  function placeBallAt(idx) {
    const p = mates[idx];
    st.holder = idx;
    st.flight = null;
    st.ball.x = p.x + p.fx * 0.45;
    st.ball.y = BALL_R;
    st.ball.z = p.z + p.fz * 0.45;
    st.ball.vx = st.ball.vy = st.ball.vz = st.ball.spin = 0;
  }

  placeBallAt(0);

  // 線分 (ax,az)-(bx,bz) に対する点 (px,pz) の最短距離
  function segDist(ax, az, bx, bz, px, pz) {
    const dx = bx - ax, dz = bz - az, l2 = dx * dx + dz * dz || 1;
    const t = clamp(((px - ax) * dx + (pz - az) * dz) / l2, 0, 1);
    return Math.hypot(px - (ax + dx * t), pz - (az + dz * t));
  }

  // 目標へ、加速と減速に限りをつけて動く（前は毎コマ一定の速さで向きが変わり、ぶるぶる震えて見えた）
  // 止まっているときは 0.35m 未満のずれでは動かない。近いほどゆっくり寄る
  function moveToward(o, tx, tz, maxSpd, dt, gain = 1.8, acc = 7) {
    const dx = tx - o.x, dz = tz - o.z, d = Math.hypot(dx, dz), sp = Math.hypot(o.vx, o.vz);
    let want = d < 0.12 || (sp < 0.3 && d < 0.35) ? 0 : Math.min(maxSpd, gain * d);
    const wx = d > 0 ? (dx / d) * want : 0, wz = d > 0 ? (dz / d) * want : 0;
    const along = sp > 0.2 ? (wx * o.vx + wz * o.vz) / sp : want;
    const lim = (along < sp - 0.05 ? acc * 1.7 : acc) * dt;
    let ex = wx - o.vx, ez = wz - o.vz; const e = Math.hypot(ex, ez);
    if (e > lim) { ex *= lim / e; ez *= lim / e; }
    o.vx += ex; o.vz += ez; o.x += o.vx * dt; o.z += o.vz * dt; o.v = Math.hypot(o.vx, o.vz);
  }
  // グラウンダーのパスが通るか：通り道のどこかで、相手が（反応 0.3 秒のあと）ボールより先に届きそうなら通らない
  function laneSafe(ax, az, bx, bz, v = 8.5) {
    const dx = bx - ax, dz = bz - az, L = Math.hypot(dx, dz) || 1;
    for (const o of opps) {
      const t = clamp(((o.x - ax) * dx + (o.z - az) * dz) / (L * L), Math.min(0.5, 1.2 / L), 1);   // 出し手の足もと 1.2m は体で守れる
      const px = ax + dx * t, pz = az + dz * t, tb = (L * t) / v;
      if (Math.hypot(o.x - px, o.z - pz) - 2.6 * Math.max(0, tb - 0.3) < 0.85) return false;   // 相手は向きを変えてから走るので、平均 2.6 m/s ほど
    }
    return true;
  }

  // 味方へのパス／スペースへのパスを蹴る
  function executePass(fromId, { targetId = -1, tx, tz, curve = 0, loft = false, power = 1, direct = false }) {
    const from = mates[fromId];
    let destX = tx, destZ = tz;
    let tid = targetId;

    // ターゲット未指定なら 3m 以内の味方に吸着、それ以外は最寄りの味方をスペース受け手とする
    if (tid < 0) {
      let best = -1, bestD = 3.0;
      for (let i = 0; i < mates.length; i++) {
        if (i === fromId) continue;
        const d = dist2(tx, tz, mates[i].x, mates[i].z);
        if (d < bestD) { bestD = d; best = i; }
      }
      if (best >= 0) {
        tid = best;
        destX = mates[best].x;
        destZ = mates[best].z;
      } else {
        // スペースへのパス：いちばん近い味方が走り込む
        let near = -1, nearD = 99;
        for (let i = 0; i < mates.length; i++) {
          if (i === fromId) continue;
          const d = dist2(tx, tz, mates[i].x, mates[i].z);
          if (d < nearD) { nearD = d; near = i; }
        }
        tid = near;
      }
    } else {
      destX = mates[tid].x;
      destZ = mates[tid].z;
    }

    // 自分のパスには spa による精度差を適用
    const isMine = fromId === 0;
    const errSigma = (isMine ? lerp(0.95, 0.14, spa01) : 0.22) * (direct ? 1.25 : 1);
    destX += rng.normal() * errSigma;
    destZ += rng.normal() * errSigma;

    const dx = destX - st.ball.x, dz = destZ - st.ball.z;
    const dist = Math.max(2.0, Math.hypot(dx, dz));
    const ux = dx / dist, uz = dz / dist;

    // 相手がコース上にいるか（浮き球・カーブで超えたときの加点判定）
    const minOppD = Math.min(...opps.map((o) => segDist(st.ball.x, st.ball.z, destX, destZ, o.x, o.z)));
    const cVal = clamp(curve, -0.35, 0.35);

    if (loft) {
      const el = 0.44;
      const { v0 } = loftV0(dist, el, BALL_R);
      st.ball.vx = ux * v0 * Math.cos(el);
      st.ball.vz = uz * v0 * Math.cos(el);
      st.ball.vy = v0 * Math.sin(el);
      st.ball.spin = -cVal * 2.2;
    } else {
      // 強さ：自分のパスは線を描く速さで変わる（power 0.6〜1.5。ゆっくり＝弱く、速く＝強く）
      const arrive = (isMine ? lerp(5.8, 11.4, spa01) : 8.2) * (isMine ? clamp(power, 0.6, 1.5) : 1);
      const v0 = clamp(groundV0(dist, arrive), 6.0, 24.0);
      // カーブ時は少し膨らませて蹴る
      const spin = -cVal * lerp(1.8, 4.2, spa01);
      const leadAng = -spin * 0.032;
      const cs = Math.cos(leadAng), sn = Math.sin(leadAng);
      st.ball.vx = (ux * cs - uz * sn) * v0;
      st.ball.vz = (ux * sn + uz * cs) * v0;
      st.ball.vy = 0;
      st.ball.spin = spin;
    }

    from.fx = ux; from.fz = uz;
    // 受けてから出すまでの速さ（ctl のトラップ時間もそのまま効く）
    const quick = isMine ? clamp(1 - (st.holdTime - 0.12) / 1.35, 0, 1) : 0;
    const clean = isMine ? clamp(1 - Math.hypot(destX - (tid >= 0 ? mates[tid].x : destX), destZ - (tid >= 0 ? mates[tid].z : destZ)) / 1.25, 0, 1) : 1;

    st.holder = -1;
    st.flight = {
      fromId,
      targetId: tid,
      tx: destX,
      tz: destZ,
      loft,
      curve: Math.abs(cVal),
      quick: direct ? 1 : quick,
      clean,
      isMine,
      direct,
      bypassed: minOppD < 2.3 && (loft || Math.abs(cVal) > 0.05),
      age: 0,
    };
    st.holdTime = 0;
    st.events.push({ type: 'pass', fromId, targetId: tid, loft, direct, foot: isMine ? (me?.foot || 'R') : 'R' });
  }

  // プレイヤー入力：タップ（味方へすぐパス）またはなぞり（線・スペース・浮き球・カーブ）
  function sendPass(input) {
    if (st.phase !== 'play') return false;
    if (st.holder !== 0) {
      // 自分へのパスが飛んでいる間に次の出し先を決めたら、届いた瞬間にダイレクトで蹴る
      if (st.flight && st.flight.targetId === 0) {
        st.queued = { ...input, direct: true };
        st.events.push({ type: 'queued' });
        return true;
      }
      return false;
    }
    if (st.trapLeft > 0) {
      st.queued = input;
      return true;
    }
    executePass(0, input);
    return true;
  }

  function triggerTurnover(reason) {
    if (reason !== 'mate') { st.steals++; st.pts = Math.max(0, st.pts - 3.2); }
    st.phase = 'reset';
    st.resetTimer = 0.72;
    st.holder = -1;
    st.flight = null;
    st.queued = null;
    st.ball.vx *= 0.25; st.ball.vz *= 0.25; st.ball.vy = Math.min(st.ball.vy, 1.0);
    st.events.push({ type: 'steal', reason });
  }

  function resetAfterSteal() {
    st.phase = 'play';
    opps[0].x = -2.2; opps[0].z = -13.5;
    opps[1].x = 2.4; opps[1].z = -16.0;
    placeBallAt(0);
    st.trapLeft = 0.2;
    st.holdTime = 0;
    st.events.push({ type: 'resume' });
  }

  // 味方のオフザボール移動（off が高いほど相手から離れた良いコースへ動く）
  function updateMates(dt) {
    for (let i = 0; i < mates.length; i++) {
      const m = mates[i];
      let tx = m.bx, tz = m.bz;
      if (i === 0) {
        // 自分は南側の弧を少し動いて受けやすくする
        const t = Math.sin(st.elapsed * 0.45) * 1.1;
        tx = m.bx + t;
        tz = m.bz;
      } else if (st.flight && st.flight.targetId === i) {
        // パス先へ走り込む
        tx = clamp(st.flight.tx, RONDO_CENTER.x - 13, RONDO_CENTER.x + 13);
        tz = clamp(st.flight.tz, RONDO_CENTER.z - 13, RONDO_CENTER.z + 13);
      } else {
        // 相手のラインから外れるように弧の上を動く（off が効く）。0.5 秒ごとに決め、はっきり良いときだけ変える
        const carrier = st.holder >= 0 ? mates[st.holder] : mates[0];
        const baseAng = Math.atan2(m.bz - RONDO_CENTER.z, m.bx - RONDO_CENTER.x);
        if (m.ang == null) m.ang = baseAng;
        m.decideT = (m.decideT ?? 0) - dt;
        if (m.decideT <= 0) {
          m.decideT = 0.5;
          const shiftMax = lerp(0.14, 0.34, off01);
          const score = (a) => {
            const cx = RONDO_CENTER.x + Math.cos(a) * 6.4, cz = RONDO_CENTER.z + Math.sin(a) * RONDO_R;
            return Math.min(...opps.map((o) => segDist(carrier.x, carrier.z, cx, cz, o.x, o.z))) - Math.abs(a - baseAng) * 0.3;
          };
          let bestAng = m.ang, bestScore = score(m.ang) + 0.4;
          for (const delta of [-shiftMax, 0, shiftMax]) { const sc = score(baseAng + delta); if (sc > bestScore) { bestScore = sc; bestAng = baseAng + delta; } }
          m.ang = bestAng;
        }
        tx = RONDO_CENTER.x + Math.cos(m.ang) * 6.4;
        tz = RONDO_CENTER.z + Math.sin(m.ang) * RONDO_R;
      }

      const spd = st.flight?.targetId === i ? lerp(4.8, 6.4, off01) : lerp(2.2, 3.8, off01);
      moveToward(m, tx, tz, spd, dt);
      if (st.holder !== i) {
        const bx = st.ball.x - m.x, bz = st.ball.z - m.z, bl = Math.hypot(bx, bz) || 1;
        m.fx = bx / bl; m.fz = bz / bl;
      }
    }
  }

  // 相手2人のプレス＆パスコース読み
  function updateOpps(dt) {
    const carrier = st.holder >= 0 ? mates[st.holder] : null;
    // 近いほうがプレス役、もう一方がコース読み
    let pressIdx = 0;
    if (carrier) {
      const d0 = dist2(opps[0].x, opps[0].z, carrier.x, carrier.z);
      const d1 = dist2(opps[1].x, opps[1].z, carrier.x, carrier.z);
      pressIdx = d0 <= d1 ? 0 : 1;
    }

    for (let i = 0; i < opps.length; i++) {
      const o = opps[i];
      let tx = RONDO_CENTER.x, tz = RONDO_CENTER.z;
      let maxSpd = 3.5;
      if (st.flight) {
        // 飛行中はボールの予想到達点・パスラインへ寄せる
        tx = lerp(st.ball.x, st.flight.tx, 0.4);
        tz = lerp(st.ball.z, st.flight.tz, 0.4);
        if (i !== pressIdx) { tx = st.flight.tx * 0.55 + RONDO_CENTER.x * 0.45; tz = st.flight.tz * 0.55 + RONDO_CENTER.z * 0.45; }
        maxSpd = 3.65;
      } else if (i === pressIdx && carrier) {
        tx = carrier.x; tz = carrier.z;
        maxSpd = carrier.isMe ? 3.55 : 3.1;
      } else if (carrier) {
        // 最も危険な味方へのパスコース中間を切る
        const others = mates.filter((m) => m.id !== carrier.id);
        const pickM = others[(Math.floor(st.elapsed * 0.45) + i) % others.length];
        tx = lerp(carrier.x, pickM.x, 0.48);
        tz = lerp(carrier.z, pickM.z, 0.48);
        maxSpd = 3.25;
      }

      moveToward(o, tx, tz, maxSpd, dt, 4, 11);   // 相手は寄せが鋭い（強く止まり、すぐ出る）
      const bx = st.ball.x - o.x, bz = st.ball.z - o.z, bl = Math.hypot(bx, bz) || 1;
      o.fx = bx / bl; o.fz = bz / bl;
    }
  }

  function step(dt = DT) {
    if (st.phase === 'done') return;
    st.elapsed += dt;
    st.timeLeft -= dt;
    if (st.timeLeft <= 0) {
      st.timeLeft = 0;
      st.phase = 'done';
      return;
    }

    if (st.phase === 'reset') {
      stepBall(st.ball, dt);
      st.resetTimer -= dt;
      if (st.resetTimer <= 0) resetAfterSteal();
      return;
    }

    updateMates(dt);
    updateOpps(dt);

    if (st.holder >= 0) {
      const h = mates[st.holder];
      st.holdTime += dt;
      st.ball.x = h.x + h.fx * 0.45;
      st.ball.z = h.z + h.fz * 0.45;
      st.ball.y = BALL_R;

      // プレスしてきた相手に奪われる判定
      for (const o of opps) {
        if (dist2(o.x, o.z, h.x, h.z) < 0.92 && st.holdTime > (h.isMe ? 0.35 : 0.2)) {
          if (h.isMe) {
            triggerTurnover('tackle');
            return;
          } else {
            // 味方は奪われる前に急いで自分へ返す
            executePass(h.id, { targetId: 0, tx: mates[0].x, tz: mates[0].z });
            return;
          }
        }
      }

      if (h.isMe) {
        if (st.trapLeft > 0) {
          st.trapLeft -= dt;
          if (st.trapLeft <= 0 && st.queued) {
            const q = st.queued;
            st.queued = null;
            executePass(0, q);
          }
        }
      } else {
        // 味方の判断：基本は自分（0）へ返す。コースが塞がれていれば別の味方か浮き球で返す
        st.mateThink -= dt;
        if (st.mateThink <= 0) {
          // 通るパスだけを出す（ゆうてぃー「明らかに取られる位置を通る・無理なパスがくる」）：
          // 自分への道が空いていれば転がす。ふさがっていれば、道の空いている味方へ回すか（その先で自分への道が空く味方を選ぶ）、
          // 相手の頭をこえる浮き球で自分へ
          if (laneSafe(h.x, h.z, mates[0].x, mates[0].z)) executePass(h.id, { targetId: 0, tx: mates[0].x, tz: mates[0].z });
          else {
            const alt = [1, 2, 3].filter((id) => id !== h.id && laneSafe(h.x, h.z, mates[id].x, mates[id].z))
              .sort((a, b) => (laneSafe(mates[b].x, mates[b].z, mates[0].x, mates[0].z) ? 1 : 0) - (laneSafe(mates[a].x, mates[a].z, mates[0].x, mates[0].z) ? 1 : 0));
            if (alt.length && !st.altLast && rng() < 0.6) { st.altLast = true; executePass(h.id, { targetId: alt[0], tx: mates[alt[0]].x, tz: mates[alt[0]].z }); }
            else { st.altLast = false; executePass(h.id, { targetId: 0, tx: mates[0].x, tz: mates[0].z, loft: true }); }
          }
          if (st.flight?.targetId === 0) st.altLast = false;
        }
      }
      return;
    }

    // ボール飛行中
    if (st.flight) {
      st.flight.age += dt;
      stepBall(st.ball, dt);

      // 相手インターセプト判定（浮き球で頭上を超えればカットされない）
      if (st.flight.age > 0.12 && st.ball.y < 1.48) {
        for (const o of opps) {
          if (dist2(o.x, o.z, st.ball.x, st.ball.z) < 0.72) {
            if (st.flight.isMine) {
              triggerTurnover('intercept');
              return;
            }
            // 味方の転がしたパスが、出てから 0.25 秒より後に相手に引っかかった：通りぬけないように止める（点は引かない）
            if (!st.flight.loft && st.flight.age > 0.25 && st.ball.y < 1.0) { triggerTurnover('mate'); return; }
          }
        }
      }

      // 味方の受け取り判定
      for (let i = 0; i < mates.length; i++) {
        if (i === st.flight.fromId && st.flight.age < 0.3) continue;
        const m = mates[i];
        const reach = i === st.flight.targetId ? 1.25 : 0.9;
        if (dist2(m.x, m.z, st.ball.x, st.ball.z) < reach && st.ball.y < 1.65) {
          const fl = st.flight;
          placeBallAt(i);
          if (fl.isMine) {
            st.completed++;
            const quickBonus = fl.quick * 3.8;
            const cleanBonus = (fl.clean ?? 0.5) * 2.4;
            const techBonus = fl.bypassed ? 2.0 : 0;
            st.pts += 6.1 + quickBonus + cleanBonus + techBonus;
            st.quickSum += fl.quick;
            if (fl.quick > 0.52) st.quickCount++;
            st.events.push({ type: 'complete', to: i, quick: fl.quick > 0.52, bypassed: fl.bypassed });
          }
          if (i === 0) {
            st.trapLeft = trapDur;
            st.holdTime = 0;
            // ダイレクト：届く前に次の出し先を決めていたら、止めずにそのまま蹴る
            if (st.queued?.direct) {
              const q = st.queued; st.queued = null; st.trapLeft = 0;
              const tgt = q.targetId > 0 ? mates[q.targetId] : null;
              executePass(0, tgt ? { ...q, tx: tgt.x, tz: tgt.z } : q);
              st.pts += 1.5;
              st.events.push({ type: 'direct' });
            }
          } else {
            // off が高いほど味方の動き出しと返しパスがスムーズ
            st.mateThink = lerp(0.56, 0.25, off01) + rng() * 0.16;
            st.holdTime = 0;
          }
          return;
        }
      }

      // 枠外または止まってしまった
      const fromCenter = dist2(st.ball.x, st.ball.z, RONDO_CENTER.x, RONDO_CENTER.z);
      const sp = Math.hypot(st.ball.vx, st.ball.vz);
      if (fromCenter > RONDO_R + 7.5 || (st.flight.age > 0.45 && sp < 0.7 && st.ball.y <= BALL_R + 0.05)) {
        triggerTurnover('out');
      }
    }
  }

  function result() {
    const score = Math.round(clamp(st.pts, 0, 100));
    const stats = { passes: st.completed, steals: st.steals, quick: st.quickCount };
    let summary;
    if (st.completed >= 12 && st.steals === 0) summary = `${st.completed}本連続でつないだ。判断が速い`;
    else if (st.completed >= 9 && st.steals <= 1) summary = `${st.completed}本つないだ（奪われ${st.steals}回）。テンポが良い`;
    else if (st.completed >= 5) summary = `${st.completed}本つないだ。空いている味方を早く見たい`;
    else summary = `奪われ${st.steals}回。受ける前に次の出し先を決めたい`;
    return {
      score,
      stats,
      summary,
      displayStats: [
        ['パス成功', `${st.completed}本`],
        ['奪われ', `${st.steals}回`],
        ['速い展開', `${st.quickCount}回`],
      ],
    };
  }

  return { state: st, sendPass, step, result };
}
