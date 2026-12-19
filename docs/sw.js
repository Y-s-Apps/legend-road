// LEGEND ROAD の Service Worker（版とファイル一覧は vite.config.js がビルド時に埋める）
const VERSION = '4866097e18';
const CACHE = 'legend-road-' + VERSION;
const FILES = [
 "./",
 "./assets/RoomEnvironment-CYH320bK.js",
 "./assets/ball-CaP_I6Ed.js",
 "./assets/ball3d-DAAp4q2D.js",
 "./assets/career-DbSk8LfO.js",
 "./assets/career-DgIPl3Mr.js",
 "./assets/const-wZg5Wz6V.js",
 "./assets/controls-BTNP6P9K.js",
 "./assets/create-Ct59gH93.js",
 "./assets/cutil-DmUp-PQE.js",
 "./assets/edit-0jFRMRDS.js",
 "./assets/engine-DYoAtSaP.js",
 "./assets/gesture-DxaYezlU.js",
 "./assets/gicon-CJIDznX-.js",
 "./assets/gltfPlayer-DC3FQZHw.js",
 "./assets/ground-DQo9FzeP.js",
 "./assets/hall-qYUZTIGQ.js",
 "./assets/howto-CmUFGHPw.js",
 "./assets/index-Czw2UHiX.js",
 "./assets/index-D9qVvdjK.css",
 "./assets/info-LswGWdlh.js",
 "./assets/kits-DHljjCB4.js",
 "./assets/live-Br3JL6qA.js",
 "./assets/manual-WEAubX5B.js",
 "./assets/matchview-DVJ8U2Cf.js",
 "./assets/msound-D5P0T6ni.js",
 "./assets/offers-CB4veLkI.js",
 "./assets/oswald-latin-500-normal-B-eyT0Dw.woff2",
 "./assets/oswald-latin-500-normal-DM85Di4w.woff",
 "./assets/oswald-latin-700-normal-UmC9Ev9x.woff",
 "./assets/oswald-latin-700-normal-vy6hmKSr.woff2",
 "./assets/overlay-ZAJOg2SQ.js",
 "./assets/play-B8l6MRWC.js",
 "./assets/players-7KYzHFNo.js",
 "./assets/practice-BpvxzzxU.js",
 "./assets/practice-CmwzyDSH.css",
 "./assets/setup-CnoYwFNr.js",
 "./assets/team-d11ZOjhe.js",
 "./assets/tutorial-hUzBqFXr.js",
 "./assets/watch-04m62k_P.js",
 "./audio/away_bed.mp3",
 "./audio/away_cheer.mp3",
 "./audio/away_ooh.mp3",
 "./audio/away_roar.mp3",
 "./audio/bed.mp3",
 "./audio/bed_hot.mp3",
 "./audio/cheer_b.mp3",
 "./audio/cheer_j.mp3",
 "./audio/groan.mp3",
 "./audio/kick.mp3",
 "./audio/kick_soft.mp3",
 "./audio/ooh.mp3",
 "./audio/post.mp3",
 "./audio/roar.mp3",
 "./audio/slow.mp3",
 "./audio/swell.mp3",
 "./audio/whistle_long.mp3",
 "./audio/whistle_short.mp3",
 "./icons/apple-touch-icon.png",
 "./icons/favicon-64.png",
 "./icons/icon-192.png",
 "./icons/icon-512.png",
 "./icons/maskable-512.png",
 "./index.html",
 "./manifest.webmanifest",
 "./models/brows.png",
 "./models/brows_thick.png",
 "./models/brows_thin.png",
 "./models/face_01.png",
 "./models/face_rough.png",
 "./models/hair_strands.png",
 "./models/hair_strands_curly.png",
 "./models/hairline.png",
 "./models/head_detail.png",
 "./models/player.glb",
 "./models/player_hi.glb",
 "./models/scalp_buzz.png",
 "./models/scalp_fade.png",
 "./models/scalp_full.png",
 "./models/scalp_part.png",
 "./motions/celebrate.json",
 "./motions/cut_180.json",
 "./motions/gk_dive_l.json",
 "./motions/gk_dive_r.json",
 "./motions/gk_getup.json",
 "./motions/gk_getup_l.json",
 "./motions/header.json",
 "./motions/pass_l.json",
 "./motions/pass_r.json",
 "./motions/run_jog.json",
 "./motions/run_sprint.json",
 "./motions/shot_l.json",
 "./motions/shot_r.json",
 "./motions/slide_l.json",
 "./motions/slide_r.json",
 "./motions/stop.json",
 "./motions/trap_chest.json",
 "./motions/trap_l.json",
 "./motions/trap_r.json"
];

self.addEventListener('install', (e) => {
  // 全ファイルを先に取っておく。これでオフラインでも起動できる
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))));
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('legend-road-') && k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

// 画面の「新しい版があります」を押したら、待っている新しい版に切り替える
self.addEventListener('message', (e) => {
  if (e.data === 'SKIP_WAITING') self.skipWaiting();
  if (e.data === 'VERSION' && e.source) e.source.postMessage({ type: 'VERSION', version: VERSION });
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.endsWith('/version.json')) return; // 版の確認はいつもネットワークへ
  if (req.mode === 'navigate') {
    e.respondWith(caches.match('./index.html').then((r) => r || fetch(req)));
    return;
  }
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then((hit) => hit || fetch(req).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
      return res;
    }))
  );
});
