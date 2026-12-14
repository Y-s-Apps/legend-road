// 3Dの場面：タイトルの背景と、ビハインドカメラの試作
import * as THREE from 'three';
import { buildStadium } from './stadium.js';
import { makePlayer, pose, KITS } from './player.js';
import { reseed, rnd, canvas2d, canvasTex } from './util.js';

const LIME = 0xc8ff2e;
const overlayMat = (c, o = 0.95) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, depthWrite: false, fog: false, side: THREE.DoubleSide, toneMapped: false });
const skins = ['#d9a77f', '#e2b48e', '#c99672', '#8d5a3c', '#e8c4a0'], hairs = ['#1c1612', '#2a1d14', '#0f0f10', '#5b4326', '#c9b27a'];

function addPlayer(scene, kit, num, x, z, extra = {}) {
  const p = makePlayer({ ...kit, num, x, z, skin: skins[(rnd() * 5) | 0], hair: hairs[(rnd() * 5) | 0], boots: ['#e9e9e9', '#f5c451', '#30d5c8', '#111'][(rnd() * 4) | 0], ...extra });
  scene.add(p); return p;
}
const face = (p, dx, dz) => { p.rotation.y = Math.atan2(-dx, -dz); };

function makeBall(scene) {
  const c = canvas2d(128, 64), g = c.getContext('2d'); g.fillStyle = '#fafafa'; g.fillRect(0, 0, 128, 64); g.fillStyle = '#1b1b1f';
  for (let i = 0; i < 9; i++) { g.beginPath(); g.arc((i * 37) % 128, 10 + (i * 23) % 50, 7, 0, 7); g.fill(); }
  const m = new THREE.Mesh(new THREE.SphereGeometry(0.11, 20, 14), new THREE.MeshStandardMaterial({ map: canvasTex(c), roughness: 0.4 }));
  m.castShadow = true; scene.add(m); return m;
}

// 足元のガイド（輪と進行方向の矢印）
function footGuide(scene) {
  const g = new THREE.Group();
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.7, 0.8, 48).rotateX(-Math.PI / 2), overlayMat(LIME)); ring.position.y = 0.05; g.add(ring);
  const s = new THREE.Shape(), a = 0.5; s.moveTo(0, a); s.lineTo(a, -a * 0.35); s.lineTo(a * 0.45, -a * 0.35); s.lineTo(0, a * 0.25); s.lineTo(-a * 0.45, -a * 0.35); s.lineTo(-a, -a * 0.35); s.closePath();
  const arrow = new THREE.Mesh(new THREE.ShapeGeometry(s).rotateX(-Math.PI / 2), overlayMat(LIME)); arrow.position.set(0, 0.06, -1.35); g.add(arrow);
  const mark = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.22, 3).rotateX(Math.PI), overlayMat(LIME)); mark.position.y = 2.2; g.add(mark);
  g.renderOrder = 5; scene.add(g); return g;
}

export function titleScene(quality) {
  reseed(12345);
  const scene = new THREE.Scene();
  const st = buildStadium(scene, { quality });
  const me = addPlayer(scene, KITS.white, 30, 0, 6, { name: 'YUTY', skin: '#d9a77f', hair: '#1c1612', boots: '#f2f2f2' });
  face(me, 0, -1); pose(me, 'stand', 0);
  const ball = makeBall(scene); ball.position.set(0.35, 0.11, 5.3);
  st.aimLight(0, 0);
  const cam = new THREE.PerspectiveCamera(66, innerWidth / innerHeight, 0.3, 600);
  const update = (dt, t) => {
    pose(me, 'stand', t * 1.6);
    // 選手の右後ろ・腰の高さから、スタジアムを見上げる
    cam.position.set(0.75 + Math.sin(t * 0.11) * 0.25, 1.35 + Math.sin(t * 0.07) * 0.08, 9.6 + Math.sin(t * 0.09) * 0.25);
    cam.lookAt(-0.15 + Math.sin(t * 0.05) * 0.6, 3.6, -30);
  };
  update(0, 0);
  return { scene, camera: cam, update };
}

// ビハインドカメラの試作：自分の選手がドリブルで攻め上がり、カメラが後ろから追う
export function cameraTestScene(quality, minimap) {
  reseed(777);
  const scene = new THREE.Scene();
  const st = buildStadium(scene, { quality });
  const me = addPlayer(scene, KITS.white, 30, 0, 10, { name: 'YUTY', skin: '#d9a77f', hair: '#1c1612', boots: '#f2f2f2' });
  const ball = makeBall(scene), guide = footGuide(scene);
  const mates = [[-21, -8], [20, -4], [3, -16], [-9, 18], [10, 22], [-24, 26], [24, 28], [0, 34], [-6, 40], [6, 40]].map(([x, z], i) => addPlayer(scene, KITS.white, [11, 7, 9, 8, 6, 3, 2, 4, 5, 14][i], x, z));
  const opps = [[-3, -8], [-7, -28], [7, -29], [-19, -24], [19, -22], [-11, -14], [11, -12], [0, -2], [-15, 4], [15, 6]].map(([x, z], i) => addPlayer(scene, KITS.red, [6, 4, 5, 2, 3, 8, 14, 10, 7, 11][i], x, z));
  const gk = addPlayer(scene, KITS.keeper, 1, 0, -50.5); face(gk, 0, 1); pose(gk, 'gk', 0);
  const myGk = addPlayer(scene, { ...KITS.keeper, kit: '#2e7d32', socks: '#2e7d32' }, 1, 0, 50); face(myGk, 0, -1); pose(myGk, 'stand', 0);
  const cam = new THREE.PerspectiveCamera(70, innerWidth / innerHeight, 0.3, 600);
  const camPos = new THREE.Vector3(), camLook = new THREE.Vector3();
  const people = [...mates, ...opps];
  const base = people.map((p) => ({ x: p.position.x, z: p.position.z, ph: rnd() * 6 }));
  let t0 = 0, dist = 0; const SPEED = 6.4, LEN = 46;
  const path = (d) => ({ x: Math.sin(d * 0.09) * 6 - 2, z: 10 - d }); // 前へ、左右に少しゆれながら
  const reset = () => { t0 = 0; dist = 0; camPos.set(0, 0, 0); };
  const update = (dt) => {
    t0 += dt; dist = Math.min(LEN, dist + SPEED * dt); if (dist >= LEN) { if (t0 > LEN / SPEED + 1.2) reset(); }
    const p = path(dist), q = path(dist + 0.5), dx = q.x - p.x, dz = q.z - p.z;
    me.position.x = p.x; me.position.z = p.z; face(me, dx, dz);
    pose(me, dist >= LEN ? 'stand' : 'run', dist * 2.15);
    // ボールは2歩ごとに前へ押し出す
    const touch = (dist % 2.9) / 2.9, ahead = 0.55 + 0.9 * Math.sin(Math.min(1, touch * 1.4) * Math.PI / 2) - 0.3 * touch;
    const len = Math.hypot(dx, dz) || 1;
    ball.position.set(p.x + dx / len * ahead + 0.12, 0.11, p.z + dz / len * ahead);
    ball.rotation.x -= SPEED * dt / 0.11 * (dist >= LEN ? 0 : 1);
    guide.position.set(p.x, 0, p.z); guide.rotation.y = me.rotation.y;
    guide.children[1].visible = dist < LEN;
    // ほかの選手：ボールのほうへ少し寄る／下がる
    people.forEach((o, i) => {
      const b = base[i], isOpp = i >= mates.length;
      const tx = b.x + (p.x - b.x) * (isOpp ? 0.18 : 0.05), tz = b.z + (isOpp ? -dist * 0.35 : -dist * 0.6);
      const mx = tx - o.position.x, mz = tz - o.position.z, d = Math.hypot(mx, mz);
      o.position.x += mx * Math.min(1, dt * 1.5); o.position.z += mz * Math.min(1, dt * 1.5);
      if (d > 0.4) { face(o, mx, mz); pose(o, 'run', (b.ph += dt * Math.min(8, 3 + d * 2))); }
      else { face(o, p.x - o.position.x, p.z - o.position.z); pose(o, isOpp ? 'jockey' : 'stand', b.ph += dt * 1.5); }
    });
    // カメラ：選手の後ろ6.5m・高さ3.4mから、少し遅れて追う
    // 攻撃方向（−z）を基準に、選手のすぐ後ろへ置く
    const want = new THREE.Vector3(p.x + 0.35, 3.4, p.z + 6.5);
    if (camPos.lengthSq() === 0) camPos.copy(want); else camPos.lerp(want, Math.min(1, dt * 3.5));
    const look = new THREE.Vector3(p.x * 0.9, 1.7, p.z - 32);
    if (camLook.lengthSq() === 0) camLook.copy(look); else camLook.lerp(look, Math.min(1, dt * 2.5));
    cam.position.copy(camPos); cam.lookAt(camLook);
    st.aimLight(p.x, p.z - 12);
    minimap?.({ me: [p.x, p.z], ball: [ball.position.x, ball.position.z], mates: mates.map((m) => [m.position.x, m.position.z]), opps: [...opps, gk].map((m) => [m.position.x, m.position.z]) });
  };
  update(0);
  return { scene, camera: cam, update, reset };
}
