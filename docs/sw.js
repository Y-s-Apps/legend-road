// LEGEND ROAD の Service Worker（版とファイル一覧は vite.config.js がビルド時に埋める）
const VERSION = '1c0c6319af';
const CACHE = 'legend-road-' + VERSION;
const FILES = [
 "./",
 "./assets/RoomEnvironment-D7oC5IH9.js",
 "./assets/ball-B8lWfc3g.js",
 "./assets/ball3d-B9kyan5s.js",
 "./assets/career-CshjRrHL.js",
 "./assets/career-DIVgLkW3.js",
 "./assets/const-DOA-YCfe.js",
 "./assets/controls-CCwrePj4.js",
 "./assets/create-BRt8qSaU.js",
 "./assets/cutil-B0cuW-CV.js",
 "./assets/edit-B2ogtMON.js",
 "./assets/engine-BaFPKrKn.js",
 "./assets/gesture-CHXaoCU9.js",
 "./assets/gltfPlayer-fhgWO-p1.js",
 "./assets/ground-BYPl7q3n.js",
 "./assets/hall-zGkmDrHH.js",
 "./assets/howto-BPSBrsml.js",
 "./assets/index-C-ilw-FO.css",
 "./assets/index-DT0Uavv4.js",
 "./assets/kits-CkTIIbTy.js",
 "./assets/live-Lu5hXtFf.js",
 "./assets/matchview-BFqlcy8E.js",
 "./assets/msound-DypMHuHl.js",
 "./assets/offers-CY-HHMQm.js",
 "./assets/oswald-latin-500-normal-B-eyT0Dw.woff2",
 "./assets/oswald-latin-500-normal-DM85Di4w.woff",
 "./assets/oswald-latin-700-normal-UmC9Ev9x.woff",
 "./assets/oswald-latin-700-normal-vy6hmKSr.woff2",
 "./assets/overlay-Z3mrjUjI.js",
 "./assets/play-CvkW1Y5o.js",
 "./assets/players-7KYzHFNo.js",
 "./assets/practice-CNHv00X2.js",
 "./assets/practice-CuaGVgvF.css",
 "./assets/setup-Kq1lgRPv.js",
 "./assets/team-Bl37_cPa.js",
 "./assets/watch-CCTMIlQo.js",
 "./audio/bed.mp3",
 "./audio/cheer_b.mp3",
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
 "./models/face_01.png",
 "./models/hair_strands.png",
 "./models/hair_strands_curly.png",
 "./models/head_detail.png",
 "./models/player.glb",
 "./models/player_hi.glb",
 "./models/scalp_buzz.png",
 "./models/scalp_fade.png",
 "./models/scalp_full.png",
 "./motions/celebrate.json",
 "./motions/cut_180.json",
 "./motions/header.json",
 "./motions/pass_l.json",
 "./motions/pass_r.json",
 "./motions/run_jog.json",
 "./motions/run_sprint.json",
 "./motions/shot_l.json",
 "./motions/shot_r.json",
 "./motions/stop.json"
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
