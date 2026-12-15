import * as THREE from 'three';
import { makeBones } from '../../src/three/body.js';
import { Anim, stride } from '../../src/three/anim.js';
const sp = +process.argv[2] || 6.2;
const root = new THREE.Group(); const { by } = makeBones(); root.add(by.hips);
const A = new Anim(root, by); A.phase = 0;
for (let i = 0; i < 200; i++) A.update(1/60, sp);
const per = stride(sp) / sp; const v = new THREE.Vector3();
for (let i = 0; i < 8; i++) {
  root.updateMatrixWorld(true);
  const f = (n) => { by[n].getWorldPosition(v); return `${(-v.z).toFixed(2)},${v.y.toFixed(2)}`; };
  const ph = ((A.phase % (2*Math.PI)) / Math.PI).toFixed(2);
  console.log(`ph=${ph}π hipsY=${by.hips.position.y.toFixed(2)} L: thigh=${by.legL.rotation.x.toFixed(2)} knee=${(-by.shinL.rotation.x).toFixed(2)} kneeP(${f('shinL')}) ankle(${f('footL')}) | R: thigh=${by.legR.rotation.x.toFixed(2)} knee=${(-by.shinR.rotation.x).toFixed(2)} ankle(${f('footR')})`);
  for (let k = 0; k < 6; k++) A.update(per / 48, sp);
}
