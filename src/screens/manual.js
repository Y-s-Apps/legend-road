// 操作方法のページ（試合のメニュー・遊び方・設定・タイトルの「試合をする」から開く）。スタンダード・かんたん・GK のタブ、指の動きの絵つき
// ゆうてぃー「試合開始時に毎度操作方法を出すのは微妙。初めにチュートリアル、それ以降は操作方法のページ」（2026-12-19）
import { h, sheet, segmented } from '../ui.js';
import { settings } from '../settings.js';
import { gicon } from './gicon.js';

// [見出し, [[指の絵, 文]]]。文の <b> がすること、そのあとが結果
const COMMON_DEF = ['守る', [
  ['tap', '<b>相手をタップ</b>で寄せる。<wbr>近づくと自動で奪いにいく'],
  ['flick', '<b>相手のほうへ弾く</b>とスライディング。<wbr>後ろからは反則になりやすい'],
]];
const DUEL = (easy) => ['1対1（決断スロー）', [
  [easy ? 'tap' : 'stick', easy ? 'ゴール前で相手と1対1になると、<wbr><b>ゆっくり</b>になり、<wbr>2本の矢印が出る' : 'ボールを持って相手のほうへ運ぶと、<wbr>ゴール前の1対1で<b>ゆっくり</b>になり、<wbr>2本の矢印が出る'],
  ['tap', `行きたい方の<b>矢印か文字をタップ</b>${easy ? '' : '<wbr>（弾いてもよい）'}。<wbr>勝負は自動`],
  ['swipe', '抜けたら、もう一度ゆっくりになる。<wbr><b>なぞって</b>シュート・クロス'],
]];
const SET = ['セットプレー', [
  ['swipe', 'CK・FK・PK・スローインの<wbr>キッカーに選ばれたら、<wbr><b>自分でなぞって蹴る</b>。<wbr>ボールの所に着くと時計が止まる'],
  ['fast', '<b>なぞる速さ</b>が強さ、<wbr><b>ふくらみ</b>がカーブ'],
  ['swipe', 'FKは、ゴールへ<b>高めに</b>なぞると<wbr>壁を越えて落ちる。<wbr>PKは、なぞった所がコース'],
  ['tap', 'スローインとふつうのFKは、<wbr><b>味方をタップ</b>でもよい'],
]];
const TABS = {
  standard: [
    ['動く', [
      ['stick', '<b>左下のスティック</b>で動く。<wbr>大きく倒すとダッシュ'],
    ]],
    ['ボールを持ったら', [
      ['tap', '<b>味方をタップ</b>ですぐパス'],
      ['swipe', '<b>なぞる</b>とパス・シュート。<wbr>線の終わりをねらう。<wbr>ゴールへなぞるとシュート'],
      ['curve', '<b>ふくらませて</b>なぞるとカーブ'],
      ['fast', '<b>速くなぞる</b>と浮き球<wbr>（シュートはループ）'],
      ['flick', '<b>弾く</b>とドリブルの技。<wbr>後ろは切り返し、<wbr>横はまたぎ、<wbr>前は持ち出し<wbr>（ダブルタップでも）'],
    ]],
    ['持っていないとき', [
      ['tap', '<b>あいている所か自分をタップ</b>で<wbr>パスを要求'],
      ['swipe', 'パスが来る前に<b>なぞる</b>と、<wbr>届いた瞬間にダイレクトで蹴る<wbr>（クロスは頭で）'],
    ]],
    COMMON_DEF, DUEL(false), SET,
    ['スロー', [
      ['swipe', 'なぞっているあいだは、<wbr>ゆっくりになる。<wbr>設定の「スローの強さ」で変えられる'],
    ]],
  ],
  easy: [
    ['動く', [
      ['tap', '<b>行きたい所をタップ</b>でそこへ走る。<wbr>着いたら止まる'],
      ['hold', '<b>長押し</b>でダッシュ。<wbr>長押しのまま指を動かすと、<wbr>なぞった道をダッシュ'],
      ['swipe', '持っていないとき<b>なぞる</b>と、<wbr>その道を走る<wbr>（裏へ抜ける・戻る）'],
    ]],
    ['ボールを持ったら', [
      ['curve', '<b>あいている所へなぞる</b>と、<wbr>その線のとおりにドリブル'],
      ['swipe', '<b>味方の近くへ</b>なぞるとパス、<wbr><b>ゴールへ</b>なぞるとシュート'],
      ['fast', '<b>速くなぞる</b>と浮き球。<wbr>味方が先に着ける所へ<wbr>なぞるとスルーパス'],
      ['tap', '<b>味方をタップ</b>ですぐパス。<wbr><b>自分をタップ</b>でその場に止まる'],
      ['flick', '<b>弾く</b>と切り返し・またぎ・持ち出し'],
    ]],
    ['持っていないとき', [
      ['tap', '<b>自分か、ボールを持つ味方をタップ</b>で<wbr>パスを要求'],
    ]],
    COMMON_DEF, DUEL(true), SET,
  ],
  gk: [
    ['立ち位置', [
      ['stick', '立ち位置は<b>自動</b>。<wbr>スティックで少しずらせる<wbr>（離すと戻る）'],
    ]],
    ['シュート', [
      ['flick', '枠へのシュートは<b>ゆっくり</b>になる。<wbr><b>跳ぶ方へ弾く</b><wbr>（なぞってもよい）'],
      ['swipe', '長く弾くほど遠くへ跳ぶ。<wbr>画面の<b>上で離す</b>ほど高く跳ぶ'],
    ]],
    ['クロス', [
      ['tap', '落ちる所に<b>白い輪</b>。<wbr><b>輪のあたりをタップ</b>で飛び出す。<wbr>キャッチかパンチかは自動'],
    ]],
    ['1対1', [
      ['tap', '<b>相手をタップか、相手へ弾く</b>と、<wbr>飛び出して寄せる'],
    ]],
    ['ボールを持ったら', [
      ['swipe', '<b>味方へなぞる</b>と投げる。<wbr>速くなぞるか、<wbr>遠い味方ならキック'],
      ['tap', 'ゴールキックも自分で蹴る。<wbr><b>味方をタップかなぞる</b>。<wbr>遠くへは浮き球'],
    ]],
    ['相手のPK', [
      ['flick', '<b>蹴る前に弾く</b>と山をはる。<wbr>蹴ってからでも、<wbr>間に合えば跳ぶ'],
    ]],
    ['ほか', [
      ['tap', '「かんたん」の操作でも、<wbr>GKはこの操作'],
    ]],
  ],
};

// tab：'standard'｜'easy'｜'gk'（なければ設定の操作の型）。onClose：閉じたとき
export function openManual({ tab, onClose } = {}) {
  let cur = tab || (settings.get('control') === 'easy' ? 'easy' : 'standard');
  const body = h('<div class="manual"><div class="man-tabs"></div><div class="man-list"></div><p class="man-note">はじめの<b>チュートリアル</b>は、<wbr>タイトルの「試合をする」から<wbr>もう一度できます</p></div>');
  const list = body.querySelector('.man-list');
  const draw = () => {
    list.innerHTML = TABS[cur].map(([t, rows]) => `<section><h3>${t}</h3>${rows.map(([k, d]) => `<div class="man-row">${gicon(k)}<p>${d}</p></div>`).join('')}</section>`).join('');
    list.scrollTop = 0;
  };
  body.querySelector('.man-tabs').append(segmented('操作の型', [['standard', 'スタンダード'], ['easy', 'かんたん'], ['gk', 'GK']], cur, (v) => { cur = v; draw(); }));
  draw();
  return sheet('操作方法', body, onClose);
}
