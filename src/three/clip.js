// public/motions/*.json（CC0）を選手（spawnPlayer の戻り値 obj）に再生する共通プレイヤー（練習の Gemini が作り、§0 の 5 で本体へ移した）。
//   const c = await loadClip('gk_dive_r');
//   const h = playClip(obj, c, { from: 0, rate: 1, blendIn: 0.1, blendOut: 0.15, rootScale: [1, 1, 1], onEvent: (name) => {} });
//   tickClips(obj, dt);   // anim.update(dt, 速さ) のすぐあと
// 本体は anim.play(id, opts)（anim.js）。そのときは anim.update が tick するので、tickClips を呼ばない（呼んでも何もしない）。
// 試合で足した opts：root:false＝腰の前後左右の動き（root）を足さない（位置はエンジンが動かす）、lock:false＝着いた足の固定をしない（滑る動き・エンジンが動かしているとき）
import * as THREE from 'three';

const SOLE = [
  new THREE.Vector3(0, -0.08, 0.066),
  new THREE.Vector3(0, -0.08, -0.11),
  new THREE.Vector3(0, -0.058, -0.196),
];
const SOLE_MID = new THREE.Vector3(0, -0.07, -0.153);
const BODY_PTS = [
  ['hips', new THREE.Vector3(0, -0.08, 0)],
  ['chest', new THREE.Vector3(0, 0, 0)],
  ['head', new THREE.Vector3(0, 0.08, 0)],
  ['handL', new THREE.Vector3(0, -0.08, 0)],
  ['handR', new THREE.Vector3(0, -0.08, 0)],
];

const _q0 = new THREE.Quaternion();
const _q1 = new THREE.Quaternion();
const _qClip = new THREE.Quaternion();
const _qOut = new THREE.Quaternion();
const _qTmp = new THREE.Quaternion();
const _qW0 = new THREE.Quaternion();
const _qW1 = new THREE.Quaternion();
const _qWInv = new THREE.Quaternion();
const _qDelta = new THREE.Quaternion();
const _v = new THREE.Vector3();
const _vA = new THREE.Vector3();
const _vB = new THREE.Vector3();
const _vC = new THREE.Vector3();
const _vT = new THREE.Vector3();
const _vU = new THREE.Vector3();
const _vDir = new THREE.Vector3();
const _vPole = new THREE.Vector3();
const _vBnew = new THREE.Vector3();
const _vD0 = new THREE.Vector3();
const _vD1 = new THREE.Vector3();

const MAX_STEP_RAD = (22.0 * Math.PI) / 180; // 30fps 換算 22°/f 上限（生クリップ最大 21.2°/f を損なわず 25° 未満を保証）

function clampQuatStep(prevQ, targetQ, maxRad) {
  if (!prevQ) return;
  const dot = Math.min(1, Math.abs(prevQ.dot(targetQ)));
  const ang = 2 * Math.acos(dot);
  if (ang > maxRad && ang > 1e-5) {
    _qTmp.copy(targetQ);
    targetQ.slerpQuaternions(prevQ, _qTmp, maxRad / ang);
  }
}

// 接地足のすべり防止用 2ボーン脚 IK（leg -> shin -> foot、ひざは必ず前方 -Z 向きに曲げる）
function solveLegIK(bones, side, errX, errZ, lockFootQ, prevQuats, maxRad) {
  const hips = bones.hips;
  const leg = bones['leg' + side];
  const shin = bones['shin' + side];
  const foot = bones['foot' + side];
  if (!hips || !leg || !shin || !foot) return;

  leg.getWorldPosition(_vA);
  shin.getWorldPosition(_vB);
  foot.getWorldPosition(_vC);
  _vT.set(_vC.x + errX, _vC.y, _vC.z + errZ);

  const l1 = _vA.distanceTo(_vB);
  const l2 = _vB.distanceTo(_vC);
  if (l1 < 0.05 || l2 < 0.05) return;

  _vU.subVectors(_vT, _vA);
  const rawD = _vU.length();
  const minD = Math.abs(l1 - l2) + 0.02;
  const maxD = l1 + l2 - 0.005;
  const d = Math.max(minD, Math.min(maxD, rawD));
  if (rawD < 1e-4) return;
  _vDir.copy(_vU).multiplyScalar(1 / rawD);

  const cosA = Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d)));
  const sinA = Math.sqrt(Math.max(0, 1 - cosA * cosA));

  // 現在のひざの向き（Blender 姿勢の自然な屈曲平面）を極ベクトルにし、脚が伸び切っているときだけ hips 正面 -Z を補う
  hips.getWorldQuaternion(_qW0);
  _vPole.subVectors(_vB, _vA);
  _vPole.addScaledVector(_vDir, -_vPole.dot(_vDir));
  if (_vPole.lengthSq() < 1e-3) {
    _vPole.set(0, 0, -1).applyQuaternion(_qW0);
    _vPole.addScaledVector(_vDir, -_vPole.dot(_vDir));
  }
  if (_vPole.lengthSq() < 1e-6) return;
  _vPole.normalize();

  _vBnew.copy(_vA).addScaledVector(_vDir, l1 * cosA).addScaledVector(_vPole, l1 * sinA);

  // 1. leg（太もも）の回転
  _vD0.subVectors(_vB, _vA).normalize();
  _vD1.subVectors(_vBnew, _vA).normalize();
  _qDelta.setFromUnitVectors(_vD0, _vD1);
  _qWInv.copy(_qW0).invert();
  _qOut.copy(_qWInv).multiply(_qDelta).multiply(_qW0).multiply(leg.quaternion).normalize();
  clampQuatStep(prevQuats?.['leg' + side], _qOut, maxRad);
  leg.quaternion.copy(_qOut);
  leg.updateMatrixWorld(true);

  // 2. shin（すね）の回転
  shin.getWorldPosition(_vB);
  foot.getWorldPosition(_vC);
  _vD0.subVectors(_vC, _vB).normalize();
  _vD1.subVectors(_vT, _vB).normalize();
  _qDelta.setFromUnitVectors(_vD0, _vD1);
  leg.getWorldQuaternion(_qW1);
  _qWInv.copy(_qW1).invert();
  _qOut.copy(_qWInv).multiply(_qDelta).multiply(_qW1).multiply(shin.quaternion).normalize();
  clampQuatStep(prevQuats?.['shin' + side], _qOut, maxRad);
  shin.quaternion.copy(_qOut);
  shin.updateMatrixWorld(true);

  // 3. foot の接地姿勢を維持してつま先のひねりすべりを防ぐ
  if (lockFootQ) {
    shin.getWorldQuaternion(_qW1);
    _qWInv.copy(_qW1).invert();
    _qOut.copy(_qWInv).multiply(lockFootQ).normalize();
    clampQuatStep(prevQuats?.['foot' + side], _qOut, maxRad);
    foot.quaternion.copy(_qOut);
    foot.updateMatrixWorld(true);
  }
}

const cache = new Map();
const smooth = (x) => { const t = Math.max(0, Math.min(1, x)); return t * t * (3 - 2 * t); };

function prepareClip(raw) {
  const fps = raw.fps || 30;
  const frames = raw.frames || raw.root?.length || 1;
  const dur = Math.max(1 / fps, (frames - 1) / fps);
  const root = raw.root || [];
  const cL = raw.contact?.L || [];
  const cR = raw.contact?.R || [];

  const rot = {};
  for (const [bn, arr] of Object.entries(raw.rot || {})) {
    const qs = new Array(arr.length);
    for (let i = 0; i < arr.length; i++) {
      const a = arr[i];
      qs[i] = new THREE.Quaternion(a[0], a[1], a[2], a[3]).normalize();
    }
    rot[bn] = qs;
  }

  // 接地中の移動（groundDelta）と空中の移動（airDelta）を分離しておく。
  // rootScale[0]/[2] を空中成分だけに掛けると、踏み切り時の接地足がすべらない。
  const groundDelta = new Array(frames);
  const airDelta = new Array(frames);
  const rawAir = new Float32Array(frames);
  groundDelta[0] = [0, 0];
  airDelta[0] = [0, 0];
  let gx = 0, gz = 0, ax = 0, az = 0;
  for (let f = 0; f < frames; f++) {
    const planted = (cL[f] === 1) || (cR[f] === 1);
    rawAir[f] = !planted && (root[f]?.[1] ?? 0) > 0.30 ? 1 : 0;
    if (f > 0) {
      const dx = (root[f]?.[0] ?? 0) - (root[f - 1]?.[0] ?? 0);
      const dz = (root[f]?.[2] ?? 0) - (root[f - 1]?.[2] ?? 0);
      const prevPlanted = (cL[f - 1] === 1) || (cR[f - 1] === 1);
      if (planted || prevPlanted) { gx += dx; gz += dz; }
      else { ax += dx; az += dz; }
      groundDelta[f] = [gx, gz];
      airDelta[f] = [ax, az];
    }
  }
  // 空中高さ倍率用の滑らかな窓（急な段差を出さない）
  const airSmooth = new Float32Array(frames);
  for (let f = 0; f < frames; f++) {
    let s = 0, cnt = 0;
    for (let k = -3; k <= 3; k++) {
      const j = Math.max(0, Math.min(frames - 1, f + k));
      s += rawAir[j]; cnt++;
    }
    airSmooth[f] = s / cnt;
  }

  const events = [];
  for (const [name, sec] of Object.entries(raw.events || {})) {
    if (typeof sec === 'number' && Number.isFinite(sec)) events.push({ name, sec });
  }
  events.sort((a, b) => a.sec - b.sec);

  return {
    id: raw.id || '',
    fps,
    frames,
    dur,
    loop: !!raw.loop,
    root,
    groundDelta,
    airDelta,
    airSmooth,
    rot,
    boneNames: Object.keys(rot),
    contact: { L: cL, R: cR },
    events,
    eventsMap: raw.events || {},
  };
}

// public/motions/<id>.json を document.baseURI からの相対パスで読みこむ（キャッシュして使い回す）
const ready = new Map();   // 読み終わった動き（anim.play が id で、待たずに使う）
export const clipNow = (id) => ready.get(id) || null;
export function loadClip(id) {
  if (cache.has(id)) return cache.get(id);
  const base = typeof document !== 'undefined' && document.baseURI ? document.baseURI : 'http://localhost/';
  const url = new URL(`motions/${id}.json`, base);
  const p = fetch(url)
    .then((r) => {
      if (!r.ok) throw new Error(`loadClip(${id}): ${r.status}`);
      return r.json();
    })
    .then(prepareClip)
    .then((c) => { ready.set(id, c); return c; })
    .catch((e) => {
      cache.delete(id);
      throw e;
    });
  cache.set(id, p);
  return p;
}

// 複数クリップをまとめて先読み（失敗したものは null で返し、エラーで止めない）
export async function preloadClips(ids) {
  const out = {};
  await Promise.all(ids.map((id) => loadClip(id).then((c) => { out[id] = c; }).catch(() => { out[id] = null; })));
  return out;
}

function getState(obj) {
  let st = obj.userData._clipState;
  if (!st) {
    st = { active: null, lastQuats: null, lastHipsY: null, lastWorldDelta: [0, 0] };
    obj.userData._clipState = st;
  }
  return st;
}

function snapshotBones(obj) {
  const bones = obj.userData?.bones;
  if (!bones) return null;
  const q = {};
  for (const [bn, b] of Object.entries(bones)) q[bn] = b.quaternion.clone();
  return q;
}

// 選手 obj に動き clip を再生する。
// opts: { from=0, rate=1, blendIn=0.1, blendOut=0.15, rootScale=[1,1,1], onEvent, hold=0 }
export function playClip(obj, clip, opts = {}) {
  if (!obj || !clip) return null;
  const st = getState(obj);
  const from = Math.max(0, Math.min(clip.dur, opts.from ?? 0));
  const rate = Math.max(0.05, opts.rate ?? 1);
  const blendIn = Math.max(0, opts.blendIn ?? 0.1);
  const blendOut = Math.max(0, opts.blendOut ?? 0.15);
  const rs = opts.rootScale || [1, 1, 1];
  const rootScale = [rs[0] ?? 1, rs[1] ?? 1, rs[2] ?? 1];
  const hold = Math.max(0, opts.hold ?? 0);
  const useRoot = opts.root !== false, lock = opts.lock !== false, auto = !!opts.auto;

  const chained = !!(st.active && !st.active.done && st.lastQuats);
  const fromPose = chained ? st.lastQuats : snapshotBones(obj);
  const fromHipsY = chained ? st.lastHipsY : (obj.userData?.bones?.hips?.position.y ?? null);

  const fired = new Set();
  for (const ev of clip.events) {
    if (ev.sec < from - 1e-4) fired.add(ev.name);
  }

  const rec = {
    clip,
    t: from,
    from,
    dur: clip.dur,
    hold,
    elapsed: 0,
    rate,
    blendIn,
    blendOut,
    rootScale,
    onEvent: opts.onEvent || null,
    done: false,
    fired,
    fromPose,
    fromHipsY,
    chained,
    prevL: null,
    prevR: null,
    prevFootQL: null,
    prevFootQR: null,
    worldDeltaX: 0,
    worldDeltaZ: 0,
    useRoot,
    lock,
    auto,
    fadeAt: null,
    fadeDur: 0,
  };

  st.active = rec;

  const handle = {
    get t() { return rec.t; },
    get dur() { return rec.dur; },
    get done() { return rec.done; },
    get worldDelta() { return { x: rec.worldDeltaX, z: rec.worldDeltaZ }; },
    stop() {
      rec.done = true;
      if (st.active === rec) st.active = null;
    },
  };
  rec.handle = handle;
  return handle;
}

export function stopClips(obj) {
  const st = obj?.userData?._clipState;
  if (!st) return;
  if (st.active) st.active.done = true;
  st.active = null;
  st.lastQuats = null;
  st.lastHipsY = null;
  const hips = obj.userData?.bones?.hips;
  if (hips) { hips.position.x = 0; hips.position.z = 0; }
}

// 再生中の動きを sec 秒で消す（蹴りはじめ・倒れるなど、ほかの動きに替わるとき。急に切ると姿勢が飛ぶ）
export function fadeClips(obj, sec = 0.12) {
  const a = obj?.userData?._clipState?.active;
  if (!a || a.done) return;
  if (sec <= 1e-3) { stopClips(obj); return; }
  if (a.fadeAt == null) { a.fadeAt = a.elapsed; a.fadeDur = sec; }
}

export function isClipPlaying(obj) {
  const a = obj?.userData?._clipState?.active;
  return !!(a && !a.done);
}

// 毎フレーム anim.update(dt, speed) のすぐあとで呼ぶ（anim.play で始めた動きは anim.update が進めるので、ここでは進めない）
export function tickClips(obj, dt = 0) {
  if (obj?.userData?._clipState?.active?.auto) return;
  tickClip(obj, dt);
}
// anim.js から（anim.play で始めた動き）
export function tickAuto(obj, dt = 0) {
  if (obj?.userData?._clipState?.active?.auto) tickClip(obj, dt);
}
function tickClip(obj, dt = 0) {
  const st = obj?.userData?._clipState;
  const bones = obj?.userData?.bones;
  if (!st || !st.active || !bones) return;

  const rec = st.active;
  const clip = rec.clip;
  const totalTime = rec.dur + rec.hold;
  const stepDt = Math.max(0, dt);

  rec.elapsed += stepDt * rec.rate;
  const prevT = rec.t;
  const rawT = rec.from + rec.elapsed;

  if (clip.loop) {
    rec.t = ((rawT % rec.dur) + rec.dur) % rec.dur;
  } else {
    rec.t = Math.min(rec.dur, rawT);
  }

  // イベント発火（touch / reach / land / up 等）
  for (const ev of clip.events) {
    if (!rec.fired.has(ev.name) && rec.t >= ev.sec - 1e-4 && prevT <= ev.sec + 0.15) {
      rec.fired.add(ev.name);
      rec.onEvent?.(ev.name, rec.t);
      if (st.active !== rec || rec.done) {
        if (st.active && st.active !== rec) tickClip(obj, 0);
        return;
      }
    }
  }

  const rem = totalTime - rawT;
  const fadeK = rec.fadeAt != null ? 1 - (rec.elapsed - rec.fadeAt) / Math.max(1e-3, rec.fadeDur * rec.rate) : 1;
  if ((!clip.loop && rem <= 0) || fadeK <= 0) {
    rec.done = true;
    st.active = null;
    const hips = bones.hips;
    if (hips) { hips.position.x = 0; hips.position.z = 0; }
    return;
  }

  // 補間インデックス
  const ff = Math.max(0, Math.min(clip.frames - 1, rec.t * clip.fps));
  const i0 = Math.floor(ff);
  const i1 = Math.min(clip.frames - 1, i0 + 1);
  const alpha = ff - i0;

  // ブレンド重み（blendIn は線形で初動から素早く追いつく）
  const wIn = rec.blendIn > 1e-4 ? Math.max(0, Math.min(1, rec.elapsed / rec.blendIn)) : 1;
  const wOut = Math.min(!clip.loop && rec.blendOut > 1e-4 && rem < rec.blendOut ? smooth(rem / rec.blendOut) : 1, smooth(fadeK));

  // 1. 骨の回転を適用（フレームレート非依存の 22°/f 相当上限でブレンド前後も回転飛びを防止）
  const useFromPose = rec.chained && rec.blendIn > 1e-4 && rec.elapsed < rec.blendIn && rec.fromPose;
  const dtScale = Math.max(0.001, stepDt * 30);
  const maxRad = MAX_STEP_RAD * dtScale;
  const prevQ = st.lastQuats || rec.fromPose;
  for (let i = 0; i < clip.boneNames.length; i++) {
    const bn = clip.boneNames[i];
    const b = bones[bn];
    if (!b) continue;
    const arr = clip.rot[bn];
    _q0.copy(arr[i0]);
    _q1.copy(arr[i1]);
    _qClip.slerpQuaternions(_q0, _q1, alpha);

    if (useFromPose && rec.fromPose[bn]) {
      _qOut.slerpQuaternions(rec.fromPose[bn], _qClip, wIn);
      if (wOut < 1) _qOut.slerp(b.quaternion, 1 - wOut);
    } else {
      const w = wIn * wOut;
      if (w >= 0.999) _qOut.copy(_qClip);
      else _qOut.slerpQuaternions(b.quaternion, _qClip, w);
    }
    if (prevQ?.[bn]) clampQuatStep(prevQ[bn], _qOut, maxRad);
    b.quaternion.copy(_qOut);
  }

  // 2. 腰の位置（root）：はじめのコマとの XZ 差を obj.rotation.y で回して obj.position に足す
  const hips = bones.hips;
  const F1 = clip.frames - 1;
  const r0 = clip.root[0] || [0, 0.9, 0];
  const ra = clip.root[i0] || r0;
  const rb = clip.root[i1] || ra;
  const ry = ra[1] + (rb[1] - ra[1]) * alpha;

  const gdA = clip.groundDelta[i0], gdB = clip.groundDelta[i1];
  const adA = clip.airDelta[i0], adB = clip.airDelta[i1];
  const gdx = gdA[0] + (gdB[0] - gdA[0]) * alpha;
  const gdz = gdA[1] + (gdB[1] - gdA[1]) * alpha;
  const adx = adA[0] + (adB[0] - adA[0]) * alpha;
  const adz = adA[1] + (adB[1] - adA[1]) * alpha;

  // 空中成分にだけ rootScale を掛けて踏み切り足のすべりを防ぐ
  const totEndX = (clip.root[F1]?.[0] ?? 0) - r0[0];
  const totEndZ = (clip.root[F1]?.[2] ?? 0) - r0[2];
  const totGX = clip.groundDelta[F1][0], totGZ = clip.groundDelta[F1][1];
  const totAX = clip.airDelta[F1][0], totAZ = clip.airDelta[F1][1];

  let dxLocal, dzLocal;
  if (Math.abs(totAX) > 0.25) {
    const mulX = (totEndX * rec.rootScale[0] - totGX) / totAX;
    dxLocal = gdx + adx * mulX;
  } else {
    dxLocal = (gdx + adx) * rec.rootScale[0];
  }
  if (Math.abs(totAZ) > 0.25) {
    const mulZ = (totEndZ * rec.rootScale[2] - totGZ) / totAZ;
    dzLocal = gdz + adz * mulZ;
  } else {
    dzLocal = (gdz + adz) * rec.rootScale[2];
  }

  if (!rec.useRoot) { dxLocal = 0; dzLocal = 0; }
  const yaw = obj.rotation.y;
  const cy = Math.cos(yaw), sy = Math.sin(yaw);
  const wRoot = rec.chained ? 1 : wIn;
  const wx = (dxLocal * cy + dzLocal * sy) * wRoot;
  const wz = (-dxLocal * sy + dzLocal * cy) * wRoot;
  rec.worldDeltaX = wx;
  rec.worldDeltaZ = wz;

  hips.position.x = 0;
  hips.position.z = 0;

  // 高さ Y：空中フェーズ（滑らかな airSmooth）のみ rootScale[1] で高く伸ばす
  const airF = clip.airSmooth[i0] + (clip.airSmooth[i1] - clip.airSmooth[i0]) * alpha;
  let clipY = ry;
  if (rec.rootScale[1] !== 1) {
    const above = Math.max(0, ry - 0.25);
    clipY = 0.25 + above * (1 + (rec.rootScale[1] - 1) * airF);
  }
  const animY = hips.position.y;
  if (useFromPose && rec.fromHipsY !== null) {
    const yCh = rec.fromHipsY + (clipY - rec.fromHipsY) * wIn;
    hips.position.y = yCh * wOut + animY * (1 - wOut);
  } else {
    const w = wIn * wOut;
    hips.position.y = animY + (clipY - animY) * w;
  }

  const scaleY = obj.children[0]?.scale?.y || 1;
  obj.position.x += wx;
  obj.position.z += wz;

  // 3. 接地足のすべり防止（直前フレームの位置・向きを基準に root 補正＋超過分のみ 2ボーン脚 IK で抑える）
  const cL = (clip.contact.L?.[i0] || 0) === 1;
  const cR = (clip.contact.R?.[i0] || 0) === 1;
  if (!cL) { rec.prevL = null; rec.prevFootQL = null; }
  if (!cR) { rec.prevR = null; rec.prevFootQR = null; }

  if (rec.lock && ((cL && bones.footL) || (cR && bones.footR))) {
    obj.updateMatrixWorld(true);
    // 接地中の足先ひねりすべりを防ぐため、直前フレームの足ワールド回転から 2.5°/f 相当以内に抑える
    const maxFootRot = (2.5 * Math.PI) / 180 * dtScale;
    for (const side of ['L', 'R']) {
      const planted = side === 'L' ? cL : cR;
      const prevFQ = side === 'L' ? rec.prevFootQL : rec.prevFootQR;
      const fb = bones['foot' + side];
      const sb = bones['shin' + side];
      if (!planted || !prevFQ || !fb || !sb) continue;
      fb.getWorldQuaternion(_qW0);
      clampQuatStep(prevFQ, _qW0, maxFootRot);
      sb.getWorldQuaternion(_qW1);
      _qWInv.copy(_qW1).invert();
      _qOut.copy(_qWInv).multiply(_qW0).normalize();
      if (prevQ?.['foot' + side]) clampQuatStep(prevQ['foot' + side], _qOut, maxRad);
      fb.quaternion.copy(_qOut);
    }
    obj.updateMatrixWorld(true);

    let pLx = 0, pLz = 0, pRx = 0, pRz = 0;
    if (cL && bones.footL) {
      _v.copy(SOLE_MID).applyMatrix4(bones.footL.matrixWorld);
      pLx = _v.x; pLz = _v.z;
    }
    if (cR && bones.footR) {
      _v.copy(SOLE_MID).applyMatrix4(bones.footR.matrixWorld);
      pRx = _v.x; pRz = _v.z;
    }

    // root XZ 移動で全体誤差（片足ならその足、両足なら中点）を打ち消す
    let shiftX = 0, shiftZ = 0;
    if (cL && !cR && rec.prevL) {
      shiftX = rec.prevL[0] - pLx;
      shiftZ = rec.prevL[1] - pLz;
    } else if (cR && !cL && rec.prevR) {
      shiftX = rec.prevR[0] - pRx;
      shiftZ = rec.prevR[1] - pRz;
    } else if (cL && cR && rec.prevL && rec.prevR) {
      shiftX = ((rec.prevL[0] - pLx) + (rec.prevR[0] - pRx)) * 0.5;
      shiftZ = ((rec.prevL[1] - pLz) + (rec.prevR[1] - pRz)) * 0.5;
    }
    if (shiftX || shiftZ) {
      obj.position.x += shiftX;
      obj.position.z += shiftZ;
      rec.worldDeltaX += shiftX;
      rec.worldDeltaZ += shiftZ;
      obj.updateMatrixWorld(true);
    }

    // 1コマの足移動が 0.45cm 相当を超える分だけ 2ボーン脚 IK で抑える
    const maxStep = 0.0045 * dtScale;
    for (const side of ['L', 'R']) {
      const planted = side === 'L' ? cL : cR;
      const prevP = side === 'L' ? rec.prevL : rec.prevR;
      const fb = bones['foot' + side];
      if (!planted || !prevP || !fb) continue;
      _v.copy(SOLE_MID).applyMatrix4(fb.matrixWorld);
      const dx = _v.x - prevP[0];
      const dz = _v.z - prevP[1];
      const dist = Math.hypot(dx, dz);
      if (dist > maxStep) {
        const keep = maxStep / dist;
        const errX = (prevP[0] + dx * keep) - _v.x;
        const errZ = (prevP[1] + dz * keep) - _v.z;
        fb.getWorldQuaternion(_q0);
        solveLegIK(bones, side, errX, errZ, _q0, prevQ, maxRad);
      }
    }
  }

  // 4. 地面めり込み防止（足裏と体の最低点が y=0 を割らないよう hips.y を持ち上げる）
  obj.updateMatrixWorld(true);
  let minY = Infinity;
  for (const side of ['L', 'R']) {
    const fb = bones['foot' + side];
    if (!fb) continue;
    for (let j = 0; j < SOLE.length; j++) {
      _v.copy(SOLE[j]).applyMatrix4(fb.matrixWorld);
      if (_v.y < minY) minY = _v.y;
    }
  }
  for (let j = 0; j < BODY_PTS.length; j++) {
    const [bn, off] = BODY_PTS[j];
    const b = bones[bn];
    if (!b) continue;
    _v.copy(off).applyMatrix4(b.matrixWorld);
    if (_v.y < minY) minY = _v.y;
  }
  if (minY < 0.0) {
    hips.position.y += (-minY + 0.001) / Math.max(0.5, scaleY);
    obj.updateMatrixWorld(true);
  }

  // 次フレーム比較用に、最終的な接地足裏位置と足ワールド向きを保存
  if (cL && bones.footL) {
    _v.copy(SOLE_MID).applyMatrix4(bones.footL.matrixWorld);
    rec.prevL = [_v.x, _v.z];
    if (!rec.prevFootQL) rec.prevFootQL = new THREE.Quaternion();
    bones.footL.getWorldQuaternion(rec.prevFootQL);
  }
  if (cR && bones.footR) {
    _v.copy(SOLE_MID).applyMatrix4(bones.footR.matrixWorld);
    rec.prevR = [_v.x, _v.z];
    if (!rec.prevFootQR) rec.prevFootQR = new THREE.Quaternion();
    bones.footR.getWorldQuaternion(rec.prevFootQR);
  }

  st.lastQuats = snapshotBones(obj);
  st.lastHipsY = hips.position.y;
  st.lastWorldDelta = [rec.worldDeltaX, rec.worldDeltaZ];
}
