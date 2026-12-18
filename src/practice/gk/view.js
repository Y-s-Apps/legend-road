// GK セービング練習の 3D 画面（GK 背後やや高め視点・ダイブスワイプ＋クロス落下点タップ）
// 2回目（BRIEF2）：ダイブの動きを public/motions/gk_dive_r/l → 0.3秒待機 → gk_getup/gk_getup_l に差し替え（ロジックと点数は変更なし）
import * as THREE from 'three';
import { toGround } from '../../play/ground.js';
import {
  createPracticeScene, addPracticePlayer, makeRing,
  syncBallMesh, turnTo, yawTo, disposeScene, aspect, LIME, GOLD,
} from '../common/scene.js';
import { preloadClips, playClip, tickClips, stopClips, isClipPlaying } from '../common/clip.js';
import { runPracticeShell, playAudio } from '../common/hud.js';
import { clamp } from '../common/rng.js';
import { stepBall } from '../../match/ball.js';
import { createGkLogic } from './logic.js';

const GK_CLIP_IDS = ['gk_dive_r', 'gk_dive_l', 'gk_getup', 'gk_getup_l'];

export function gkGame(ctx) {
  const logic = createGkLogic(ctx.me, ctx.seed);
  const st = logic.state;
  const { scene, stadium, camera, ball, rng } = createPracticeScene(ctx.quality, ctx.seed, 70);

  const oppKit = {
    shirt: ctx.kit.gk.shirt === '#c8102e' ? '#1d4ed8' : '#c8102e',
    trim: '#f4f6fa', shorts: '#1a1a1e', socks: '#1a1a1e', sockTrim: '#f4f6fa', ink: '#f4f6fa',
  };

  const gkObj = addPracticePlayer(scene, ctx.kit.gk, ctx.me.num || 1, st.gk.x, st.gk.z, {
    look: ctx.me.look, name: ctx.me.back, height: 1.88, build: 1.02,
  }, 'game', rng);
  gkObj.userData.anim.mode = 'gk';

  const shooterObj = addPracticePlayer(scene, oppKit, 9, st.shooter.x, st.shooter.z, { height: 1.80 }, 'far', rng);
  const strikerObj = addPracticePlayer(scene, oppKit, 11, st.striker.x, st.striker.z, { height: 1.82 }, 'far', rng);
  strikerObj.visible = false;

  const landRing = makeRing(scene, LIME, 0.85, 1.15, 0.9);
  landRing.visible = false;
  const landInner = makeRing(scene, GOLD, 0.25, 0.42, 0.9);
  landInner.visible = false;

  // 動きの JSON を説明カードのあいだに先読み（読めなければ従来の体傾きフォールバックで続ける）
  let clips = {};
  const clipsReady = preloadClips(GK_CLIP_IDS).then((c) => { clips = c; });

  // ダイブ〜起き上がり管理（root 移動をクリップに任せ、ロジック座標と二重加算しない）
  const diveVis = {
    active: false,
    phase: 'idle', // 'idle' | 'dive' | 'getup'
    side: 'R',
    anchorX: st.gk.x,
    anchorZ: st.gk.z,
    yaw: 0,
    handle: null,
    holdTimer: 0,
    reachTime: null,
    ballArriveTime: null,
  };

  function resetDiveVis() {
    stopClips(gkObj);
    diveVis.active = false;
    diveVis.phase = 'idle';
    diveVis.handle = null;
    diveVis.holdTimer = 0;
    diveVis.reachTime = null;
    diveVis.ballArriveTime = null;
    gkObj.rotation.z = 0;
  }

  function startDiveClip(ev) {
    if (!ev.dir) return false;
    const isRight = ev.dir > 0;
    const diveClip = clips[isRight ? 'gk_dive_r' : 'gk_dive_l'];
    if (!diveClip) return false;

    const g = st.gk;
    const startX = g.x;
    const startZ = g.z;
    const dx = Math.abs(ev.targetX - startX);
    const scaleX = clamp(dx / 2.05, 0.5, 1.6);
    const scaleY = clamp(1.0 + Math.max(0, ev.targetY - 1.05) * 0.52, 1.0, 1.55);

    // ボールが GK ラインへ届く残り時間に reach (0.60s) を厳密に合わせる（空気抵抗込み）
    let tArrive = 0.60;
    if (st.phase === 'flight' && st.ball.vz > 1.5) {
      const sim = { ...st.ball };
      let ts = 0;
      while (ts < 1.8 && sim.z < g.z) {
        stepBall(sim, 1 / 60);
        ts += 1 / 60;
      }
      tArrive = clamp(ts, 0.24, 1.15);
    } else if (st.phase === 'windup') {
      tArrive = clamp(st.windupT + 0.68, 0.45, 1.15);
    }
    const reachEv = diveClip.eventsMap?.reach ?? 0.60;
    let from = 0;
    let rate = 1.0;
    if (tArrive < reachEv - 0.015) {
      from = clamp(reachEv - tArrive, 0, 0.34);
    } else if (tArrive > reachEv + 0.015) {
      rate = clamp(reachEv / tArrive, 0.62, 1.0);
    }

    diveVis.active = true;
    diveVis.phase = 'dive';
    diveVis.side = isRight ? 'R' : 'L';
    diveVis.anchorX = startX;
    diveVis.anchorZ = startZ;
    diveVis.yaw = 0; // ゴールラインと平行に正対（-Z向き）して横っ飛び
    diveVis.holdTimer = 0;
    diveVis.reachTime = null;
    gkObj.rotation.y = diveVis.yaw;
    gkObj.rotation.z = 0;
    gkObj.position.set(startX, 0, startZ);

    diveVis.handle = playClip(gkObj, diveClip, {
      from,
      rate,
      blendIn: from > 0.05 ? 0.22 : 0.16,
      blendOut: 0,
      hold: 0.45,
      rootScale: [scaleX, scaleY, 1.0],
      onEvent(name) {
        if (name === 'reach') diveVis.reachTime = st.elapsed;
      },
    });
    return true;
  }

  function stepDiveChain(dt) {
    if (!diveVis.active) return;
    if (diveVis.phase === 'dive' && diveVis.handle) {
      if (diveVis.handle.t >= diveVis.handle.dur - 1e-3) {
        diveVis.holdTimer += dt;
        if (diveVis.holdTimer >= 0.30) {
          const getupClip = clips[diveVis.side === 'R' ? 'gk_getup' : 'gk_getup_l'];
          const d = diveVis.handle.worldDelta;
          diveVis.anchorX += d.x;
          diveVis.anchorZ += d.z;
          if (getupClip) {
            diveVis.phase = 'getup';
            gkObj.position.set(diveVis.anchorX, 0, diveVis.anchorZ);
            diveVis.handle = playClip(gkObj, getupClip, {
              from: 0,
              rate: 1.0,
              blendIn: 0.12,
              blendOut: 0.36,
              rootScale: [1, 1, 1],
            });
          } else {
            resetDiveVis();
          }
        }
      }
    } else if (diveVis.phase === 'getup') {
      if (!isClipPlaying(gkObj)) {
        diveVis.active = false;
        diveVis.phase = 'idle';
        diveVis.handle = null;
      }
    }
  }

  const camPos = new THREE.Vector3();
  const camLook = new THREE.Vector3();
  let evIdx = 0;
  let pulseT = 0;

  function hintFor(kind) {
    return kind === 'cross'
      ? 'クロスの<b>落下点をタップ</b>して飛び出そう'
      : '跳ぶ方向へ<b>スワイプ</b>（長さ＝距離・上ほど高く）';
  }

  function syncEntities(dt, snap = false) {
    const g = st.gk, sh = st.shooter, fw = st.striker;
    pulseT += dt;

    if (diveVis.active) {
      // クリップ再生中：anchor に置いて anim.update の直後に tickClips を呼ぶ
      gkObj.position.set(diveVis.anchorX, 0, diveVis.anchorZ);
      gkObj.rotation.y = diveVis.yaw;
      gkObj.rotation.z = 0;
      gkObj.userData.anim.mode = 'gk';
      gkObj.userData.anim.update(dt, 0);
      tickClips(gkObj, dt);
      stepDiveChain(dt);
    } else {
      gkObj.position.set(g.x, g.y, g.z);
      if (snap) gkObj.rotation.y = yawTo(0, -1);
      else turnTo(gkObj, yawTo(sh.x - g.x, sh.z - g.z), dt, 7);
      // クリップ未読込時のフォールバック（従来どおり体を傾ける）
      const wantRoll = g.diving && g.diveDir ? -g.diveDir * Math.sin(g.diveT * Math.PI) * 1.15 : 0;
      gkObj.rotation.z += (wantRoll - gkObj.rotation.z) * Math.min(1, dt * 14);
      gkObj.userData.anim.mode = g.rushActive ? 'move' : 'gk';
      gkObj.userData.anim.update(dt, g.rushActive ? Math.hypot(g.vx, g.vz) : Math.min(3.0, Math.abs(g.vx)));
    }

    shooterObj.position.set(sh.x, 0, sh.z);
    if (snap) shooterObj.rotation.y = yawTo(sh.fx, sh.fz);
    else turnTo(shooterObj, yawTo(sh.fx, sh.fz), dt, 8);
    shooterObj.userData.anim.update(dt, sh.v);

    strikerObj.visible = fw.visible;
    if (fw.visible) {
      strikerObj.position.set(fw.x, 0, fw.z);
      turnTo(strikerObj, yawTo(st.ball.x - fw.x, st.ball.z - fw.z), dt, 8);
      strikerObj.userData.anim.update(dt, fw.v);
    }

    if (st.kind === 'cross' && st.crossPlan && st.phase !== 'post') {
      const s = 0.92 + Math.sin(pulseT * 7) * 0.12;
      landRing.visible = landInner.visible = true;
      landRing.position.set(st.crossPlan.lx, 0.07, st.crossPlan.lz);
      landRing.scale.set(s, 1, s);
      landInner.position.set(st.crossPlan.lx, 0.08, st.crossPlan.lz);
    } else {
      landRing.visible = landInner.visible = false;
    }

    syncBallMesh(ball, st.ball, dt);

    // GK 背後やや高め視点からペナルティエリア全体を見る（クロスバーの上から見下ろす）
    const wantPos = new THREE.Vector3(g.x * 0.35, 5.1, 54.6);
    const wantLook = new THREE.Vector3(
      st.kind === 'cross' && st.crossPlan ? st.crossPlan.lx * 0.45 : sh.x * 0.35,
      0.95,
      39.2,
    );
    if (snap || camPos.lengthSq() === 0) {
      camPos.copy(wantPos); camLook.copy(wantLook);
    } else {
      camPos.lerp(wantPos, Math.min(1, dt * 4.5));
      camLook.lerp(wantLook, Math.min(1, dt * 4.5));
    }
    camera.aspect = aspect();
    camera.updateProjectionMatrix();
    camera.position.copy(camPos);
    camera.lookAt(camLook);
    stadium.aimLight(0, 44);
  }

  syncEntities(0, true);

  function handleDiveGesture(x0, y0, x1, y1, touchEl) {
    const r = touchEl.getBoundingClientRect();
    const short = Math.max(1, Math.min(r.width, r.height));
    const dxWorld = ((x1 - x0) / short) * 5.6;
    // 画面の上側ほど高く（y1 が小さいほど高い）
    const heightNorm = clamp(1 - (y1 - r.top) / Math.max(1, r.height), 0.08, 0.92);
    const targetY = clamp(0.18 + heightNorm * 2.35, 0.22, 2.38);
    logic.dive({ dxWorld, targetY });
  }

  return runPracticeShell({
    id: 'gk',
    title: 'セービング',
    descHtml: 'シュート6本と<wbr>クロス2本を止めよう。',
    howto: [['swipe', '跳ぶ方向へ<b>スワイプ</b>。<wbr>長いほど遠く、<wbr>上へ描くほど高く'], ['tap', 'クロスは<b>落ちる所をタップ</b>して<wbr>飛び出す']],
    hintHtml: hintFor('shot'),
    stick: false,
    ctx,
    scene,
    camera,
    getState: () => ({
      phase: st.phase, idx: st.idx, kind: st.kind, catches: st.catches, parries: st.parries,
      shotPlan: st.shotPlan, gk: st.gk, ball: st.ball,
      diveVis: { active: diveVis.active, phase: diveVis.phase, reachTime: diveVis.reachTime, ballArriveTime: diveVis.ballArriveTime },
      gkObj, camera, clipsReady,
      triggerDive: (dxWorld, targetY) => logic.dive({ dxWorld, targetY }),
    }),
    onCountStart(api) {
      api.setStat(`1/${st.total}本`);
      api.setClock(st.timeLeft);
    },
    onStart(api) {
      api.setStat(`1/${st.total}本`);
      api.setClock(st.timeLeft);
    },
    onGesture(ev, e, api) {
      if (st.kind === 'shot') {
        if (ev === 'swipe') handleDiveGesture(e.x0, e.y0, e.x1, e.y1, api.touchEl);
        else if (ev === 'flick') handleDiveGesture(e.x0, e.y0, e.x1, e.y1, api.touchEl);
      } else if (st.kind === 'cross') {
        if (ev === 'tap') {
          const g = toGround(camera, api.touchEl, e.x, e.y, 0.08);
          if (g) logic.rushTo(g.x, g.z);
        }
      }
    },
    onUpdate(simDt, realDt, _t, phase, api) {
      if (phase === 'play') {
        const prevZ = st.ball.z;
        logic.step(simDt);
        if (prevZ <= st.gk.z && st.ball.z >= st.gk.z && diveVis.ballArriveTime === null) {
          diveVis.ballArriveTime = st.elapsed;
        }
        for (; evIdx < st.events.length; evIdx++) {
          const ev = st.events[evIdx];
          if (ev.type === 'ready') {
            resetDiveVis();
            api.setStat(`${ev.idx + 1}/${st.total}本`);
            api.setHint(hintFor(ev.kind));
            api.banner(ev.label, ev.kind === 'cross' ? 'gold' : 'lime', 0.9);
            syncEntities(0, true);
          } else if (ev.type === 'dive') {
            startDiveClip(ev);
          } else if (ev.type === 'shot') {
            shooterObj.userData.anim.kick({ type: 'shot', foot: 'R', power: 0.95 });
            playAudio(ctx.audio, 'kick', 0.7);
            playAudio(ctx.audio, 'swell', 0.5);
          } else if (ev.type === 'cross') {
            shooterObj.userData.anim.kick({ type: 'pass', foot: 'R', power: 0.9 });
            playAudio(ctx.audio, 'kick_soft', 0.6);
            playAudio(ctx.audio, 'swell', 0.45);
          } else if (ev.type === 'outcome') {
            if (diveVis.ballArriveTime === null) diveVis.ballArriveTime = st.elapsed;
            const msg = {
              catch: ['ナイスキャッチ！', 'gold', 'cheer'],
              parry: ['はじき出した！', 'lime', 'ooh'],
              claim: ['クロスをキャッチ！', 'gold', 'cheer'],
              punch: ['パンチングでクリア！', 'lime', 'ooh'],
              goal: ['決められた…', 'warn', 'groan'],
              cross_goal: ['合わせられた…', 'warn', 'groan'],
            }[ev.outcome];
            if (msg) {
              api.banner(msg[0], msg[1], 1.1);
              playAudio(ctx.audio, msg[2], 0.72);
            }
          }
        }
        api.setClock(st.timeLeft);
        if (st.phase === 'done') {
          api.finish(logic.result());
          return;
        }
      }
      syncEntities(phase === 'play' ? simDt : realDt, false);
    },
    onDispose() {
      stopClips(gkObj);
      disposeScene(scene);
    },
  });
}
