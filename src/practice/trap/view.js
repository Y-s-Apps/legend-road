// トラップ練習の 3D 画面（ビハインド視点・弾いてファーストタッチ／なぞってダイレクト）
// 動きは public/motions/trap_r・trap_l・trap_chest を common/clip.js で再生
import * as THREE from 'three';
import { lineToGround } from '../../play/ground.js';
import {
  createPracticeScene, addPracticePlayer, makeMeGuide, makeRing, makeSwipeTrail,
  syncBallMesh, turnTo, yawTo, disposeScene, aspect, overlayMat, LIME, GOLD, RED, WHITE,
} from '../common/scene.js';
import { preloadClips, playClip, tickClips, stopClips, isClipPlaying } from '../common/clip.js';
import { runPracticeShell, playAudio } from '../common/hud.js';
import { clamp, dist2 } from '../common/rng.js';
import { createTrapLogic, ME_POS } from './logic.js';

const TRAP_CLIP_IDS = ['trap_r', 'trap_l', 'trap_chest'];

function makeCone(scene, color = 0xff7b29) {
  const g = new THREE.Group();
  const base = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.26, 0.04, 16),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.7 }),
  );
  base.position.y = 0.02;
  const cone = new THREE.Mesh(
    new THREE.ConeGeometry(0.17, 0.44, 16),
    new THREE.MeshStandardMaterial({ color, roughness: 0.55 }),
  );
  cone.position.y = 0.24;
  cone.castShadow = true;
  g.add(base, cone);
  scene.add(g);
  return g;
}

export function trapGame(ctx) {
  const logic = createTrapLogic(ctx.me, ctx.seed);
  const st = logic.state;
  const { scene, stadium, camera, ball, rng } = createPracticeScene(ctx.quality, ctx.seed, 70);

  const oppKit = {
    shirt: ctx.kit.field.shirt === '#f4f6fa' ? '#1c4ed8' : '#f4f6fa',
    trim: '#141821', shorts: '#1a1a1e', socks: '#1a1a1e', sockTrim: '#f4f6fa', ink: ctx.kit.field.shirt === '#f4f6fa' ? '#f4f6fa' : '#141821',
  };

  const meObj = addPracticePlayer(scene, ctx.kit.field, ctx.me.num || 10, st.me.x, st.me.z, {
    look: ctx.me.look, name: ctx.me.back, height: 1.78, build: 1.0,
  }, 'game', rng);
  const passerObj = addPracticePlayer(scene, ctx.kit.field, 8, st.passer.x, st.passer.z, {}, 'far', rng);
  const mateObj = addPracticePlayer(scene, ctx.kit.field, 11, st.mate.x, st.mate.z, {}, 'far', rng);
  const dfObj = addPracticePlayer(scene, oppKit, 4, st.df.x, st.df.z, { height: 1.83, build: 1.03 }, 'far', rng);

  const meGuide = makeMeGuide(scene);
  const mateRing = makeRing(scene, WHITE, 0.62, 0.78, 0.6);
  const dfRing = makeRing(scene, RED, 0.60, 0.74, 0.55);
  const trail = makeSwipeTrail(scene, LIME);

  // ゲート（コーン2本＋芝のガイド帯）
  const coneA = makeCone(scene, 0xf59e0b);
  const coneB = makeCone(scene, 0xf59e0b);
  const gateStrip = new THREE.Mesh(
    new THREE.PlaneGeometry(2.5, 0.24).rotateX(-Math.PI / 2),
    overlayMat(LIME, 0.55),
  );
  gateStrip.position.y = 0.05;
  gateStrip.renderOrder = 4;
  scene.add(gateStrip);

  // ファーストタッチ予約時の向きマーカー（芝の上の短い矢印線）
  const flickRing = makeRing(scene, GOLD, 0.28, 0.42, 0.85);
  flickRing.visible = false;

  // 動き JSON の先読み（説明カードのあいだ）
  let clips = {};
  const clipsReady = preloadClips(TRAP_CLIP_IDS).then((c) => { clips = c; });

  const trapVis = {
    startedForIdx: -1,
    active: false,
    anchorX: ME_POS.x,
    anchorZ: ME_POS.z,
    yaw: 0,
    clipId: null,
    touchTime: null,
    ballArriveTime: null,
  };

  function resetTrapVis() {
    stopClips(meObj);
    trapVis.startedForIdx = -1;
    trapVis.active = false;
    trapVis.clipId = null;
    trapVis.touchTime = null;
    trapVis.ballArriveTime = null;
  }

  function pickTrapClipId() {
    if (st.kind === 'chest') return 'trap_chest';
    if (st.queuedFlick) {
      if (st.queuedFlick.dx > 0.15) return 'trap_r';
      if (st.queuedFlick.dx < -0.15) return 'trap_l';
    }
    return ctx.me?.foot === 'L' ? 'trap_l' : 'trap_r';
  }

  function maybeStartTrapClip() {
    if (st.phase !== 'incoming' || trapVis.startedForIdx === st.idx || st.queuedDirect) return;
    const clipId = pickTrapClipId();
    const clip = clips[clipId];
    if (!clip) return;
    const touchEv = clip.eventsMap?.touch ?? (clipId === 'trap_chest' ? 0.43 : 0.40);
    const tRemain = st.arriveT - st.elapsed;
    if (tRemain <= touchEv + 0.016) {
      trapVis.startedForIdx = st.idx;
      trapVis.active = true;
      trapVis.clipId = clipId;
      trapVis.anchorX = st.me.x;
      trapVis.anchorZ = st.me.z;
      trapVis.yaw = yawTo(st.passer.x - st.me.x, st.passer.z - st.me.z);
      trapVis.touchTime = null;
      const from = clamp(touchEv - tRemain, 0, 0.16);
      meObj.position.set(trapVis.anchorX, 0, trapVis.anchorZ);
      meObj.rotation.y = trapVis.yaw;
      playClip(meObj, clip, {
        from,
        rate: 1.0,
        blendIn: 0.14,
        blendOut: 0.22,
        rootScale: [1, 1, 1],
        onEvent(name) {
          if (name === 'touch') trapVis.touchTime = st.elapsed;
        },
      });
    }
  }

  const camPos = new THREE.Vector3();
  const camLook = new THREE.Vector3();
  let evIdx = 0;

  function syncEntities(dt, snap = false) {
    const me = st.me, pa = st.passer, mt = st.mate, df = st.df, g = st.gate;

    // 自分（クリップ再生中は blendOut まで途切れず完走させ、接地足固定と滑らかな戻り遷移を両立）
    if (trapVis.active && isClipPlaying(meObj)) {
      meObj.position.set(trapVis.anchorX, 0, trapVis.anchorZ);
      meObj.rotation.y = trapVis.yaw;
      meObj.userData.anim.update(dt, 0);
      tickClips(meObj, dt);
    } else {
      trapVis.active = false;
      meObj.position.set(me.x, 0, me.z);
      if (snap) meObj.rotation.y = yawTo(me.fx, me.fz);
      else turnTo(meObj, yawTo(me.fx, me.fz), dt, 9);
      meObj.userData.anim.update(dt, me.v);
    }

    passerObj.position.set(pa.x, 0, pa.z);
    if (snap) passerObj.rotation.y = yawTo(pa.fx, pa.fz);
    else turnTo(passerObj, yawTo(pa.fx, pa.fz), dt, 8);
    passerObj.userData.anim.update(dt, pa.v);

    mateObj.position.set(mt.x, 0, mt.z);
    if (snap) mateObj.rotation.y = yawTo(mt.fx, mt.fz);
    else turnTo(mateObj, yawTo(mt.fx, mt.fz), dt, 8);
    mateObj.userData.anim.update(dt, mt.v);

    dfObj.position.set(df.x, 0, df.z);
    if (snap) dfObj.rotation.y = yawTo(df.fx, df.fz);
    else turnTo(dfObj, yawTo(df.fx, df.fz), dt, 9);
    dfObj.userData.anim.mode = st.phase === 'incoming' ? 'jockey' : 'move';
    dfObj.userData.anim.update(dt, df.v);

    meGuide.position.set(meObj.position.x, 0, meObj.position.z);
    mateRing.position.set(mt.x, 0.06, mt.z);
    dfRing.position.set(df.x, 0.06, df.z);

    // ゲートコーン＆芝帯
    coneA.position.set(g.ax, 0, g.az);
    coneB.position.set(g.bx, 0, g.bz);
    gateStrip.position.set(g.cx, 0.05, g.cz);
    gateStrip.rotation.y = Math.atan2(g.bx - g.ax, g.bz - g.az) + Math.PI / 2;

    if (st.phase === 'incoming' && st.queuedFlick) {
      flickRing.visible = true;
      flickRing.position.set(me.x + st.queuedFlick.dx * 2.2, 0.07, me.z + st.queuedFlick.dz * 2.2);
    } else {
      flickRing.visible = false;
    }

    syncBallMesh(ball, st.ball, dt);

    // ビハインド視点（自分の後ろ 6.5m・高さ 3.4m・視野角 70°）
    const wantPos = new THREE.Vector3(me.x * 0.45, 3.4, me.z + 6.5);
    const wantLook = new THREE.Vector3(me.x * 0.55 + g.cx * 0.25, 0.95, me.z - 8.5);
    if (snap || camPos.lengthSq() === 0) {
      camPos.copy(wantPos); camLook.copy(wantLook);
    } else {
      camPos.lerp(wantPos, Math.min(1, dt * 4.5));
      camLook.lerp(wantLook, Math.min(1, dt * 5.0));
    }
    camera.aspect = aspect();
    camera.updateProjectionMatrix();
    camera.position.copy(camPos);
    camera.lookAt(camLook);
    stadium.aimLight(ME_POS.x, ME_POS.z - 4);
  }

  syncEntities(0, true);

  return runPracticeShell({
    id: 'trap',
    title: 'トラップ',
    descHtml: 'DFの逆へ<wbr>ファーストタッチして<wbr>ゲートを通そう（8本）。',
    howto: [
      ['flick', 'ボールが来るあいだに<b>弾く</b>：その向きへ持ち出すトラップ'],
      ['swipe', '<b>なぞる</b>：ゲートの先の味方へダイレクトパス'],
    ],
    hintHtml: '来るあいだに<b>弾く</b>で持ち出し／<b>なぞる</b>でダイレクト',
    stick: false,
    ctx,
    scene,
    camera,
    getState: () => ({
      phase: st.phase, idx: st.idx, kind: st.kind, passed: st.passed, stolen: st.stolen,
      gate: st.gate, ball: st.ball, me: st.me, df: st.df, arriveT: st.arriveT, elapsed: st.elapsed,
      trapVis: { active: trapVis.active, clipId: trapVis.clipId, touchTime: trapVis.touchTime, ballArriveTime: trapVis.ballArriveTime },
      meObj, camera, clipsReady,
      triggerFlick: (dx, dy, distPx = 55) => logic.flick({ dx, dy, distPx }),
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
      if (ev === 'flick') {
        logic.flick({ dx: e.dx, dy: e.dy, distPx: e.dist });
      } else if (ev === 'swipeStart' || ev === 'swipeMove') {
        const gpts = lineToGround(camera, api.touchEl, e.pts, 0.08);
        if (gpts.length >= 2) {
          const end = gpts[gpts.length - 1];
          const snap = dist2(end.x, end.z, st.mate.x, st.mate.z) <= 3.0;
          trail.setPoints(gpts, snap ? { x: st.mate.x, z: st.mate.z } : end);
        }
      } else if (ev === 'swipe') {
        const gpts = lineToGround(camera, api.touchEl, e.pts, 0.08);
        trail.clear();
        if (gpts.length >= 2) {
          const end = gpts[gpts.length - 1];
          logic.directPass({
            tx: end.x,
            tz: end.z,
            curve: e.bulge,
            loft: e.loft,
            power: 0.65 + e.speed * 0.35,
          });
        }
      } else if (ev === 'swipeCancel') {
        trail.clear();
      }
    },
    onUpdate(simDt, realDt, _t, phase, api) {
      if (phase === 'play') {
        const prevPhase = st.phase;
        logic.step(simDt);
        maybeStartTrapClip();
        if (prevPhase === 'incoming' && st.phase !== 'incoming' && trapVis.ballArriveTime === null) {
          trapVis.ballArriveTime = st.elapsed;
        }
        for (; evIdx < st.events.length; evIdx++) {
          const ev = st.events[evIdx];
          if (ev.type === 'ready') {
            resetTrapVis();
            trail.clear();
            api.setStat(`${ev.idx + 1}/${st.total}本`);
            api.banner(ev.label, ev.kind === 'chest' ? 'gold' : 'lime', 0.8);
            syncEntities(0, true);
          } else if (ev.type === 'pass') {
            passerObj.userData.anim.kick({ type: 'pass', foot: 'R', power: ev.kind === 'chest' ? 0.9 : 0.72 });
            playAudio(ctx.audio, ev.kind === 'chest' ? 'kick' : 'kick_soft', 0.62);
          } else if (ev.type === 'trap_touch') {
            playAudio(ctx.audio, 'kick_soft', 0.45);
          } else if (ev.type === 'trap_stop') {
            playAudio(ctx.audio, 'kick_soft', 0.35);
            api.banner('急いで弾いて持ち出せ！', 'gold', 0.8);
          } else if (ev.type === 'direct_kick') {
            stopClips(meObj);
            trapVis.active = false;
            meObj.userData.anim.kick({ type: 'pass', foot: ev.foot, power: 0.85 });
            playAudio(ctx.audio, 'kick', 0.65);
          } else if (ev.type === 'outcome') {
            const msg = {
              gate_first: ['ナイスファーストタッチ！', 'gold', 'cheer'],
              gate_stop: ['ゲート通過！', 'lime', 'ooh'],
              direct_ok: ['ダイレクト成功！', 'gold', 'cheer'],
              stolen: ['DFに奪われた…', 'warn', 'groan'],
              miss: ['ゲートを外れた', 'warn', 'ooh'],
            }[ev.outcome];
            if (msg) {
              api.banner(msg[0], msg[1], 1.0);
              playAudio(ctx.audio, msg[2], 0.68);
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
      stopClips(meObj);
      disposeScene(scene);
    },
  });
}
