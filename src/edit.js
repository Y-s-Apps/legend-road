// エディット：クラブ名・選手名・利き足・背中の名前を直す。一括で架空の名前にもできる。背中の名前を出すかどうかも（noBack）
// 端末に保存し、すべてのセーブに効く（セーブにはクラブと選手の id だけが入っているため）。three.js も JSON も読まない
import { backFromName, cleanBack, clubBacks, iniOf } from './backname.js';
const KEY = 'legend-road.edit.v1';
const EMPTY = () => ({ fictPlayers: false, fictClubs: false, noBack: false, clubs: {}, players: {} });

let cache = null;
export function loadEdit() {
  if (cache) return cache;
  try { cache = { ...EMPTY(), ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { cache = EMPTY(); }
  return cache;
}
const listeners = new Set();
export const onEdit = (fn) => listeners.add(fn);
export function saveEdit(e) {
  cache = e;
  try { localStorage.setItem(KEY, JSON.stringify(e)); } catch { /* 保存できない環境ではその場かぎり */ }
  listeners.forEach((fn) => fn(e));
}
export const resetEdit = () => saveEdit(EMPTY());
export const isEdited = (e = loadEdit()) => e.fictPlayers || e.fictClubs || e.noBack || Object.keys(e.clubs).length > 0 || Object.keys(e.players).length > 0;
// ユニフォームの背中に名前を出すか（試合・練習。背番号はいつも出す）
export const backsOn = (e = loadEdit()) => !e.noBack;

// 架空のクラブ名：ホームタウンの地名＋ありふれた呼び名（実在のクラブの愛称は使わない）
export const FICT_CLUBS = {
  kashima: ['鹿嶋FC', '鹿嶋'], mito: ['水戸ユナイテッド', '水戸'], urawa: ['さいたまシティ', 'さいたま'], chiba: ['千葉SC', '千葉'],
  kashiwa: ['柏FC', '柏'], ftokyo: ['東京シティ', '東京C'], tokyov: ['東京SC', '東京S'], machida: ['町田ユナイテッド', '町田'],
  kawasakif: ['川崎SC', '川崎'], yokohamafm: ['横浜ベイFC', '横浜'], shimizu: ['清水FC', '清水'], nagoya: ['名古屋シティ', '名古屋'],
  kyoto: ['京都FC', '京都'], gosaka: ['吹田ユナイテッド', '吹田'], cosaka: ['大阪シティ', '大阪'], kobe: ['神戸FC', '神戸'],
  okayama: ['岡山SC', '岡山'], hiroshima: ['広島FC', '広島'], fukuoka: ['福岡ユナイテッド', '福岡'], nagasaki: ['長崎FC', '長崎'],
};

// 架空の選手名：id から決まる（何度作っても同じ名前）。カタカナだけの名前（外国籍の選手）はカタカナで
const FAM = ['青山', '赤井', '秋元', '浅野', '天野', '荒木', '有村', '飯田', '池上', '石原', '泉', '市川', '今井', '岩崎', '上田', '内田', '大石', '大野', '岡本', '小野寺',
  '尾崎', '片山', '金子', '川島', '菊地', '北村', '工藤', '久保田', '栗原', '小島', '小松', '酒井', '桜井', '島田', '白石', '杉山', '関', '高木', '竹内', '田村',
  '千葉', '辻', '土屋', '寺田', '徳永', '中川', '中野', '永井', '西田', '野口', '橋口', '服部', '浜田', '原', '平野', '福田', '藤井', '古川', '星野', '堀',
  '前川', '松井', '丸山', '三浦', '水野', '宮本', '村田', '望月', '森田', '安田', '矢野', '柳', '山内', '横山', '吉川', '若林', '和田', '渡部', '大塚', '川口'];
const GIV = ['晃', '旭', '篤', '彩斗', '一真', '岳', '和真', '奏', '叶夢', '克也', '寛太', '公平', '航大', '康介', '恒', '湊斗', '朔', '聡', '志門', '修平',
  '俊', '翔吾', '新', '仁', '翼', '惺', '蒼真', '大悟', '大地', '拓真', '健', '尚吾', '剛', '哲平', '透', '直也', '永遠', '昇', '一颯', '颯',
  '春樹', '光希', '秀人', '大河', '博', '風太', '誠', '雅', '学', '湊', '稔', '保', '康平', '勇気', '悠人', '雄大', '佑', '洋平', '頼', '凌太'];
const KF = ['アドリアン', 'アンドレ', 'イゴール', 'ヴィトール', 'エドゥ', 'エリック', 'カイオ', 'ギリェルメ', 'クレベル', 'ジョアン', 'セルジオ', 'ダニーロ', 'ティアゴ', 'ネルソン', 'ファビオ', 'フェリペ', 'ブルーノ', 'ヘナン', 'マルコス', 'ラウル'];
export const FICT_NAMES = () => ({ FAM, GIV, KF, KL });   // テスト用（backname.js の読みの表がそろっているか）
const KL = ['アウベス', 'アラウージョ', 'カルドーゾ', 'コスタ', 'ゴメス', 'サントス', 'シウバ', 'ソウザ', 'ダ ロシャ', 'ディアス', 'ナシメント', 'ネヴェス', 'バローゾ', 'フェレイラ', 'ペレイラ', 'メロ', 'モラエス', 'ヒベイロ', 'ロペス', 'ヴィエイラ'];
const hash = (t) => { let x = 2166136261; for (const c of t) x = Math.imul(x ^ c.codePointAt(0), 16777619); return x >>> 0; };
export function fictName(id, real = '') {
  const v = hash(id);
  if (/^[゠-ヿ\s・＝=]+$/.test(real)) return `${KF[v % KF.length]} ${KL[(v >>> 8) % KL.length]}`;
  return `${FAM[v % FAM.length]} ${GIV[(v >>> 8) % GIV.length]}`;
}

// データに当てる（元の配列は変えない）
export function editClubs(clubs, e = loadEdit()) {
  return clubs.map((c) => {
    const f = e.fictClubs && FICT_CLUBS[c.id], o = e.clubs[c.id] || {};
    return { ...c, name: o.name || (f ? f[0] : c.name), short: o.short || (f ? f[1] : c.short), realName: c.name };
  });
}
// 背中（back）：エディットで入れた表記 → 直した名前・架空の名前の読み → 公式の英語表記。同じクラブで重なったら名の頭文字をつける（backname.js の clubBacks）
// back0＝頭文字をつける前、ini＝名の頭文字、backFixed＝エディットで入れた表記（そのまま使う）
export function editPlayers(players, e = loadEdit()) {
  return clubBacks(players.map((p) => {
    const o = e.players[p.id] || {}, fict = !o.name && e.fictPlayers ? fictName(p.id, p.name) : null;
    const typed = cleanBack(o.back).trim(), r = typed ? null : o.name || fict ? backFromName(o.name || fict) : null;
    const back0 = typed || (r ? r.back : o.name || fict ? '' : p.back || ''), ini = typed ? '' : r ? r.ini : iniOf(p.en, p.back);
    return { ...p, name: o.name || fict || p.name, foot: o.foot || p.foot, realName: p.name, back0, ini, backFixed: !!typed };
  }));
}
