// 外部で作った選手モデル（GLB）を読み込んで、今の選手（makePlayer）と同じように使えるようにする
// 規格は model-spec/SPEC.md（骨17本・回転0の立ち姿・正面は -Z・テクスチャの割り付けは kit.js と同じ）
// このファイルは必要になったときだけ読み込む（import()）。最初の起動を重くしないため
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { clone as cloneSkinned } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { kitTexture, roughnessTexture, strandAlpha } from './kit.js';
import { Anim } from './anim.js';
import { blobShadow } from './player.js';

export async function loadPlayerModel(src) {
  const loader = new GLTFLoader();
  return src instanceof ArrayBuffer ? loader.parseAsync(src, '') : loader.loadAsync(src);
}

const normals = new WeakMap();
function normalTexture(img) {
  if (img.isTexture) return img;
  let t = normals.get(img);
  if (!t) { t = new THREE.Texture(img); t.flipY = false; t.colorSpace = THREE.NoColorSpace; t.needsUpdate = true; normals.set(img, t); }
  return t;
}

// gltf: loadPlayerModel の結果。o: makePlayer と同じ（ユニフォームの色、num、name、skin、hair、hairStyle、height、build、res）
// ＋外で作った画像：face, headDetail, beard, scalp, hairStrands, eyes（kit.js）、normalMap。player_hi.glb（アップ用）も同じ関数で読む
export function playerFromGLTF(gltf, o) {
  const scene = cloneSkinned(gltf.scene);
  const root = new THREE.Group();
  const tex = kitTexture(o, o.res || 512); tex.flipY = false;    // glTF の UV は画像の左上が原点
  // 光り方：部位ごとの粗さ（肌・髪・布）と、映り込み（o.envMap か scene.environment があるとき）。法線マップ（o.normalMap：画像）は全選手で共有できる
  const mat = new THREE.MeshStandardMaterial({ map: tex, metalness: 0, roughness: o.flatLook ? 0.82 : 1, envMapIntensity: o.envIntensity ?? 0.45 });
  if (o.envMap) mat.envMap = o.envMap;
  if (!o.flatLook) mat.roughnessMap = roughnessTexture({ flipY: false, gk: !!o.gk, longSleeve: !!o.longSleeve });
  if (o.normalMap) {
    const k = o.normalScale ?? 1;
    // glTF の UV は v が画像の下向き、法線マップは OpenGL 形式（緑＝画像の上）なので、縦の向きを反転して読む（--flipy の撮り比べで確認）
    mat.normalMap = normalTexture(o.normalMap); mat.normalScale.set(k, o.normalFlipY === false ? k : -k);
  }
  const want = { short: 'hair_short', volume: 'hair_volume', curly: 'hair_curly', long: 'hair_long', mohawk: 'hair_mohawk', buzz: null }[o.hairStyle || 'short'];
  // 髪：毛流れの画像（o.hairStrands）があれば、透けるところを切り抜き、裏からも見えるように（髪の束は板なので）
  const hairMat = o.hairStrands ? mat.clone() : mat;
  if (o.hairStrands) { hairMat.alphaMap = strandAlpha(o.hairStrands, { flipY: false }); hairMat.alphaTest = 0.5; hairMat.side = THREE.DoubleSide; }
  let bones = null, body = null;
  const has = { lod: false }; scene.traverse((m) => { if (m.isSkinnedMesh && (m.name || m.parent?.name) === 'body_lod1') has.lod = true; });   // o.lod：遠くの選手用の軽い体（あれば）
  scene.traverse((m) => {
    if (!m.isSkinnedMesh) return;
    const name = m.name || m.parent?.name || '';
    m.material = name.startsWith('hair_') ? hairMat : mat; m.castShadow = true; m.frustumCulled = false;
    if (m.geometry.attributes.color) mat.vertexColors = hairMat.vertexColors = true;      // 頂点カラーの陰（あれば）
    if (name.startsWith('hair_')) m.visible = name === want;
    else if (name === 'gloves') m.visible = !!o.gk;
    else if (name === 'body_lod1') { m.visible = !!o.lod && has.lod; if (m.visible) body = m; }
    else if (name === 'eyes') m.visible = !(o.lod && has.lod);
    else if (name === 'body') { m.visible = !(o.lod && has.lod); if (m.visible) body = m; }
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
