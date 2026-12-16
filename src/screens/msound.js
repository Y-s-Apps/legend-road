// 試合の音（試合をする・試合を見るで共通）：蹴る音・ポスト・主審の笛。観客の反応（歓声・どよめき）はそれぞれの画面で
import { audio } from '../audio.js';

// 聞いている場所（試合をする＝自分の選手、試合を見る＝カメラが追うボール）から遠いほど小さく
const near = (M, ref) => { if (!ref) return 1; const b = M.ball; return Math.max(0.3, Math.min(1, 1 - Math.hypot(b.x - ref.x, b.z - ref.z) / 70)); };
const jitter = () => 0.94 + Math.random() * 0.12;

export function matchSound(type, e, M, ref = null) {
  if (type === 'kick') {   // ボールに足が当たった瞬間（v は蹴り出しの速さ m/s）
    const hard = (e.v || 0) > 17;
    audio.play(hard ? 'kick' : 'kick_soft', (hard ? 0.8 : 0.5) * near(M, ref), jitter());
  } else if (type === 'header') audio.play('kick_soft', 0.4 * near(M, ref), 1.15);
  else if (type === 'post') audio.play('post', 0.9);
  else if (type === 'foul' || type === 'offside') audio.play('whistle_short', 0.55);
  else if (type === 'restart' && e.kind === 'kickoff') audio.play('whistle_short', 0.5);
  else if (type === 'halftime' || type === 'fulltime') audio.play('whistle_long', 0.6);
}
