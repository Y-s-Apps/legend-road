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
// 顔立ち（2026-12-17、ゆうてぃー「顔がアジア系ばかり。日本人を中心に、欧米やアフリカの顔を」）：顔のパターン（FACES）に重ねる人種の係数。
// mix は GLB のモーフ face_eu・face_af（scripts/model_mpfb/faces.py）の重み。ui: false は選手作成に出さない（ルーツが海外の日本生まれの選手などの中間）
export const RACES = [
  { id: 'as', name: 'アジア', mix: {} },
  { id: 'eu', name: '欧米', mix: { eu: 1 } },
  { id: 'af', name: 'アフリカ', mix: { af: 1 } },
  { id: 'la', name: '南米', mix: { eu: 0.6, af: 0.35 } },
  { id: 'heu', name: '欧米ミックス', mix: { eu: 0.55 }, ui: false },
  { id: 'haf', name: 'アフリカミックス', mix: { af: 0.6 }, ui: false },
];
export const EYE_COLORS = [
  { id: 'brown', name: '茶', hex: '#6a4428' },
  { id: 'dark', name: 'こげ茶', hex: '#3d2616' },
  { id: 'hazel', name: 'ヘーゼル', hex: '#7b6131' },
  { id: 'green', name: '緑', hex: '#56703f' },
  { id: 'blue', name: '青', hex: '#4a7199' },
  { id: 'gray', name: '灰', hex: '#6c7b85' },
];
// 顔のパターンのうち、はじめから人種の係数を含むもの（faces.py の ETH）。顔立ちを選んだときは、その分を引いて重ねすぎないようにする
const FACE_RACE = { e: { eu: 0.72 }, f: { af: 0.72 } };
// 顔の形のモーフの重み（gltfPlayer.js の faceGeometry に渡す）：顔のパターン＋顔立ち。{ b: 1, eu: 1 } のような形。faceShape がはじめから重みならそのまま
export function faceMix(o) {
  const f = o?.faceShape;
  if (f && typeof f === 'object') return f;
  const m = f && f !== 'a' ? { [f]: 1 } : {};
  const r = RACES.find((x) => x.id === o?.race);
  if (!r || r.id === 'as') return m;
  for (const [k, w] of Object.entries(FACE_RACE[f] || {})) m[k] = (m[k] || 0) - w;
  for (const [k, w] of Object.entries(r.mix)) m[k] = (m[k] || 0) + w;
  for (const k of Object.keys(m)) { m[k] = Math.round(m[k] * 1000) / 1000; if (!m[k]) delete m[k]; }
  return m;
}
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
// 出身ごとの出やすさ：肌（SKINS 6個）、顔（FACES 12個 a〜l）、髪の色（HAIR_COLORS 7個）、顔立ち（RACES 6個。ないときはアジア）
const ORIGIN = {
  jp:  { skin: [3, 9, 12, 5, 0, 0],     face: [15, 11, 10, 9, 2, 0, 13, 9, 10, 8, 8, 5],  hair: [44, 24, 12, 6, 4, 3, 1] },
  kr:  { skin: [4, 10, 11, 4, 0, 0],    face: [15, 12, 9, 9, 1, 0, 16, 8, 12, 7, 8, 3],   hair: [50, 24, 10, 6, 4, 4, 1] },
  mix: { skin: [1, 2, 3, 4, 6, 6],      face: [8, 7, 6, 9, 13, 18, 5, 5, 6, 5, 7, 11],    hair: [44, 26, 10, 3, 2, 0, 1],    race: [3, 0, 1, 0, 3, 6] },
  br:  { skin: [2, 3, 4, 5, 5, 4],      face: [7, 6, 6, 9, 14, 14, 3, 5, 6, 5, 10, 15],   hair: [30, 26, 12, 6, 4, 1, 1],    race: [0, 4, 2.5, 3.5, 0, 0] },
  eu:  { skin: [12, 8, 3, 1, 0.4, 0.4], face: [9, 11, 6, 10, 26, 1, 3, 5, 9, 5, 11, 4],   hair: [8, 18, 18, 14, 12, 2, 4],   race: [0, 1, 0, 0, 0, 0] },
  af:  { skin: [0, 0, 0, 0, 3, 10],     face: [4, 3, 4, 8, 4, 38, 2, 4, 4, 3, 8, 18],     hair: [60, 20, 4, 0, 1, 0, 0],     race: [0, 0, 1, 0, 0, 0] },
  la:  { skin: [1, 3, 5, 5, 2, 1],      face: [8, 7, 7, 10, 14, 7, 4, 6, 6, 6, 9, 16],    hair: [34, 28, 12, 4, 2, 1, 1],    race: [0, 3, 1, 6, 0, 0] },
  me:  { skin: [2, 5, 6, 4, 1, 0],      face: [8, 9, 6, 10, 24, 3, 4, 4, 8, 4, 12, 8],    hair: [42, 30, 10, 2, 0, 1, 1],    race: [0, 1, 0, 0, 0, 0] },
  sea: { skin: [0, 1, 5, 7, 2, 0],      face: [11, 8, 10, 9, 3, 3, 8, 10, 6, 8, 6, 18],   hair: [56, 26, 8, 2, 1, 1, 0] },
};

// 顔立ちごとの目の色の出やすさ（EYE_COLORS 6個：茶・こげ茶・ヘーゼル・緑・青・灰）
const RACE_EYE = { eu: [30, 14, 18, 12, 20, 6], heu: [40, 20, 18, 8, 10, 4], la: [44, 34, 14, 4, 3, 1], af: [30, 70, 0, 0, 0, 0], haf: [36, 64, 0, 0, 0, 0] };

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
    // 顔立ち：肌の色と合うものを出やすく（アジアだけの出身では乱数を引かない＝日本人選手の見た目は変わらない）
    const race = G.race ? pick(RACES, G.race.map((w, i) => w * (
      RACES[i].mix.af ? (si >= 4 ? 1.6 : si <= 1 ? 0.15 : si === 2 ? 0.5 : 1) :
      RACES[i].mix.eu ? (si <= 2 ? 1.3 : si >= 5 ? 0.25 : si === 4 ? 0.6 : 1) : si >= 4 ? 0.4 : 1))).id : 'as';
    if (race !== 'as') fw[6] *= 0.15;          // 切れ長（g）は東アジアの目の形なので、ほかの顔立ちでは出にくく
    const face = pick(FACES, fw).id;
    const color = pick(HAIR_COLORS, si >= 4 ? [70, 24, 4, 0, 1, 0, 0] : G.hair);
    const style = pick(HAIR_STYLES, si >= 4 ? [4, 2, 8, 2, 0, 8, 3, 8, 1, 2] : [17, 12, 10, 12, 10, 6, 5, 4, 13, 11]);
    const out = { faceShape: face, skin: skin.hex, hair: color.hex, hairStyle: style.id };
    if (race !== 'as') { out.race = race; out.eyeColor = pick(EYE_COLORS, RACE_EYE[race]).hex; }
    return { ...out, ...o };
  }
  const face = pick(FACES, [14, 11, 10, 9, 5, 5, 11, 8, 9, 7, 6, 5]).id;
  const foreign = face === 'e' || face === 'f';
  const skin = face === 'f' ? pick(SKINS, [0, 0, 1, 3, 10, 10]) : face === 'e' ? pick(SKINS, [8, 8, 5, 4, 2, 0]) : face === 'l' ? pick(SKINS, [1, 4, 9, 10, 4, 1]) : pick(SKINS, [3, 8, 12, 7, 1, 0]);
  const color = foreign ? pick(HAIR_COLORS, [8, 6, 5, 3, 3, 1, 1]) : pick(HAIR_COLORS, [40, 22, 12, 6, 5, 3, 2]);
  const style = pick(HAIR_STYLES, face === 'f' ? [4, 2, 8, 2, 0, 8, 3, 8, 1, 2] : [17, 12, 10, 12, 10, 6, 5, 4, 13, 11]);
  const out = { faceShape: face, skin: skin.hex, hair: color.hex, hairStyle: style.id };
  // 彫りが深い（e）・厚いくちびる（f）の半分ほどは、欧米・アフリカの顔立ちに（タイトル・練習の選手）
  if (foreign && rnd() < 0.55) { out.race = face === 'e' ? 'eu' : 'af'; out.eyeColor = pick(EYE_COLORS, RACE_EYE[out.race]).hex; }
  return { ...out, ...o };
}
