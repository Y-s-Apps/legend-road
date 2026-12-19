// チュートリアル（はじめて試合をするとき。画面なし）：場面をつくる・めあて・できたかの判定・進み方。画面は src/screens/tutorial.js
// 3D の試合と同じエンジン・同じ操作で、1つずつやってみる。エンジンは drill で「時計を止め、ほかの選手を止める」（engine.js）
// track：'standard'（スティック）｜'easy'（かんたん）｜'gk'。ゆうてぃー「試合開始時に毎度操作方法を出すのは微妙だから、初めにチュートリアル」（2026-12-19）
import { drill, testSetPiece, testKick } from '../match/engine.js';
import { HZ } from '../match/const.js';

const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
const pick = (T, roles, not = []) => T.on.find((p) => roles.includes(p.role.g) && !not.includes(p)) || T.on.find((p) => p.role.g !== 'GK' && !not.includes(p));
const gkOf = (T) => T.on.find((p) => p.role.g === 'GK');
// 自分の足もとにボール（いまの場所のまま。ピッチの外・ゴール前すぎるときは決めた場所へ）
const keepMe = (M, x, z) => { const p = M.me, ok = Math.abs(p.x) < 28 && p.z > -HZ + 22 && p.z < 20; return ok ? { x: p.x, z: p.z } : { x, z }; };
// 出来事の結果（シュートのあと）
const shotResult = (M, c) => (c.goal ? 'ゴール！' : c.save ? 'セーブされた… でも OK' : 'OK！');

// ---- 1つずつの場面 ----
// step：{ id, title, icon（指の絵）, text, sub（mode ごとに上書き可：text_easy など）, setup(M, c), event(M, c, e), check(M, c) → null｜'ok'｜'retry', ok(M, c)（できたときの文字）, retry（やりなおしの文字）, after（次までの秒）, hide(M, c)（めあてを隠す） }
// c：その場面の覚え書き（t＝始めてからの秒、mark＝光る輪の場所、そのほか）
const MOVE = {
  id: 'move', title: '動く', icon: 'stick', icon_easy: 'tap',
  text: '左下の<b>スティック</b>で、<wbr><b>光る輪</b>まで<wbr>ボールを運ぼう', sub: '大きく倒すとダッシュ',
  text_easy: '<b>光る輪をタップ</b>。<wbr>ボールを持ったまま<wbr>そこへ走る', sub_easy: '長押しでダッシュ',
  setup(M, c) { drill(M, { place: [[M.me, 0, -4]], ball: M.me }); c.cut = true; c.mark = { x: -5, z: -19 }; },
  check(M, c) { return dist(M.me, c.mark) < 2.0 ? 'ok' : null; },
  ok: 'OK！', after: 0.9,
};
const DRIBBLE = {   // かんたんだけ：なぞった線のとおりにドリブル
  id: 'dribble', title: 'ドリブル', icon: 'curve',
  text: 'あいている所へ<b>なぞる</b>と、<wbr>その線のとおりに<wbr>ドリブル', sub: '光る輪へ、ふくらませてなぞってみよう',
  setup(M, c) { const q = keepMe(M, -5, -19); drill(M, { place: [[M.me, q.x, q.z]], ball: M.me }); c.mark = { x: q.x + (q.x > 0 ? -5 : 5), z: q.z - 12 }; },
  check(M, c) {
    const mv = M.hin.moveTo;
    if (mv?.path && mv.own && c.pathT == null) c.pathT = c.t;
    if (c.pathT != null && (c.t - c.pathT > 2.2 || !mv)) return 'ok';
    return dist(M.me, c.mark) < 2.2 && c.pathT != null ? 'ok' : null;
  },
  ok: 'その調子！', after: 0.9,
};
const PASS = {
  id: 'pass', title: 'パス', icon: 'tap',
  text: '<b>味方をタップ</b>で<wbr>すぐパス', sub: 'なぞってもパス（味方の先のスペースへも）',
  setup(M, c) {
    const q = keepMe(M, -5, -19), A = M.teams[0], m = pick(A, ['CF', 'AM', 'WG'], [M.me]), mx = q.x + (q.x > 4 ? -4.5 : 4.5);   // 縦長の画面は横の視野がせまいので、前のほうに
    drill(M, { place: [[M.me, q.x, q.z], [m, mx, q.z - 12]], ball: M.me });
    c.mate = m; c.markP = m;
  },
  event(M, c, e) { if (e.type === 'kick' && e.id === M.me.id) c.kick = e.kind; },
  check(M, c) { return c.kick ? 'ok' : null; },
  ok: 'ナイスパス！', after: 1.3,
};
const CALL = {
  id: 'call', title: 'パスを要求', icon: 'tap',
  text: '<b>あいている所をタップ</b>で、<wbr>パスを要求', sub: 'ボールを持つ味方が出してくれる',
  text_easy: '<b>自分をタップ</b>で、<wbr>パスを要求', sub_easy: 'ボールを持つ味方をタップしてもよい',
  setup(M, c) {
    const A = M.teams[0], m = pick(A, ['CF', 'AM', 'WG'], [M.me]), q = keepMe(M, 4, -22);
    // 味方は自分の前の少し横（画面に見える所）。ボールを持って待つ（呼ぶと出す）
    const mx = Math.max(-28, Math.min(28, q.x + (q.x > 0 ? -4.5 : 4.5)));
    drill(M, { place: [[M.me, q.x, q.z], [m, mx, q.z - 11]], ball: m, hold: m, call: true });
  },
  event(M, c, e) { if (e.type === 'call' && e.id === M.me.id && c.callT == null) c.callT = c.t; },
  check(M, c) {
    if (c.callT == null) return null;
    if (M.ball.owner === M.me || c.t - c.callT > 3) return 'ok';
    return null;
  },
  ok: 'パスが来た！', after: 1.2,
};
const SHOOT = {
  id: 'shoot', title: 'シュート', icon: 'swipe',
  text: '<b>ゴールへなぞって</b><wbr>シュート', sub: '線の終わりが ねらう所。速くなぞるとループ',
  setup(M, c) { const O = M.teams[1]; drill(M, { place: [[M.me, 6, -35]], ball: M.me, wake: [gkOf(O)] }); c.cut = true; },
  event(M, c, e) {
    if (e.type === 'kick' && e.id === M.me.id) { if (e.kind === 'shot') c.shotT ??= c.t; else c.wrong = c.t; }
    if (c.shotT != null) { if (e.type === 'goal') c.goal = true; if (e.type === 'save') c.save = true; }
  },
  check(M, c) {
    if (c.shotT != null) return c.goal || c.save || c.t - c.shotT > 2.2 ? 'ok' : null;
    if (c.wrong != null && c.t - c.wrong > 1.2) return 'retry';
    return null;
  },
  ok: shotResult, retry: 'ゴールの枠の中へ なぞろう', after: 1.6,
};
const DUEL = {
  id: 'duel', title: '1対1', icon: 'stick', icon_easy: 'tap',
  text: '相手のほうへ<wbr>ボールを運ぼう。<wbr>近づくと<b>ゆっくり</b>になる', sub: '矢印が出たら、行きたい方を<wbr>タップか弾いて勝負',
  text_easy: '相手のほうへ<b>タップ</b>で<wbr>進もう。<wbr>近づくと<b>ゆっくり</b>になる', sub_easy: '矢印が出たら、行きたい方を<wbr>タップして勝負',
  setup(M, c, x) {
    const O = M.teams[1], d = pick(O, ['CB', 'SB', 'CM']);
    drill(M, { place: [[M.me, -11, -24.5], [d, -10, -34.5]], ball: M.me, wake: [d, gkOf(O)] });   // ゴールまで 30m のすぐ外。DF の 7.5m 手前まで運ぶと決断スロー
    x.director?.reset(); c.cut = true; c.def = d;
  },
  event(M, c, e) {
    if (e.type === 'duel' && e.id === M.me.id) c.pickT ??= c.t;
    if (c.pickT != null && e.type === 'beat' && e.id === M.me.id) c.beat = true;
    if (c.pickT != null && (e.type === 'tackle' || e.type === 'foul') && e.on === M.me.id) c.lost = true;
    if (c.pickT != null && e.type === 'kick' && e.id === M.me.id) c.kick = true;
  },
  check(M, c, x) {
    const ph = x.director?.phase;
    if (ph === 'decide') c.decided = true;
    if (c.pickT == null) {   // 選ばないうちに終わった・取られた・ずっと矢印が出ない
      if (c.decided && ph !== 'decide') return 'retry';
      return (c.t > 0.5 && M.ball.owner !== M.me) || c.t > 14 ? 'retry' : null;
    }
    if (c.kick || c.lost || c.t - c.pickT > (c.beat ? 3.2 : 2.6)) return 'ok';
    if (M.ball.owner && M.ball.owner.team !== 0) return 'ok';
    return null;
  },
  hide(M, c, x) { return x.director?.phase === 'decide' || c.pickT != null; },   // 決断スローの画面（矢印・文字）と、決断のあとの案内にまかせる
  ok: (M, c) => (c.beat ? '抜けた！' : c.lost ? '止められた… 勝負は運もある' : 'OK！'), retry: '矢印が出たら、行きたい方を<wbr>タップか弾こう', after: 1.8,
};
const DEFEND = {
  id: 'defend', title: '守る', icon: 'tap',
  text: '<b>相手をタップ</b>で<wbr>寄せる。<wbr>近づくと 自動で奪いにいく', sub: '相手のほうへ弾くと スライディング',
  setup(M, c) {
    const O = M.teams[1], f = pick(O, ['CM', 'AM', 'CF']);
    drill(M, { place: [[M.me, 0, 4], [f, 2, -7]], ball: f, hold: f, parkZ: 38 });
    c.cut = true; c.foe = f; c.markP = f;
  },
  event(M, c, e) {
    if (e.type === 'slide' && e.id === M.me.id) c.goT ??= c.t;
    if (e.type === 'tackle' && e.id === M.me.id) c.won = true;
    if (e.type === 'foul' && e.id === M.me.id) c.foul = true;
  },
  check(M, c) {
    if (M.hin.press && c.goT == null) c.goT = c.t;
    if (c.goT == null) return null;
    if (c.won || M.ball.owner === M.me) { c.won = true; return 'ok'; }
    return c.foul || c.t - c.goT > 3.5 ? 'ok' : null;
  },
  ok: (M, c) => (c.won ? '奪った！' : c.foul ? 'ファウル… 後ろからは反則になりやすい' : 'OK！ 寄せれば 奪いにいく'), after: 1.6,
};
const FK = {
  id: 'fk', title: 'フリーキック', icon: 'swipe',
  text: 'CK・FK・PK・スローインは<wbr><b>自分で蹴る</b>', sub: 'ボールの所に着くと 時計が止まる',
  setup(M, c) {
    drill(M, { place: [[M.me, -3, -28]], ball: null });
    testSetPiece(M, 'fk', -4, -HZ + 21, { taker: M.me });
    M.drill.still.clear();   // FK は全員が動く（壁・GK・ゴール前の競り合い）。時計は止まったまま
    for (const T of M.teams) for (const p of T.on) { p.px = p.x; p.pz = p.z; }
    c.cut = true;
  },
  event(M, c, e) {
    if (e.type === 'kick' && e.id === M.me.id) c.kickT ??= c.t;
    if (c.kickT != null) { if (e.type === 'goal') c.goal = true; if (e.type === 'save') c.save = true; }
  },
  check(M, c) { return c.kickT != null && (c.goal || c.save || c.t - c.kickT > 2.4) ? 'ok' : null; },
  ok: shotResult, after: 1.8,
};
// ---- GK ----
const GK_MOVE = {
  id: 'gkMove', title: '立ち位置', icon: 'stick',
  text: '立ち位置は<b>自動</b>。<wbr>スティックで<wbr>少しずらせる', sub: '左右に動かしてみよう（離すと 少しずつ戻る）',
  setup(M, c) { const O = M.teams[1], f = pick(O, ['CM', 'AM', 'CF']); drill(M, { place: [[M.me, 0, HZ - 1.2], [f, 4, 14]], ball: f, hold: f, parkZ: -20 }); c.cut = true; c.st = 0; },
  check(M, c, x) { if (M.hin.stick) c.st += x.dt; return c.st > 0.7 ? 'ok' : null; },
  ok: 'OK！', after: 0.9,
};
const GK_SHOT = {
  id: 'gkShot', title: 'シュートを止める', icon: 'flick',
  text: 'シュートが来ると<wbr><b>ゆっくり</b>になる。<wbr><b>跳ぶ方へ弾く</b>', sub: '長く弾くほど遠く、上へ弾くほど高く',
  setup(M, c) {
    const O = M.teams[1], s = pick(O, ['CF', 'AM', 'WG']);
    drill(M, { place: [[M.me, 0, HZ - 1.2], [s, -6, 36]], ball: s, hold: s, parkZ: -20 });
    c.cut = true; c.shooter = s; c.side = c.n % 2 ? -1 : 1;
  },
  event(M, c, e) {
    if (e.type === 'gkDive' && e.id === M.me.id) c.dive = true;
    if (c.fired != null) { if (e.type === 'goal') c.goal = true; if (e.type === 'save') c.save = true; if (e.type === 'out' || e.type === 'post') c.out = true; }
  },
  check(M, c) {
    if (c.fired == null && c.t > 2.0) { M.drill.hold = null; testKick(M, c.shooter, { type: 'shot', human: { tx: 2.3 * c.side, ty: 0.75, power: 0.5 } }); c.fired = c.t; }
    if (c.fired == null) return null;
    const over = c.goal || c.save || c.out || c.t - c.fired > 3.2;
    if (!over) return null;
    return c.dive || c.save ? 'ok' : 'retry';
  },
  ok: (M, c) => (c.save ? 'ナイスセーブ！' : c.goal ? '決められた… 跳ぶのは OK' : 'OK！'), retry: '次は 跳ぶ方へ弾こう', after: 1.8,
};
const GK_CROSS = {
  id: 'gkCross', title: 'クロス', icon: 'tap',
  text: 'クロスが上がると<wbr>落ちる所に<b>白い輪</b>。<wbr><b>輪をタップ</b>で飛び出す', sub: 'キャッチかパンチかは 自動',
  setup(M, c) {
    const O = M.teams[1], w = pick(O, ['WG', 'SB', 'CM']), f = pick(O, ['CF', 'AM'], [w]);
    drill(M, { place: [[M.me, 0, HZ - 1.2], [w, -27, 41], [f, 3, 40]], ball: w, hold: w, wake: [f], parkZ: -20 });
    c.cut = true; c.winger = w;
  },
  event(M, c, e) {
    if (e.type === 'gkRush' && e.id === M.me.id) c.rush = true;
    if (c.fired != null) { if ((e.type === 'claim' || e.type === 'save') && e.id === M.me.id) c.got = true; if (e.type === 'goal') c.goal = true; }
  },
  check(M, c) {
    if (c.fired == null && c.t > 2.0) { M.drill.hold = null; testKick(M, c.winger, { type: 'pass', kind: 'cross', P: { x: 0, z: HZ - 6 } }); c.fired = c.t; }
    if (c.fired == null) return null;
    if (c.got || (c.rush && c.t - c.fired > 3.4)) return 'ok';
    if (!c.rush && (c.goal || c.t - c.fired > 3.4)) return 'retry';
    return null;
  },
  ok: (M, c) => (c.got ? 'キャッチ！' : 'OK！'), retry: '白い輪が出たら タップしよう', after: 1.6,
};
const GK_THROW = {
  id: 'gkThrow', title: 'つなぐ', icon: 'swipe',
  text: 'ボールを持ったら<wbr><b>味方へなぞって</b>投げる', sub: '速くなぞると 遠くへキック',
  setup(M, c) {
    const A = M.teams[0], m1 = pick(A, ['CB']), m2 = pick(A, ['SB', 'CB'], [m1]);
    drill(M, { place: [[M.me, 0, HZ - 6], [m1, -5.5, HZ - 15], [m2, 7, HZ - 23]], ball: M.me, held: true, parkZ: -20 });   // 味方は画面に見える所（縦長の画面は横がせまい）
    c.cut = true;
  },
  event(M, c, e) { if (e.type === 'kick' && e.id === M.me.id) c.kick = true; },
  check(M, c) { return c.kick ? 'ok' : null; },
  ok: 'ナイス！', after: 1.5,
};

export const TRACKS = {
  standard: [MOVE, PASS, CALL, SHOOT, DUEL, DEFEND, FK],
  easy: [MOVE, DRIBBLE, PASS, CALL, SHOOT, DUEL, DEFEND, FK],
  gk: [GK_MOVE, GK_SHOT, GK_CROSS, GK_THROW],
};
// 終わりのまとめ（ほかにできること）
export const MORE = {
  standard: ['弾くと 切り返し・またぎ・持ち出し', 'ボールが来る前に なぞると ダイレクト（クロスは 頭で）', 'CK・PK・スローインも なぞって蹴る'],
  easy: ['持っていないとき なぞると その道を走る', '弾くと 切り返し・またぎ・持ち出し', 'CK・PK・スローインも なぞって蹴る'],
  gk: ['1対1は 相手へ弾くかタップで 飛び出す', '相手の PK は 蹴る前に弾くと 山をはる', 'ゴールキックも 味方をタップか なぞって蹴る'],
};

// 進み方：場面をつくる → めあて → できたら「OK！」→ 次へ。on(type, data)：'step'（{ i, n, step, text, sub, icon, mark }）・'hide'（bool）・'ok'（文字）・'retry'（文字）・'end'
// x：{ director（duel.js。決断スローの段階）, mode（'standard'｜'easy'） }
export function createTutorial(M, track, x = {}, on = () => {}) {
  const steps = TRACKS[track] || TRACKS.standard, mode = track === 'easy' ? 'easy' : 'standard';
  let i = -1, phase = 'idle', wait = 0, c = null, evi = 0, hidden = false, tries = 0;
  const pickT = (s, k) => s[`${k}_${mode}`] ?? s[k];
  const info = () => { const s = steps[i]; return { i, n: steps.length, id: s.id, title: s.title, text: pickT(s, 'text'), sub: pickT(s, 'sub'), icon: pickT(s, 'icon'), tries }; };
  function begin(k, again = false) {
    tries = again ? tries + 1 : 0;
    i = k; c = { t: 0, n: tries }; phase = 'go'; hidden = false;
    steps[i].setup(M, c, x);
    evi = M.events.length;
    on('step', { ...info(), cut: !!c.cut });
  }
  const api = {
    get index() { return i; },
    get total() { return steps.length; },
    get phase() { return phase; },
    get step() { return steps[i]; },
    get c() { return c; },
    get mark() { return c?.markP ? { x: c.markP.x, z: c.markP.z } : c?.mark || null; },   // 光る輪（場所か、選手の足もと）
    start() { begin(0); },
    // 毎フレーム（試合の時間 dt。スローのあいだは短い）
    frame(dt) {
      if (phase === 'go') {
        const s = steps[i]; c.t += dt; x.dt = dt;
        for (; evi < M.events.length; evi++) s.event?.(M, c, M.events[evi], x);
        const h = !!s.hide?.(M, c, x); if (h !== hidden) { hidden = h; on('hide', h); }
        const r = s.check(M, c, x);
        if (r === 'ok') { phase = 'ok'; wait = s.after ?? 1.2; on('ok', typeof s.ok === 'function' ? s.ok(M, c) : s.ok || 'OK！'); }
        else if (r === 'retry' && tries >= 2) { phase = 'ok'; wait = 1.6; on('ok', 'だいじょうぶ。次へ進もう'); }   // 3回目もできなければ先へ（あとで操作方法のページでも見られる）
        else if (r === 'retry') { phase = 'retry'; wait = 1.6; on('retry', s.retry || 'もう一度'); }
      } else if (phase === 'ok' || phase === 'retry') {
        wait -= dt;
        if (wait <= 0) {
          if (phase === 'retry') begin(i, true);
          else if (i + 1 < steps.length) begin(i + 1);
          else { phase = 'end'; drill(M, null); on('end'); }
        }
      }
    },
    // とばす（この場面だけ）
    skip() { if (phase === 'go' || phase === 'retry') { phase = 'ok'; wait = 0.01; } },
    stop() { phase = 'end'; drill(M, null); },
  };
  return api;
}
