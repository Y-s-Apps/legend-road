// 選手の3Dモデルと顔・髪の画像を読みこむ。モデルは MPFB2 の素体（CC0）から scripts/model_mpfb で作ったもの：
//   player.glb（試合用。body・body_lod1・eyes・hair_<髪型>。body と eyes には顔のパターンのモーフ face_b〜face_l と顔立ちの face_eu・face_af）、player_hi.glb（アップ用）
// 読みこめたら spawnPlayer がこのモデルで選手を作り、だめなら手作りの体（player.js の makePlayer）で作る
import { makePlayer } from './player.js';
import { hairStyle } from './looks.js';

const BASE = './models/';
let M = null;
const img = (name) => new Promise((ok, ng) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ng(new Error(name)); i.src = BASE + name; });

export async function loadModels() {
  if (M) return M;
  const { loadPlayerModel, playerFromGLTF } = await import('./gltfPlayer.js');
  const [game, hi, face, headDetail, brows, faceRough, full, fade, buzz, part, straight, curly, browsThin, browsThick, hairlineImg] = await Promise.all([
    loadPlayerModel(BASE + 'player.glb'), loadPlayerModel(BASE + 'player_hi.glb').catch(() => null),
    img('face_01.png'), img('head_detail.png'), img('brows.png').catch(() => null), img('face_rough.png').catch(() => null),
    img('scalp_full.png'), img('scalp_fade.png'), img('scalp_buzz.png'), img('scalp_part.png').catch(() => null),
    img('hair_strands.png'), img('hair_strands_curly.png'),
    img('brows_thin.png').catch(() => null), img('brows_thick.png').catch(() => null), img('hairline.png').catch(() => null),     // まゆの作り分け・生え際の形（2026-12-18）
  ]);
  M = { game, hi: hi || game, make: playerFromGLTF, images: { face, headDetail, brows, faceRough, browsThin, browsThick, hairlineImg }, scalp: { full, fade, buzz, part: part || full }, strands: { straight, curly } };
  return M;
}
export const modelsReady = () => !!M;

// o は makePlayer と同じ＋ hairStyle（looks.js の HAIR_STYLES の id）、faceShape（FACES の id）、race（RACES の id＝顔立ち）、eyeColor（目の色）。
// detail：'hi'（アップ用）| 'game'（試合用）| 'far'（遠くの選手用の軽い体）
export function spawnPlayer(o, detail = 'game') {
  if (!M) return makePlayer(o);
  const st = hairStyle(o.hairStyle);
  return M.make(detail === 'hi' ? M.hi : M.game, { res: detail === 'far' ? 512 : 1024, ...o, hairStyle: st.id, ...M.images, scalp: M.scalp[st.scalp], hairStrands: st.strands ? M.strands[st.strands] : null, lod: detail === 'far' });
}
