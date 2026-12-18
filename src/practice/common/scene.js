// 練習ミニゲーム共通の 3D 部品（スタジアム・選手・足元ガイド・なぞり線・dispose）
import * as THREE from 'three';
import { appSize } from '../../viewport.js';
import { buildStadium } from '../../three/stadium.js';
import { spawnPlayer } from '../../three/models.js';
import { randomLook } from '../../three/looks.js';
import { makeBall as makeBallMesh } from '../../three/ball3d.js';
import { lineToGround } from '../../play/ground.js';
import { makeRng } from './rng.js';
import { backsOn, fictName } from '../../edit.js';
import { backFromName } from '../../backname.js';

export const LIME = 0xc8ff2e;
export const GOLD = 0xf5c451;
export const RED = 0xff6b6b;
export const WHITE = 0xf2f5fa;

export const aspect = () => { const { w, h } = appSize(); return w / Math.max(1, h); };
export const yawTo = (dx, dz) => Math.atan2(-dx, -dz);

export function turnTo(obj, yaw, dt, rate = 8) {
  let d = yaw - obj.rotation.y;
  d = Math.atan2(Math.sin(d), Math.cos(d));
  obj.rotation.y += d * Math.min(1, dt * rate);
}

export function overlayMat(color, opacity = 0.9) {
  return new THREE.MeshBasicMaterial({
    color, transparent: true, opacity, depthWrite: false, fog: false, side: THREE.DoubleSide, toneMapped: false,
  });
}

export function createPracticeScene(quality, seed = 12345, fov = 70) {
  const scene = new THREE.Scene();
  const stadium = buildStadium(scene, { quality });
  const camera = new THREE.PerspectiveCamera(fov, aspect(), 0.3, 600);
  const ball = makeBallMesh(scene);
  const rng = makeRng(seed ^ 0x51a7);
  return { scene, stadium, camera, ball, rng };
}

// 背中の名前：自分は opts.name（ctx.me.back）、ほかの選手は架空の名字（ユニフォームの色と背番号から決まる。rng は使わない＝見た目は前と同じ）
const npcBack = (kit, num) => backFromName(fictName(`pr-${kit.shirt}-${num}`))?.back || '';
export function addPracticePlayer(scene, kit, num, x, z, opts = {}, detail = 'far', rng = Math.random) {
  const look = opts.look || randomLook(rng);
  const boots = opts.boots || ['#e9e9e9', '#f5c451', '#30d5c8', '#111111'][(rng() * 4) | 0];
  const p = spawnPlayer({
    ...kit, num, x, z, ...look, boots,
    height: opts.height ?? (1.74 + rng() * 0.12),
    build: opts.build ?? (0.97 + rng() * 0.06),
    name: backsOn() ? opts.name ?? npcBack(kit, num) : '',
  }, detail);
  p.position.set(x, 0, z);
  scene.add(p);
  return p;
}

// 芝の上のリング（操作選手・ターゲット・落下点）
export function makeRing(scene, color = LIME, r0 = 0.65, r1 = 0.8, opacity = 0.9) {
  const m = new THREE.Mesh(
    new THREE.RingGeometry(r0, r1, 36).rotateX(-Math.PI / 2),
    overlayMat(color, opacity),
  );
  m.position.y = 0.06;
  m.renderOrder = 5;
  scene.add(m);
  return m;
}

// 自分選手の足元ガイド（リング＋頭の三角マーク）
export function makeMeGuide(scene) {
  const g = new THREE.Group();
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.68, 0.8, 36).rotateX(-Math.PI / 2), overlayMat(LIME, 0.92));
  ring.position.y = 0.06;
  const mark = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.2, 3).rotateX(Math.PI), overlayMat(LIME, 0.95));
  mark.position.y = 2.15;
  g.add(ring, mark);
  g.renderOrder = 5;
  scene.add(g);
  return g;
}

// なぞった線を芝の上に描くリボン＋終点の輪
export function makeSwipeTrail(scene, color = LIME) {
  const MAX = 48;
  const pos = new Float32Array(MAX * 2 * 3);
  const idx = [];
  for (let i = 0; i < MAX - 1; i++) {
    const a = i * 2, b = a + 1, c = a + 2, d = a + 3;
    idx.push(a, b, c, b, d, c);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setIndex(idx);
  geo.setDrawRange(0, 0);
  const mat = overlayMat(color, 0.88);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = 6;
  mesh.visible = false;
  scene.add(mesh);

  const ring = makeRing(scene, color, 0.55, 0.78, 0.92);
  ring.visible = false;

  const setPoints = (gpts, endRing = null) => {
    if (!gpts || gpts.length < 2) { mesh.visible = false; ring.visible = false; return; }
    // 最大 MAX 点に間引く
    const n = Math.min(MAX, gpts.length);
    const sampled = [];
    for (let i = 0; i < n; i++) sampled.push(gpts[Math.floor((i * (gpts.length - 1)) / (n - 1))]);
    const halfW = 0.16;
    for (let i = 0; i < n; i++) {
      const prev = sampled[Math.max(0, i - 1)], next = sampled[Math.min(n - 1, i + 1)];
      let dx = next.x - prev.x, dz = next.z - prev.z;
      const len = Math.hypot(dx, dz) || 1;
      dx /= len; dz /= len;
      const nx = -dz * halfW, nz = dx * halfW;
      const p = sampled[i], o = i * 6;
      pos[o] = p.x - nx; pos[o + 1] = 0.08; pos[o + 2] = p.z - nz;
      pos[o + 3] = p.x + nx; pos[o + 4] = 0.08; pos[o + 5] = p.z + nz;
    }
    geo.attributes.position.needsUpdate = true;
    geo.setDrawRange(0, (n - 1) * 6);
    mesh.visible = true;
    const end = endRing || sampled[n - 1];
    ring.position.set(end.x, 0.07, end.z);
    ring.visible = true;
  };

  return {
    updateFromScreen(camera, el, pts, snapTarget = null) {
      const gpts = lineToGround(camera, el, pts, 0.08);
      setPoints(gpts, snapTarget);
      return gpts;
    },
    setPoints,
    setColor(c) { mat.color.setHex(c); ring.material.color.setHex(c); },
    clear() { mesh.visible = false; ring.visible = false; },
  };
}

// ボールの見た目位置と転がり回転を更新
export function syncBallMesh(mesh, b, dt) {
  const dx = b.x - mesh.position.x, dz = b.z - mesh.position.z;
  const roll = Math.hypot(dx, dz);
  mesh.position.set(b.x, Math.max(0.11, b.y), b.z);
  if (roll > 0.001 && roll < 4) {
    mesh.rotation.x -= (dz / 0.11);
    mesh.rotation.z += (dx / 0.11);
  } else if (dt > 0) {
    mesh.rotation.x -= (b.vz * dt) / 0.11;
    mesh.rotation.z += (b.vx * dt) / 0.11;
  }
}

// 終了時に scene 内の geometry / material / texture をすべて dispose
export function disposeScene(scene) {
  if (!scene) return;
  const texs = new Set();
  const mats = new Set();
  const geos = new Set();
  scene.traverse((obj) => {
    if (obj.geometry) geos.add(obj.geometry);
    if (obj.material) {
      const list = Array.isArray(obj.material) ? obj.material : [obj.material];
      for (const m of list) mats.add(m);
    }
  });
  for (const m of mats) {
    for (const k of Object.keys(m)) {
      const v = m[k];
      if (v && v.isTexture) texs.add(v);
    }
    m.dispose();
  }
  for (const t of texs) t.dispose();
  for (const g of geos) g.dispose();
  if (scene.background?.isTexture) scene.background.dispose();
  scene.clear();
}
