// 外部で作った選手モデル（GLB）を読み込んで、今の選手（makePlayer）と同じように使えるようにする
// 規格は model-spec/SPEC.md（骨17本・回転0の立ち姿・正面は -Z・テクスチャの割り付けは kit.js と同じ）
// このファイルは必要になったときだけ読み込む（import()）。最初の起動を重くしないため
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { clone as cloneSkinned } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { kitTexture, roughnessTexture, mix } from './kit.js';
import { canvas2d } from './util.js';
import { Anim } from './anim.js';
import { blobShadow } from './player.js';
import { faceMix } from './looks.js';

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

// 髪の毛流れの画像（グレー＝髪の色に掛ける明るさ、透明＝毛のすき間）を、髪の材質の色の画像として使う。全選手で共有。
// 縮小版（ミップマップ）では透明度が薄まって毛先が消えたり点々に見えたりしないよう、段階ごとに濃さを少し補う
const strandTex = new WeakMap();
function strandTexture(img) {
  let t = strandTex.get(img);
  if (!t) {
    const mips = [];
    let w = img.width || 1024, h = img.height || 1024, prev = img, lv = 0;
    while (w >= 1 && h >= 1) {
      const c = canvas2d(w, h), g = c.getContext('2d');
      g.drawImage(prev, 0, 0, w, h);
      if (lv > 0) {
        const d = g.getImageData(0, 0, w, h), a = d.data, boost = 1 + 0.11 * Math.min(lv, 4);
        for (let i = 3; i < a.length; i += 4) if (a[i] > 6) a[i] = Math.min(255, (a[i] * boost + 0.5) | 0);
        g.putImageData(d, 0, 0);
      }
      mips.push(c); prev = c; lv++;
      if (w === 1 && h === 1) break;
      w = Math.max(1, w >> 1); h = Math.max(1, h >> 1);
    }
    t = new THREE.Texture(mips[0]); t.mipmaps = mips; t.generateMipmaps = false;
    t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter;
    t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.repeat.set(4, 4); t.offset.set(-2, -2);
    t.anisotropy = 4; t.needsUpdate = true; strandTex.set(img, t);
  }
  return t;
}

// まゆの色：髪の色より少し暗く、金髪・アッシュでも肌に埋もれて消えない濃さにする
function browColor(hair = '#1c1612') {
  const c = hair && hair[0] === '#' ? hair : '#1c1612';
  const n = parseInt(c.slice(1), 16), L = ((n >> 16) & 255) * 0.3 + ((n >> 8) & 255) * 0.59 + (n & 255) * 0.11;
  return mix(c, '#17110c', Math.min(0.62, 0.28 + Math.max(0, L - 55) * 0.0028));
}

// 顔のパターン：GLB のモーフ（face_b など）を、形に焼きこんだジオメトリにする（描くときにモーフの計算をしない）。同じ顔の選手は同じジオメトリを使う。
// face：looks.js の faceMix の戻り値（{} ＝素体のまま、{ b: 1 }、{ b: 1, eu: 1 } のように顔のパターンと顔立ちをまぜる）。'b' のような文字なら1つの顔
const baked = new WeakMap();
function faceGeometry(mesh, face) {
  const g = mesh.geometry, mp = g.morphAttributes.position;
  if (!mp) return g;
  const mix = !face || face === 'a' ? {} : typeof face === 'string' ? { [face]: 1 } : face;
  const key = Object.keys(mix).sort().map((k) => k + ':' + mix[k]).join(',');
  let by = baked.get(g); if (!by) baked.set(g, (by = new Map()));
  if (by.has(key)) return by.get(key);
  const out = g.clone(), pos = out.attributes.position, nor = out.attributes.normal, dict = mesh.morphTargetDictionary || {};
  for (const k in mix) {
    const i = dict['face_' + k]; if (i == null) continue;
    const dp = mp[i].array, dn = g.morphAttributes.normal?.[i]?.array, w = mix[k];
    for (let j = 0; j < dp.length; j++) { pos.array[j] += dp[j] * w; if (dn) nor.array[j] += dn[j] * w; }
  }
  for (let j = 0; j < nor.count; j++) { const x = nor.getX(j), y = nor.getY(j), z = nor.getZ(j), l = Math.hypot(x, y, z) || 1; nor.setXYZ(j, x / l, y / l, z / l); }
  out.morphAttributes = {}; out.morphTargetsRelative = false;
  by.set(key, out); return out;
}

// 肌のシェーダー（2026-12-18、ゆうてぃー「マネキンのようにのっぺり」「影が黒く濁る」）：粗さの画像の赤＝肌の印（kit.js の roughnessTexture）のところだけ、
//   ・光の当たらない側へ、赤い光ほど深く回りこませる（wrap lighting。皮膚の中を光が通る感じ＝疑似 SSS）。影のふちが赤茶になる
//   ・まわりの光（空の青・芝の緑の照り返し）は、明るさはそのまま暖かい色に寄せる（影が灰色・緑に濁らない）
//   ・頂点の陰（くぼみ）は、赤を残して青を多く落とす（黒ではなく赤茶の陰に）
// 2026-12-18（ゆうてぃー「サカつくのような、さわやかでクリーンなセミリアルに」「肌の細かい影や暗い AO を弱めて、ソフトトゥーン寄りの滑らかな陰影＋控えめなリムライト」）：
//   ・直接の光は、明るい側を少し早く明るくする（やわらかい段のついた陰＝トゥーン寄り）。影の底（まわりの光）を 22% 持ち上げる
//   ・頂点の陰は、浅いくぼみ（ほお・口のまわり）だけ半分ほど消す。深い所（口の合わせ目・鼻の穴）はそのまま（口が開いて見えないように）
//   ・ふちにうすい光（リムライト）。肌の色を少し混ぜた暖かい光
const SKIN_PARS = THREE.ShaderChunk.lights_physical_pars_fragment
  .replace('reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );',
    `vec3 lrW = lrSkin * vec3( 0.24, 0.12, 0.08 );       // 2026-12-18：0.32・0.13・0.07 → 影の側のほおが赤茶のまだらに見えたので弱く
	vec3 lrNL = clamp( ( vec3( dot( geometryNormal, directLight.direction ) ) + lrW ) / ( 1.0 + lrW ), 0.0, 1.0 );
	lrNL = mix( lrNL, smoothstep( vec3( 0.0 ), vec3( 0.55 ), lrNL ), 0.45 * lrSkin );
	reflectedLight.directDiffuse += lrNL * directLight.color * BRDF_Lambert( material.diffuseColor );`)
  .replace('reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );',
    `vec3 lrI = mix( irradiance, vec3( dot( irradiance, vec3( 0.2126, 0.7152, 0.0722 ) ) ) * vec3( 1.07, 0.98, 0.91 ), 0.55 * lrSkin ) * ( 1.0 + 0.22 * lrSkin );
	reflectedLight.indirectDiffuse += lrI * BRDF_Lambert( material.diffuseColor );`);
// hair：地肌に塗った髪の色（kit.js の o.scalp・o.hairline）。そこにはふちの光（リムライト）をのせない（2026-12-18、ゆうてぃー「おでこと髪の境目に黒いライン」：
//   生え際の上の地肌の髪が、足し算のリムライトで灰色の帯に光っていた）。
//   はじめは肌の光り方ごと外したが、ひたいより暗くなり黒い帯に見えたので、まわりの光・回りこみ・陰の持ち上げはひたいと同じにした
//   髪の量は、肌の色と髪の色のあいだのどこにあるかで見る（生え際の塗りは下へいくほどまばらで、肌とまざるため）
function skinShader(mat, hair, skin) {
  const v3 = (h) => { const c = new THREE.Color(h); return new THREE.Vector3(c.r ** (1 / 2.2), c.g ** (1 / 2.2), c.b ** (1 / 2.2)); };
  const lrHair = { value: v3(hair || '#000000') }, lrSkinC = { value: v3(skin || '#e2ad82') };
  mat.customProgramCacheKey = () => 'lr-skin';
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.lrHair = lrHair; sh.uniforms.lrSkinC = lrSkinC;
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nfloat lrSkin = 0.0, lrNotHair = 1.0;\nuniform vec3 lrHair, lrSkinC;')
      .replace('#include <lights_physical_pars_fragment>', SKIN_PARS)
      .replace('#include <map_fragment>', `#include <map_fragment>
#ifdef USE_ROUGHNESSMAP
	lrSkin = texture2D( roughnessMap, vRoughnessMapUv ).r;
#endif
#ifdef USE_MAP
	{ vec3 lrC = pow( max( sampledDiffuseColor.rgb, vec3( 0.0 ) ), vec3( 1.0 / 2.2 ) ), lrD = lrHair - lrSkinC; float lrL = dot( lrD, lrD );
	  float lrF = lrL > 0.02 ? clamp( dot( lrC - lrSkinC, lrD ) / lrL, 0.0, 1.0 ) * smoothstep( 0.2, 0.1, distance( lrC, lrSkinC + lrD * clamp( dot( lrC - lrSkinC, lrD ) / lrL, 0.0, 1.0 ) ) ) : 0.0;
	  lrNotHair = 1.0 - smoothstep( 0.25, 0.75, lrF ); }
#endif`)
      // 目の光（2026-12-18）：粗さの画像の青＝目の光の点。光の当たり方によらず白く光らせる（まぶたの影の中でも見える）
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
#ifdef USE_ROUGHNESSMAP
	totalEmissiveRadiance += vec3( 0.9 ) * smoothstep( 0.35, 0.9, texture2D( roughnessMap, vRoughnessMapUv ).b );
#endif
	float lrRim = pow( 1.0 - clamp( dot( normal, normalize( vViewPosition ) ), 0.0, 1.0 ), 3.0 );
	totalEmissiveRadiance += lrSkin * lrNotHair * lrRim * 0.28 * mix( vec3( 1.0, 0.94, 0.88 ), diffuseColor.rgb, 0.5 );`)
      .replace('#include <color_fragment>', `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	vec3 lrAO = pow( max( vColor.rgb, vec3( 1e-4 ) ), vec3( 0.86, 1.0, 1.12 ) );
	lrAO = mix( lrAO, vec3( 1.0 ), 0.55 * smoothstep( 0.35, 0.85, vColor.g ) );
	diffuseColor.rgb *= mix( vColor.rgb, lrAO, lrSkin );
#endif
#if defined( USE_COLOR_ALPHA )
	diffuseColor.a *= vColor.a;
#endif`);
  };
}

// gltf: loadPlayerModel の結果。o: makePlayer と同じ（ユニフォームの色、num、name、skin、hair、hairStyle、height、build、res）
// ＋ faceShape（顔のパターン）、画像：face, headDetail, brows, beard, scalp, eyes（kit.js）、hairStrands（毛流れ）、normalMap。player_hi.glb（アップ用）も同じ関数で読む
export function playerFromGLTF(gltf, o) {
  const scene = cloneSkinned(gltf.scene);
  const root = new THREE.Group();
  const tex = kitTexture({ browColor: browColor(o.hair), ...o, hairStrands: null }, o.res || 512); tex.flipY = false;    // glTF の UV は画像の左上が原点
  // 光り方：部位ごとの粗さ（肌・髪・布）と、映り込み（o.envMap か scene.environment があるとき）。法線マップ（o.normalMap：画像）は全選手で共有できる
  const mat = new THREE.MeshStandardMaterial({ map: tex, metalness: 0, roughness: o.flatLook ? 0.82 : 1, envMapIntensity: o.envIntensity ?? 0.45 });
  if (o.envMap) mat.envMap = o.envMap;
  if (!o.flatLook) { mat.roughnessMap = roughnessTexture({ flipY: false, gk: !!o.gk, longSleeve: !!o.longSleeve, face: o.faceRough || null }); skinShader(mat, o.hair, o.skin); }
  if (o.normalMap) {
    const k = o.normalScale ?? 1;
    // glTF の UV は v が画像の下向き、法線マップは OpenGL 形式（緑＝画像の上）なので、縦の向きを反転して読む（--flipy の撮り比べで確認）
    mat.normalMap = normalTexture(o.normalMap); mat.normalScale.set(k, o.normalFlipY === false ? k : -k);
  }
  const want = o.hairStyle === 'buzz' ? null : 'hair_' + (o.hairStyle || 'short');
  // 髪：毛流れの画像（o.hairStrands）があれば、髪だけ別の材質にする。alphaToCoverage でふちの階段をやわらげ、遠く用（o.lod）は不透明寄りにする
  let hairMat = mat;
  if (o.hairStrands) {
    const cut = o.lod ? 0.28 : 0.42;
    hairMat = new THREE.MeshStandardMaterial({ map: strandTexture(o.hairStrands), color: new THREE.Color(o.hair || '#1c1612').multiplyScalar(1.55), metalness: 0, roughness: 0.74, envMapIntensity: (o.envIntensity ?? 0.45) * 0.6, alphaTest: cut, alphaToCoverage: !o.flatLook, side: THREE.DoubleSide });
    if (!o.flatLook) {
      hairMat.onBeforeCompile = (sh) => {
        sh.fragmentShader = sh.fragmentShader.replace('#include <alphatest_fragment>', 'diffuseColor.a = clamp((diffuseColor.a - alphaTest) / max(fwidth(diffuseColor.a), 0.06) + 0.5, 0.0, 1.0);\nif (diffuseColor.a <= 0.01) discard;')
          // 天使の輪（2026-12-18、ゆうてぃー「天使の輪のようなハイライト（ツヤ）」）：毛の向き＝頭に沿った上向きとして、毛の向きに直角な帯のつや（Kajiya-Kay）。
          //   光は上の前から決め打ち（どの場面でも頭の上に輪が出る）。毛流れの明るさで帯をとぎれとぎれにする
          .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
	vec3 lrUp = normalize( ( viewMatrix * vec4( 0.0, 1.0, 0.0, 0.0 ) ).xyz );
	vec3 lrT = lrUp - normal * dot( lrUp, normal ); float lrLum = 0.6;
#ifdef USE_MAP
	lrLum = sampledDiffuseColor.r;
#endif
	lrT = normalize( lrT + normal * ( lrLum - 0.58 ) * 0.45 );
	vec3 lrL = normalize( ( viewMatrix * vec4( 0.15, 1.0, 0.55, 0.0 ) ).xyz );
	vec3 lrH = normalize( lrL + normalize( vViewPosition ) );
	float lrNU = dot( normal, lrUp ), lrTH = dot( lrT, lrH ), lrS = pow( sqrt( max( 0.0, 1.0 - lrTH * lrTH ) ), 110.0 ) * smoothstep( -0.05, 0.3, lrNU ) * smoothstep( 0.95, 0.7, lrNU );
	totalEmissiveRadiance += lrS * 0.15 * vec3( 0.95, 0.96, 1.0 ) * smoothstep( 0.32, 0.72, lrLum );`);
      };
    }
    if (o.envMap) hairMat.envMap = o.envMap;
  }
  let bones = null, body = null;
  const has = { lod: false }; scene.traverse((m) => { if (m.isSkinnedMesh && (m.name || m.parent?.name) === 'body_lod1') has.lod = true; });   // o.lod：遠くの選手用の軽い体（あれば）
  scene.traverse((m) => {
    if (!m.isSkinnedMesh) return;
    const name = m.name || m.parent?.name || '';
    m.material = name.startsWith('hair_') ? hairMat : mat; m.castShadow = true; m.frustumCulled = false;
    if (m.geometry.attributes.color) mat.vertexColors = hairMat.vertexColors = true;      // 頂点カラーの陰（あれば）
    if (m.geometry.morphAttributes.position) { m.geometry = faceGeometry(m, faceMix(o)); m.morphTargetInfluences = undefined; m.morphTargetDictionary = undefined; }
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
