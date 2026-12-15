// 選手：体（body.js）＋ユニフォームと顔（kit.js）＋動き（anim.js）
import * as THREE from 'three';
import { bodyGeometry, makeBones } from './body.js';
import { kitTexture, roughnessTexture } from './kit.js';
import { Anim } from './anim.js';
import { canvas2d, canvasTex } from './util.js';

let blobTex = null;
export function blobShadow() {
  if (!blobTex) {
    const c = canvas2d(64, 64), g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 2, 32, 32, 31);
    gr.addColorStop(0, 'rgba(0,0,0,0.55)'); gr.addColorStop(0.6, 'rgba(0,0,0,0.22)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64); blobTex = canvasTex(c);
  }
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.8).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, depthWrite: false, toneMapped: false, opacity: 0.6 }));
  m.position.y = 0.022; m.renderOrder = 1; return m;
}

// o: ユニフォームの色（KITS）＋ num, name, skin, hair, hairStyle, boots, height(m), build(横幅の倍率), res（テクスチャの大きさ）
export function makePlayer(o) {
  const root = new THREE.Group();
  const { list, by } = makeBones();
  // 光り方は部位ごと（肌・髪・布・スパイク。kit.js の roughnessTexture）
  const mat = new THREE.MeshStandardMaterial({ map: kitTexture(o, o.res || 256), roughness: 1, roughnessMap: roughnessTexture({ gk: !!o.gk, longSleeve: !!o.longSleeve }), metalness: 0, envMapIntensity: o.envIntensity ?? 0.45 });
  if (o.envMap) mat.envMap = o.envMap;
  const mesh = new THREE.SkinnedMesh(bodyGeometry(o.hairStyle || 'short'), mat);
  mesh.add(by.hips); mesh.bind(new THREE.Skeleton(list));
  mesh.castShadow = true; mesh.frustumCulled = true;
  mesh.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0.9, 0), 1.5);
  const h = (o.height || 1.8) / 1.8, w = h * (o.build || 1);
  mesh.scale.set(w, h, w);
  root.add(mesh, blobShadow());
  root.position.set(o.x || 0, 0, o.z || 0);
  const anim = new Anim(root, by);
  root.userData = { anim, bones: by, mesh };
  anim.update(0, 0);
  return root;
}

// 試作用のユニフォーム（クラブごとの色は後のフェーズでデータから作る）
export const KITS = {
  white: { shirt: '#f4f6fa', trim: '#8f0f24', sleeve: '#8f0f24', shorts: '#f4f6fa', shortsTrim: '#8f0f24', socks: '#8f0f24', sockTrim: '#f4f6fa', ink: '#8f0f24' },
  red: { shirt: '#d0111f', trim: '#1a1a1e', shorts: '#f4f4f4', shortsTrim: '#d0111f', socks: '#1a1a1e', sockTrim: '#d0111f', ink: '#ffffff' },
  keeper: { shirt: '#e3c21a', trim: '#1a1a1e', shorts: '#1a1a1e', socks: '#e3c21a', sockTrim: '#1a1a1e', ink: '#1a1a1e', gk: 1 },
  keeper2: { shirt: '#2e7d32', trim: '#0f2a12', shorts: '#2e7d32', socks: '#2e7d32', ink: '#f4f6fa', gk: 1 },
};
