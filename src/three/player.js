// 人型の選手（試作版）。体つきと走る・蹴る動きはフェーズ2後半で作り直す
import * as THREE from 'three';
import { canvas2d, canvasTex } from './util.js';

const mat = (c, r = 0.75) => new THREE.MeshStandardMaterial({ color: c, roughness: r });

function numberTex(ink, num, name) {
  const c = canvas2d(256, 256), g = c.getContext('2d');
  g.fillStyle = ink; g.textAlign = 'center';
  if (name) { g.font = 'bold 34px sans-serif'; g.fillText(name, 128, 52); }
  g.font = 'bold 150px sans-serif'; g.textBaseline = 'middle'; g.fillText(String(num), 128, name ? 160 : 140);
  return canvasTex(c);
}

export function makePlayer(o) {
  const root = new THREE.Group(), J = {};
  const kit = mat(o.kit), trim = mat(o.trim), shorts = mat(o.shorts), sock = mat(o.socks);
  const skin = mat(o.skin || '#d9a77f', 0.6), boot = mat(o.boots || '#e9e9e9', 0.4), hair = mat(o.hair || '#1c1612', 0.9);
  const add = (parent, geo, m, x = 0, y = 0, z = 0) => { const mesh = new THREE.Mesh(geo, m); mesh.position.set(x, y, z); mesh.castShadow = true; parent.add(mesh); return mesh; };
  const pelvis = J.pelvis = new THREE.Group(); pelvis.position.y = 0.93; root.add(pelvis);
  add(pelvis, new THREE.CylinderGeometry(0.175, 0.19, 0.24, 16), shorts, 0, -0.03, 0).scale.z = 0.72;
  const chest = J.chest = new THREE.Group(); chest.position.y = 0.08; pelvis.add(chest);
  add(chest, new THREE.CylinderGeometry(0.215, 0.168, 0.5, 18), kit, 0, 0.26, 0).scale.z = 0.6;
  add(chest, new THREE.SphereGeometry(0.215, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), kit, 0, 0.51, 0).scale.set(1, 0.32, 0.6);
  const numMat = (n, nm) => new THREE.MeshStandardMaterial({ map: numberTex(o.ink, n, nm), roughness: 0.75, transparent: true, alphaTest: 0.3 });
  const back = add(chest, new THREE.PlaneGeometry(0.3, 0.3), numMat(o.num, o.name), 0, 0.3, 0.131); back.castShadow = false;
  const front = add(chest, new THREE.PlaneGeometry(0.11, 0.11), numMat(o.num), 0.07, 0.4, -0.128); front.rotation.y = Math.PI; front.castShadow = false;
  add(chest, new THREE.CylinderGeometry(0.052, 0.058, 0.09, 10), skin, 0, 0.6, 0);
  const head = J.head = new THREE.Group(); head.position.y = 0.745; chest.add(head);
  add(head, new THREE.SphereGeometry(0.108, 18, 14), skin).scale.set(0.95, 1.14, 1.02);
  add(head, new THREE.SphereGeometry(0.114, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.56), hair, 0, 0.012, 0.012).scale.set(0.97, 1.13, 1.04);
  for (const s of [-1, 1]) {
    const L = s < 0;
    const sh = J[L ? 'shL' : 'shR'] = new THREE.Group(); sh.position.set(s * 0.235, 0.5, 0); chest.add(sh);
    add(sh, new THREE.SphereGeometry(0.078, 12, 10), trim);
    add(sh, new THREE.CylinderGeometry(0.066, 0.06, 0.17, 12), trim, 0, -0.09, 0);
    add(sh, new THREE.CapsuleGeometry(0.043, 0.2, 4, 10), skin, 0, -0.16, 0);
    const el = J[L ? 'elL' : 'elR'] = new THREE.Group(); el.position.y = -0.29; sh.add(el);
    add(el, new THREE.CapsuleGeometry(0.038, 0.2, 4, 10), skin, 0, -0.12, 0);
    add(el, new THREE.SphereGeometry(0.045, 10, 8), o.gk ? mat('#f2f2f2') : skin, 0, -0.27, 0);
    const hip = J[L ? 'hipL' : 'hipR'] = new THREE.Group(); hip.position.set(s * 0.095, -0.1, 0); pelvis.add(hip);
    add(hip, new THREE.CylinderGeometry(0.098, 0.092, 0.22, 12), shorts, 0, -0.09, 0);
    add(hip, new THREE.CapsuleGeometry(0.072, 0.3, 4, 12), skin, 0, -0.22, 0);
    const kn = J[L ? 'knL' : 'knR'] = new THREE.Group(); kn.position.y = -0.44; hip.add(kn);
    add(kn, new THREE.CapsuleGeometry(0.056, 0.3, 4, 12), sock, 0, -0.2, 0);
    J[L ? 'ftL' : 'ftR'] = add(kn, new THREE.BoxGeometry(0.095, 0.075, 0.26), boot, 0, -0.42, -0.06);
  }
  root.userData.J = J;
  root.position.set(o.x || 0, 0, o.z || 0);
  return root;
}

const box = new THREE.Box3();
// 足が地面に着くように高さを合わせる
function plant(p) {
  const J = p.userData.J; p.position.y = 0; p.updateMatrixWorld(true);
  let lo = 9; for (const f of [J.ftL, J.ftR]) { box.setFromObject(f); lo = Math.min(lo, box.min.y); }
  p.position.y = -lo + 0.01;
}

export function pose(p, kind, ph = 0) {
  const J = p.userData.J, s = Math.sin(ph);
  J.pelvis.position.y = 0.93; J.pelvis.rotation.set(0, 0, 0); J.chest.rotation.set(0, 0, 0); J.head.rotation.set(0, 0, 0);
  const leg = (h, k, v) => { h.rotation.set(v > 0 ? 0.95 * v : 0.7 * v, 0, 0); k.rotation.x = v > 0 ? -0.35 - 0.3 * v : -0.5 - 1.25 * -v; };
  if (kind === 'run') {
    leg(J.hipL, J.knL, s); leg(J.hipR, J.knR, -s); J.pelvis.rotation.x = -0.2;
    J.shL.rotation.set(-0.95 * s, 0, -0.12); J.shR.rotation.set(0.95 * s, 0, 0.12); J.elL.rotation.x = J.elR.rotation.x = 1.45;
    J.head.rotation.x = 0.12; J.chest.rotation.y = 0.18 * s;
  } else if (kind === 'jockey') {
    J.pelvis.rotation.x = -0.28; J.pelvis.position.y = 0.8;
    J.hipL.rotation.set(0.75, 0, -0.32); J.hipR.rotation.set(0.5, 0, 0.3); J.knL.rotation.x = -1.0; J.knR.rotation.x = -0.75;
    J.shL.rotation.set(0.2, 0, -0.75); J.shR.rotation.set(0.35, 0, 0.7); J.elL.rotation.x = J.elR.rotation.x = 0.7; J.head.rotation.x = 0.2;
  } else if (kind === 'gk') {
    J.pelvis.rotation.x = -0.2; J.pelvis.position.y = 0.84; J.hipL.rotation.set(0.55, 0, -0.38); J.hipR.rotation.set(0.55, 0, 0.38);
    J.knL.rotation.x = J.knR.rotation.x = -0.8; J.shL.rotation.set(0.5, 0, -0.9); J.shR.rotation.set(0.5, 0, 0.9); J.elL.rotation.x = J.elR.rotation.x = 0.9;
  } else { // 立ち（ph で呼吸のゆれ）
    J.hipL.rotation.set(0.08, 0, -0.06); J.hipR.rotation.set(-0.06, 0, 0.06); J.knL.rotation.x = -0.1; J.knR.rotation.x = 0;
    J.shL.rotation.set(0.1, 0, -0.1 - 0.02 * s); J.shR.rotation.set(-0.08, 0, 0.1 + 0.02 * s); J.elL.rotation.x = J.elR.rotation.x = 0.25;
    J.chest.rotation.x = 0.015 * s; J.head.rotation.y = 0.12 * Math.sin(ph * 0.37);
  }
  plant(p);
}

export const KITS = {
  white: { kit: '#f4f6fa', trim: '#8f0f24', shorts: '#f4f6fa', socks: '#8f0f24', ink: '#8f0f24' },
  red: { kit: '#d0111f', trim: '#1a1a1e', shorts: '#f4f4f4', socks: '#1a1a1e', ink: '#ffffff' },
  keeper: { kit: '#e3c21a', trim: '#1a1a1e', shorts: '#1a1a1e', socks: '#e3c21a', ink: '#1a1a1e', gk: 1 },
};
