// 選手の見た目の選択肢：髪型・髪色・顔・肌の色。three.js は使わない（画面の選択肢にもそのまま出せる）。
// 髪型と顔の id は scripts/model_mpfb（head.py の STYLES、faces.py の FACES）と同じ。足したら両方に書く
export const HAIR_STYLES = [
  { id: 'short', name: 'ショート', scalp: 'full', strands: 'straight' },
  { id: 'volume', name: 'アップバング', scalp: 'full', strands: 'straight' },
  { id: 'fade', name: 'フェード', scalp: 'fade', strands: 'straight' },
  { id: 'twoblock', name: 'ツーブロック', scalp: 'fade', strands: 'straight' },
  { id: 'mash', name: 'マッシュ', scalp: 'full', strands: 'straight' },
  { id: 'curly', name: 'パーマ', scalp: 'full', strands: 'curly' },
  { id: 'mohawk', name: 'ソフトモヒカン', scalp: 'full', strands: 'straight' },
  { id: 'buzz', name: 'ぼうず', scalp: 'buzz', strands: null },
];
export const HAIR_COLORS = [
  { id: 'black', name: '黒', hex: '#17130f' },
  { id: 'darkbrown', name: 'こげ茶', hex: '#2e1f15' },
  { id: 'brown', name: '茶', hex: '#553a24' },
  { id: 'lightbrown', name: '明るい茶', hex: '#86603a' },
  { id: 'blond', name: '金', hex: '#cfae6c' },
  { id: 'ash', name: 'アッシュ', hex: '#a39c92' },
  { id: 'red', name: '赤茶', hex: '#74301f' },
];
export const FACES = [
  { id: 'a', name: '標準' },
  { id: 'b', name: 'シャープ' },
  { id: 'c', name: 'やわらか' },
  { id: 'd', name: 'がっしり' },
  { id: 'e', name: '彫りが深い' },
  { id: 'f', name: '厚いくちびる' },
];
export const SKINS = [
  { id: 'light', name: '明るい', hex: '#e8c4a0' },
  { id: 'fair', name: 'やや明るい', hex: '#e2b48e' },
  { id: 'medium', name: 'ふつう', hex: '#d9a77f' },
  { id: 'tan', name: '日焼け', hex: '#c99672' },
  { id: 'brown', name: '褐色', hex: '#a9744f' },
  { id: 'dark', name: '濃い', hex: '#7c4f35' },
];
export const hairStyle = (id) => HAIR_STYLES.find((s) => s.id === id) || HAIR_STYLES[0];
export const hairColor = (id) => (HAIR_COLORS.find((c) => c.id === id) || { hex: id && id[0] === '#' ? id : HAIR_COLORS[0].hex }).hex;

// 選手ごとに決まった見た目を作る（同じ seed なら毎回同じ）。日本人選手に多い組み合わせを多めに。o で上書きできる
export function randomLook(rnd, o = {}) {
  const pick = (list, w) => { let r = rnd() * w.reduce((a, b) => a + b, 0); for (let i = 0; i < list.length; i++) { r -= w[i]; if (r < 0) return list[i]; } return list[0]; };
  const face = pick(FACES, [30, 20, 18, 16, 8, 8]).id;
  const foreign = face === 'e' || face === 'f';
  const skin = face === 'f' ? pick(SKINS, [0, 0, 1, 3, 10, 10]) : face === 'e' ? pick(SKINS, [8, 8, 5, 4, 2, 0]) : pick(SKINS, [3, 8, 12, 7, 1, 0]);
  const color = foreign ? pick(HAIR_COLORS, [8, 6, 5, 3, 3, 1, 1]) : pick(HAIR_COLORS, [40, 22, 12, 6, 5, 3, 2]);
  const style = pick(HAIR_STYLES, face === 'f' ? [4, 2, 8, 2, 0, 8, 3, 8] : [20, 14, 12, 14, 12, 7, 6, 5]);
  return { faceShape: face, skin: skin.hex, hair: color.hex, hairStyle: style.id, ...o };
}
