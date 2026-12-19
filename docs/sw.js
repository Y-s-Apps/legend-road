// LEGEND ROAD の Service Worker（版とファイル一覧は vite.config.js がビルド時に埋める）
const VERSION = '359cb2e47a';
const CACHE = 'legend-road-' + VERSION;
const FILES = [
 "./",
 "./assets/RoomEnvironment-BvQGtxzs.js",
 "./assets/ball-CzzQuWf5.js",
 "./assets/ball3d-D4HbHeIm.js",
 "./assets/career-B9d_smcR.js",
 "./assets/career-CLVQYBDU.js",
 "./assets/const-Bi5ZZ5T1.js",
 "./assets/controls-Dfqv0A-q.js",
 "./assets/create-nerxgBa-.js",
 "./assets/cutil-C_u1suxm.js",
 "./assets/edit-DhHBAWgl.js",
 "./assets/engine-DLQqVHqa.js",
 "./assets/gesture-DxaYezlU.js",
 "./assets/gicon-CJIDznX-.js",
 "./assets/gltfPlayer-CTYtvHwC.js",
 "./assets/ground-CBtxdQ8y.js",
 "./assets/hall-cPhhPf6_.js",
 "./assets/howto-Cvh-uEJt.js",
 "./assets/index-ArnwtW3D.css",
 "./assets/index-B0QbfsdV.js",
 "./assets/info-BhLDtLOO.js",
 "./assets/kits-DHljjCB4.js",
 "./assets/live-Brnu8wlu.js",
 "./assets/manual-Bg8Jgp8I.js",
 "./assets/matchview-F5zyCAtJ.js",
 "./assets/msound-BzhpVuH-.js",
 "./assets/offers-zM0o5LeD.js",
 "./assets/oswald-latin-500-normal-B-eyT0Dw.woff2",
 "./assets/oswald-latin-500-normal-DM85Di4w.woff",
 "./assets/oswald-latin-700-normal-UmC9Ev9x.woff",
 "./assets/oswald-latin-700-normal-vy6hmKSr.woff2",
 "./assets/overlay-DBlrWYET.js",
 "./assets/play-DjO0tjWq.js",
 "./assets/players-CFO2HpRx.js",
 "./assets/practice-CA2LR4X5.js",
 "./assets/practice-CmwzyDSH.css",
 "./assets/setup-BkINCVXT.js",
 "./assets/team-D94gFnoS.js",
 "./assets/tutorial-CI993E7J.js",
 "./assets/watch-8pa3OMA1.js",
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
