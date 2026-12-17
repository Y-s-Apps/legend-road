// 試合エンジン（src/match）の試合を3Dで描く。cfg.me があると、その選手を操作する試合（カメラは自分の後ろ＝view 'me'）
// エンジンは 1/30 秒ごとに進むので、描くときは1コマ前の位置（px, pz）とのあいだをつなぐ
import * as THREE from 'three';
import { appSize } from '../viewport.js';
import { buildStadium } from './stadium.js';
import { spawnPlayer } from './models.js';
import { randomLook, originOf } from './looks.js';
import { kitFor, teamKits, clubKit } from './kits.js';
import { makeBall } from './ball3d.js';
import { createMatch, step, HUMAN_SET } from '../match/engine.js';
import { DT, HX, HZ } from '../match/const.js';

export { kitFor, teamKits, clubKit };

const aspect = () => { const { w, h } = appSize(); return w / h; };
const yawTo = (dx, dz) => Math.atan2(-dx, -dz);
function turnTo(o, yaw, dt, rate) { let d = yaw - o.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); o.rotation.y += d * Math.min(1, dt * rate); }

// 選手ごとに決まった見た目（id から）
// d：選手のデータ（birthplace と名前で、肌の色などを出身に合わせる）
function lookOf(id, d) { let x = 2166136261; for (const ch of String(id)) x = Math.imul(x ^ ch.codePointAt(0), 16777619); x >>>= 0; const r = () => ((x = (Math.imul(x, 1664525) + 1013904223) >>> 0) / 4294967296); return randomLook(r, {}, d ? originOf(d) || 'jp' : null); }

// cfg：createMatch に渡すもの（teams に colors も）。hooks：{ event(type, e, M), hud(M), minimap(s) }
export function matchScene(quality, cfg, hooks = {}) {
  const scene = new THREE.Scene();
  const st = buildStadium(scene, { quality });
  const M = createMatch(cfg);
  const kits = cfg.teams[0].kit ? cfg.teams.map((t) => t.kit) : teamKits(cfg.teams[0].colors ? cfg.teams[0] : ['#f4f6fa', '#8f0f24'], cfg.teams[1].colors ? cfg.teams[1] : ['#d0111f', '#1a1a1e']);
  const objs = new Map(), data = new Map();
  for (const t of cfg.teams) for (const d of [...(t.xi || []).map((x) => x.p), ...(t.bench || [])]) if (d) data.set(d.id, d);
  for (const T of M.teams) for (const p of [...T.on, ...T.bench]) {
    const gk = p.pos === 'GK', k = gk ? kits[T.i].gk : kits[T.i].field;
    const isMe = p === M.me;
    const o = spawnPlayer({ ...k, num: p.num, ...lookOf(p.id, data.get(p.id)), ...(isMe && cfg.meLook ? cfg.meLook : {}), height: (p.height || 178) / 100, build: 0.97 + ((p.num * 37) % 10) / 100 }, isMe ? 'game' : 'far');
    o.visible = p.on; o.position.set(p.x, 0, p.z); o.rotation.order = 'YXZ'; o.rotation.y = yawTo(p.fx, p.fz);   // YXZ：向き（y）のあとに、体の傾き（x＝前後、z＝左右）を体の向きで
    if (gk) o.userData.anim.mode = 'gk';
    scene.add(o); objs.set(p, o);
  }
  const ball = makeBall(scene);
  // ボールの真下の影（高さがわかるように。画質が下がって本物の影が消えても出る）。高いほど大きく薄く
  const blob = new THREE.Mesh(new THREE.CircleGeometry(0.15, 20).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.35, depthWrite: false }));
  blob.renderOrder = 1; scene.add(blob);
  // 体の傾き：GK の飛びつき（横へ倒れる）と、ボールにさわった選手の踏みこみ（ボールのほうへ体を伸ばす）。side＝体の右（+1）か左（−1）
  const sideOf = (o, wx, wz) => { const y = o.rotation.y, rx = Math.cos(y), rz = -Math.sin(y), fx = -Math.sin(y), fz = -Math.cos(y); return { side: wx * rx + wz * rz, fwd: wx * fx + wz * fz }; };
  const reachTo = (p, e) => { const o = objs.get(p); if (!o || e.x == null) return; const d = sideOf(o, e.x - o.position.x, e.z - o.position.z), n = Math.hypot(d.side, d.fwd) || 1; o.userData.reach = { t: 0, side: d.side / n, fwd: d.fwd / n }; };
  const cam = new THREE.PerspectiveCamera(M.me ? 70 : 60, aspect(), 0.3, 700);
  const camPos = new THREE.Vector3(), camLook = new THREE.Vector3();
  let camYaw = 0, camGoal = 0, camTeam = 0, camHold = 0;   // カメラの向き（0＝−z を見る。チーム1が攻めるときは π）
  let view = M.me ? 'me' : 'wide', speed = 1, slow = 1, ev = 0, hudT = 0;
  const byId = new Map(); for (const T of M.teams) for (const p of [...T.on, ...T.bench]) byId.set(p.id, p);
  // 自分のセットプレーのカメラ：ボールの後ろから、ねらう所（CK＝ゴール前、FK・PK＝ゴール、スローイン＝ピッチの内の前）を見る。
  // キッカーに選ばれて止まっているあいだと、なぞってから蹴るまで（PK の助走も）。蹴ったら 0.4 秒（CK はクロスが落ちるまで 1.6 秒）でふだんのカメラへ戻りはじめる。
  // スティックを倒したら、すぐに戻す（スティックの向きはふだんのカメラが基準）
  let sp = null, spOn = false, fadeT = 1;   // fadeT：切り替えてからの秒（0.25 秒で暗転が明ける）
  function setPieceCam() {
    const R = M.restart, me = M.me, b = M.ball;
    if (M.phase === 'dead' && R && R.taker === me && HUMAN_SET.has(R.type)) sp = { type: R.type, x: b.x, z: b.z, until: Infinity };
    else if (sp && sp.until === Infinity) sp.until = me.state === 'kick' && me.kick?.setp ? Infinity : M.t + ({ corner: 5, penalty: 1.8, fk: 1.5 }[sp.type] ?? 0.5);   // 蹴ったボールの行き先を見せてから、切り替える
    if (!sp) return null;
    // CK のあとは、ボールがゴール前（相手のゴールから 30m 以内）にあって、キッカーがまだコーナーの近くにいるあいだ（5 秒まで）CK のカメラのまま
    if (sp.type === 'corner' && sp.until !== Infinity && (b.z > -HZ + 30 || Math.hypot(me.x - sp.x, me.z - sp.z) > 8)) sp.until = Math.min(sp.until, M.t);
    if (M.t > sp.until || (sp.until !== Infinity && M.hin?.stick)) { sp = null; return null; }
    const bx = sp.x, bz = sp.z, unit = (x, z) => { const l = Math.hypot(x, z) || 1; return [x / l, z / l]; };
    let look, back, up, fov = 66;
    if (sp.type === 'penalty') { look = new THREE.Vector3(0, 1.0, -HZ); back = 7.4; up = 2.3; fov = 58; }
    else if (sp.type === 'fk') { const d = Math.hypot(bx, bz + HZ); look = d < 40 ? new THREE.Vector3(0, 1.1, -HZ) : new THREE.Vector3(bx * 0.4, 0, Math.max(-HZ + 8, bz - 30)); back = 7; up = 3.0; fov = d < 40 ? 60 : 66; }
    else if (sp.type === 'corner') { look = new THREE.Vector3(Math.sign(bx) * 2.5, 0.4, -HZ + 5); back = 7; up = 2.7; fov = 64; }   // 後ろは広告の板まで（下で止める）。低めから、ボールとゴール前が入るように
    else { look = new THREE.Vector3(bx * 0.45, 0, Math.max(-HZ + 6, bz - 13)); back = 6.5; up = 3.0; }
    const [ux, uz] = unit(look.x - bx, look.z - bz);
    const pos = new THREE.Vector3(Math.max(-HX - 4, Math.min(HX + 4, bx - ux * back)), up, Math.max(-HZ - 4.8, Math.min(HZ + 5, bz - uz * back)));
    return { pos, look, fov };
  }

  const update = (dt) => {
    const sdt = dt * speed * slow;
    if (M.phase !== 'end') step(M, sdt);
    const a = Math.max(0, Math.min(1, (M.acc || 0) / DT));
    // 出来事
    for (; ev < M.events.length; ev++) {
      const e = M.events[ev];
      if (e.type === 'shot' && e.wall) for (const id of e.wall) { const o = objs.get(byId.get(id)); if (o) o.userData.jump = 0; }   // FK の壁：跳ぶ
      if (e.type === 'kickStart' && e.kind === 'throw') { hooks.event?.(e.type, e, M); continue; }   // スローインの動きはまだない（蹴る動きにはしない）
      if ((e.type === 'block' || e.type === 'touch') && byId.get(e.id)) reachTo(byId.get(e.id), e);   // 当てた・さわった選手：ボールのほうへ体を伸ばす
      if (e.type === 'kickStart') { const p = byId.get(e.id), o = p && objs.get(p); if (o) { const kind = e.kind === 'shot' ? 'shot' : 'pass'; o.userData.anim.kick({ type: kind, foot: p.weak ? (p.foot === 'R' ? 'L' : 'R') : p.foot, power: kind === 'shot' ? 1 : e.kind === 'loft' || e.kind === 'cross' || e.kind === 'clear' ? 0.85 : 0.5 }); } }
      hooks.event?.(e.type, e, M);
    }
    // 選手
    const onSet = new Set();
    for (const T of M.teams) for (const p of T.on) {
      const o = objs.get(p); if (!o) continue; onSet.add(o);
      if (!o.visible) { o.visible = true; o.position.set(p.x, 0, p.z); }
      const ppx = p.px ?? p.x, ppz = p.pz ?? p.z;   // 最初のコマの前は1コマ前の位置がない
      o.position.x = ppx + (p.x - ppx) * a; o.position.z = ppz + (p.z - ppz) * a;
      const v = Math.hypot(p.vx, p.vz);
      turnTo(o, yawTo(p.fx, p.fz), sdt, p === M.me ? 18 : v > 4 ? 8 : 12);   // 自分の選手は向きの変わりを速く（指についてくるように）
      const A = o.userData.anim;
      if (p.pos === 'GK' || p.role?.g === 'GK') A.mode = Math.abs(M.ball.z - T.k * HZ) < 40 ? 'gk' : 'move';
      else A.mode = (p.task === 'press' || p.task === 'mark') && v < 3 && Math.hypot(M.ball.x - p.x, M.ball.z - p.z) < 6 ? 'jockey' : 'move';
      A.update(sdt, v);
      // GK の飛びつき：エンジンの dive のあいだ、飛ぶ向きへ横に倒れる（0.3 秒で 75°）。終わったら 0.35 秒で起きる
      let lz = 0, lx = 0, ly = 0;
      const U = o.userData;
      if (p.state === 'dive' && (p.pos === 'GK' || p.role?.g === 'GK')) {
        if (!U.dive) U.dive = { t: 0, side: Math.sign(sideOf(o, p.diveX ?? 1, 0).side) || 1 };
        U.dive.t += sdt; const k = Math.min(1, U.dive.t / 0.3), e = k * k * (3 - 2 * k);
        lz = -U.dive.side * 1.3 * e; ly = 0.25 * Math.sin(Math.min(1, U.dive.t / 0.45) * Math.PI) * (1 - 0.6 * e);
        U.rise = 1;
      } else if (U.dive) { U.dive = null; }
      if (!U.dive && U.rise > 0) { U.rise = Math.max(0, U.rise - sdt / 0.35); lz = (U.lastLz || 0) * U.rise; }
      else if (U.dive) U.lastLz = lz;
      // さわった選手の踏みこみ：0.12 秒で伸ばして 0.25 秒で戻る（横は 0.35、前は 0.3 ラジアン）
      if (U.reach) { U.reach.t += sdt; const t = U.reach.t, k = t < 0.12 ? t / 0.12 : Math.max(0, 1 - (t - 0.12) / 0.25); lz += -U.reach.side * 0.35 * k; lx += -U.reach.fwd * 0.3 * k; if (t > 0.37) U.reach = null; }
      o.rotation.z = lz; o.rotation.x = lx; if (U.jump == null) o.position.y = ly;
      if (o.userData.jump != null) { const t = (o.userData.jump += sdt); o.position.y = t < 0.55 ? 0.38 * Math.sin((Math.PI * t) / 0.55) : 0; if (t >= 0.55) o.userData.jump = null; }
    }
    for (const o of objs.values()) if (!onSet.has(o)) o.visible = false;
    // ボール
    const b = M.ball, bx = (b.px ?? b.x) + (b.x - (b.px ?? b.x)) * a, by = (b.py ?? b.y) + (b.y - (b.py ?? b.y)) * a, bz = (b.pz ?? b.z) + (b.z - (b.pz ?? b.z)) * a;
    const roll = Math.hypot(b.x - ball.position.x, b.z - ball.position.z);
    ball.position.set(bx, Math.max(0.11, by), bz);
    blob.position.set(bx, 0.015, bz); { const h = Math.max(0, by - 0.11); blob.scale.setScalar(1 + h * 0.12); blob.material.opacity = 0.36 / (1 + h * 0.3); blob.visible = ball.visible !== false; }
    if (roll > 0.001 && roll < 3) { ball.rotation.x -= Math.sign(b.vz || 1) * roll / 0.11; ball.rotation.z += (b.vx * sdt) / 0.11; }
    // カメラ（自分の選手）：仕様書のビハインド。後ろ 6.5m・高さ 3.4m・視野 70°から、攻める向き（−z）を見る（カメラの試作と同じ）
    const meO = M.me && M.me.on ? objs.get(M.me) : null;
    if (view === 'me' && meO) {
      const px = meO.position.x, pz = meO.position.z, spc = setPieceCam();
      // 相手のゴールラインの近く（CK のあとなど）：前を見るとスタンドばかりなので、少し高くして足もとを見下ろす（向きは −z のまま＝スティックの向きと同じ）
      const nb = Math.max(0, Math.min(1, (-pz - (HZ - 16)) / 12)), nbs = nb * nb * (3 - 2 * nb);
      const want = spc ? spc.pos : new THREE.Vector3(px + 0.35, 3.4 + 3.2 * nbs, Math.min(HZ + 8, pz + 6.5 + 1.5 * nbs)), look = spc ? spc.look : new THREE.Vector3(px * 0.9, 1.7 * (1 - nbs), Math.max(pz - 32 * (1 - 0.7 * nbs), -HZ - 1.5));
      // セットプレーのカメラに入る・出るときは、なめらかに動かさず切り替える（カット。ゆうてぃー「ぐにゃぐにゃなってる」）。画面は一瞬暗くする（hooks.cut）
      const cut = !!spc !== spOn; spOn = !!spc;
      if (cut || camPos.lengthSq() === 0 || !Number.isFinite(camPos.x)) { camPos.copy(want); camLook.copy(look); cam.fov = spc ? spc.fov : 70; if (cut) fadeT = 0; }
      if (fadeT < 0.25) { fadeT = Math.min(0.25, fadeT + dt); const u = 1 - fadeT / 0.25; hooks.fade?.(0.85 * u * u); if (fadeT >= 0.25) fadeT = 1; }
      camPos.lerp(want, Math.min(1, dt * 3.5)); camLook.lerp(look, Math.min(1, dt * 3.5));
      cam.fov += ((spc ? spc.fov : 70) - cam.fov) * Math.min(1, dt * 3); cam.aspect = aspect(); cam.updateProjectionMatrix(); cam.position.copy(camPos); cam.lookAt(camLook);
      st.aimLight(px, pz - 12);
      hudT += dt;
      if (hudT > 0.1) { hudT = 0; hooks.hud?.(M); hooks.minimap?.({ ball: [bx, bz], me: [M.me.x, M.me.z], teams: M.teams.map((T) => T.on.map((p) => [p.x, p.z])) }); }
      return;
    }
    // カメラ：攻めているチームの後ろから、そのチームが攻めるゴールの向きを見る。'wide' は高く広く、'near' は近く低く。
    // ボールを持つチームが 1.2 秒（止まったプレーの再開は 0.3 秒）続けて変わったら、ボールのまわりを ピッチの内側を通って半周する
    // ゴールのあとは、キックオフの 1.5 秒前までゴールを見せたまま（すぐ半周しない）
    const att = M.phase === 'play' ? M.poss : M.restart?.type === 'kickoff' && M.t < M.restart.at - 1.5 ? camTeam : M.restart?.team ?? M.poss;
    if (att >= 0 && att !== camTeam) { camHold += dt; if (camHold > (M.phase === 'play' ? 1.2 : 0.3)) { camTeam = att; camHold = 0; const base = camTeam === 0 ? 0 : Math.PI, k = Math.round((camYaw - base) / (2 * Math.PI)); let g = base + 2 * Math.PI * k; if (Math.abs(g - camYaw) > 3) { const g2 = g + (g > camYaw ? -2 * Math.PI : 2 * Math.PI), mid = (camYaw + g) / 2, mid2 = (camYaw + g2) / 2; g = Math.sin(mid) * bx <= Math.sin(mid2) * bx ? g : g2; } camGoal = g; } } else camHold = 0;
    camYaw += (camGoal - camYaw) * Math.min(1, dt * 2.2);
    const cs = Math.cos(camYaw), sn = Math.sin(camYaw);
    const toW = (lx, ly, lz) => new THREE.Vector3(lx * cs + lz * sn, ly, -lx * sn + lz * cs);   // 見る向きの座標（前が −z）→ ピッチの座標
    const lbx = bx * cs - bz * sn, lbz = bx * sn + bz * cs;                                         // ボールを見る向きの座標に
    const fx = lbx * (view === 'near' ? 0.97 : 0.85);
    // 'near' はボールを追うので、操作選手を追う仕様書の値（6.5m 後ろ・3.4m 上・遠くを見る）より少し引いて見下ろす（ボールを画面の下 3 割に置く）
    const [back, up, ahead, lookY, fov] = view === 'near' ? [8, 3.6, 15, 0, 70] : [17, 10.5, 14, 0, 55];
    // 背中側のゴールに近いとき（ゴールキックなど）は、カメラを少し高くして見下ろし、ゴールラインの少し外で止める（スタンドに入らない）
    const t = Math.min(1, Math.max(0, (lbz - (HZ - 40)) / 28)), tt = t * t * (3 - 2 * t);
    const cz = Math.min(HZ + 6, lbz + back * (1 - 0.35 * tt)), lift = tt * (view === 'near' ? 2.5 : 6) + Math.max(0, lbz + back - (HZ + 6)) * 0.4;
    const want = toW(fx * (1 - 0.3 * tt), up + lift, cz), look = toW(lbx, lookY * (1 - tt) + Math.max(0, by - 1) * 0.5, lbz - ahead * (1 - 0.6 * tt));
    if (camPos.lengthSq() === 0) { camPos.copy(want); camLook.copy(look); }
    // 縦長の画面は横の視野がせまいので、見る先はボールに速く追いつかせる（長いパスで画面の外へ出ないように）
    const kp = Math.min(1, dt * (view === 'near' ? 4.5 : 2.8));
    camPos.x += (want.x - camPos.x) * kp; camPos.y += (want.y - camPos.y) * Math.min(1, dt * 2.6); camPos.z += (want.z - camPos.z) * kp;
    camLook.x += (look.x - camLook.x) * Math.min(1, dt * 9); camLook.y += (look.y - camLook.y) * Math.min(1, dt * 4); camLook.z += (look.z - camLook.z) * Math.min(1, dt * 9);
    // 遅れても ボールに近づきすぎない・横にずれすぎない（見る向きの座標で。ボールが画面の下や横へ抜けないように）
    {
      const minBack = back * (1 - 0.35 * tt) * 0.75, side = view === 'near' ? 2.2 : 10;
      let lx = camPos.x * cs - camPos.z * sn, lz = camPos.x * sn + camPos.z * cs;
      if (lz < lbz + minBack && lbz + minBack < HZ + 6) lz = lbz + minBack;
      lx = Math.min(lbx + side, Math.max(lbx - side, lx));
      camPos.x = lx * cs + lz * sn; camPos.z = -lx * sn + lz * cs;
    }
    cam.fov = fov; cam.aspect = aspect(); cam.updateProjectionMatrix(); cam.position.copy(camPos); cam.lookAt(camLook);
    st.aimLight(bx, bz);
    hudT += dt;
    if (hudT > 0.1) {
      hudT = 0; hooks.hud?.(M);
      hooks.minimap?.({ ball: [bx, bz], teams: M.teams.map((T) => T.on.map((p) => [p.x, p.z])) });
    }
  };
  update(0);
  return { scene, camera: cam, update, M, objOf: (p) => objs.get(p), ball, skipEvents() { ev = M.events.length; }, setView(v) { view = v; }, setSpeed(s) { speed = s; }, setSlow(k) { slow = k; }, get slow() { return slow; }, get camState() { return { yaw: camYaw, goal: camGoal, team: camTeam }; } };
}
