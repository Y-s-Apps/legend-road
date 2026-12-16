// LEGEND ROAD の Service Worker（版とファイル一覧は vite.config.js がビルド時に埋める）
const VERSION = '41cb9c027b';
const CACHE = 'legend-road-' + VERSION;
const FILES = [
 "./",
 "./assets/RoomEnvironment-tVARPSRj.js",
 "./assets/ball-B8lWfc3g.js",
 "./assets/ball3d-BLuQ862V.js",
 "./assets/career-B5ZrY-Kc.js",
 "./assets/career-CjmfLQaM.js",
 "./assets/const-DOA-YCfe.js",
 "./assets/controls-BPPOml00.js",
 "./assets/create-C1uzTSra.js",
 "./assets/cutil-Mp6g5G5X.js",
 "./assets/edit-Clsv-wXe.js",
 "./assets/engine-BgTPWlOf.js",
 "./assets/gesture-CHXaoCU9.js",
 "./assets/gltfPlayer-CWazQ_h4.js",
 "./assets/ground-D_zVSQ4z.js",
 "./assets/hall-DPMKaBy_.js",
 "./assets/howto-B-TecFKs.js",
 "./assets/index-DzSQnRfM.js",
 "./assets/index-yQFMXQEP.css",
 "./assets/kits-CkTIIbTy.js",
 "./assets/live-VZQIzRdi.js",
 "./assets/matchview-DlyhZEWY.js",
 "./assets/offers-unehz_Zf.js",
 "./assets/oswald-latin-500-normal-B-eyT0Dw.woff2",
 "./assets/oswald-latin-500-normal-DM85Di4w.woff",
 "./assets/oswald-latin-700-normal-UmC9Ev9x.woff",
 "./assets/oswald-latin-700-normal-vy6hmKSr.woff2",
 "./assets/overlay-DDf_agS4.js",
 "./assets/play-DDRuqWou.js",
 "./assets/players-7KYzHFNo.js",
 "./assets/practice-01hPB442.css",
 "./assets/practice-BnSQ4x4Q.js",
 "./assets/setup-obxqoTGb.js",
 "./assets/team-DE4023XW.js",
 "./assets/watch-2FbRVE49.js",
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
