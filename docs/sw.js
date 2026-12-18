// LEGEND ROAD の Service Worker（版とファイル一覧は vite.config.js がビルド時に埋める）
const VERSION = '57c6179408';
const CACHE = 'legend-road-' + VERSION;
const FILES = [
 "./",
 "./assets/RoomEnvironment-B4CwmT8V.js",
 "./assets/ball-241s1w7J.js",
 "./assets/ball3d-ClvGBErR.js",
 "./assets/career-BKu8rF73.js",
 "./assets/career-Be3KtOA3.js",
 "./assets/const-wrEvz0J1.js",
 "./assets/controls-McvIkuv-.js",
 "./assets/create-T5pqyed9.js",
 "./assets/cutil-CBaAFx15.js",
 "./assets/edit-CTo9_7sP.js",
 "./assets/engine-CV9FQPyG.js",
 "./assets/gesture-DxaYezlU.js",
 "./assets/gltfPlayer-DHcAOb1h.js",
 "./assets/ground-6nhLIJAP.js",
 "./assets/hall-DTdOoYLu.js",
 "./assets/howto-Cgn5PVkG.js",
 "./assets/index-9bMr3QZj.css",
 "./assets/index-Bb72AOx0.js",
 "./assets/kits-DHljjCB4.js",
 "./assets/live-B7EAfJW2.js",
 "./assets/matchview-Dj8RfOXS.js",
 "./assets/msound-Deh3FGIc.js",
 "./assets/offers-CzoqdwhD.js",
 "./assets/oswald-latin-500-normal-B-eyT0Dw.woff2",
 "./assets/oswald-latin-500-normal-DM85Di4w.woff",
 "./assets/oswald-latin-700-normal-UmC9Ev9x.woff",
 "./assets/oswald-latin-700-normal-vy6hmKSr.woff2",
 "./assets/overlay-Dt0i7D9Q.js",
 "./assets/play-BN4dsn0k.js",
 "./assets/players-7KYzHFNo.js",
 "./assets/practice-CmwzyDSH.css",
 "./assets/practice-Ds8vkw8Z.js",
 "./assets/setup-D37Zt5FX.js",
 "./assets/team-DkrzQTMu.js",
 "./assets/watch-DsOyMs-r.js",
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
