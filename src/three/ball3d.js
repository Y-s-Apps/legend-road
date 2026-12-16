// 3Dのボール（白地に黒い模様。半径 0.11m）。試合・練習で共通
import * as THREE from 'three';
import { canvas2d, canvasTex } from './util.js';

export function makeBall(scene) {
  const c = canvas2d(128, 64), g = c.getContext('2d'); g.fillStyle = '#fafafa'; g.fillRect(0, 0, 128, 64); g.fillStyle = '#1b1b1f';
  for (let i = 0; i < 9; i++) { g.beginPath(); g.arc((i * 37) % 128, 10 + (i * 23) % 50, 7, 0, 7); g.fill(); }
  const m = new THREE.Mesh(new THREE.SphereGeometry(0.11, 20, 14), new THREE.MeshStandardMaterial({ map: canvasTex(c), roughness: 0.4 }));
  m.castShadow = true; scene.add(m); return m;
}
