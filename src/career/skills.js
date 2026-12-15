// スキル：能力と通算の出場数が条件を満たすと覚える（仕様書：例 ドリブル80で「キレのある切り返し」。v1.0 は10種類ほど）
// 効き目は 3D の試合エンジン（フェーズ3〜4）で使う。いまは覚えるところと、画面に出すところまで
import { JA } from './attrs.js';

export const SKILLS = [
  { id: 'cut', name: 'キレのある切り返し', need: { drb: 80 }, apps: 30, desc: '1対1で中へ切り返すとき、相手を置き去りにしやすい' },
  { id: 'trap', name: '吸いつくトラップ', need: { ctl: 80 }, apps: 30, desc: '速いパスや浮き球も、足元にぴたりと止める' },
  { id: 'through', name: '一本のスルーパス', need: { spa: 80, off: 70 }, apps: 40, desc: 'DFのあいだを通すパスが通りやすい' },
  { id: 'cross', name: 'ピンポイントクロス', need: { lpa: 78, crv: 75 }, apps: 40, desc: 'クロスが味方の頭に合いやすい' },
  { id: 'curl', name: 'コントロールショット', need: { crv: 80, sht: 75 }, apps: 40, desc: '巻いて隅へ打つシュートが枠に飛びやすい' },
  { id: 'middle', name: 'ミドルシュート', need: { pow: 80, sht: 72 }, apps: 40, desc: 'エリアの外からのシュートが強く、ぶれにくい' },
  { id: 'header', name: '打点の高いヘッド', need: { hed: 80, jmp: 75 }, apps: 40, desc: '競り合いで頭ひとつ高く跳べる' },
  { id: 'runner', name: '裏への抜け出し', need: { off: 80, spd: 75 }, apps: 40, desc: 'DFの背後へ飛び出すタイミングがよい' },
  { id: 'finish', name: '冷静なフィニッシュ', need: { cmp: 80, sht: 75 }, apps: 60, desc: 'GKと1対1でも慌てない' },
  { id: 'slide', name: 'スライディング', need: { tkl: 80 }, apps: 30, desc: '遠いボールにも足が届き、ファウルになりにくい' },
  { id: 'read', name: '読みの鋭い守備', need: { def: 80, cmp: 70 }, apps: 60, desc: 'パスコースを先に切れる' },
  { id: 'engine', name: '無尽蔵のスタミナ', need: { sta: 85 }, apps: 60, desc: '終盤になっても足が止まらない' },
  { id: 'reflex', name: '反応セーブ', need: { gkr: 80 }, apps: 30, gk: true, desc: '至近距離のシュートに手が届く' },
  { id: 'high', name: 'ハイボールに強い', need: { gkc: 78, gko: 75 }, apps: 40, gk: true, desc: 'クロスやCKを前に出てつかみ取る' },
  { id: 'feed', name: '正確なフィード', need: { gkk: 80 }, apps: 40, gk: true, desc: 'ゴールキックやスローで、前の味方へ一気につなぐ' },
];
const fits = (sk, pos) => (pos === 'GK') === !!sk.gk;
export const skillOf = (id) => SKILLS.find((x) => x.id === id);
export const skillsFor = (pos) => SKILLS.filter((x) => fits(x, pos));
export const condText = (sk) => [...Object.entries(sk.need).map(([k, v]) => `${JA[k]}${v}`), `出場${sk.apps}試合`].join('・');

// まだ覚えていないスキルの近さ（0〜1）。画面の「次に覚えられそう」に使う
export function progress(me, sk) {
  const parts = Object.entries(sk.need).map(([k, v]) => Math.min(1, (me.attrs[k] ?? 0) / v));
  parts.push(Math.min(1, me.career.apps / sk.apps));
  return parts.reduce((a, x) => a * x, 1);
}
export const ready = (me, sk) => Object.entries(sk.need).every(([k, v]) => (me.attrs[k] ?? 0) >= v) && me.career.apps >= sk.apps;

// 条件を満たしたスキルを覚える。戻り値：新しく覚えたスキル
export function learn(s, news) {
  const me = s.me; me.skills ||= [];
  const got = skillsFor(me.pos).filter((sk) => !me.skills.includes(sk.id) && ready(me, sk));
  for (const sk of got) { me.skills.push(sk.id); news?.(s, `スキル「${sk.name}」を覚えました`); }
  return got;
}
