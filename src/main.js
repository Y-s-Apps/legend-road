import '@fontsource/oswald/latin-500.css';
import '@fontsource/oswald/latin-700.css';
import './style.css';
import { fitViewport } from './viewport.js';
import { Stage } from './three/stage.js';
import { settings } from './settings.js';
import { titleScene, cameraTestScene } from './three/scenes.js';
import { randomLook, FACE_TYPES } from './three/looks.js';
import { labScene } from './three/lab.js';
import { loadModels } from './three/models.js';
import * as BODY from './three/body.js';
import { showTitle } from './screens/title.js';
import { showCameraTest } from './screens/camtest.js';
import { initPWA } from './pwa.js';
import { h, toast, sheets, sheet, ask } from './ui.js';
import { audio } from './audio.js';
import { pickSlot } from './screens/slots.js';
import { latestSlot } from './career/save.js';
import { backOfMe } from './backname.js';

fitViewport();   // 画面の高さ（iPhone のホーム画面アプリの下の黒い帯をなくす）。Stage より先に
const stage = new Stage(document.getElementById('stage'));
stage.sheets = sheets;   // シートが出てくるあいだは 3D を休ませる（ui.js）
const quality = () => (stage.level === 'low' ? 'low' : 'high');

// 新しい版が届いたら、画面上に案内を出す
initPWA((apply) => {
  if (document.querySelector('.update')) return;
  const bar = h('<div class="update" role="status"><p>新しい版があります</p><button class="btn small primary">更新する</button></div>');
  bar.querySelector('button').addEventListener('click', () => { bar.remove(); toast('更新しています…'); apply(); });
  document.body.append(bar);
});

let title = null;   // タイトルの場面（選手作成でも、カメラを寄せて使う）
function goTitle() {
  audio.quiet();   // メニューでは観客の音を鳴らさない（試合・練習から戻ったとき、鳴りつづけないように）
  stage.paused = false;
  title = titleScene(quality());
  stage.show(title.scene, title.camera, title.update);
  showTitle({ onCameraTest: goWatch, onPlay: goPlay, onTutorial: goTutorialFromTitle, onNew: goNew, onContinue: goContinue, latest: latestSlot().catch(() => null), scene: title });
}

// ---- キャリア（選手データが重いので、使うときに読みこむ） ----
let K = null;
const career = async () => { if (!K) { const t = setTimeout(() => toast('読み込み中…'), 300); K = await import('./career/index.js'); clearTimeout(t); } return K; };
async function goNew() {
  const slot = await pickSlot('new'); if (!slot) return;
  await career(); goCreate(slot);
}
function goCreate(slot, draft) {
  stage.paused = false;
  import('./screens/create.js').then(({ showCreate }) => showCreate({
    scene: title, draft,
    onBack: () => { title.view('title'); goTitle(); },
    onDone: async (profile) => { K.session.start(K.C.newCareer(profile), slot); goOffers(profile); },
  }));
}
function goOffers(draft) {
  stage.paused = true;
  import('./screens/offers.js').then(({ showOffers }) => showOffers({
    state: K.session.state,
    onJoin: (club, num) => { K.session.act((s) => K.C.join(s, club, num)); K.session.save(); goCareer(); },
    // 作り直す：入力はそのまま残す（オファーは作り直したときに引き直し）
    onBack: () => { const slot = K.session.slot; goCreate(slot, draft || K.session.state.profile); },
  }));
}
async function goContinue() {
  const slot = await pickSlot('load'); if (!slot) return;
  await career();
  try { await K.session.load(slot); } catch (e) { toast('セーブデータを読めませんでした'); return; }
  if (!K.session.state) return;
  if (K.session.state.phase === 'offers') goOffers(); else goCareer();
}
function goCareer() {
  audio.quiet();
  stage.paused = true;   // キャリアの画面は不透明なので、3Dの描画を休ませる（電池のため）
  import('./screens/career.js').then(({ showCareer }) => showCareer({ onTitle: goTitle, onPractice: playPractice, onPlayMatch: playCareerMatch }));
}

// 練習のミニゲーム（src/practice）：キャリアの画面を隠して、全画面で遊ぶ。結果 { score, stats, summary } か、やめたら null
// s はキャリアの状態（s.me と s.me.club を使う）。テストでは window.__LR.goPractice(menu, me) で、キャリアなしで開ける
async function playPractice(menu, s) {
  const [P, { clubKit }, { club }] = await Promise.all([import('./practice/index.js'), import('./three/kits.js'), import('./career/data.js')]);
  const me = s.me, c = me.club ? club(me.club) : null;
  return runPracticeWith(P, menu, {
    // foot：練習のメニューは右か左で作ってあるので、両足（B）は右で。back：背中の名前（エディットで出さないにしたときは練習でも出さない）
    me: { pos: me.pos, foot: me.foot === 'L' ? 'L' : 'R', attrs: { ...me.attrs }, ovr: me.ovr, cond: me.cond, age: me.age, look: me.look, num: me.num, name: [me.last, me.first].filter(Boolean).join(' '), back: backOfMe(me) },
    kit: { field: clubKit(c ? { club: c.id, colors: c.colors } : ['#c8ff2e', '#0a1406'], false), gk: { shirt: '#e3c21a', trim: '#1a1a1e', shorts: '#1a1a1e', socks: '#e3c21a', sockTrim: '#1a1a1e', ink: '#1a1a1e', gk: 1 } },
    seed: (s.rng ^ (s.wk || 0) * 7919) >>> 0, audio,
  });
}
async function runPracticeWith(P, menu, base) {
  const ui = document.getElementById('ui'), root = h('<div class="practice-root"></div>');
  ui.classList.add('practicing'); ui.append(root);
  const was = stage.paused; stage.paused = false;
  let r = null;
  try { r = await P.runPractice(menu, { ...base, stage, root, quality: quality() }); }
  catch (e) { console.error(e); toast('練習を始められませんでした'); }
  root.remove(); ui.classList.remove('practicing'); stage.paused = was; audio.quiet();
  return r;
}
// テスト用：キャリアなしで練習を開く（me を省くと、総合65のCFの見本）
async function goPractice(menu, me) {
  const [P, { kitFor }] = await Promise.all([import('./practice/index.js'), import('./three/kits.js')]);
  const A = {}; for (const k of ['spd', 'acc', 'sta', 'phy', 'jmp', 'drb', 'ctl', 'spa', 'lpa', 'sht', 'pow', 'hed', 'crv', 'def', 'tkl', 'off', 'cmp', 'gkr', 'gkc', 'gko', 'gkp', 'gkk']) A[k] = 65;
  const m = { pos: menu === 'gk' ? 'GK' : 'CF', foot: 'R', attrs: A, ovr: 65, cond: 3, age: 20, look: null, num: menu === 'gk' ? 1 : 9, name: 'テスト 選手', back: 'TEST', ...(me || {}) };
  const r = await runPracticeWith(P, menu, { me: m, kit: { field: kitFor(['#c8102e', '#1a1a1e'], false), gk: { shirt: '#e3c21a', trim: '#1a1a1e', shorts: '#1a1a1e', socks: '#e3c21a', sockTrim: '#1a1a1e', ink: '#1a1a1e', gk: 1 } }, seed: 12345, audio });
  window.__practiceResult = r;
  goTitle();
  return r;
}

// 練習試合（試合をする・見る）の天気と時間：毎回ちがう（ナイター半分、晴れ 5割・くもり 3割・雨 2割）。キャリアはメンバー発表と同じ（career/info.js）
// テストは window.__playWx・__watchWx（{ weather, night }）で決める。シードを決めたテストで天気を決めていなければ、前と同じナイターの晴れ
const WX_NAME = { sun: '晴れ', cloud: 'くもり', rain: '雨', snow: '雪' };
function pickSky(fixed, seeded) {
  if (fixed) return { weather: fixed.weather || 'sun', night: fixed.night !== false };
  if (seeded) return { weather: 'sun', night: true };
  const r = Math.random(); return { weather: r < 0.5 ? 'sun' : r < 0.8 ? 'cloud' : 'rain', night: Math.random() < 0.5 };
}
const skyText = (s) => `${WX_NAME[s.weather] || '晴れ'}${s.night ? '・ナイター' : ''}`;

// 試合を見る（試作）：試合エンジンの AI どうしの試合を3Dで。クラブは毎回ちがう組み合わせ
async function goWatch() {
  const [{ matchScene, teamKits }, { showWatch }, { exhibition }, clubsJ, playersJ, ED, { setEar }] = await Promise.all([
    import('./three/matchview.js'), import('./screens/watch.js'), import('./match/setup.js'),
    import('./data/clubs.json'), import('./data/players.json'), import('./edit.js'), import('./screens/msound.js'),
  ]);
  const clubs = ED.editClubs(clubsJ.default), players = ED.editPlayers(playersJ.default);
  const start = () => {
    const ids = clubs.map((c) => c.id), T = window.__watchTeams, h = T?.[0] ?? ids[Math.floor(Math.random() * ids.length)];
    let a = T?.[1] ?? h; while (a === h) a = ids[Math.floor(Math.random() * ids.length)];
    const cfg = exhibition(clubs, players, h, a, { halfMin: settings.get('matchMin'), seed: window.__watchSeed });   // テストでは組み合わせとシードを決められる
    Object.assign(cfg, pickSky(window.__watchWx, window.__watchSeed != null));
    const name = (id) => players.find((p) => p.id === id)?.name ?? '';
    let s = null;
    const kits = teamKits(cfg.teams[0], cfg.teams[1]);
    cfg.teams.forEach((t, i) => { t.kit = kits[i]; });
    const hooks = showWatch({ teams: cfg.teams, name, onBack: goTitle, onAgain: start, onSpeed: (v) => s.setSpeed(v), onView: (v) => s.setView(v) });
    s = matchScene(quality(), cfg, hooks);
    setEar(s.camera);   // 観客の声（アウェイ席）の左右の向きはカメラから
    stage.paused = false; stage.show(s.scene, s.camera, s.update);
    window.__watch = s;
  };
  start();
}

// 3Dの試合（自分を操作する）を始める。cfg：createMatch に渡すもの（cfg.me あり）。ends：試合終了のボタン。onEnd(summary)：終わったとき
// 右上のメニュー：続ける・操作方法・quit（onBack。quit はその文字）。mode：操作の型（なければ設定）。tut：チュートリアル（src/screens/tutorial.js が L.onFrame・L.paused を使う）
async function startLive({ cfg, meInfo, name, ends, tag, wx, onBack, onAgain, onEnd, quit = 'タイトルに戻る', mode: modeIn, tut = false }) {
  const [{ matchScene, teamKits }, { showPlay }, { createControls }, { makeOverlay }, { toScreen }, E, { setEar }] = await Promise.all([
    import('./three/matchview.js'), import('./screens/play.js'), import('./play/controls.js'), import('./play/overlay.js'), import('./play/ground.js'), import('./match/engine.js'), import('./screens/msound.js'),
  ]);
  const kits = teamKits(cfg.teams[0], cfg.teams[1]);
  cfg.teams.forEach((t, i) => { t.kit = kits[i]; });
  cfg.difficulty ??= settings.get('difficulty');   // 難易度（設定。相手の反応と寄せ。engine.js）
  const mode = modeIn || (settings.get('control') === 'easy' ? 'easy' : 'standard');   // 操作の型（設定。スタンダード／かんたん）
  const gkMe = cfg.teams[0].xi.some((x) => x.p.id === cfg.me && x.role.g === 'GK') || meInfo.pos === 'GK';   // 自分が GK（操作はスタンダードと同じ。案内と記録を GK 用に）
  // メニュー（試合は止まる）：続ける・操作方法・やめる
  const openMenu = () => {
    if (sheets.open > 0 || L.paused) return;
    const body = h(`<div class="pmenu"><button class="btn primary" data-k="go">続ける</button><button class="btn" data-k="man">操作方法を見る</button><button class="btn" data-k="quit">${quit}</button></div>`);
    let pick = null;
    body.querySelectorAll('[data-k]').forEach((b) => b.addEventListener('click', () => { pick = b.dataset.k; close(); }));
    const close = sheet(tut ? 'チュートリアル' : 'メニュー', body, () => {
      if (pick === 'man') import('./screens/manual.js').then((m) => m.openManual({ tab: gkMe ? 'gk' : mode }));
      if (pick === 'quit') onBack?.();
    });
  };
  const P = showPlay({ teams: cfg.teams, me: meInfo, name, onBack, onMenu: openMenu, onAgain, ends, tag, wx, easy: mode === 'easy' && !gkMe, gk: gkMe, tut });
  const s = matchScene(quality(), cfg, P.hooks), ov = makeOverlay(s.scene);
  setEar(s.camera);   // 観客の声（アウェイ席）の左右の向きはカメラから
  const ctl = createControls(P.pad, s, ov, { mode, act: P.act, slow: P.slow, stick: P.stick, duel: P.duel, duelHit: P.duelHit, duelResult: P.duelResult, duelNext: P.duelNext, setpiece: P.setpiece, stickCenter: P.stickCenter, gk: P.gk });
  P.onFF = (k) => s.setSpeed(k);
  // ベンチから：出番までは画面なしで進める（そのあいだの出来事は出さない）
  if (s.M.me && !s.M.me.on) { while (!s.M.me.on && s.M.phase !== 'end') E.step(s.M, 1 / 30); s.skipEvents(); }
  let done = false, alive = true;
  const L = {
    s, ctl, ov, P, E,
    paused: false,     // チュートリアルのカードが出ているあいだ（試合を止める）
    onFrame: null,     // 毎フレーム (dt, k)：チュートリアル
    // 残りを画面なしで最後まで進めて、結果を返す（途中でやめたとき）
    finish() { s.M.drill = null; while (s.M.phase !== 'end') { E.humanInput(s.M, { stick: null }); E.step(s.M, 1 / 30); } return E.summary(s.M); },
    stop() { alive = false; ctl.destroy(); },
  };
  stage.paused = false;
  stage.show(s.scene, s.camera, (dt) => {
    if (!alive || sheets.open > 0 || L.paused) return;   // メニュー・「試合をやめますか？」・チュートリアルのカードが出ているあいだは試合を止める
    const k = ctl.frame(dt); s.setSlow(k); s.update(dt);
    L.onFrame?.(dt, k);
    const b = s.ball.position; P.ball(toScreen(s.camera, P.pad, b.x, b.y, b.z));
    if (s.M.phase === 'end' && !done) { done = true; const sum = E.summary(s.M); P.result(sum, s.M.me); onEnd?.(sum); }
  });
  window.__play = L;
  return L;
}

// ---- チュートリアル（はじめて試合をするとき。src/play/tutorial.js・src/screens/tutorial.js） ----
// track：'standard'｜'easy'｜'gk'。自分が GK なら gk、ほかは設定の操作の型
const trackOf = (gk) => (gk ? 'gk' : settings.get('control') === 'easy' ? 'easy' : 'standard');
// チュートリアルを遊ぶ。next：終わりのカードの「次へ」の文字。戻り値 'next'｜'quit'
async function goTutorial(track, { next } = {}) {
  const [{ exhibition }, clubsJ, playersJ, ED, T] = await Promise.all([import('./match/setup.js'), import('./data/clubs.json'), import('./data/players.json'), import('./edit.js'), import('./screens/tutorial.js')]);
  const clubs = ED.editClubs(clubsJ.default), players = ED.editPlayers(playersJ.default);
  const ids = clubs.map((c) => c.id), hm = ids[Math.floor(Math.random() * ids.length)]; let aw = hm; while (aw === hm) aw = ids[Math.floor(Math.random() * ids.length)];
  const cfg = exhibition(clubs, players, hm, aw, { halfMin: 4, seed: 4242 });
  Object.assign(cfg, { weather: 'sun', night: false, difficulty: 'normal' });   // 見やすい昼の晴れ。相手の強さはふつう
  const xi = cfg.teams[0].xi, mine = track === 'gk' ? xi.find((x) => x.role.g === 'GK') : xi.find((x) => x.role.g === 'CF') || xi.find((x) => x.role.g === 'AM') || xi[10];
  cfg.me = mine.p.id; cfg.meSet = 'all';
  const tut = settings.get('tutorial') || {}; settings.set('tutorial', { ...tut, [track]: true });   // やった（はじめての試合の前に、もう聞かない）
  const name = (id) => players.find((p) => p.id === id)?.name ?? '';
  return new Promise((resolve) => {
    let L = null, out = false;
    const done = (v) => { if (out) return; out = true; L?.stop(); audio.quiet(); resolve(v); };
    startLive({ cfg, name, meInfo: { name: mine.p.name, num: mine.p.num, pos: mine.p.pos_detail || mine.p.pos }, mode: track === 'easy' ? 'easy' : 'standard', tut: true,
      quit: 'チュートリアルをやめる', onBack: () => L?.quitTutorial?.() })
      .then((x) => { L = x; T.runTutorial(L, track, { next, onDone: done }); });
  });
}
// はじめて試合をするとき（その操作の型で）：チュートリアルをするか聞く。1回だけ。テスト（navigator.webdriver）では聞かない（window.__tutorialTest で聞く）
async function firstTutorial(track) {
  if ((settings.get('tutorial') || {})[track] || (navigator.webdriver && !window.__tutorialTest)) return;
  const tut = settings.get('tutorial') || {}; settings.set('tutorial', { ...tut, [track]: true });
  const yes = await ask('はじめての試合', `まずは操作の<b>チュートリアル</b>（約${track === 'gk' ? 1 : 2}分）を<wbr>やってみますか？<br><small style="color:var(--sub)">あとからでも、<wbr>タイトルの「試合をする」でできます。<br>操作方法は、<wbr>試合の右上のメニューで<wbr>いつでも見られます</small>`, 'やってみる', false, 'とばす');
  if (yes) await goTutorial(track, { next: '試合をはじめる' });
}
// タイトルの「試合をする」→「操作を練習する」：終わったら そのまま練習試合へ（やめたらタイトル）
async function goTutorialFromTitle(pos) {
  const r = await goTutorial(trackOf(pos === 'GK'), { next: '試合をはじめる' });
  if (r === 'next') goPlay(pos, { skipFirst: true }); else goTitle();
}

// 試合をする（試作）：自分の選手（ホームの CF か GK。タイトルで選ぶ）を操作する練習試合。クラブは毎回ちがう組み合わせ
// テストでは window.__playTeams（[ホーム, アウェイ]）・__playSeed・__playPos（'GK'）で決められる。window.__play に場面と操作
async function goPlay(pos, { skipFirst = false } = {}) {
  pos = window.__playPos ?? (pos === 'GK' ? 'GK' : 'CF');
  if (!skipFirst) await firstTutorial(trackOf(pos === 'GK'));
  const [{ exhibition }, clubsJ, playersJ, ED] = await Promise.all([import('./match/setup.js'), import('./data/clubs.json'), import('./data/players.json'), import('./edit.js')]);
  const clubs = ED.editClubs(clubsJ.default), players = ED.editPlayers(playersJ.default);
  let L = null;
  const start = async () => {
    L?.stop();
    const ids = clubs.map((c) => c.id), T = window.__playTeams, hm = T?.[0] ?? ids[Math.floor(Math.random() * ids.length)];
    let aw = T?.[1] ?? hm; while (aw === hm) aw = ids[Math.floor(Math.random() * ids.length)];
    const cfg = exhibition(clubs, players, hm, aw, { halfMin: settings.get('matchMin'), seed: window.__playSeed });
    const sky = pickSky(window.__playWx, window.__playSeed != null); Object.assign(cfg, sky);
    const xi = cfg.teams[0].xi, mine = pos === 'GK' ? xi.find((x) => x.role.g === 'GK') : xi.find((x) => x.role.g === 'CF') || xi.find((x) => x.role.g === 'AM') || xi[10];
    cfg.me = mine.p.id; cfg.meSet = 'all';   // 練習試合：攻めのセットプレー（CK・FK・PK・近くのスローイン）はいつも自分が蹴る
    const name = (id) => players.find((p) => p.id === id)?.name ?? '';
    L = await startLive({ cfg, meInfo: { name: mine.p.name, num: mine.p.num, pos: mine.p.pos_detail || mine.p.pos }, name, wx: skyText(sky), onBack: () => { L?.stop(); goTitle(); }, onAgain: start });
  };
  start();
}

// キャリアの試合（メンバー発表のあと）：3Dで自分を操作する。戻り値：playRound に渡す結果（ベンチで出番なしは { noEntry }、始められないときは null）
async function playCareerMatch(s) {
  const [Lv, { player, club }, { ask }] = await Promise.all([import('./career/live.js'), import('./career/data.js'), import('./ui.js')]);
  const set = Lv.liveSetup(s, { halfMin: settings.get('matchMin') });
  if (!set) return null;
  if (!set.cfg) return { noEntry: true };
  const { cfg, info } = set, me = s.me, meName = [me.last, me.first].filter(Boolean).join(' ');
  const synth = new Map(); for (const t of cfg.teams) for (const x of [...t.xi.map((y) => y.p), ...t.bench]) synth.set(x.id, x.name);
  const name = (id) => (id === 'me' ? meName : player(id)?.name ?? synth.get(id) ?? '');
  const m = s.week.cur, label = m.comp === 'j1' ? `J1 第${m.r}節` : `${{ levain: 'ルヴァンカップ', emperor: '天皇杯' }[m.comp]} ${m.stage || ''}`;
  await firstTutorial(trackOf(me.pos === 'GK'));   // はじめての 3D の試合：チュートリアルをするか聞く
  return new Promise((resolve) => {
    let L = null, out = false;
    const done = (sum) => { if (out) return; out = true; L?.stop(); audio.quiet(); stage.paused = true; resolve(Lv.liveResult(s, sum, info)); };
    startLive({
      cfg, name, meInfo: { name: meName, num: me.num, pos: me.pos },
      tag: `${label}・${info.home ? 'ホーム' : 'アウェイ'}${info.subAt ? `・${info.subAt}分から出場` : ''}`, wx: info.wx,
      ends: [{ label: '試合結果へ', primary: true, on: () => done(L.finish()) }], quit: '試合をやめる',
      onBack: async () => { if (await ask('試合をやめますか？', '残りの時間は自動で進めて、<wbr>結果を決めます。', '試合をやめる', false, '続ける')) done(L.finish()); },
    }).then((x) => { L = x; });
  });
}

function goCameraTest() {
  let hud = null;
  const build = () => {
    const s = cameraTestScene(quality(), (m) => hud?.minimap(m), (ev) => hud?.event(ev));
    let acc = 0;
    stage.show(s.scene, s.camera, (dt, t) => { s.update(dt, t); acc += dt; if (acc > 0.5) { acc = 0; hud?.fps(stage.fps, stage.level); } });
    return s;
  };
  let s = null;
  hud = showCameraTest({ onBack: goTitle, onRestart: () => s.reset() });
  s = build();
}

// 選手のモデルを読みこんでから始める（遅い・読めないときは、手作りの体で始める）
const boot = h('<p class="boot" role="status">読み込み中…</p>'); document.getElementById('ui').append(boot);
Promise.race([loadModels().catch((e) => console.warn('選手のモデルを読めなかった', e)), new Promise((r) => setTimeout(r, 8000))]).then(() => { boot.remove(); goTitle(); });
// テスト用（tests/*.py から使う）。lab() は動きの確認用の場面を開き、描画を手動に切り替える
window.__LR = {
  stage, goTitle, goCameraTest, goWatch, goPlay, goPractice, goTutorial, audio,
  title: () => title,   // タイトルの場面（tests/title_ui.py がはじめの寄りをコマで進めるのに使う）
  career: () => K,   // キャリアの中身（tests/career_ui.py が週を早送りするのに使う）
  spec: { SKELETON: BODY.SKELETON, PALETTE: BODY.PALETTE, SHIRT_Y: BODY.SHIRT_Y, HEAD_Y: BODY.HEAD_Y },   // 3Dモデルの仕様書づくり（scripts/model_spec）用
  // 見た目のばらつきの確かめ用：randomLook を n 人ぶん（tests/variety.py mix）
  types() { return FACE_TYPES.map((t) => ({ id: t.id, name: t.name, look: t.look })); },       // 顔のタイプ 4（tests/variety.py の types）
  looks(n, seed = 7) { let x = seed >>> 0; const rnd = () => ((x = (x * 1664525 + 1013904223) >>> 0) / 4294967296); return Array.from({ length: n }, () => randomLook(rnd)); },
  lab() { const s = labScene(); document.getElementById('ui').innerHTML = ''; stage.paused = true; stage.show(s.scene, s.camera, s.update); return (window.__lab = s); },
};
