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

// 出身（players.json の birthplace と名前）から、肌の色・顔・髪の色の出やすさを決める（2026-12-17、ゆうてぃー「肌の色も合ってない」）。
// 国籍はデータにないので出生地で見る。日本生まれでも名前にカタカナがある選手（ルーツが海外の選手が多い）は幅を広く。わからないときは null（いままでの出方）
const COUNTRY = {
  kr: ['大韓民国', '韓国', '朝鮮', '中国', '台湾'],
  br: ['ブラジル'],
  eu: ['オーストラリア', 'スペイン', 'セルビア', 'スウェーデン', 'ドイツ', 'デンマーク', 'イスラエル', 'カナダ', 'ポーランド', 'ポルトガル', 'オランダ', 'クロアチア', 'ベルギー', 'イタリア', 'フランス', 'アメリカ', 'イングランド', 'スコットランド', 'ノルウェー', 'フィンランド', 'スイス', 'オーストリア', 'チェコ', 'スロベニア', 'ボスニア', 'モンテネグロ', 'ギリシャ', 'ニュージーランド', 'アルゼンチン', 'ウルグアイ', 'ロシア', 'ウクライナ', 'ハンガリー', 'ルーマニア', 'ブルガリア', 'アイルランド'],
  af: ['コートジボワール', 'ナイジェリア', 'ジャマイカ', 'ガーナ', 'カメルーン', 'セネガル', 'コンゴ', 'ケニア', 'マリ', 'ギニア', 'ハイチ'],
  la: ['コロンビア', 'ペルー', 'パラグアイ', 'ベネズエラ', 'エクアドル', 'メキシコ', 'コスタリカ', 'ボリビア', 'チリ'],
  me: ['チュニジア', 'シリア', 'イラン', 'イラク', 'トルコ', 'モロッコ', 'アルジェリア', 'エジプト', 'ヨルダン', 'レバノン'],
  sea: ['フィリピン', 'マレーシア', 'タイ', 'ベトナム', 'インドネシア', 'シンガポール', 'ミャンマー', 'カンボジア'],
};
export function originOf(p) {
  const bp = p?.birthplace || '';
  if (!bp) return null;
  if (/(都|道|府|県)$/.test(bp)) return /[\u30A1-\u30FA]/.test(p.name || '') ? 'mix' : 'jp';
  for (const [k, list] of Object.entries(COUNTRY)) if (list.some((c) => bp.startsWith(c))) return k;
  return 'mix';
}
// 出身ごとの出やすさ：肌（SKINS の順：明るい・やや明るい・ふつう・日焼け・褐色・濃い）、顔（FACES の順 a〜f）、髪の色（HAIR_COLORS の順）
const ORIGIN = {
  jp:  { skin: [3, 9, 12, 5, 0, 0], face: [30, 22, 20, 18, 4, 0], hair: [44, 24, 12, 6, 4, 3, 1] },
  kr:  { skin: [4, 10, 11, 4, 0, 0], face: [30, 24, 20, 16, 4, 0], hair: [50, 24, 10, 6, 4, 4, 1] },
  mix: { skin: [1, 2, 3, 4, 6, 6], face: [12, 8, 10, 12, 12, 16], hair: [44, 26, 10, 3, 2, 0, 1] },   // いまの J1 では、アフリカにルーツのある選手が多い
  br:  { skin: [2, 3, 4, 5, 5, 4], face: [10, 8, 10, 10, 14, 14], hair: [30, 26, 12, 6, 4, 1, 1] },
  eu:  { skin: [12, 8, 3, 1, 0.4, 0.4], face: [12, 12, 8, 10, 22, 2], hair: [8, 18, 18, 14, 12, 2, 4] },
  af:  { skin: [0, 0, 0, 0, 3, 10], face: [6, 4, 6, 8, 6, 28], hair: [60, 20, 4, 0, 1, 0, 0] },
  la:  { skin: [1, 3, 5, 5, 2, 1], face: [12, 10, 12, 12, 14, 8], hair: [34, 28, 12, 4, 2, 1, 1] },
  me:  { skin: [2, 5, 6, 4, 1, 0], face: [12, 12, 10, 12, 20, 4], hair: [42, 30, 10, 2, 0, 1, 1] },
  sea: { skin: [0, 1, 5, 7, 2, 0], face: [26, 18, 20, 20, 6, 4], hair: [56, 26, 8, 2, 1, 1, 0] },
};

// 選手ごとに決まった見た目を作る（同じ seed なら毎回同じ）。日本人選手に多い組み合わせを多めに。o で上書きできる。
// origin（originOf の戻り値）があれば、出身に合わせる
export function randomLook(rnd, o = {}, origin = null) {
  const pick = (list, w) => { let r = rnd() * w.reduce((a, b) => a + b, 0); for (let i = 0; i < list.length; i++) { r -= w[i]; if (r < 0) return list[i]; } return list[0]; };
  const G = ORIGIN[origin];
  if (G) {
    const skin = pick(SKINS, G.skin), si = SKINS.indexOf(skin);
    // 肌の濃い選手は厚いくちびる（f）が出やすく、明るい選手には出にくく
    const fw = G.face.map((w, i) => (i === 5 ? w * (si >= 4 ? 1.6 : si <= 1 ? 0.3 : 1) : w));
    const face = pick(FACES, fw).id;
    const color = pick(HAIR_COLORS, si >= 4 ? [70, 24, 4, 0, 1, 0, 0] : G.hair);
    const style = pick(HAIR_STYLES, si >= 4 ? [4, 2, 8, 2, 0, 8, 3, 8] : [20, 14, 12, 14, 12, 7, 6, 5]);
    return { faceShape: face, skin: skin.hex, hair: color.hex, hairStyle: style.id, ...o };
  }
  const face = pick(FACES, [30, 20, 18, 16, 8, 8]).id;
  const foreign = face === 'e' || face === 'f';
  const skin = face === 'f' ? pick(SKINS, [0, 0, 1, 3, 10, 10]) : face === 'e' ? pick(SKINS, [8, 8, 5, 4, 2, 0]) : pick(SKINS, [3, 8, 12, 7, 1, 0]);
  const color = foreign ? pick(HAIR_COLORS, [8, 6, 5, 3, 3, 1, 1]) : pick(HAIR_COLORS, [40, 22, 12, 6, 5, 3, 2]);
  const style = pick(HAIR_STYLES, face === 'f' ? [4, 2, 8, 2, 0, 8, 3, 8] : [20, 14, 12, 14, 12, 7, 6, 5]);
  return { faceShape: face, skin: skin.hex, hair: color.hex, hairStyle: style.id, ...o };
}
