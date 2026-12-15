// 選手の3Dモデルと顔・髪の画像を読みこむ。モデルは MPFB2 の素体（CC0）から scripts/model_mpfb で作ったもの：
//   player.glb（試合用。body・body_lod1・eyes・hair_short・hair_volume）、player_hi.glb（アップ用）
// 読みこめたら spawnPlayer がこのモデルで選手を作り、だめなら手作りの体（player.js の makePlayer）で作る
import { makePlayer } from './player.js';

const BASE = './models/';
let M = null;
const img = (name) => new Promise((ok, ng) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ng(new Error(name)); i.src = BASE + name; });

export async function loadModels() {
  if (M) return M;
  const { loadPlayerModel, playerFromGLTF } = await import('./gltfPlayer.js');
  const [game, hi, face, headDetail, short, volume, buzz, hairStrands] = await Promise.all([
    loadPlayerModel(BASE + 'player.glb'), loadPlayerModel(BASE + 'player_hi.glb').catch(() => null),
    img('face_01.png'), img('head_detail.png'), img('scalp_short.png'), img('scalp_volume.png'), img('scalp_buzz.png'), img('hair_strands.png'),
  ]);
  M = { game, hi: hi || game, make: playerFromGLTF, images: { face, headDetail, hairStrands }, scalp: { short, volume, buzz } };
  return M;
}
export const modelsReady = () => !!M;

// o は makePlayer と同じ。detail：'hi'（アップ用）| 'game'（試合用）| 'far'（遠くの選手用の軽い体）
export function spawnPlayer(o, detail = 'game') {
  if (!M) return makePlayer(o);
  const style = M.scalp[o.hairStyle] ? o.hairStyle : 'short';
  return M.make(detail === 'hi' ? M.hi : M.game, { res: detail === 'far' ? 512 : 1024, ...o, hairStyle: style, ...M.images, scalp: M.scalp[style], lod: detail === 'far' });
}
