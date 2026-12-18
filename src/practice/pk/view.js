// PK ストップ練習の 3D 画面（GK 背後やや高め視点・助走＆シュートスロー＋本物のダイブ＆起き上がり）
import * as THREE from 'three';
import {
  createPracticeScene, addPracticePlayer,
  syncBallMesh, turnTo, yawTo, disposeScene, aspect,
} from '../common/scene.js';
import { preloadClips, playClip, tickClips, stopClips, isClipPlaying } from '../common/clip.js';
import { runPracticeShell, playAudio } from '../common/hud.js';
import { clamp } from '../common/rng.js';
import { stepBall } from '../../match/ball.js';
import { createPkLogic, PK_GK_Z, PK_SPOT_Z } from './logic.js';

const PK_CLIP_IDS = ['gk_dive_r', 'gk_dive_l', 'gk_getup', 'gk_getup_l'];

export function pkGame(ctx) {
  const logic = createPkLogic(ctx.me, ctx.seed);
  const st = logic.state;
  const { scene, stadium, camera, ball, rng } = createPracticeScene(ctx.quality, ctx.seed, 68);

  // GK 背後（ゴール裏）視点で手前ゴールのネットが GK のダイブを隠さないよう、手前側ネットのみ薄くする（ポスト・バーはそのまま）
  scene.traverse((o) => {
    if (o.isMesh && o.parent?.position?.z > 40 && o.material?.transparent && o.geometry?.type === 'PlaneGeometry') {
      o.material = o.material.clone();
      o.material.opacity = 0.14;
    }
  });

  const oppKit = {
    shirt: ctx.kit.gk.shirt === '#c8102e' ? '#1d4ed8' : '#c8102e',
    trim: '#f4f6fa', shorts: '#1a1a1e', socks: '#1a1a1e', sockTrim: '#f4f6fa', ink: '#f4f6fa',
  };

  const gkObj = addPracticePlayer(scene, ctx.kit.gk, ctx.me.num || 1, st.gk.x, st.gk.z, {
    look: ctx.me.look, name: ctx.me.name, height: 1.88, build: 1.02,
  }, 'game', rng);
  gkObj.userData.anim.mode = 'gk';

  const kickerObj = addPracticePlayer(scene, oppKit, 10, st.kicker.x, st.kicker.z, { height: 1.80 }, 'game', rng);

  // 動き JSON の先読み（読めなければ傾きフォールバック）
  let clips = {};
  const clipsReady = preloadClips(PK_CLIP_IDS).then((c) => { clips = c; });

  const diveVis = {
    active: false,
    phase: 'idle', // 'idle' | 'dive' | 'getup'
    side: 'R',
    anchorX: 0,
    anchorZ: PK_GK_Z,
    yaw: 0,
    handle: null,
    holdTimer: 0,
    reachTime: null,
    ballArriveTime: null,
  };

  let wasSlow = false;
  let kickAnimFired = false;

  function setAudioMuffle(on, fast = false) {
    try { ctx.audio?.muffle?.(on, { fast }); } catch (e) { /* 無音環境 */ }
  }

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

    // ボールがゴールラインへ届く残り時間に reach (0.60s) を厳密に合わせる（空気抵抗込み）
    const reachEv = diveClip.eventsMap?.reach ?? 0.60;
    let tArrive = 0.55;
    if (st.phase === 'flight' && st.ball.vz > 1.5) {
      const sim = { ...st.ball };
      let ts = 0;
      while (ts < 1.5 && sim.z < PK_GK_Z) {
        stepBall(sim, 1 / 60);
        ts += 1 / 60;
      }
      tArrive = clamp(ts, 0.24, 0.90);
    } else if (st.phase === 'runup') {
      tArrive = clamp(st.runupRemain + 0.44, 0.48, 0.92);
    }

    let from = 0;
    let rate = 1.0;
    if (tArrive < reachEv - 0.015) {
      from = clamp(reachEv - tArrive, 0, 0.34);
    } else if (tArrive > reachEv + 0.015) {
      rate = clamp(reachEv / tArrive, 0.68, 1.0);
    }

    diveVis.active = true;
    diveVis.phase = 'dive';
    diveVis.side = isRight ? 'R' : 'L';
    diveVis.anchorX = startX;
    diveVis.anchorZ = startZ;
    diveVis.yaw = 0; // -Z 向き（ゴールラインと平行）で横っ飛び
    diveVis.holdTimer = 0;
    diveVis.reachTime = null;
    gkObj.rotation.y = 0;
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
        if (name === 'reach') diveVis.reachTime = st.simElapsed;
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
  const camTmp = new THREE.Vector3();
  let evIdx = 0;

  function syncEntities(simDt, realDt, snap = false) {
    const g = st.gk, kk = st.kicker;
    // ダイブ・起き上がり中は、ポスト遷移後は実時間、飛行中は simDt で自然に進める
    const clipDt = st.phase === 'post' ? realDt : simDt;

    if (diveVis.active) {
      gkObj.position.set(diveVis.anchorX, 0, diveVis.anchorZ);
      gkObj.rotation.y = diveVis.yaw;
      gkObj.rotation.z = 0;
      gkObj.userData.anim.mode = 'gk';
      gkObj.userData.anim.update(clipDt, 0);
      tickClips(gkObj, clipDt);
      stepDiveChain(clipDt);
    } else {
      gkObj.position.set(g.x, g.y, g.z);
      if (snap) gkObj.rotation.y = 0;
      else turnTo(gkObj, 0, simDt, 8);
      const wantRoll = g.diving && g.diveDir ? -g.diveDir * Math.sin(g.diveT * Math.PI) * 1.15 : 0;
      gkObj.rotation.z += (wantRoll - gkObj.rotation.z) * Math.min(1, simDt * 14);
      gkObj.userData.anim.mode = 'gk';
      gkObj.userData.anim.update(simDt, st.phase === 'post' ? 0 : Math.min(2.5, Math.abs(g.vx)));
    }

    // キッカー：3D の助走角度・軸足の向きだけでコースの手がかりを見せる（矢印や文字は出さない）
    kickerObj.position.set(kk.x, 0, kk.z);
    if (snap) kickerObj.rotation.y = yawTo(kk.fx, kk.fz);
    else turnTo(kickerObj, yawTo(kk.fx, kk.fz), simDt, 10);
    // 蹴る 0.30 秒前からキック動作を開始してインパクトと同期
    if (st.phase === 'runup' && !kickAnimFired && st.runupRemain <= 0.32) {
      kickAnimFired = true;
      kickerObj.userData.anim.kick({ type: 'shot', foot: 'R', power: 0.92 });
    }
    kickerObj.userData.anim.update(simDt, kk.v);

    syncBallMesh(ball, st.ball, simDt);

    // ゴール裏・クロスバー下の低め視点：GK 全身＋横っ飛び＋起き上がりとキッカーの助走・軸足が1画面にすっきり収まる
    // 横っ飛びは動き（clip）が腰を動かすので、GK の体（腰）の位置を追う（root だけを見ると、縦長の画面では隅へのダイブで体が画面の外へ出ていた。2026-12-17 ソーイ）
    const hips = gkObj.userData.bones?.hips;
    const gkVisX = hips ? hips.getWorldPosition(camTmp).x : gkObj.position.x;
    const wantPos = new THREE.Vector3(gkVisX * 0.78, 2.22, 55.85);
    const wantLook = new THREE.Vector3(gkVisX * 0.6, 1.12, PK_SPOT_Z);
    if (snap || camPos.lengthSq() === 0) {
      camPos.copy(wantPos); camLook.copy(wantLook);
    } else {
      camPos.lerp(wantPos, Math.min(1, realDt * 6));
      camLook.lerp(wantLook, Math.min(1, realDt * 6));
    }
    camera.aspect = aspect();
    camera.updateProjectionMatrix();
    camera.position.copy(camPos);
    camera.lookAt(camLook);
    stadium.aimLight(0, 46);
  }

  syncEntities(0, 0, true);

  function handleDiveGesture(x0, y0, x1, y1, touchEl) {
    const r = touchEl.getBoundingClientRect();
    const short = Math.max(1, Math.min(r.width, r.height));
    const dxWorld = ((x1 - x0) / short) * 5.8;
    const heightNorm = clamp(1 - (y1 - r.top) / Math.max(1, r.height), 0.08, 0.92);
    const targetY = clamp(0.18 + heightNorm * 2.35, 0.22, 2.38);
    logic.dive({ dxWorld, targetY });
  }

  return runPracticeShell({
    id: 'pk',
    title: 'PK ストップ',
    descHtml: '6本のPKを止めよう。<wbr>助走と軸足の向きを読んで<wbr>ダイブ！',
    howto: [
      ['swipe', '跳ぶ方向へ<b>スワイプ</b>。<wbr>長いほど遠く、上へ描くほど高く'],
      ['flick', '蹴る前に<b>先に跳ぶ</b>と遠くまで届く<wbr>（逆をつかれることも）'],
    ],
    hintHtml: '助走を見て跳ぶ方向へ<b>スワイプ</b>（先に跳ぶ＝山をはる）',
    stick: false,
    swipeSlow: false, // PK 独自の 0.3 倍スロー演出を使う
    ctx,
    scene,
    camera,
    getState: () => ({
      phase: st.phase, idx: st.idx, saved: st.saved, catches: st.catches, conceded: st.conceded,
      slowActive: st.slowActive, slowPhase: st.slowPhase, shotPlan: st.shotPlan, gk: st.gk, ball: st.ball,
      diveVis: { active: diveVis.active, phase: diveVis.phase, reachTime: diveVis.reachTime, ballArriveTime: diveVis.ballArriveTime },
      gkObj, kickerObj, camera, clipsReady,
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
      if (ev === 'swipe' || ev === 'flick') {
        handleDiveGesture(e.x0, e.y0, e.x1, e.y1, api.touchEl);
      }
    },
    onUpdate(_hudSimDt, realDt, _t, phase, api) {
      if (phase === 'play') {
        const prevZ = st.ball.z;
        const { simDt, slowActive } = logic.step(realDt);
        if (prevZ <= PK_GK_Z && st.ball.z >= PK_GK_Z && diveVis.ballArriveTime === null) {
          diveVis.ballArriveTime = st.simElapsed;
        }

        // スローの見た目と音（端を暗く＋観客をこもらせる）
        if (slowActive !== wasSlow) {
          wasSlow = slowActive;
          api.setVignette(slowActive);
          setAudioMuffle(slowActive, !slowActive);
        }

        for (; evIdx < st.events.length; evIdx++) {
          const ev = st.events[evIdx];
          if (ev.type === 'ready') {
            resetDiveVis();
            kickAnimFired = false;
            api.setStat(`${ev.idx + 1}/${st.total}本`);
            api.banner(`${ev.idx + 1}本目`, 'lime', 0.7);
            syncEntities(0, 0, true);
          } else if (ev.type === 'dive') {
            startDiveClip(ev);
          } else if (ev.type === 'kick') {
            playAudio(ctx.audio, 'kick', 0.78);
            playAudio(ctx.audio, 'swell', 0.52);
          } else if (ev.type === 'outcome') {
            if (diveVis.ballArriveTime === null) diveVis.ballArriveTime = st.simElapsed;
            const msg = {
              catch: ['スーパーキャッチ！', 'gold', 'roar'],
              parry: ['ナイスセーブ！', 'lime', 'cheer'],
              goal: [ev.switched ? '逆をつかれた…' : '決められた…', 'warn', 'groan'],
            }[ev.outcome];
            if (msg) {
              api.banner(msg[0], msg[1], 1.2);
              playAudio(ctx.audio, msg[2], 0.75);
            }
          }
        }
        api.setClock(st.timeLeft);
        if (st.phase === 'done') {
          api.setVignette(false);
          setAudioMuffle(false, true);
          api.finish(logic.result());
          return;
        }
        syncEntities(simDt, realDt, false);
        return;
      }
      syncEntities(realDt, realDt, false);
    },
    onDispose() {
      setAudioMuffle(false, true);
      stopClips(gkObj);
      disposeScene(scene);
    },
  });
}
