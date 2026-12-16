// 画面の点 ⇄ 芝の上の点（ピッチの座標 x・z、高さ y）。タップやなぞった線を、芝の上の位置に変えて判定するのに使う
import * as THREE from 'three';

const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), hit = new THREE.Vector3(), v = new THREE.Vector3();

// 画面の点（clientX, clientY）→ 高さ h の水平な面との交点 { x, z }。空を指したときは null
export function toGround(camera, el, sx, sy, h = 0) {
  const r = el.getBoundingClientRect();
  ndc.set(((sx - r.left) / r.width) * 2 - 1, -((sy - r.top) / r.height) * 2 + 1);
  camera.updateMatrixWorld();
  ray.setFromCamera(ndc, camera);
  plane.constant = -h;
  if (!ray.ray.intersectPlane(plane, hit)) return null;
  return { x: hit.x, z: hit.z };
}

// ピッチの点（x, y, z）→ 画面の点 { x, y, behind, inView }。behind はカメラの後ろ、inView は画面の中
export function toScreen(camera, el, x, y, z) {
  const r = el.getBoundingClientRect();
  camera.updateMatrixWorld();
  v.set(x, y, z).project(camera);
  const behind = v.z > 1;
  return { x: r.left + ((v.x + 1) / 2) * r.width, y: r.top + ((1 - v.y) / 2) * r.height, behind, inView: !behind && Math.abs(v.x) <= 1 && Math.abs(v.y) <= 1 };
}

// なぞった線（画面の点の列）→ 芝の上の点の列。空を指した点は飛ばす
export function lineToGround(camera, el, pts, h = 0) {
  const out = [];
  for (const p of pts) { const g = toGround(camera, el, p.x, p.y, h); if (g) out.push(g); }
  return out;
}

// 画面の点 → z が一定の縦の面（ゴールの面など）との交点 { x, y }。カメラの後ろなら null
const vplane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
export function toPlaneZ(camera, el, sx, sy, z) {
  const r = el.getBoundingClientRect();
  ndc.set(((sx - r.left) / r.width) * 2 - 1, -((sy - r.top) / r.height) * 2 + 1);
  camera.updateMatrixWorld();
  ray.setFromCamera(ndc, camera);
  vplane.constant = -z;
  if (!ray.ray.intersectPlane(vplane, hit)) return null;
  return { x: hit.x, y: hit.y };
}
