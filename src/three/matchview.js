// 試合エンジン（src/match）の試合を3Dで見る。いまは AI どうし（フェーズ4で自分の選手を操作できるようにする）
// エンジンは 1/30 秒ごとに進むので、描くときは1コマ前の位置（px, pz）とのあいだをつなぐ
import * as THREE from 'three';
import { appSize } from '../viewport.js';
import { buildStadium } from './stadium.js';
import { spawnPlayer } from './models.js';
import { randomLook } from './looks.js';
import { canvas2d, canvasTex } from './util.js';
import { createMatch, step } from '../match/engine.js';
import { DT, HZ } from '../match/const.js';

const aspect = () => { const { w, h } = appSize(); return w / h; };
const yawTo = (dx, dz) => Math.atan2(-dx, -dz);
function turnTo(o, yaw, dt, rate) { let d = yaw - o.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); o.rotation.y += d * Math.min(1, dt * rate); }

// ---- ユニフォーム：クラブの2色から作る（エンブレムと実際のデザインは使わない） ----
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const lum = (h) => { const [r, g, b] = rgb(h); return 0.299 * r + 0.587 * g + 0.114 * b; };
const dist = (a, b) => { const x = rgb(a), y = rgb(b); return Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]); };
const ink = (h) => (lum(h) > 0.6 ? '#141821' : '#f4f6fa');
export function kitFor(colors, away) {
  const [a, b = '#ffffff'] = colors;
  if (!away) return { shirt: a, trim: b, sleeve: a, shorts: dist(a, b) > 0.35 ? b : '#1a1a1e', shortsTrim: a, socks: a, sockTrim: b, ink: dist(a, b) > 0.5 ? b : ink(a) };
  const base = lum(a) > 0.7 ? '#1b2a4a' : '#f4f6fa';
  return { shirt: base, trim: a, sleeve: base, shorts: base, shortsTrim: a, socks: base, sockTrim: a, ink: lum(base) > 0.6 ? (lum(a) > 0.7 ? '#141821' : a) : '#f4f6fa' };
}
const GK_KITS = [
  { shirt: '#e3c21a', trim: '#1a1a1e', shorts: '#1a1a1e', socks: '#e3c21a', sockTrim: '#1a1a1e', ink: '#1a1a1e', gk: 1 },
  { shirt: '#2e7d32', trim: '#0f2a12', shorts: '#2e7d32', socks: '#2e7d32', ink: '#f4f6fa', gk: 1 },
  { shirt: '#ff7a1a', trim: '#1a1a1e', shorts: '#1a1a1e', socks: '#ff7a1a', ink: '#1a1a1e', gk: 1 },
  { shirt: '#7b2cbf', trim: '#f4f6fa', shorts: '#7b2cbf', socks: '#7b2cbf', ink: '#f4f6fa', gk: 1 },
];
// 2チームのユニフォームを、ぶつからないように選ぶ
export function teamKits(c0, c1) {
  const k0 = kitFor(c0, false); let k1 = kitFor(c1, false);
  if (dist(k0.shirt, k1.shirt) < 0.45) k1 = kitFor(c1, true);
  if (dist(k0.shirt, k1.shirt) < 0.45) k1 = { ...kitFor(c1, true), shirt: '#141821', sleeve: '#141821', shorts: '#141821', socks: '#141821', ink: '#f4f6fa' };
  const used = [k0.shirt, k1.shirt], gks = [];
  for (const g of GK_KITS) { if (used.every((u) => dist(u, g.shirt) > 0.45) && gks.every((x) => dist(x.shirt, g.shirt) > 0.45)) gks.push(g); if (gks.length === 2) break; }
  while (gks.length < 2) gks.push(GK_KITS[gks.length]);
  return [{ field: k0, gk: gks[0] }, { field: k1, gk: gks[1] }];
}

function makeBall(scene) {
  const c = canvas2d(128, 64), g = c.getContext('2d'); g.fillStyle = '#fafafa'; g.fillRect(0, 0, 128, 64); g.fillStyle = '#1b1b1f';
  for (let i = 0; i < 9; i++) { g.beginPath(); g.arc((i * 37) % 128, 10 + (i * 23) % 50, 7, 0, 7); g.fill(); }
  const m = new THREE.Mesh(new THREE.SphereGeometry(0.11, 20, 14), new THREE.MeshStandardMaterial({ map: canvasTex(c), roughness: 0.4 }));
  m.castShadow = true; scene.add(m); return m;
}
// 選手ごとに決まった見た目（id から）
function lookOf(id) { let x = 2166136261; for (const ch of String(id)) x = Math.imul(x ^ ch.codePointAt(0), 16777619); x >>>= 0; const r = () => ((x = (Math.imul(x, 1664525) + 1013904223) >>> 0) / 4294967296); return randomLook(r); }

// cfg：createMatch に渡すもの（teams に colors も）。hooks：{ event(type, e, M), hud(M), minimap(s) }
export function matchScene(quality, cfg, hooks = {}) {
  const scene = new THREE.Scene();
  const st = buildStadium(scene, { quality });
  const M = createMatch(cfg);
  const kits = cfg.teams[0].kit ? cfg.teams.map((t) => t.kit) : teamKits(cfg.teams[0].colors || ['#f4f6fa', '#8f0f24'], cfg.teams[1].colors || ['#d0111f', '#1a1a1e']);
  const objs = new Map();
  for (const T of M.teams) for (const p of [...T.on, ...T.bench]) {
    const gk = p.pos === 'GK', k = gk ? kits[T.i].gk : kits[T.i].field;
    const o = spawnPlayer({ ...k, num: p.num, ...lookOf(p.id), height: (p.height || 178) / 100, build: 0.97 + ((p.num * 37) % 10) / 100 }, 'far');
    o.visible = p.on; o.position.set(p.x, 0, p.z); o.rotation.y = yawTo(p.fx, p.fz);
    if (gk) o.userData.anim.mode = 'gk';
    scene.add(o); objs.set(p, o);
  }
  const ball = makeBall(scene);
  const cam = new THREE.PerspectiveCamera(60, aspect(), 0.3, 700);
  const camPos = new THREE.Vector3(), camLook = new THREE.Vector3();
  let camYaw = 0, camGoal = 0, camTeam = 0, camHold = 0;   // カメラの向き（0＝−z を見る。チーム1が攻めるときは π）
  let view = 'wide', speed = 1, ev = 0, hudT = 0;
  const byId = new Map(); for (const T of M.teams) for (const p of [...T.on, ...T.bench]) byId.set(p.id, p);

  const update = (dt) => {
    const sdt = dt * speed;
    if (M.phase !== 'end') step(M, sdt);
    const a = Math.max(0, Math.min(1, (M.acc || 0) / DT));
    // 出来事
    for (; ev < M.events.length; ev++) {
      const e = M.events[ev];
      if (e.type === 'kickStart') { const p = byId.get(e.id), o = p && objs.get(p); if (o) { const kind = e.kind === 'shot' ? 'shot' : 'pass'; o.userData.anim.kick({ type: kind, foot: p.weak ? (p.foot === 'R' ? 'L' : 'R') : p.foot, power: kind === 'shot' ? 1 : e.kind === 'loft' || e.kind === 'cross' || e.kind === 'clear' ? 0.85 : 0.5 }); } }
      hooks.event?.(e.type, e, M);
    }
    // 選手
    const onSet = new Set();
    for (const T of M.teams) for (const p of T.on) {
      const o = objs.get(p); if (!o) continue; onSet.add(o);
      if (!o.visible) { o.visible = true; o.position.set(p.x, 0, p.z); }
      o.position.x = p.px + (p.x - p.px) * a; o.position.z = p.pz + (p.z - p.pz) * a;
      const v = Math.hypot(p.vx, p.vz);
      turnTo(o, yawTo(p.fx, p.fz), sdt, v > 4 ? 8 : 12);
      const A = o.userData.anim;
      if (p.pos === 'GK' || p.role?.g === 'GK') A.mode = Math.abs(M.ball.z - T.k * HZ) < 40 ? 'gk' : 'move';
      else A.mode = (p.task === 'press' || p.task === 'mark') && v < 3 && Math.hypot(M.ball.x - p.x, M.ball.z - p.z) < 6 ? 'jockey' : 'move';
      A.update(sdt, v);
    }
    for (const o of objs.values()) if (!onSet.has(o)) o.visible = false;
    // ボール
    const b = M.ball, bx = (b.px ?? b.x) + (b.x - (b.px ?? b.x)) * a, by = (b.py ?? b.y) + (b.y - (b.py ?? b.y)) * a, bz = (b.pz ?? b.z) + (b.z - (b.pz ?? b.z)) * a;
    const roll = Math.hypot(b.x - ball.position.x, b.z - ball.position.z);
    ball.position.set(bx, Math.max(0.11, by), bz);
    if (roll > 0.001 && roll < 3) { ball.rotation.x -= Math.sign(b.vz || 1) * roll / 0.11; ball.rotation.z += (b.vx * sdt) / 0.11; }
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
  return { scene, camera: cam, update, M, setView(v) { view = v; }, setSpeed(s) { speed = s; }, get camState() { return { yaw: camYaw, goal: camGoal, team: camTeam }; } };
}
