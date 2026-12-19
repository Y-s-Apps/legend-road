// 動きの確認用の場面（開発用。画面からは開けない。tests/anim.py が window.__LR.lab() で使う）
import * as THREE from 'three';
import { appSize } from '../viewport.js';
import { makePlayer, KITS } from './player.js';
import { canvas2d, canvasTex } from './util.js';
import { portraitLight } from './stadium.js';
const aspect = () => { const { w, h } = appSize(); return w / h; };

export function labScene() {
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x1a2738);
  const c = canvas2d(512, 512), g = c.getContext('2d'); g.fillStyle = '#2f8a45'; g.fillRect(0, 0, 512, 512);
  g.strokeStyle = 'rgba(255,255,255,0.22)'; g.lineWidth = 3; g.strokeRect(0, 0, 512, 512);
  const tex = canvasTex(c, true); tex.repeat.set(40, 40);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(40, 40).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.95 }));
  ground.receiveShadow = true; scene.add(ground);
  scene.add(new THREE.HemisphereLight(0xcfe0ff, 0x24402c, 1.25));
  const sun = new THREE.DirectionalLight(0xffffff, 2.1); sun.position.set(-5.6, 14, 6.8); sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3, near: 1, far: 40 }); sun.shadow.bias = -0.0005;
  scene.add(sun, sun.target);
  const fill = new THREE.DirectionalLight(0xdfe8ff, 0.7); fill.position.set(40, 50, -30); scene.add(fill);
  // アップ用の光（顔の凹凸を見るため）：斜め上前の主光、後ろからのふちの光。ふだんは消しておく
  const key = new THREE.DirectionalLight(0xfff1e2, 0), rim = new THREE.DirectionalLight(0xcfe0ff, 0);
  key.position.set(-3, 4.5, -5); rim.position.set(4, 3, 6); scene.add(key, rim);
  const portrait = portraitLight(scene);    // 選手作成の画面と同じ、顔を前から照らす光（look({ create: true })）
  const camera = new THREE.PerspectiveCamera(30, aspect(), 0.2, 100);
  let p = null, speed = 0, envTex = null, moving = false;
  const api = {
    scene, camera,
    // 見え方の切り替え：env＝映り込み（部屋の光）、closeup＝アップ用の光、create＝選手作成の画面の光（スタジアムの光＋顔を前から照らす光）
    async look({ env = false, closeup = false, create = false } = {}) {
      portrait(create, 0, 0);
      if (env && !envTex) {
        const { RoomEnvironment } = await import('three/examples/jsm/environments/RoomEnvironment.js');
        const pm = new THREE.PMREMGenerator(window.__LR.stage.renderer); envTex = pm.fromScene(new RoomEnvironment(), 0.04).texture; pm.dispose();
      }
      api.env = env ? envTex : null;      // 映り込みは選手だけに（地面まで明るくしない）
      key.intensity = closeup ? 2.2 : 0; rim.intensity = closeup ? 1.4 : 0; sun.intensity = closeup ? 0.9 : 2.1;
    },
    spawn(o = {}) { if (p) scene.remove(p); p = makePlayer({ ...KITS[o.kit || 'white'], num: 30, name: 'YUTY', skin: '#d9a77f', hair: '#1c1612', boots: '#f2f2f2', res: 1024, ...o }); scene.add(p); api.player = p; return p; },
    // 視点：side（右から）, back, front, q（斜め後ろ）, qf（斜め前）。d＝距離、h＝注視点の高さ、ox＝注視点を横へずらす（手などを見るとき）
    view(name = 'side', d = 6.2, h = 0.95, fov = 30, ox = 0) {
      const px = (p ? p.position.x : 0) + ox, pz = p ? p.position.z : 0;   // 選手のいるところを写す（move で進んだあとでも）
      camera.fov = fov;
      if (name === 'game') {   // 試合のカメラ：選手の後ろ6.5m・高さ3.4m・縦の視野角70°
        camera.fov = 70; camera.position.set(px + 0.35, 3.4, pz + 6.5); camera.lookAt(px, 1.7, pz - 26);
        camera.aspect = aspect(); camera.updateProjectionMatrix(); return;
      }
      const a = { side: [1, 0], back: [0, 1], front: [0, -1], q: [0.55, 0.84], qf: [0.6, -0.8], qfl: [-0.6, -0.8], left: [-1, 0], qb: [-0.6, 0.8] }[name];
      camera.position.set(px + a[0] * d, h + d * 0.08, pz + a[1] * d); camera.lookAt(px, h, pz);
      camera.aspect = aspect(); camera.updateProjectionMatrix();
    },
    // public/motions の動きを先に読む（モーションキャプチャの走り run_jog・蹴る shot_r など。読むまでは手で作る動き）
    async motions(ids) { const { preloadMotions } = await import('./anim.js'); return preloadMotions(ids); },
    // 画像を読む（顔の画像を o.face などに渡すため）
    img(url) { return new Promise((ok, ng) => { const i = new Image(); i.onload = () => ok(i); i.onerror = ng; i.src = url; }); },
    // 外部で作った GLB を読んで出す（src は URL か ArrayBuffer）
    async spawnGLB(src, o = {}) {
      const { loadPlayerModel, playerFromGLTF } = await import('./gltfPlayer.js');
      const gltf = await loadPlayerModel(src);
      if (p) scene.remove(p);
      p = playerFromGLTF(gltf, { ...KITS[o.kit || 'white'], num: 30, name: 'YUTY', skin: '#d9a77f', hair: '#1c1612', boots: '#f2f2f2', res: 1024, envMap: api.env, ...o });
      scene.add(p); api.player = p; return p;
    },
    // ゲームと同じ読みこみ（models.js）で選手を出す。髪型・髪色・顔を見比べるため。o は spawnPlayer と同じ
    async spawnModel(o = {}, detail = 'game') {
      const { loadModels, spawnPlayer } = await import('./models.js'); await loadModels();
      if (p) scene.remove(p);
      p = spawnPlayer({ ...KITS[o.kit || 'white'], num: 30, name: 'YUTY', skin: '#d9a77f', hair: '#17130f', boots: '#f2f2f2', res: 1024, envMap: api.env, ...o }, detail);
      scene.add(p); api.player = p; return p;
    },
    speed(v) { speed = v; },
    // move(true)：選手を前（−z）へ進め、カメラもついていく。蹴るときに足が地面をすべらないかを、地面の線と見比べるため
    move(on = true) { moving = on; },
    update(dt) {
      const a = p.userData.anim;
      if (!moving) { a.update(dt, speed); return; }
      const x0 = p.position.x, z0 = p.position.z;
      p.position.z -= speed * dt; a.update(dt, speed); p.position.sub(a.slide);
      camera.position.x += p.position.x - x0; camera.position.z += p.position.z - z0;
    },
  };
  api.spawn(); api.view();
  return api;
}
