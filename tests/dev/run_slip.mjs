// 開発用：走りの足のすべりを数字で（手で作る走りと、CMU のジョグを重ねた走り）：node tests/dev/run_slip.mjs [速さ ...]
// 骨は public/models/player.glb（試合の選手と同じ）。地面に着いている足（足の裏のいちばん低い点が 5mm 未満）の、その点の水平の速さ ÷ 走る速さ。
// med＝その中央値（0 がすべらない）、drag＝走る速さの半分より速く動いたコマの割合、wc＝CMU の重み、hips＝腰の高さ（m）
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
globalThis.fetch = async (url) => { const p = path.join(ROOT, 'public', String(url).replace(/^.*?\/?motions\//, 'motions/')); return { ok: true, json: async () => JSON.parse(fs.readFileSync(p)) }; };
const THREE = await import(path.join(ROOT, 'node_modules/three/build/three.module.js'));
const { Anim, stride, RUN_MO } = await import(path.join(ROOT, 'src/three/anim.js'));
const { loadClip } = await import(path.join(ROOT, 'src/three/clip.js'));
await loadClip(RUN_MO.id);
// GLB の JSON から 17 本の骨（名前・位置・子）を読む
const glb = fs.readFileSync(path.join(ROOT, 'public/models/player.glb'));
const json = JSON.parse(glb.subarray(20, 20 + glb.readUInt32LE(12)).toString());
const BONES = ['hips', 'spine', 'chest', 'neck', 'head', 'armL', 'foreL', 'handL', 'armR', 'foreR', 'handR', 'legL', 'shinL', 'footL', 'legR', 'shinR', 'footR'];
const nodes = json.nodes, idx = Object.fromEntries(nodes.map((n, i) => [n.name, i]));
function rig() {
  const by = {};
  for (const n of BONES) { const b = new THREE.Bone(); b.name = n; b.position.fromArray(nodes[idx[n]].translation || [0, 0, 0]); by[n] = b; }
  for (const n of BONES) for (const c of nodes[idx[n]].children || []) if (by[nodes[c].name]) by[n].add(by[nodes[c].name]);
  const root = new THREE.Group(); root.add(by.hips); root.userData.bones = by; return { root, by };
}
const SOLE = [[0, -0.08, 0.066], [0, -0.08, -0.11], [0, -0.058, -0.196]].map((a) => new THREE.Vector3(...a));
const v = new THREE.Vector3();
function run(sp, on) {
  const { root, by } = rig(), A = new Anim(root, by); A.runMo = on;
  const dt = 1 / 120; let z = 0;
  for (let i = 0; i < 240; i++) A.update(dt, sp);
  const sl = [], prev = {}, hy = []; let pen = 0;
  for (let i = 0; i < Math.round((stride(sp) / sp) * 3 / dt); i++) {
    A.update(dt, sp); z -= sp * dt; root.position.z = z; root.updateMatrixWorld(true);
    for (const s of ['L', 'R']) {
      const pts = SOLE.map((p) => v.copy(p).applyMatrix4(by['foot' + s].matrixWorld).clone()), lo = Math.min(...pts.map((p) => p.y)); pen = Math.min(pen, lo);
      const k = pts.reduce((a, p, j) => (p.y < pts[a].y ? j : a), 0), P = pts[k];
      if (lo < 0.005 && prev[s] && prev[s].k === k) sl.push(Math.hypot(P.x - prev[s].x, P.z - prev[s].z) / dt / sp);
      prev[s] = { x: P.x, z: P.z, k };
    }
    hy.push(by.hips.position.y);
  }
  sl.sort((a, b) => a - b);
  return { med: +(sl[sl.length >> 1] ?? 0).toFixed(2), drag: +(sl.filter((x) => x > 0.5).length / Math.max(1, sl.length)).toFixed(2), wc: +A.wc.toFixed(2), hips: `${Math.min(...hy).toFixed(3)}〜${Math.max(...hy).toFixed(3)}`, pen: +pen.toFixed(3) };
}
const speeds = process.argv.slice(2).map(Number).filter((x) => x > 0);
for (const sp of speeds.length ? speeds : [1.6, 2.4, 3.2, 4.2, 4.8, 6.0]) {
  console.log(`${sp} m/s  手で作る ${JSON.stringify(run(sp, false))}\n          CMU     ${JSON.stringify(run(sp, true))}`);
}
