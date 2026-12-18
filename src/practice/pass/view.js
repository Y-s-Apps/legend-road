// パス回し（ロンド）の 3D 画面（ビハインド視点・タップ＆なぞりパス）
import * as THREE from 'three';
import { toGround, lineToGround } from '../../play/ground.js';
import {
  createPracticeScene, addPracticePlayer, makeMeGuide, makeRing, makeSwipeTrail,
  syncBallMesh, turnTo, yawTo, disposeScene, aspect, LIME, GOLD, WHITE,
} from '../common/scene.js';
import { runPracticeShell, playAudio } from '../common/hud.js';
import { dist2 } from '../common/rng.js';
import { createPassLogic, RONDO_CENTER } from './logic.js';

export function passGame(ctx) {
  const logic = createPassLogic(ctx.me, ctx.seed);
  const st = logic.state;
  const { scene, stadium, camera, ball, rng } = createPracticeScene(ctx.quality, ctx.seed, 70);

  // 相手ビブス色（味方とぶつからない対比色）
  const oppKit = {
    shirt: ctx.kit.field.shirt === '#f4f6fa' ? '#1c4ed8' : '#f4f6fa',
    trim: '#141821',
    shorts: '#1a1a1e',
    socks: '#1a1a1e',
    sockTrim: '#f4f6fa',
    ink: ctx.kit.field.shirt === '#f4f6fa' ? '#f4f6fa' : '#141821',
  };

  const mateObjs = st.mates.map((m, i) => addPracticePlayer(
    scene, ctx.kit.field, i === 0 ? (ctx.me.num || 8) : [7, 10, 14][i - 1], m.x, m.z,
    i === 0 ? { look: ctx.me.look, name: ctx.me.back, height: 1.77, build: 1.0 } : {},
    i === 0 ? 'game' : 'far', rng,
  ));
  const oppObjs = st.opps.map((o, i) => addPracticePlayer(scene, oppKit, [4, 6][i], o.x, o.z, {}, 'far', rng));

  const meGuide = makeMeGuide(scene);
  const mateRings = st.mates.slice(1).map(() => makeRing(scene, WHITE, 0.62, 0.76, 0.45));
  const trail = makeSwipeTrail(scene, LIME);

  const camPos = new THREE.Vector3();
  const camLook = new THREE.Vector3();
  let evIdx = 0;

  function nearestMate(gx, gz, maxD = 99) {
    let best = -1, bestD = maxD;
    for (let i = 1; i < st.mates.length; i++) {
      const d = dist2(gx, gz, st.mates[i].x, st.mates[i].z);
      if (d < bestD) { bestD = d; best = i; }
    }
    return best;
  }

  function syncEntities(dt, snap = false) {
    const me = st.mates[0];
    for (let i = 0; i < st.mates.length; i++) {
      const m = st.mates[i], o = mateObjs[i];
      o.position.set(m.x, 0, m.z);
      if (snap) o.rotation.y = yawTo(m.fx, m.fz);
      else turnTo(o, yawTo(m.fx, m.fz), dt, 9);
      o.userData.anim.update(dt, m.v);
      if (i > 0) {
        const ring = mateRings[i - 1];
        ring.position.set(m.x, 0.06, m.z);
        const hasBall = st.holder === i;
        ring.material.color.setHex(hasBall ? GOLD : st.holder === 0 ? LIME : WHITE);
        ring.material.opacity = hasBall ? 0.9 : st.holder === 0 ? 0.65 : 0.3;
      }
    }
    for (let i = 0; i < st.opps.length; i++) {
      const p = st.opps[i], o = oppObjs[i];
      o.position.set(p.x, 0, p.z);
      if (snap) o.rotation.y = yawTo(p.fx, p.fz);
      else turnTo(o, yawTo(p.fx, p.fz), dt, 8);
      const near = dist2(p.x, p.z, st.ball.x, st.ball.z) < 5.5;
      o.userData.anim.mode = near && p.v < 3.4 ? 'jockey' : 'move';
      o.userData.anim.update(dt, p.v);
    }

    meGuide.position.set(me.x, 0, me.z);
    syncBallMesh(ball, st.ball, dt);

    // ビハインド視点：自分の後ろからロンド全員（左右＋奥の味方3人と相手2人）が縦画面に収まるように見る
    const wantPos = new THREE.Vector3(me.x * 0.5, 4.1, me.z + 8.0);
    const wantLook = new THREE.Vector3(
      RONDO_CENTER.x * 0.75 + st.ball.x * 0.25,
      0.85,
      RONDO_CENTER.z - 1.5,
    );
    if (snap || camPos.lengthSq() === 0) {
      camPos.copy(wantPos); camLook.copy(wantLook);
    } else {
      camPos.lerp(wantPos, Math.min(1, dt * 4));
      camLook.lerp(wantLook, Math.min(1, dt * 4.5));
    }
    camera.aspect = aspect();
    camera.updateProjectionMatrix();
    camera.position.copy(camPos);
    camera.lookAt(camLook);
    stadium.aimLight(RONDO_CENTER.x, RONDO_CENTER.z);
  }

  syncEntities(0, true);

  return runPracticeShell({
    id: 'pass',
    title: 'パス回し',
    descHtml: '30秒、相手2人に<wbr>取られずにつなごう。',
    howto: [['tap', '味方を<b>タップ</b>：すぐパス'], ['swipe', '<b>なぞる</b>：線の先へパス。<wbr>ゆっくり描くと弱く、<wbr>すばやく描くと強く'], ['fast', 'もっと<b>速く</b>描くと浮き球'], ['double', 'ボールが来る前に次の味方を<b>タップ</b>すると<wbr>ダイレクト']],
    hintHtml: '<b>タップ</b>でパス／<b>なぞる</b>と線の先へ／来る前にタップで<b>ダイレクト</b>',
    stick: false,
    ctx,
    scene,
    camera,
    getState: () => ({ phase: st.phase, completed: st.completed, steals: st.steals, holder: st.holder, timeLeft: st.timeLeft }),
    onCountStart(api) {
      api.setStat('0本');
      api.setClock(st.timeLeft);
    },
    onStart(api) {
      api.setStat('0本');
      api.setClock(st.timeLeft);
    },
    onGesture(ev, e, api) {
      if (ev === 'tap') {
        const g = toGround(camera, api.touchEl, e.x, e.y, 0.08);
        if (!g) return;
        const tid = nearestMate(g.x, g.z, 18);
        if (tid > 0) logic.sendPass({ targetId: tid, tx: st.mates[tid].x, tz: st.mates[tid].z });
      } else if (ev === 'swipeStart' || ev === 'swipeMove') {
        const gpts = lineToGround(camera, api.touchEl, e.pts, 0.08);
        if (gpts.length >= 2) {
          const end = gpts[gpts.length - 1];
          const tid = nearestMate(end.x, end.z, 3.0);
          trail.setPoints(gpts, tid > 0 ? { x: st.mates[tid].x, z: st.mates[tid].z } : end);
        }
      } else if (ev === 'swipe') {
        const gpts = lineToGround(camera, api.touchEl, e.pts, 0.08);
        trail.clear();
        if (gpts.length >= 2) {
          const end = gpts[gpts.length - 1];
          const tid = nearestMate(end.x, end.z, 3.0);
          logic.sendPass({
            targetId: tid,
            tx: tid > 0 ? st.mates[tid].x : end.x,
            tz: tid > 0 ? st.mates[tid].z : end.z,
            curve: e.bulge,
            loft: e.loft,
            power: 0.55 + e.speed * 0.42,   // 線を描く速さ（短辺を 1 として毎秒）：0.5→弱い 0.76、1.2→ふつう 1.05、2.0→強い 1.4
          });
        }
      } else if (ev === 'swipeCancel') {
        trail.clear();
      }
    },
    onUpdate(simDt, realDt, _t, phase, api) {
      if (phase === 'play') {
        logic.step(simDt);
        for (; evIdx < st.events.length; evIdx++) {
          const ev = st.events[evIdx];
          if (ev.type === 'pass') {
            playAudio(ctx.audio, ev.loft ? 'kick' : 'kick_soft', ev.fromId === 0 ? 0.6 : 0.35);
            mateObjs[ev.fromId]?.userData.anim.kick({ type: 'pass', foot: ev.foot, power: ev.loft ? 0.85 : 0.55 });
          } else if (ev.type === 'complete') {
            api.setStat(`${st.completed}本`);
            if (ev.bypassed) {
              api.banner('相手を越えるナイスパス！', 'gold', 1.1);
              playAudio(ctx.audio, 'cheer', 0.65);
            } else if (ev.quick) {
              api.banner('テンポのいい展開！', 'lime', 0.9);
            }
          } else if (ev.type === 'steal') {
            api.banner(ev.reason === 'out' ? 'パスがずれた' : ev.reason === 'mate' ? '味方のパスがカットされた' : '奪われた！', 'warn', 1.1);
            playAudio(ctx.audio, 'ooh', 0.65);
          } else if (ev.type === 'queued') {
            api.banner('ダイレクトで出す', 'lime', 0.6);
          } else if (ev.type === 'direct') {
            api.banner('ダイレクト！', 'gold', 0.8);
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
