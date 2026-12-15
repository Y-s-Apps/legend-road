// 外部で作った選手モデル（GLB）を読み込んで、今の選手（makePlayer）と同じように使えるようにする
// 規格は model-spec/SPEC.md（骨17本・回転0の立ち姿・正面は -Z・テクスチャの割り付けは kit.js と同じ）
// このファイルは必要になったときだけ読み込む（import()）。最初の起動を重くしないため
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { clone as cloneSkinned } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { kitTexture } from './kit.js';
import { Anim } from './anim.js';
import { blobShadow } from './player.js';

export async function loadPlayerModel(src) {
  const loader = new GLTFLoader();
  return src instanceof ArrayBuffer ? loader.parseAsync(src, '') : loader.loadAsync(src);
}

// gltf: loadPlayerModel の結果。o: makePlayer と同じ（ユニフォームの色、num、name、skin、hair、hairStyle、height、build、res）
export function playerFromGLTF(gltf, o) {
  const scene = cloneSkinned(gltf.scene);
  const root = new THREE.Group();
  const tex = kitTexture(o, o.res || 512); tex.flipY = false;    // glTF の UV は画像の左上が原点
  const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.82, metalness: 0 });
  const want = { short: 'hair_short', volume: 'hair_volume', curly: 'hair_curly', long: 'hair_long', mohawk: 'hair_mohawk', buzz: null }[o.hairStyle || 'short'];
  let bones = null, body = null;
  scene.traverse((m) => {
    if (!m.isSkinnedMesh) return;
    const name = m.name || m.parent?.name || '';
    m.material = mat; m.castShadow = true; m.frustumCulled = false;
    if (m.geometry.attributes.color) mat.vertexColors = true;      // 頂点カラーの陰（あれば）
    if (name.startsWith('hair_')) m.visible = name === want;
    else if (name === 'gloves') m.visible = !!o.gk;
    else if (name === 'body_lod1') m.visible = false;
    else if (name === 'body') body = m;
    bones ??= Object.fromEntries(m.skeleton.bones.map((b) => [b.name, b]));
  });
  if (!body || !bones) throw new Error('選手モデルに body がない');
  const h = (o.height || 1.8) / 1.8, w = h * (o.build || 1);
  scene.scale.set(w, h, w);
  root.add(scene, blobShadow());
  root.position.set(o.x || 0, 0, o.z || 0);
  const anim = new Anim(root, bones);
  root.userData = { anim, bones, mesh: body };
  anim.update(0, 0);
  return root;
}
