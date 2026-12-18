// 1対1（攻め3回・守り2回）の 3D 画面（ビハインド視点・スティック＋弾く＋なぞる＋タップ）
import * as THREE from 'three';
import { HZ, GOAL_HW, GOAL_H } from '../../match/const.js';
import { lineToGround } from '../../play/ground.js';
import {
  createPracticeScene, addPracticePlayer, makeMeGuide, makeRing, makeSwipeTrail,
  syncBallMesh, turnTo, yawTo, disposeScene, aspect, LIME, GOLD, RED,
} from '../common/scene.js';
import { runPracticeShell, playAudio } from '../common/hud.js';
import { clamp } from '../common/rng.js';
import { createDuelLogic } from './logic.js';

function goalTarget(camera, el, pts, ballPos) {
  const gpts = lineToGround(camera, el, pts, 0.08);
  if (gpts.length < 2) {
    const a = pts[0], b = pts[pts.length - 1], r = el.getBoundingClientRect();
    return { tx: clamp(((b.x - a.x) / Math.max(1, r.width)) * 9, -5.5, 5.5), gpts };
  }
  const a = gpts[0], b = gpts[gpts.length - 1], dx = b.x - a.x, dz = b.z - a.z;
  let tx = b.x;
  if (dz < -0.3) tx = ballPos.x + dx * clamp((-HZ - ballPos.z) / dz, 0.2, 6);
  else tx = ballPos.x + dx * 2;
  return { tx: clamp(tx, -6.0, 6.0), gpts };
}

export function duelGame(ctx) {
  const logic = createDuelLogic(ctx.me, ctx.seed);
  const st = logic.state;
  const { scene, stadium, camera, ball, rng } = createPracticeScene(ctx.quality, ctx.seed, 70);

  const oppKit = {
    shirt: ctx.kit.field.shirt === '#f4f6fa' ? '#1d4ed8' : '#f4f6fa',
    trim: '#141821', shorts: '#1a1a1e', socks: '#1a1a1e', sockTrim: '#f4f6fa',
    ink: ctx.kit.field.shirt === '#f4f6fa' ? '#f4f6fa' : '#141821',
  };

  const meObj = addPracticePlayer(scene, ctx.kit.field, ctx.me.num || 11, st.me.x, st.me.z, {
    look: ctx.me.look, name: ctx.me.name, height: 1.78, build: 1.0,
  }, 'game', rng);
  const oppObj = addPracticePlayer(scene, oppKit, 5, st.opp.x, st.opp.z, { height: 1.82 }, 'far', rng);
  const gkObj = addPracticePlayer(scene, ctx.kit.gk, 1, st.gk.x, st.gk.z, { height: 1.87 }, 'far', rng);
  gkObj.userData.anim.mode = 'gk';

  const meGuide = makeMeGuide(scene);
  const oppRing = makeRing(scene, RED, 0.65, 0.8, 0.72);
  const trail = makeSwipeTrail(scene, LIME);

  const camPos = new THREE.Vector3();
  const camLook = new THREE.Vector3();
  let evIdx = 0;

  function hintFor(mode) {
    return mode === 'atk'
      ? '<b>弾いて</b>抜き、<wbr><b>なぞって</b>シュート'   // スティックは左下に見えているので書かない（下の案内はスティックの右に置く）
      : '<b>タップ</b>で寄せ、<wbr><b>弾いて</b>スライディング';
  }

  function syncEntities(dt, snap = false) {
    const m = st.me, o = st.opp, g = st.gk;

    meObj.position.set(m.x, m.slideT > 0.14 ? -0.22 : 0, m.z);
    if (snap) meObj.rotation.y = yawTo(m.fx, m.fz);
    else turnTo(meObj, yawTo(m.fx, m.fz), dt, 10);
    const slideTilt = m.slideT > 0.14 ? 0.62 : 0;
    meObj.rotation.x += (slideTilt - meObj.rotation.x) * Math.min(1, dt * 14);
    meObj.userData.anim.mode = m.jockey ? 'jockey' : 'move';
    meObj.userData.anim.update(dt, m.slideT > 0 ? 1.5 : m.v);

    oppObj.position.set(o.x, 0, o.z);
    if (snap) oppObj.rotation.y = yawTo(o.fx, o.fz);
    else turnTo(oppObj, yawTo(o.fx, o.fz), dt, 9);
    oppObj.userData.anim.mode = o.jockey ? 'jockey' : 'move';
    oppObj.userData.anim.update(dt, o.v);

    gkObj.position.set(g.x, g.y, g.z);
    gkObj.visible = st.mode === 'atk';
    turnTo(gkObj, yawTo(st.ball.x - g.x, st.ball.z - g.z), dt, 7);
    const gkTilt = g.diveDir ? -g.diveDir * Math.sin(g.diveT * Math.PI) * 1.0 : 0;
    gkObj.rotation.z += (gkTilt - gkObj.rotation.z) * Math.min(1, dt * 12);
    gkObj.userData.anim.update(dt, Math.min(3.5, Math.abs(g.vx)));

    meGuide.position.set(m.x, 0, m.z);
    oppRing.position.set(o.x, 0.06, o.z);
    oppRing.material.color.setHex(o.stunT > 0 ? GOLD : RED);
    syncBallMesh(ball, st.ball, dt);

    // ビハインド視点：自分の後ろ 6.5m・高さ 3.4m、前（-z）を見る
    const wantPos = new THREE.Vector3(m.x * 0.85, 3.4, m.z + 6.5);
    const wantLook = st.mode === 'atk'
      ? new THREE.Vector3(m.x * 0.55 + o.x * 0.2, 1.3, m.z - 22)
      : new THREE.Vector3(o.x * 0.65 + m.x * 0.35, 1.2, o.z - 4);
    if (snap || camPos.lengthSq() === 0) {
      camPos.copy(wantPos); camLook.copy(wantLook);
    } else {
      camPos.lerp(wantPos, Math.min(1, dt * 4.2));
      camLook.lerp(wantLook, Math.min(1, dt * 5.0));
    }
    camera.aspect = aspect();
    camera.updateProjectionMatrix();
    camera.position.copy(camPos);
    camera.lookAt(camLook);
    stadium.aimLight(m.x, m.z - 8);
  }

  syncEntities(0, true);

  return runPracticeShell({
    id: 'duel',
    title: '1対1',
    descHtml: '攻め3回・守り2回。<wbr>DFを抜いてシュート、<wbr>守りでは奪い返そう。',
    howto: [['stick', '左下の<b>スティック</b>で運ぶ'], ['flick', '<b>弾く</b>とフェイント。<wbr>下＝切り返し・横＝またぎ・<wbr>上＝持ち出し'], ['swipe', '抜いたらゴールへ<b>なぞって</b>シュート'], ['tap', '守り：相手を<b>タップ</b>で寄せて<wbr>タックル']],
    hintHtml: hintFor('atk'),
    stick: true,
    ctx,
    scene,
    camera,
    getState: () => ({ phase: st.phase, idx: st.idx, mode: st.mode, beat: st.beat, pts: st.pts }),
    onCountStart(api) {
      api.setStat('攻め 1/5');
      api.setClock(st.timeLeft);
    },
    onStart(api) {
      api.setStat('攻め 1/5');
      api.setClock(st.timeLeft);
    },
    onGesture(ev, e, api) {
      if (ev === 'stick') {
        logic.setStick(e.x, e.y, e.dash);
      } else if (ev === 'stickEnd') {
        logic.setStick(0, 0, false);
      } else if (ev === 'tap') {
        if (st.mode === 'def') logic.tap();
      } else if (ev === 'doubletap') {
        if (st.mode === 'atk') logic.doubleTap();
      } else if (ev === 'flick') {
        logic.flick(e.dx, e.dy);
      } else if (ev === 'swipeStart' || ev === 'swipeMove') {
        if (st.mode === 'atk' && st.phase === 'play') {
          const { tx, gpts } = goalTarget(camera, api.touchEl, e.pts, st.ball);
          trail.setPoints(gpts, { x: clamp(tx, -GOAL_HW, GOAL_HW), z: -HZ + 0.25 });
        }
      } else if (ev === 'swipe') {
        trail.clear();
        if (st.mode === 'atk' && st.phase === 'play') {
          const { tx } = goalTarget(camera, api.touchEl, e.pts, st.ball);
          const r = api.touchEl.getBoundingClientRect();
          const short = Math.max(1, Math.min(r.width, r.height));
          const lenNorm = clamp(e.len / short, 0.15, 0.9);
          const ty = e.loft ? 1.85 : clamp(0.35 + lenNorm * 1.5, 0.3, GOAL_H - 0.15);
          logic.shoot({ tx, ty, curve: e.bulge, loft: e.loft });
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
          if (ev.type === 'round') {
            api.setStat(`${ev.mode === 'atk' ? '攻め' : '守り'} ${ev.idx + 1}/${st.totalRounds}`);
            api.setHint(hintFor(ev.mode));
            api.banner(ev.mode === 'atk' ? `攻め（${ev.idx + 1}本目）` : `守り（${ev.idx - 2}本目）`, 'lime', 1.0);
            syncEntities(0, true);
          } else if (ev.type === 'feint') {
            const nm = { cutback: '切り返し！', stepover: 'またぎ！', carry: '持ち出し！' }[ev.kind];
            api.banner(nm, 'lime', 0.8);
          } else if (ev.type === 'beat') {
            api.banner('抜いた！なぞってシュート！', 'gold', 1.1);
            playAudio(ctx.audio, 'swell', 0.55);
          } else if (ev.type === 'kick') {
            meObj.userData.anim.kick({ type: 'shot', foot: ev.foot, power: 1 });
            playAudio(ctx.audio, 'kick', 0.8);
          } else if (ev.type === 'outcome') {
            const msg = {
              goal: ['ゴール！', 'gold', 'roar'],
              saved: ['惜しい！GKがセーブ', '', 'ooh'],
              miss: ['枠の外', 'warn', 'groan'],
              blocked: ['DFにブロックされた', 'warn', 'ooh'],
              tackled: ['奪われた', 'warn', 'ooh'],
              timeout: ['時間切れ', 'warn', ''],
              tackle_win: ['ナイス奪取！', 'gold', 'cheer'],
              held: ['よく粘って守りきった', 'lime', 'cheer'],
              beaten: ['抜かれて失点', 'warn', 'groan'],
              foul: ['後ろからの反則！', 'warn', 'groan'],
            }[ev.outcome];
            if (msg) {
              api.banner(msg[0], msg[1], 1.2);
              if (msg[2]) playAudio(ctx.audio, msg[2], 0.72);
            }
          }
        }
        // いまする指の動きを、絵つきで出す（ゆうてぃー「1対1 は操作がわからなかった」）
        const dm = Math.hypot(st.opp.x - st.me.x, st.opp.z - st.me.z);
        if (st.phase !== 'play') api.coach(null);
        else if (st.mode === 'atk') {
          if (st.beat) api.coach('swipe', 'ゴールへ<b>なぞって</b>シュート！');
          else if (dm < 5) api.coach('flick', '<b>弾いて</b>抜く！<wbr> 下＝切り返し／横＝またぎ');
          else api.coach('stick', '<b>スティック</b>でDFへ向かおう');
        } else api.coach(dm < 6 ? 'tap' : 'stick', dm < 6 ? '相手を<b>タップ</b>で寄せる／<wbr>相手へ<b>弾く</b>とスライディング' : '<b>スティック</b>で間合いをとる');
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
