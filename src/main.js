import '@fontsource/oswald/latin-500.css';
import '@fontsource/oswald/latin-700.css';
import './style.css';
import { fitViewport } from './viewport.js';
import { Stage } from './three/stage.js';
import { titleScene, cameraTestScene } from './three/scenes.js';
import { randomLook } from './three/looks.js';
import { labScene } from './three/lab.js';
import { loadModels } from './three/models.js';
import * as BODY from './three/body.js';
import { showTitle } from './screens/title.js';
import { showCameraTest } from './screens/camtest.js';
import { initPWA } from './pwa.js';
import { h, toast } from './ui.js';
import { pickSlot } from './screens/slots.js';
import { latestSlot } from './career/save.js';

fitViewport();   // 画面の高さ（iPhone のホーム画面アプリの下の黒い帯をなくす）。Stage より先に
const stage = new Stage(document.getElementById('stage'));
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
  stage.paused = false;
  title = titleScene(quality());
  stage.show(title.scene, title.camera, title.update);
  showTitle({ onCameraTest: goCameraTest, onNew: goNew, onContinue: goContinue, latest: latestSlot().catch(() => null) });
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
  stage.paused = true;   // キャリアの画面は不透明なので、3Dの描画を休ませる（電池のため）
  import('./screens/career.js').then(({ showCareer }) => showCareer({ onTitle: goTitle }));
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
  stage, goTitle, goCameraTest,
  career: () => K,   // キャリアの中身（tests/career_ui.py が週を早送りするのに使う）
  spec: { SKELETON: BODY.SKELETON, PALETTE: BODY.PALETTE, SHIRT_Y: BODY.SHIRT_Y, HEAD_Y: BODY.HEAD_Y },   // 3Dモデルの仕様書づくり（scripts/model_spec）用
  // 見た目のばらつきの確かめ用：randomLook を n 人ぶん（tests/variety.py mix）
  looks(n, seed = 7) { let x = seed >>> 0; const rnd = () => ((x = (x * 1664525 + 1013904223) >>> 0) / 4294967296); return Array.from({ length: n }, () => randomLook(rnd)); },
  lab() { const s = labScene(); document.getElementById('ui').innerHTML = ''; stage.paused = true; stage.show(s.scene, s.camera, s.update); return (window.__lab = s); },
};
