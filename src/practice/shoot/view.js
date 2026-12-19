// シュート練習の 3D 画面（ビハインド視点・なぞり線・GK）
import * as THREE from 'three';
import { HZ, GOAL_HW, GOAL_H } from '../../match/const.js';
import { lineToGround } from '../../play/ground.js';
import {
  createPracticeScene, addPracticePlayer, makeMeGuide, makeRing, makeSwipeTrail,
  syncBallMesh, turnTo, yawTo, disposeScene, aspect, LIME, GOLD,
} from '../common/scene.js';
import { runPracticeShell, playAudio } from '../common/hud.js';
import { clamp } from '../common/rng.js';
import { createShootLogic } from './logic.js';

function goalTargetFromSwipe(camera, el, pts, ballPos) {
  const gpts = lineToGround(camera, el, pts, 0.08);
  if (gpts.length < 2) {
    const a = pts[0], b = pts[pts.length - 1];
    const r = el.getBoundingClientRect();
    const dx = (b.x - a.x) / Math.max(1, r.width);
    return { tx: clamp(dx * 10, -5.5, 5.5), gpts };
  }
  const a = gpts[0], b = gpts[gpts.length - 1];
  const dx = b.x - a.x, dz = b.z - a.z;
  let tx = b.x;
  if (dz < -0.3) {
    const t = (-HZ - ballPos.z) / dz;
    tx = ballPos.x + dx * clamp(t, 0.2, 6);
  } else {
    tx = ballPos.x + dx * 2.2;
  }
  return { tx: clamp(tx, -6.5, 6.5), gpts };
}

export function shootGame(ctx) {
  const logic = createShootLogic(ctx.me, ctx.seed);
  const st = logic.state;
  const { scene, stadium, camera, ball, rng } = createPracticeScene(ctx.quality, ctx.seed, 70);

  const meObj = addPracticePlayer(scene, ctx.kit.field, ctx.me.num || 9, st.me.x, st.me.z, {
    look: ctx.me.look, name: ctx.me.back, height: 1.78, build: 1.0,
  }, 'game', rng);
  const gkObj = addPracticePlayer(scene, ctx.kit.gk, 1, st.gk.x, st.gk.z, { height: 1.87 }, 'far', rng);
  gkObj.userData.anim.mode = 'gk';

  const meGuide = makeMeGuide(scene);
  const goalRing = makeRing(scene, GOLD, 0.35, 0.52, 0.85);
  goalRing.visible = false;
  const trail = makeSwipeTrail(scene, LIME);

  const camPos = new THREE.Vector3();
  const camLook = new THREE.Vector3();
  let evIdx = 0;

  function placeCamera(dt, snap = false) {
    const b = st.ball, m = st.me;
    const dx = -m.x, dz = -HZ - m.z, l = Math.hypot(dx, dz) || 1;
    const fx = dx / l, fz = dz / l;
    const wantPos = new THREE.Vector3(m.x - fx * 6.4 + 0.3, 3.35, m.z - fz * 6.4);
    const wantLook = new THREE.Vector3(
      st.phase === 'flight' ? b.x * 0.55 : m.x * 0.25,
      st.phase === 'flight' ? clamp(b.y * 0.6 + 0.9, 0.9, 2.2) : 1.35,
      -HZ + 1.2,
    );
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
    stadium.aimLight(m.x, m.z - 8);
  }

  function syncEntities(dt, snap = false) {
    meObj.position.set(st.me.x, 0, st.me.z);
    if (snap) meObj.rotation.y = yawTo(st.me.fx, st.me.fz);
    else turnTo(meObj, yawTo(st.me.fx, st.me.fz), dt, 10);
    meObj.userData.anim.update(dt, st.me.v);

    gkObj.position.set(st.gk.x, st.gk.y, st.gk.z);
    turnTo(gkObj, yawTo(st.ball.x - st.gk.x, st.ball.z - st.gk.z), dt, 7);
    const tilt = st.gk.diveDir ? -st.gk.diveDir * Math.sin(st.gk.diveT * Math.PI) * 1.05 : 0;
    gkObj.rotation.z += (tilt - gkObj.rotation.z) * Math.min(1, dt * 12);
    gkObj.userData.anim.update(dt, Math.min(3.5, Math.abs(st.gk.vx)));

    meGuide.position.set(st.me.x, 0, st.me.z);
    syncBallMesh(ball, st.ball, dt);
    placeCamera(dt, snap);
  }

  syncEntities(0, true);

  return runPracticeShell({
    id: 'shoot',
    title: 'シュート練習',
    descHtml: 'ゴールへ6本シュート。<wbr>すみを狙うほど高い点。',
    howto: [['swipe', 'ゴールへ<b>なぞる</b>とシュート。<wbr>線の終わりがねらう所'], ['curve', '線を<b>ふくらませる</b>とカーブ'], ['fast', '<b>速く</b>描くとループ（浮き球）']],
    hintHtml: '<b>なぞって</b>シュート<wbr>（ふくらみ＝カーブ／速く＝浮き球）',
    stick: false,
    ctx,
    scene,
    camera,
    getState: () => ({ phase: st.phase, idx: st.idx, goals: st.goals, pts: st.pts }),
    onCountStart(api) {
      api.setStat(`${st.idx + 1}/${st.totalShots}球`);
      api.setClock(st.timeLeft);
    },
    onStart(api) {
      api.setStat(`1/${st.totalShots}球`);
      api.setClock(st.timeLeft);
    },
    onGesture(ev, e, api) {
      if (st.phase !== 'ready') {
        if (ev === 'swipe' || ev === 'swipeCancel') { trail.clear(); goalRing.visible = false; }
        return;
      }
      if (ev === 'swipeStart' || ev === 'swipeMove') {
        const { tx, gpts } = goalTargetFromSwipe(camera, api.touchEl, e.pts, st.ball);
        const clampedX = clamp(tx, -GOAL_HW, GOAL_HW);
        trail.setPoints(gpts, { x: clampedX, z: -HZ + 0.25 });
        goalRing.position.set(clampedX, 0.08, -HZ + 0.25);
        goalRing.visible = true;
      } else if (ev === 'swipe') {
        const { tx } = goalTargetFromSwipe(camera, api.touchEl, e.pts, st.ball);
        const r = api.touchEl.getBoundingClientRect();
        const short = Math.max(1, Math.min(r.width, r.height));
        const lenNorm = clamp(e.len / short, 0.15, 0.95);
        const ty = e.loft
          ? clamp(1.75 + lenNorm * 0.55, 1.75, GOAL_H - 0.12)
          : clamp(0.28 + lenNorm * 1.72, 0.25, GOAL_H - 0.15);
        trail.clear();
        goalRing.visible = false;
        logic.shoot({ tx, ty, curve: e.bulge, loft: e.loft });
      } else if (ev === 'swipeCancel') {
        trail.clear();
        goalRing.visible = false;
      }
    },
    onUpdate(simDt, realDt, _t, phase, api) {
      if (phase === 'play') {
        logic.step(simDt);
        for (; evIdx < st.events.length; evIdx++) {
          const ev = st.events[evIdx];
          if (ev.type === 'ready') {
            api.setStat(`${ev.idx + 1}/${st.totalShots}球`);
            placeCamera(0, true);
          } else if (ev.type === 'kick') {
            logic.setHit(meObj.userData.anim.kick({ type: 'shot', foot: ev.foot, power: ev.power }));   // ボールが出る時刻を、足が当たる時刻に合わせる
            playAudio(ctx.audio, 'swell', 0.55);
          } else if (ev.type === 'launch') {
            playAudio(ctx.audio, 'kick', 0.85);   // ボールが足から出た瞬間
          } else if (ev.type === 'goal') {
            api.banner(ev.corner ? '隅に決まった！' : 'ゴール！', ev.corner ? 'gold' : 'lime');
            playAudio(ctx.audio, ev.corner ? 'roar' : 'cheer', 0.8);
          } else if (ev.type === 'save') {
            api.banner('GKに止められた', 'warn');
            playAudio(ctx.audio, 'ooh', 0.7);
          } else if (ev.type === 'post') {
            api.banner('ポスト！惜しい', 'warn');
            playAudio(ctx.audio, 'ooh', 0.75);
          } else if (ev.type === 'miss') {
            api.banner('枠の外', 'warn');
            playAudio(ctx.audio, 'groan', 0.6);
          } else if (ev.type === 'timeout') {
            api.banner('時間切れ', 'warn');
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
    onDispose() { disposeScene(scene); },
  });
}
