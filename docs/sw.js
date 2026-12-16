// LEGEND ROAD の Service Worker（版とファイル一覧は vite.config.js がビルド時に埋める）
const VERSION = 'f534bce59b';
const CACHE = 'legend-road-' + VERSION;
const FILES = [
 "./",
 "./assets/RoomEnvironment-BYfnyORL.js",
 "./assets/career-ARKfdmqq.js",
 "./assets/career-DFaNTzq4.js",
 "./assets/const-BO4kbU5s.js",
 "./assets/controls-Bb0xeAjQ.js",
 "./assets/create-DNhdAfxf.js",
 "./assets/cutil-3ZglViR1.js",
 "./assets/edit-7_U0BMXX.js",
 "./assets/engine-BAwSpTkh.js",
 "./assets/gltfPlayer-C4Ye8fFx.js",
 "./assets/ground-CifegI9_.js",
 "./assets/hall-32osP018.js",
 "./assets/howto-DmnZvQ45.js",
 "./assets/index-D0oI2EQD.js",
 "./assets/index-yQFMXQEP.css",
 "./assets/kits-CkTIIbTy.js",
 "./assets/live-C9H9Qydq.js",
 "./assets/matchview-B8LzkEwL.js",
 "./assets/offers-DtUftnq2.js",
 "./assets/oswald-latin-500-normal-B-eyT0Dw.woff2",
 "./assets/oswald-latin-500-normal-DM85Di4w.woff",
 "./assets/oswald-latin-700-normal-UmC9Ev9x.woff",
 "./assets/oswald-latin-700-normal-vy6hmKSr.woff2",
 "./assets/overlay-B2UbZCRF.js",
 "./assets/play-kzyo4DNH.js",
 "./assets/players-7KYzHFNo.js",
 "./assets/practice-Bb_3qXJY.js",
 "./assets/setup-CUZ4r6Vl.js",
 "./assets/team-CqZhSc6y.js",
 "./assets/watch-BtWzNtpz.js",
 "./audio/bed.mp3",
 "./audio/cheer_b.mp3",
 "./audio/cheer_s.mp3",
 "./audio/groan.mp3",
 "./audio/ooh.mp3",
 "./audio/roar.mp3",
 "./audio/swell.mp3",
 "./icons/apple-touch-icon.png",
 "./icons/favicon-64.png",
 "./icons/icon-192.png",
 "./icons/icon-512.png",
 "./icons/maskable-512.png",
 "./index.html",
 "./manifest.webmanifest",
 "./models/face_01.png",
 "./models/hair_strands.png",
 "./models/hair_strands_curly.png",
 "./models/head_detail.png",
 "./models/player.glb",
 "./models/player_hi.glb",
 "./models/scalp_buzz.png",
 "./models/scalp_fade.png",
 "./models/scalp_full.png"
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
