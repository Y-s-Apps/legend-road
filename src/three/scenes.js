// 3Dの場面：タイトルの背景と、ビハインドカメラの試作
import * as THREE from 'three';
import { appSize } from '../viewport.js';
import { buildStadium, portraitLight } from './stadium.js';
import { KITS } from './player.js';
import { spawnPlayer } from './models.js';
import { randomLook } from './looks.js';
import { reseed, rnd, canvas2d, canvasTex } from './util.js';
const aspect = () => { const { w, h } = appSize(); return w / h; };

const LIME = 0xc8ff2e;
const overlayMat = (c, o = 0.95) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, depthWrite: false, fog: false, side: THREE.DoubleSide, toneMapped: false });
function addPlayer(scene, kit, num, x, z, extra = {}, detail = 'far') {
  const p = spawnPlayer({ ...kit, num, x, z, ...randomLook(rnd), boots: ['#e9e9e9', '#f5c451', '#30d5c8', '#111111'][(rnd() * 4) | 0], height: 1.72 + rnd() * 0.16, build: 0.96 + rnd() * 0.09, ...extra }, detail);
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

const yawTo = (dx, dz) => Math.atan2(-dx, -dz);
// 向きをなめらかに変える（急に向きが飛ぶと、体の傾きの計算が暴れるため）
function turnTo(p, yaw, dt, rate = 7) { let d = yaw - p.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); p.rotation.y += d * Math.min(1, dt * rate); }
const ME = { name: 'YUTY', skin: '#e2ad82', hair: '#2a2a30', hairStyle: 'short', faceShape: 'a', boots: '#f2f2f2', height: 1.8, build: 1, res: 1024 };

export function titleScene(quality) {
  reseed(12345);
  const scene = new THREE.Scene();
  const st = buildStadium(scene, { quality });
  let me = addPlayer(scene, KITS.white, 30, 0, 6, { ...ME, res: 2048 }, 'hi');   // タイトルは大きく映るので、アップ用のモデル
  face(me, 0, -1);
  const ball = makeBall(scene); ball.position.set(0.42, 0.11, 5.72);
  st.aimLight(0, 0);
  const keyLight = portraitLight(scene);       // 選手作成（顔・全身・足もと）のときだけ、顔を前から照らす
  const cam = new THREE.PerspectiveCamera(66, aspect(), 0.3, 600);
  // view：'title'（選手の後ろから。選手の全身がタイトルのあいている所に入る）| 'face'・'body'・'feet'（選手作成：前から顔／全身／足もと。ゆっくり回る）
  // box：選手を入れる枠（画面の高さに対する割合）。タイトルは title.js がタグラインとボタンのあいだを渡す
  let view = 'title', yaw = 0, spin = 0, look = null, box = { top: 0, bottom: 0.4 }, introT = -1;
  const W = 1000;
  const update = (dt, t) => {
    me.userData.anim.update(dt, 0);
    cam.aspect = aspect(); keyLight(view !== 'title', 0, 6);
    const H = Math.round(W / cam.aspect);
    if (view === 'title') {
      // 全身（1.8m＋足もとのボールとゆとりで 2.0m）が枠の高さの 84% に。視野 50°（広いほど後ろのスタジアムが多く写る）
      const fov = 50, fr = Math.max(0.05, box.bottom - box.top), c = (box.top + box.bottom) / 2;
      let d = Math.min(30, 2.0 / (0.84 * fr * 2 * Math.tan((fov * Math.PI) / 360)));
      // はじめて開いたとき：1.2 秒で少し遠くから寄る（描いたコマの時間で進める）
      if (introT >= 0) { introT += dt; const k = Math.min(1, introT / 1.2); d *= 1 + 0.3 * (1 - k) ** 3; if (k >= 1) introT = -1; }
      const sx = Math.sin(t * 0.11) * 0.35, sy = Math.sin(t * 0.07) * 0.05;
      cam.fov = fov; cam.position.set(0.2 + sx, 0.78 + sy, 6 + d);
      cam.lookAt(0.08 + sx * 0.3, 0.96, 6);
      // 選手の真ん中が枠の真ん中に来るように、写す範囲を縦にずらす
      cam.setViewOffset(W, H, 0, Math.round((0.5 - c) * H), W, H);
    } else {
      // 選手作成：画面の上の枠（box：画面の高さに対する割合）の中に、全身（2.05m）か顔（0.42m）がちょうど入るように
      spin += dt * 0.25; yaw += (Math.sin(spin) * 0.5 - yaw) * Math.min(1, dt * 2);
      // 'feet'：スパイクを選ぶとき、足もとのアップ（少し上から見下ろす）
      const [sub, ty, fov] = view === 'face' ? [0.42, 1.66, 26] : view === 'feet' ? [0.62, 0.1, 28] : [2.05, 0.98, 30];
      const frac = Math.max(0.2, box.bottom - box.top - 0.06), d = sub / (0.86 * frac * 2 * Math.tan((fov * Math.PI) / 360));
      cam.fov = fov; cam.position.set(Math.sin(yaw) * d, ty + (view === 'face' ? 0.02 : view === 'feet' ? 0.45 : 0.12), 6 - Math.cos(yaw) * d); cam.lookAt(0, ty, 6);
      // 注視点が枠の真ん中に来るように、写す範囲を縦にずらす
      const c = (box.top + box.bottom) / 2 + 0.02;
      cam.setViewOffset(W, H, 0, Math.round((0.5 - c) * H), W, H);
    }
    cam.updateProjectionMatrix();
  };
  update(0, 0);
  return {
    scene, camera: cam, update,
    // 足もとのアップでは、ボールがスパイクの前をふさぐので消す。タイトル（後ろから）は右足の少し前（足のかげに隠れない）
    view(v, b) { view = v; if (b) box = b; ball.visible = v !== 'feet'; if (v === 'title') ball.position.set(0.42, 0.11, 5.72); else ball.position.set(0.3, 0.11, 5.45); },
    intro() { introT = 0; },
    // 選手作成：見た目を変えたら、選手を作り直す（同じ見た目なら何もしない）
    setMe(o) {
      const key = JSON.stringify(o); if (key === look) return; look = key;
      scene.remove(me); me = addPlayer(scene, KITS.white, 30, 0, 6, { ...ME, ...o, res: 2048 }, 'hi'); face(me, 0, -1);   // o.num: null で背番号なし
    },
  };
}

// ビハインドカメラの試作：自分の選手がドリブルで攻め上がり、ペナルティエリアの手前からシュート。カメラが後ろから追う
export function cameraTestScene(quality, minimap, onEvent) {
  reseed(777);
  const scene = new THREE.Scene();
  const st = buildStadium(scene, { quality });
  const me = addPlayer(scene, KITS.white, 30, 0, 10, ME, 'game');
  const ball = makeBall(scene), guide = footGuide(scene);
  const mates = [[-21, -8], [20, -4], [3, -16], [-9, 18], [10, 22], [-24, 26], [24, 28], [0, 34], [-6, 40], [6, 40]].map(([x, z], i) => addPlayer(scene, KITS.white, [11, 7, 9, 8, 6, 3, 2, 4, 5, 14][i], x, z));
  const opps = [[-3, -8], [-7, -28], [7, -29], [-19, -24], [19, -22], [-11, -14], [11, -12], [0, -2], [-15, 4], [15, 6]].map(([x, z], i) => addPlayer(scene, KITS.red, [6, 4, 5, 2, 3, 8, 14, 10, 7, 11][i], x, z));
  const gk = addPlayer(scene, KITS.keeper, 1, 0, -50.5, { height: 1.88 }); face(gk, 0, 1); gk.userData.anim.mode = 'gk';
  const myGk = addPlayer(scene, KITS.keeper2, 1, 0, 50, { height: 1.88 }); face(myGk, 0, -1);
  const cam = new THREE.PerspectiveCamera(70, aspect(), 0.3, 600);
  const camPos = new THREE.Vector3(), camLook = new THREE.Vector3();
  const people = [...mates, ...opps];
  const base = people.map((p) => ({ x: p.position.x, z: p.position.z, v: 0 }));
  const SPEED = 6.6, LEN = 45.5, G = 9.8;
  const path = (d) => { const k = 1 - Math.min(1, Math.max(0, (d - 26) / 18)) ** 2; return { x: Math.sin(d * 0.09) * 6 * k - 2, z: 10 - d }; }; // 前へ、左右にゆれながら。最後はゴールへまっすぐ
  let dist, v, state, wait, bv, shot;   // state: run → shoot → after
  const off = new THREE.Vector3();       // 蹴るときに軸足を地面に固定したぶん、道すじからずらす量
  const reset = () => {
    dist = 0; v = 0; state = 'run'; wait = 0; bv = null; shot = null; off.set(0, 0, 0); camPos.set(0, 0, 0); camLook.set(0, 0, 0);
    people.forEach((o, i) => { o.position.set(base[i].x, 0, base[i].z); base[i].v = 0; });
    const p = path(0); me.position.set(p.x, 0, p.z); face(me, 0, -1);
  };
  reset();
  const update = (dt) => {
    const A = me.userData.anim;
    // --- 自分 ---
    if (state === 'run') { v = Math.min(SPEED, v + 5.5 * dt); if (dist >= LEN) { state = 'shoot'; const hit = A.kick({ type: 'shot', foot: 'R', power: 1 }); shot = { t: 0, hit, from: ball.position.clone() }; } }
    else if (state === 'shoot') v = Math.max(2.4, v - 7 * dt);
    else { v = Math.max(0, v - 8 * dt); wait += dt; if (wait > 3.4) reset(); }
    dist += v * dt;
    const p = path(dist), q = path(dist + 0.5), dx = q.x - p.x, dz = q.z - p.z, len = Math.hypot(dx, dz) || 1, fx = dx / len, fz = dz / len;
    p.x += off.x; p.z += off.z;
    me.position.x = p.x; me.position.z = p.z; turnTo(me, yawTo(dx, dz), dt, 9);
    A.update(dt, v);
    // 蹴っているあいだ、地面に着いた足がすべらないよう、体をその分だけ戻す（anim.js の slide）
    if (A.slide.x || A.slide.z) { off.x -= A.slide.x; off.z -= A.slide.z; p.x -= A.slide.x; p.z -= A.slide.z; me.position.x = p.x; me.position.z = p.z; }
    // --- ボール ---
    if (state === 'run') {       // 2歩ごとに前へ押し出す
      const touch = (dist % 2.9) / 2.9, ahead = 0.6 + 0.95 * Math.sin(Math.min(1, touch * 1.4) * Math.PI / 2) - 0.3 * touch;
      ball.position.set(p.x + fx * ahead - fz * 0.12, 0.11, p.z + fz * ahead + fx * 0.12);
      ball.rotation.x -= (v * dt) / 0.11;
    } else if (state === 'shoot') {   // 軸足を踏み込むまでは前へ転がし、踏み込んだら軸足の横（足の甲が当たる所）へ寄せて、当たった瞬間に飛ばす
      shot.t += dt;
      const lock = A.lock, remain = shot.hit - shot.t;
      if (lock && lock.side === 'L') {
        const yaw = me.rotation.y, ox = -Math.sin(yaw), oz = -Math.cos(yaw), rx = Math.cos(yaw), rz = -Math.sin(yaw);
        const tx = lock.x + ox * 0.18 + rx * 0.2, tz = lock.z + oz * 0.18 + rz * 0.2, k = remain > dt ? dt / remain : 1;   // 軸足の母指球から前 18cm・右 20cm（tests/kick.py で測った足の甲の位置＋ボールの半径）
        ball.position.x += (tx - ball.position.x) * k; ball.position.z += (tz - ball.position.z) * k;
      } else { ball.position.x += fx * v * 0.9 * dt; ball.position.z += fz * v * 0.9 * dt; }
      ball.rotation.x -= (v * dt) / 0.11;
      if (shot.t >= shot.hit) {
        const gx = 2.9, gy = 1.75, gz = -52.9, T = Math.hypot(gx - ball.position.x, gz - ball.position.z) / 27;
        bv = new THREE.Vector3((gx - ball.position.x) / T, (gy - 0.11) / T + 0.5 * G * T, (gz - ball.position.z) / T);
        state = 'after'; onEvent?.('shot');
      }
    } else if (bv) {
      bv.y -= G * dt; ball.position.addScaledVector(bv, dt); ball.rotation.x -= 20 * dt;
      if (ball.position.z < -53.9 && !shot.in) { shot.in = true; bv.set(bv.x * 0.08, 0, 0); onEvent?.('goal'); }   // ネットで止まる
      if (ball.position.y < 0.11) { ball.position.y = 0.11; bv.y = Math.abs(bv.y) * 0.35; bv.x *= 0.8; bv.z *= 0.8; }
    }
    guide.position.set(p.x, 0, p.z); guide.rotation.y = me.rotation.y;
    guide.children[1].visible = state === 'run';
    // --- ほかの選手：ボールのほうへ寄る／下がる。近くの相手は腰を落として構える ---
    people.forEach((o, i) => {
      const b = base[i], isOpp = i >= mates.length;
      const tx = b.x + (p.x - b.x) * (isOpp ? 0.18 : 0.05), tz = b.z + (isOpp ? -dist * 0.35 : -dist * 0.6);
      const mx = tx - o.position.x, mz = tz - o.position.z, d = Math.hypot(mx, mz);
      const want = d < 0.25 ? 0 : Math.min(isOpp ? 4.6 : 5.6, d * 1.7);
      b.v += Math.max(-7 * dt, Math.min(4.5 * dt, want - b.v));
      if (d > 0.01) { o.position.x += (mx / d) * b.v * dt; o.position.z += (mz / d) * b.v * dt; }
      const toBall = Math.hypot(p.x - o.position.x, p.z - o.position.z);
      turnTo(o, b.v > 1.2 ? yawTo(mx, mz) : yawTo(ball.position.x - o.position.x, ball.position.z - o.position.z), dt, 6);
      o.userData.anim.mode = isOpp && toBall < 13 && b.v < 2.6 ? 'jockey' : 'move';
      o.userData.anim.update(dt, b.v);
    });
    gk.position.x += (Math.max(-2.5, Math.min(2.5, ball.position.x * 0.25)) - gk.position.x) * Math.min(1, dt * 2);
    turnTo(gk, yawTo(ball.position.x - gk.position.x, ball.position.z - gk.position.z), dt, 5); gk.userData.anim.update(dt, 0.4);
    myGk.userData.anim.update(dt, 0);
    // --- カメラ：選手の後ろ6.5m・高さ3.4mから、少し遅れて追う。攻撃方向（−z）を基準にする ---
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
