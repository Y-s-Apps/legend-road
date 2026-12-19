// LEGEND ROAD の Service Worker（版とファイル一覧は vite.config.js がビルド時に埋める）
const VERSION = '409dc09f61';
const CACHE = 'legend-road-' + VERSION;
const FILES = [
 "./",
 "./assets/RoomEnvironment-BAZ-YbhR.js",
 "./assets/ball-Bi5oMEaj.js",
 "./assets/ball3d-BDzln5CM.js",
 "./assets/career-DGmLGjth.js",
 "./assets/career-DQAwqTen.js",
 "./assets/const-wZg5Wz6V.js",
 "./assets/controls-D-6s7Gbv.js",
 "./assets/create-CvPrxcEk.js",
 "./assets/cutil-CyB74CWF.js",
 "./assets/edit-VD2MRHM0.js",
 "./assets/engine-BiCpX03I.js",
 "./assets/gesture-DxaYezlU.js",
 "./assets/gltfPlayer-DbYQj7Ud.js",
 "./assets/ground-CGz5deZw.js",
 "./assets/hall-Ce0ndRvg.js",
 "./assets/howto-Cz4YkyHT.js",
 "./assets/index-9bMr3QZj.css",
 "./assets/index-DFzwT8So.js",
 "./assets/info-DZ24jgIH.js",
 "./assets/kits-DHljjCB4.js",
 "./assets/live-BilY3HES.js",
 "./assets/matchview-DXdQZ3Cc.js",
 "./assets/msound-DHKcY70s.js",
 "./assets/offers-BWl-GJWn.js",
 "./assets/oswald-latin-500-normal-B-eyT0Dw.woff2",
 "./assets/oswald-latin-500-normal-DM85Di4w.woff",
 "./assets/oswald-latin-700-normal-UmC9Ev9x.woff",
 "./assets/oswald-latin-700-normal-vy6hmKSr.woff2",
 "./assets/overlay-A0st3K6Y.js",
 "./assets/play-CwVfIWLW.js",
 "./assets/players-7KYzHFNo.js",
 "./assets/practice-CmwzyDSH.css",
 "./assets/practice-DHVCJ3-q.js",
 "./assets/setup-CnoYwFNr.js",
 "./assets/team-d11ZOjhe.js",
 "./assets/watch-Zk5Zh19p.js",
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
