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
  { id: 'fringe', name: '前髪おろし', scalp: 'full', strands: 'straight' },
  { id: 'center', name: 'センターパート', scalp: 'part', strands: 'straight' },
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
  { id: 'g', name: '切れ長' },
  { id: 'h', name: '童顔' },
  { id: 'i', name: '面長' },
  { id: 'j', name: 'たれ目' },
  { id: 'k', name: '大人顔' },
  { id: 'l', name: 'くっきり' },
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
// 出身ごとの出やすさ：肌（SKINS 6個）、顔（FACES 12個 a〜l）、髪の色（HAIR_COLORS 7個）
const ORIGIN = {
  jp:  { skin: [3, 9, 12, 5, 0, 0],     face: [15, 11, 10, 9, 2, 0, 13, 9, 10, 8, 8, 5],  hair: [44, 24, 12, 6, 4, 3, 1] },
  kr:  { skin: [4, 10, 11, 4, 0, 0],    face: [15, 12, 9, 9, 1, 0, 16, 8, 12, 7, 8, 3],   hair: [50, 24, 10, 6, 4, 4, 1] },
  mix: { skin: [1, 2, 3, 4, 6, 6],      face: [8, 7, 6, 9, 13, 18, 5, 5, 6, 5, 7, 11],    hair: [44, 26, 10, 3, 2, 0, 1] },
  br:  { skin: [2, 3, 4, 5, 5, 4],      face: [7, 6, 6, 9, 14, 14, 3, 5, 6, 5, 10, 15],   hair: [30, 26, 12, 6, 4, 1, 1] },
  eu:  { skin: [12, 8, 3, 1, 0.4, 0.4], face: [9, 11, 6, 10, 26, 1, 3, 5, 9, 5, 11, 4],   hair: [8, 18, 18, 14, 12, 2, 4] },
  af:  { skin: [0, 0, 0, 0, 3, 10],     face: [4, 3, 4, 8, 4, 38, 2, 4, 4, 3, 8, 18],     hair: [60, 20, 4, 0, 1, 0, 0] },
  la:  { skin: [1, 3, 5, 5, 2, 1],      face: [8, 7, 7, 10, 14, 7, 4, 6, 6, 6, 9, 16],    hair: [34, 28, 12, 4, 2, 1, 1] },
  me:  { skin: [2, 5, 6, 4, 1, 0],      face: [8, 9, 6, 10, 24, 3, 4, 4, 8, 4, 12, 8],    hair: [42, 30, 10, 2, 0, 1, 1] },
  sea: { skin: [0, 1, 5, 7, 2, 0],      face: [11, 8, 10, 9, 3, 3, 8, 10, 6, 8, 6, 18],   hair: [56, 26, 8, 2, 1, 1, 0] },
};

// 選手ごとに決まった見た目を作る（同じ seed なら毎回同じ）。日本人選手に多い組み合わせを多めに。o で上書きできる。
// origin（originOf の戻り値）があれば、出身に合わせる
export function randomLook(rnd, o = {}, origin = null) {
  const pick = (list, w) => { let r = rnd() * w.reduce((a, b) => a + b, 0); for (let i = 0; i < list.length; i++) { r -= w[i]; if (r < 0) return list[i]; } return list[0]; };
  const G = ORIGIN[origin];
  if (G) {
    const skin = pick(SKINS, G.skin), si = SKINS.indexOf(skin);
    // 肌の色との組み合わせ：濃い肌では厚いくちびる（f）・くっきり（l）が出やすく、明るい肌では彫りが深い（e）が出やすい
    const fw = G.face.map((w, i) => (
      i === 5 ? w * (si >= 4 ? 1.6 : si <= 1 ? 0.3 : 1) :
      i === 11 ? w * (si >= 3 ? 1.3 : si === 0 ? 0.6 : 1) :
      i === 4 ? w * (si <= 2 ? 1.15 : si >= 5 ? 0.5 : 1) : w
    ));
    const face = pick(FACES, fw).id;
    const color = pick(HAIR_COLORS, si >= 4 ? [70, 24, 4, 0, 1, 0, 0] : G.hair);
    const style = pick(HAIR_STYLES, si >= 4 ? [4, 2, 8, 2, 0, 8, 3, 8, 1, 2] : [17, 12, 10, 12, 10, 6, 5, 4, 13, 11]);
    return { faceShape: face, skin: skin.hex, hair: color.hex, hairStyle: style.id, ...o };
  }
  const face = pick(FACES, [14, 11, 10, 9, 5, 5, 11, 8, 9, 7, 6, 5]).id;
  const foreign = face === 'e' || face === 'f';
  const skin = face === 'f' ? pick(SKINS, [0, 0, 1, 3, 10, 10]) : face === 'e' ? pick(SKINS, [8, 8, 5, 4, 2, 0]) : face === 'l' ? pick(SKINS, [1, 4, 9, 10, 4, 1]) : pick(SKINS, [3, 8, 12, 7, 1, 0]);
  const color = foreign ? pick(HAIR_COLORS, [8, 6, 5, 3, 3, 1, 1]) : pick(HAIR_COLORS, [40, 22, 12, 6, 5, 3, 2]);
  const style = pick(HAIR_STYLES, face === 'f' ? [4, 2, 8, 2, 0, 8, 3, 8, 1, 2] : [17, 12, 10, 12, 10, 6, 5, 4, 13, 11]);
  return { faceShape: face, skin: skin.hex, hair: color.hex, hairStyle: style.id, ...o };
}
