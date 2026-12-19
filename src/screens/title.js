// タイトル画面
import { h, ui, toast, sheet, segmented, $ } from '../ui.js';
import { settings } from '../settings.js';
import { audio } from '../audio.js';
import { pwa, installHint, closeInstallHint, isStandalone } from '../pwa.js';
// ロゴ（翼と LEGEND ROAD。Gemini（Nano Banana 3）の案をもとに、文字は Oswald の輪郭。scripts/title/build_title.py が作る）
import LOGO from '../assets/title-logo.svg?raw';

const ICON_SOUND = '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path class="wave" d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/></svg>';
const ICON_MUTE = '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9l5 6M22 9l-5 6"/></svg>';
const ICON_CUP = '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M7 3h10v2h3v3a4 4 0 0 1-4 4h-.3A5 5 0 0 1 13 14.9V18h3v3H8v-3h3v-3.1A5 5 0 0 1 8.3 12H8a4 4 0 0 1-4-4V5h3zm0 4H6v1a2 2 0 0 0 1 1.7zm10 0v2.7A2 2 0 0 0 18 8V7z"/></svg>';
const ICON_GEAR = '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M10.3 3h3.4l.5 2.4 1.7 1 2.3-.8 1.7 2.9-1.8 1.6v2l1.8 1.6-1.7 2.9-2.3-.8-1.7 1-.5 2.4h-3.4l-.5-2.4-1.7-1-2.3.8-1.7-2.9 1.8-1.6v-2L4.1 8.5l1.7-2.9 2.3.8 1.7-1z"/><circle cx="12" cy="12" r="2.8"/></svg>';

// はじめて開いたときだけ、ロゴとボタンが順に出る演出（1.2 秒まで。そのあいだもボタンは押せる）。2回目からは短く
let introDone = false;

export function showTitle({ onCameraTest, onPlay, onTutorial, onNew, onContinue, latest, scene }) {
  const root = ui(); root.innerHTML = '';
  const first = !introDone; introDone = true;
  const el = h(`<section class="screen title ${first ? 'intro' : 'again'}" aria-label="タイトル">
    <div class="title-shade" aria-hidden="true"></div>
    <header class="title-top">
      <button class="icon-btn" id="mute" aria-label="音のオン・オフ"></button>
    </header>
    <div class="title-logo">
      <h1 aria-label="LEGEND ROAD">${LOGO}</h1>
      <p class="tagline"><span>J1で、伝説になれ。</span></p>
    </div>
    <div class="title-open" aria-hidden="true"></div>
    <div class="install" hidden></div>
    <div class="title-menu">
      <button class="btn primary" id="new">新しく始める<span>選手を作ってJ1へ</span></button>
      <button class="btn" id="cont" disabled>続きから<span>セーブデータはまだありません</span></button>
      <div class="row">
        <button class="btn small" id="play">試合をする</button>
        <button class="btn small" id="cam">試合を見る</button>
        <button class="btn small ib gold" id="hall">${ICON_CUP}殿堂</button>
        <button class="btn small ib" id="set">${ICON_GEAR}設定</button>
      </div>
    </div>
    <p class="ver"></p>
  </section>`);
  root.append(el);

  // 3D の選手を、タグラインとボタンのあいだ（あいている所）にちょうど入れる。カメラはその枠を受けとって寄せる
  const open = $('.title-open', el), menu = $('.title-menu', el), box = $('.install', el);
  const fit = () => {
    if (!el.isConnected || !scene) return;
    const H = el.getBoundingClientRect().height || 1, a = open.getBoundingClientRect(), b = (box.hidden ? menu : box).getBoundingClientRect();
    scene.view('title', { top: a.top / H, bottom: Math.max(a.top + 1, b.top) / H });
  };
  fit();
  if (first) scene?.intro?.();
  const ro = new ResizeObserver(fit); ro.observe(el); ro.observe(open);
  const stop = new MutationObserver(() => { if (!el.isConnected) { ro.disconnect(); stop.disconnect(); } });
  stop.observe(root, { childList: true });

  const mute = $('#mute', el);
  const drawMute = () => { mute.innerHTML = settings.get('muted') ? ICON_MUTE : ICON_SOUND; };
  drawMute();
  mute.addEventListener('click', (e) => { e.stopPropagation(); settings.set('muted', !settings.get('muted')); drawMute(); });

  // 最初のタップで音を有効にする（iPhone は最初のタップまで音が出せない）。メニューでは観客の音は流さない
  const unlock = async () => {
    await audio.unlock();
    el.removeEventListener('pointerdown', unlock);
  };
  el.addEventListener('pointerdown', unlock);

  $('#new', el).addEventListener('click', () => onNew());
  // 続きから：最後にセーブした選手を出す（セーブを調べるのは非同期なので、あとから書きかえる）
  const cont = $('#cont', el);
  latest?.then((x) => {
    if (!x || !cont.isConnected) return;
    cont.disabled = false; $('span', cont).textContent = `${x.name}・総合${x.ovr}・${x.phase === 'offers' ? '入団先を選ぶところ' : x.phase === 'seasonEnd' ? 'シーズン終了' : `第${x.round}節`}`;
  });
  cont.addEventListener('click', () => onContinue());
  $('#cam', el).addEventListener('click', () => onCameraTest());
  // 試合をする：ポジションを選ぶ（FW＝点を取る／GK＝ゴールを守る）。下に「操作を練習する」（チュートリアル）と「操作方法」
  $('#play', el).addEventListener('click', () => {
    const body = h(`<div><p style="margin:0;font-size:14px;line-height:1.7;word-break:keep-all">練習試合で、<wbr>操作する選手を選ぶ</p><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px"><button class="btn primary" data-pos="CF">FW<span>点を取る</span></button><button class="btn" data-pos="GK">GK<span>ゴールを守る</span></button></div>
      <p class="set-label" style="margin:20px 0 8px">操作を練習する（チュートリアル）</p><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><button class="btn small" data-tut="CF">FWの操作</button><button class="btn small" data-tut="GK">GKの操作</button></div>
      <button class="btn small" data-man style="width:100%;margin-top:10px">操作方法を見る</button></div>`);
    let pick = null, tut = null;
    body.querySelectorAll('[data-pos]').forEach((b) => b.addEventListener('click', () => { pick = b.dataset.pos; close(); }));
    body.querySelectorAll('[data-tut]').forEach((b) => b.addEventListener('click', () => { tut = b.dataset.tut; close(); }));
    body.querySelector('[data-man]').addEventListener('click', () => import('./manual.js').then((m) => m.openManual()));
    const close = sheet('試合をする', body, () => { if (pick) onPlay?.(pick); else if (tut) onTutorial?.(tut); });
  });
  $('#set', el).addEventListener('click', () => openSettings());
  $('#hall', el).addEventListener('click', () => import('./hall.js').then((m) => m.openHall()));

  const ver = $('.ver', el);
  const drawVer = () => { ver.textContent = `v0.2 試作 ・ ${__BUILD_DATE__} ・ ${isStandalone() ? 'ホーム画面から起動中' : 'ブラウザで表示中'} ・ ${pwa.version}`; };
  drawVer(); addEventListener('lr:version', drawVer);

  const hint = installHint();
  if (hint) {
    box.hidden = false;
    box.append(h(`<p>${hint.text}</p>`));
    if (hint.action) { const b = h(`<button class="btn small primary">${hint.action}</button>`); b.addEventListener('click', hint.run); box.append(b); }
    const x = h('<button class="icon-btn" aria-label="案内を閉じる"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>');
    x.addEventListener('click', () => { box.hidden = true; closeInstallHint(); fit(); }); box.append(x);
    fit();
  }
}

export function openSettings() {
  const body = h('<div class="settings"></div>');
  const row = (label, ctl, note) => { const r = h(`<div class="set-row"><p class="set-label">${label}</p></div>`); r.append(ctl); if (note) r.append(h(`<p class="set-note">${note}</p>`)); body.append(r); };
  row('画質', segmented('画質', [['auto', '自動'], ['high', '高'], ['mid', '中'], ['low', '低']], settings.get('quality'), (v) => settings.set('quality', v)),
    '自動は、動きが重いときに画質を下げます');
  const vol = h(`<input type="range" min="0" max="100" step="5" value="${settings.get('volume')}" aria-label="音量">`);
  vol.addEventListener('input', () => settings.set('volume', +vol.value));
  row('音量', vol);
  row('操作の型', segmented('操作の型', [['standard', 'スタンダード（両手）'], ['easy', 'かんたん（片手）']], settings.get('control'), (v) => settings.set('control', v)),
    'スタンダードは左下のスティックで動く。<wbr>かんたんは行きたい所をタップで動き、<wbr>なぞるとドリブル。<wbr>次の試合から効きます');
  row('試合時間（前半・後半それぞれ）', segmented('試合時間', [[2, '2分'], [3, '3分'], [4, '4分'], [5, '5分']], settings.get('matchMin'), (v) => settings.set('matchMin', v)), 'おすすめは4分。<wbr>短いほどシュートやチャンスの数も減ります。<wbr>いまは「試合を見る」に効きます');
  row('難易度', segmented('難易度', [['easy', 'やさしい'], ['normal', 'ふつう'], ['hard', 'むずかしい']], settings.get('difficulty'), (v) => settings.set('difficulty', v)),
    '相手の反応の速さ・寄せ・マークの強さが変わります（能力は変わりません）。<wbr>3Dで遊ぶ試合から効きます');
  row('スローの強さ', segmented('スローの強さ', [['off', 'なし'], ['soft', '控えめ'], ['normal', '標準']], settings.get('slow'), (v) => settings.set('slow', v)),
    'なぞるときと、1対1の勝負どころ（縦へ・中へを選ぶ）でゆっくりになります。<wbr>「なし」でも選ぶ時間はあります');
  const edit = h('<button class="btn small" style="width:100%">エディットを開く</button>');
  edit.addEventListener('click', () => import('./edit.js').then((m) => m.openEdit()));
  row('エディット', edit, '選手名・クラブ名・利き足を直す。<wbr>まとめて架空の名前にもできます');
  const exp = h('<button class="btn small" style="width:100%">セーブをファイルに書き出す</button>');
  exp.addEventListener('click', () => import('./slots.js').then((m) => m.pickSlot('export')));
  row('セーブの書き出し', exp, '端末を変えるとき・バックアップに');
  const how = h('<button class="btn small" style="width:100%">遊び方を見る</button>');
  how.addEventListener('click', () => import('./howto.js').then((m) => m.openHowto()));
  row('遊び方', how);
  const man = h('<button class="btn small" style="width:100%">操作方法を見る</button>');
  man.addEventListener('click', () => import('./manual.js').then((m) => m.openManual()));
  row('試合の操作', man, 'チュートリアルは、<wbr>タイトルの「試合をする」から<wbr>もう一度できます');
  const again = h('<button class="btn small">ホーム画面への追加の案内をもう一度出す</button>');
  again.addEventListener('click', () => { settings.set('installHintClosed', false); toast('タイトルに戻ると表示されます'); });
  row('ホーム画面に追加', again);
  // アプリの版と、更新の確認
  const verRow = h(`<div class="ver-row"><p>いまの版：<b>${pwa.version}</b><br>${__BUILD_DATE__} に作成</p><button class="btn small">更新を確かめる</button></div>`);
  const vb = $('button', verRow);
  vb.addEventListener('click', async () => {
    vb.disabled = true; vb.textContent = '確かめています…';
    const r = await pwa.checkUpdate();
    vb.disabled = false; vb.textContent = '更新を確かめる';
    toast({ found: '新しい版があります。上の「更新する」を押してください', latest: 'いまの版が最新です', offline: 'つながっていないので確かめられません', unsupported: '開発中の画面では確かめられません' }[r]);
  });
  row('アプリの版', verRow);
  // 使わせてもらっている素材（どれも自由に使ってよいもの。CMU はお礼の文を書くように求めている）
  row('クレジット', h(`<p class="set-note" style="line-height:1.7">観客の声（アウェイ席も）と試合の音：<wbr>Freesound の録音（CC0）<wbr>— itmightgetloud（Sound Of Sankt Pauli）、Luisa_Sanchez、bittermelonheart、Anthousai、<span style="white-space:nowrap">Rosa-Orenes256</span>、<span style="white-space:nowrap">Chaos-Kid</span><br>
    ゴールのあとの手拍子まじりの歓声：<wbr>作者が J1 の観客席で撮った録音<br>
    選手の動き：<wbr>The data used in this project was obtained from mocap.cs.cmu.edu. The database was created with funding from NSF EIA-0196217.<br>
    選手の体：<wbr>MakeHuman／MPFB2 の素体（CC0）<br>
    タイトルのロゴとアプリのアイコン：<wbr>画像生成 AI（Google Gemini・Nano Banana 3）で作った案をもとに作成。<wbr>文字は Oswald（SIL Open Font License 1.1）</p>`));
  // 画面の大きさの情報（下が切れる・黒い帯が出るときに、スクリーンショットで送ってもらうため）
  const cs = getComputedStyle(document.documentElement), pr = (v) => Math.round(parseFloat(v) || 0);
  const probe = h('<div style="position:fixed;left:0;right:0;top:env(safe-area-inset-top);bottom:env(safe-area-inset-bottom);visibility:hidden;pointer-events:none"></div>'); document.body.append(probe);
  const pb = probe.getBoundingClientRect(); probe.remove();
  const vv = window.visualViewport;
  // CSS の高さの単位がそれぞれ何 px になるか（どれが画面いっぱいかを調べる）
  const unit = (u) => { const d = h(`<div style="position:absolute;left:0;top:0;width:1px;height:100${u};visibility:hidden;pointer-events:none"></div>`); document.body.append(d); const v = Math.round(d.getBoundingClientRect().height); d.remove(); return v; };
  const dm = ['fullscreen', 'standalone', 'minimal-ui', 'browser'].find((m) => matchMedia(`(display-mode: ${m})`).matches) || '?';
  const info = [`${navigator.standalone ? 'ホーム画面アプリ' : 'ブラウザ'}（${dm}）`, `画面 ${screen.width}×${screen.height}`, `表示 ${innerWidth}×${innerHeight}`, vv ? `vv ${Math.round(vv.width)}×${Math.round(vv.height)}+${Math.round(vv.offsetTop)}` : '',
    `app-h ${pr(cs.getPropertyValue('--app-h'))}`, `安全域 上${Math.round(pb.top)} 下${Math.round(innerHeight - pb.bottom)}`, `dpr ${devicePixelRatio}`,
    `vh ${unit('vh')} lvh ${unit('lvh')} svh ${unit('svh')} dvh ${unit('dvh')}`, `client ${document.documentElement.clientHeight}`, `ui ${Math.round(document.getElementById('ui').getBoundingClientRect().height)}`].filter(Boolean);
  row('画面の情報', h(`<p class="set-note" style="font-family:var(--num)">${info.map((x) => `<span style="white-space:nowrap">${x}</span>`).join('・<wbr>')}</p>`), '下が切れるときは、<wbr>この行が見える状態で<wbr>スクリーンショットを送ってください。');
  sheet('設定', body);
}
