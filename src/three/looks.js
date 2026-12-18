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
// 髪の色（2026-12-18、ゆうてぃー「真っ黒をやめる。青みや茶みを含んだダークチャコール〜ダークブラウンに、天使の輪のツヤ」）：黒は青みのダークチャコール、こげ茶は少し明るく
export const HAIR_COLORS = [
  { id: 'black', name: '黒', hex: '#2a2a30' },
  { id: 'darkbrown', name: 'こげ茶', hex: '#3d2b20' },
  { id: 'brown', name: '茶', hex: '#553a24' },
  { id: 'lightbrown', name: '明るい茶', hex: '#86603a' },
  { id: 'blond', name: '金', hex: '#cfae6c' },
  { id: 'ash', name: 'アッシュ', hex: '#a39c92' },
  { id: 'red', name: '赤茶', hex: '#74301f' },
];
// parts：そのパターンで強めるパーツ（下の PARTS。2026-12-18、ゆうてぃー「目・鼻・口がほぼコピペ」→ パターンの性格をパーツでもはっきりさせる）
export const FACES = [
  { id: 'a', name: '標準' },
  { id: 'b', name: 'シャープ', parts: { nose_high: 0.6, lip_thick: -0.25, eye_tilt: 0.1, brow_angle: 0.3 } },
  { id: 'c', name: 'やわらか', parts: { eye_round: 0.4, nose_bulb: 0.4, lip_thick: 0.3, brow_low: -0.5 } },
  { id: 'd', name: 'がっしり', parts: { nose_broad: 0.5, nose_bulb: 0.3, mouth_wide: 0.4, brow_low: 0.5 } },
  { id: 'e', name: '彫りが深い', parts: { brow_low: 0.8, nose_high: 0.5 } },
  { id: 'f', name: '厚いくちびる', parts: { lip_thick: 0.8, nose_bulb: 0.5 } },
  { id: 'g', name: '切れ長', parts: { eye_narrow: 0.35, eye_tilt: 0.12 } },
  { id: 'h', name: '童顔', parts: { eye_round: 0.5, nose_long: -0.4, mouth_low: -0.2, brow_low: -0.4 } },
  { id: 'i', name: '面長', parts: { nose_long: 0.3, mouth_low: 0.15, eye_narrow: 0.15 } },
  { id: 'j', name: 'たれ目', parts: { eye_tilt: -0.4, brow_angle: -0.4, eye_round: 0.3 } },
  { id: 'k', name: '大人顔', parts: { brow_low: 0.6, nose_high: 0.4, lip_thick: -0.3 } },
  { id: 'l', name: 'くっきり', parts: { eye_round: 0.5, nose_bulb: 0.5, lip_thick: 0.5, brow_low: 0.4 } },
];
// パーツ（2026-12-18）：顔のパターンに重ねる、目・鼻・口・まゆの形。GLB のモーフ face_<id>（scripts/model_mpfb/faces.py の PARTS）。min〜max が重みの範囲（負は逆向き）
//   同じ日の見直し（ゆうてぃー「ネタ顔になった」「20代の自然な日本人選手に見える範囲に」）：中顔面（鼻の長さ・人中）は前の半分、口の幅は小さくしすぎない、
//   薄いくちびるは −0.45 まで（口が開いて見えた）、団子鼻・太い鼻すじ・ぱっちりは 0.7〜0.8 まで。まゆの角度・眉骨は faces.py でモーフそのものを弱めた
export const PARTS = [
  { id: 'eye_narrow', name: '切れ長・一重寄り', min: 0, max: 1 },
  { id: 'eye_round', name: 'ぱっちり・二重寄り', min: 0, max: 0.8 },
  { id: 'eye_tilt', name: 'ツリ目（−でタレ目）', min: -1, max: 1 },
  { id: 'eye_wide', name: '目の横幅', min: -1, max: 1 },
  { id: 'eye_apart', name: '目の間隔', min: -1, max: 1 },
  { id: 'nose_high', name: '細く高い鼻すじ', min: 0, max: 1 },
  { id: 'nose_broad', name: '太い鼻すじ', min: -0.7, max: 0.8 },
  { id: 'nose_bulb', name: '団子鼻', min: -0.5, max: 0.7 },
  { id: 'nose_long', name: '鼻の長さ', min: -0.5, max: 0.5 },
  { id: 'lip_thick', name: 'くちびるの厚さ', min: -0.45, max: 0.8 },
  { id: 'mouth_wide', name: '口の横幅', min: -0.3, max: 1 },
  { id: 'mouth_low', name: '人中の長さ', min: -0.3, max: 0.5 },
  { id: 'brow_low', name: '目とまゆの近さ', min: -1, max: 1 },
  { id: 'brow_angle', name: '眉頭が下がる（−で八の字）', min: -1, max: 1 },
];
// まゆの形（kit.js が models の brows_thin／brows_thick の色の1つを使う）と生え際の形（hairline.png）
export const BROW_SHAPES = ['straight', 'arch', 'down'];
export const HAIRLINES = ['m', 'straight', 'round'];
// 顔のタイプ（2026-12-18、ゆうてぃーの発注「テスト用の4人を、まったく違う特徴の日本人選手4タイプに」）：パーツが正しく効いているかを見比べる見本。
//   faceShape は輪郭（顔のパターンの重み）、parts はパーツ、brow はまゆ（形・太い・濃さ・上下 mm）、hairline は生え際。tests/variety.py の types で撮る
//   同じ日の見直し（ゆうてぃー「Jリーグの選手名鑑に並んでいても違和感のない4人に」）：輪郭の重みの合計は 1 前後、パーツは 0.5 前後まで
//   さらに（ゆうてぃー「サカつくのような、さわやかでクリーンなセミリアルに」）：切れ長・つり目をやめ、髪は ①爽やかショート ②アップバング ③ソフトモヒカン ④センターパート から
export const FACE_TYPES = [
  { id: 'seikan', name: '精悍・彫り深', look: { faceShape: { k: 0.6, d: 0.25 }, skin: '#d49a6e', hair: '#2a2a30', hairStyle: 'mohawk', hairline: 'straight',
    parts: { brow_low: 0.3, eye_round: 0.15, nose_high: 0.7, nose_long: -0.1, nose_bulb: -0.2, lip_thick: -0.2, mouth_wide: 0.15, mouth_low: -0.1 },
    brow: { shape: 'straight', thick: 1, dens: 0.66, dy: 0.5 } } },
  { id: 'doogan', name: '童顔・丸み', look: { faceShape: { h: 0.7, c: 0.4 }, skin: '#ebbb92', hair: '#3d2b20', hairStyle: 'short', hairline: 'round',
    parts: { eye_round: 0.4, eye_wide: 0.2, eye_apart: 0.15, nose_long: -0.2, nose_bulb: 0.1, mouth_low: -0.2, lip_thick: 0.1, mouth_wide: 0.1, brow_low: -0.3 },
    brow: { shape: 'arch', thick: 0, dens: 0.72, dy: 1 } } },
  { id: 'sharp', name: 'シャープ・面長', look: { faceShape: { i: 0.7, b: 0.4 }, skin: '#f0caa4', hair: '#2a2a30', hairStyle: 'center', hairline: 'straight',
    parts: { eye_round: 0.25, eye_wide: 0.3, nose_high: 0.5, nose_long: 0.2, mouth_low: 0.05, lip_thick: -0.15, brow_low: 0.15, brow_angle: 0.15 },
    brow: { shape: 'straight', thick: 0, dens: 0.8, dy: 0 } } },
  { id: 'wild', name: 'ワイルド・ごつい', look: { faceShape: { d: 0.8, k: 0.2 }, skin: '#e2ad82', hair: '#2a2a30', hairStyle: 'volume', hairline: 'm',
    parts: { nose_bulb: 0.45, nose_broad: 0.5, mouth_wide: 0.45, lip_thick: 0.15, eye_round: 0.1, brow_low: 0.2, brow_angle: 0.1 },
    brow: { shape: 'straight', thick: 1, dens: 0.72, dy: 0 } } },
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
  const m = f && typeof f === 'object' ? { ...f } : f && f !== 'a' ? { [f]: 1 } : {};
  const add = (k, w) => { m[k] = (m[k] || 0) + w; };
  if (typeof f === 'string') {
    for (const [k, w] of Object.entries(FACES.find((x) => x.id === f)?.parts || {})) add(k, w);
    const r = RACES.find((x) => x.id === o?.race);
    if (r && r.id !== 'as') {
      for (const [k, w] of Object.entries(FACE_RACE[f] || {})) add(k, -w);
      for (const [k, w] of Object.entries(r.mix)) add(k, w);
    }
  }
  for (const [k, w] of Object.entries(o?.parts || {})) add(k, w);
  for (const p of PARTS) if (p.id in m) m[p.id] = Math.max(p.min, Math.min(p.max, m[p.id]));
  for (const k of Object.keys(m)) { m[k] = Math.round(m[k] * 1000) / 1000; if (!m[k]) delete m[k]; }
  return m;
}
// 選手ごとのパーツ・まゆ・生え際（2026-12-18、ゆうてぃー「一瞬で別人とわかるレベルまで差を広げて」）：1つずつ別に選ぶので、同じ顔はほとんど出ない。
//   切れ長とぱっちり、細く高い鼻すじと太い鼻すじは、どちらか1つ（逆向きの形なので打ち消しあう）。重みは 0.1 きざみ
//   2026-12-18（ゆうてぃー「目を細くつり上げない」）：切れ長は 1 割で弱く、つり目・たれ目は ±0.25 まで（ほぼ水平）、下がり眉はまれに
//   仕上げ（ゆうてぃー「少し困り顔」「口幅が少し狭い」）：まゆの角度は −0.25〜0.65（八の字は弱く、キリッと寄り）、口の横幅は −0.15〜0.75
function randomParts(rnd, race = 'as') {
  const r1 = (v) => Math.round(v * 10) / 10, two = (s) => r1((rnd() * 2 - 1) * s), pick = (list, w) => { let r = rnd() * w.reduce((a, b) => a + b, 0); for (let i = 0; i < list.length; i++) { r -= w[i]; if (r < 0) return list[i]; } return list[0]; };
  const p = {}, e = rnd(), n = rnd();
  if (e < 0.1) p.eye_narrow = r1(0.2 + 0.3 * rnd()); else if (e < 0.78) p.eye_round = r1(0.2 + 0.5 * rnd());
  if (n < 0.35) p.nose_high = r1(0.3 + 0.7 * rnd()); else if (n < 0.65) p.nose_broad = r1(0.2 + 0.6 * rnd());
  p.nose_bulb = rnd() < 0.5 ? r1(0.15 + 0.55 * rnd()) : r1(-0.4 * rnd());
  Object.assign(p, { eye_tilt: two(0.25), eye_wide: two(0.8), eye_apart: two(0.7), nose_long: two(0.45), lip_thick: r1(-0.4 + 0.9 * rnd()), mouth_wide: r1(-0.15 + 0.9 * rnd()), mouth_low: two(0.3), brow_low: two(0.9), brow_angle: r1(-0.25 + 0.9 * rnd()) });
  for (const k of Object.keys(p)) if (!p[k]) delete p[k];
  const brow = { shape: pick(BROW_SHAPES, [5, 4, 1]), thick: rnd() < 0.5 ? 1 : 0, dens: r1(0.7 + 0.3 * rnd()), dy: two(2) };
  return { parts: p, brow, hairline: pick([null, ...HAIRLINES], [2, 3, 3, 3]) };
}
// 肌の色（2026-12-18、ゆうてぃー「くすみを抜き、健康的で透明感のあるトーンに」）：明るい 4 つを少し明るく・あたたかく
export const SKINS = [
  { id: 'light', name: '明るい', hex: '#f0caa4' },
  { id: 'fair', name: 'やや明るい', hex: '#ebbb92' },
  { id: 'medium', name: 'ふつう', hex: '#e2ad82' },
  { id: 'tan', name: '日焼け', hex: '#d49a6e' },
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
    // 髪型：サッカー選手に多い定番（ショート・アップバング・ツーブロック・マッシュ・ソフトモヒカン・ぼうず）を多めに（2026-12-18、ゆうてぃー）
    const style = pick(HAIR_STYLES, si >= 4 ? [4, 2, 8, 2, 0, 8, 3, 8, 1, 2] : [16, 15, 10, 15, 12, 4, 9, 7, 6, 6]);
    const out = { faceShape: face, skin: skin.hex, hair: color.hex, hairStyle: style.id };
    if (race !== 'as') { out.race = race; out.eyeColor = pick(EYE_COLORS, RACE_EYE[race]).hex; }
    return { ...out, ...randomParts(rnd, race), ...o };
  }
  const face = pick(FACES, [14, 11, 10, 9, 5, 5, 11, 8, 9, 7, 6, 5]).id;
  const foreign = face === 'e' || face === 'f';
  const skin = face === 'f' ? pick(SKINS, [0, 0, 1, 3, 10, 10]) : face === 'e' ? pick(SKINS, [8, 8, 5, 4, 2, 0]) : face === 'l' ? pick(SKINS, [1, 4, 9, 10, 4, 1]) : pick(SKINS, [3, 8, 12, 7, 1, 0]);
  const color = foreign ? pick(HAIR_COLORS, [8, 6, 5, 3, 3, 1, 1]) : pick(HAIR_COLORS, [40, 22, 12, 6, 5, 3, 2]);
  const style = pick(HAIR_STYLES, face === 'f' ? [4, 2, 8, 2, 0, 8, 3, 8, 1, 2] : [16, 15, 10, 15, 12, 4, 9, 7, 6, 6]);
  const out = { faceShape: face, skin: skin.hex, hair: color.hex, hairStyle: style.id };
  // 彫りが深い（e）・厚いくちびる（f）の半分ほどは、欧米・アフリカの顔立ちに（タイトル・練習の選手）
  if (foreign && rnd() < 0.55) { out.race = face === 'e' ? 'eu' : 'af'; out.eyeColor = pick(EYE_COLORS, RACE_EYE[out.race]).hex; }
  return { ...out, ...randomParts(rnd, out.race), ...o };
}
