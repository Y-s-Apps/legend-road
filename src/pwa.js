// ホーム画面に追加して遊ぶための仕組み：Service Worker の登録、新しい版の案内、追加の案内
import { settings } from './settings.js';
import { toast } from './ui.js';

export const isStandalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const isIOS = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

let deferredPrompt = null, registration = null, askUpdate = null;
const LAST = 'legend-road.lastVersion';
export const pwa = {
  version: '開発版', canInstall: () => !!deferredPrompt,
  // 設定の「更新を確かめる」：新しい版があれば案内を出す。戻り値は 'found' | 'latest' | 'offline' | 'unsupported'
  async checkUpdate() {
    if (!registration) return 'unsupported';
    if (registration.waiting) { askUpdate?.(registration.waiting); return 'found'; }
    try { await registration.update(); } catch { return 'offline'; }
    const w = registration.installing || registration.waiting;
    if (!w) return 'latest';
    if (w.state !== 'installed') await new Promise((ok) => { w.addEventListener('statechange', () => { if (w.state === 'installed' || w.state === 'redundant') ok(); }); setTimeout(ok, 20000); });
    if (registration.waiting) { askUpdate?.(registration.waiting); return 'found'; }
    return 'latest';
  },
};

// 版がわかったら、画面に知らせる。前に開いたときと版が変わっていたら「新しい版になりました」
// （iPhone はアプリが裏で閉じられると、次に開いたとき案内なしで新しい版に切り替わることがあるので、切り替わったことをここで伝える）
function gotVersion(v) {
  if (!v || v === pwa.version) return;
  pwa.version = v;
  let prev = null;
  try { prev = localStorage.getItem(LAST); localStorage.setItem(LAST, v); } catch {}
  if (prev && prev !== v) toast('新しい版になりました');
  dispatchEvent(new CustomEvent('lr:version', { detail: v }));
}

export function initPWA(onUpdateReady) {
  addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferredPrompt = e; });
  if (!('serviceWorker' in navigator) || !import.meta.env.PROD) return;
  let askedReload = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (askedReload) location.reload(); });
  navigator.serviceWorker.addEventListener('message', (e) => { if (e.data?.type === 'VERSION') gotVersion(e.data.version); });
  navigator.serviceWorker.register('./sw.js').then((reg) => {
    registration = reg;
    const ask = askUpdate = (w) => onUpdateReady(() => { askedReload = true; w.postMessage('SKIP_WAITING'); });
    if (reg.waiting && navigator.serviceWorker.controller) ask(reg.waiting);
    reg.addEventListener('updatefound', () => {
      const w = reg.installing;
      w?.addEventListener('statechange', () => { if (w.state === 'installed' && navigator.serviceWorker.controller) ask(w); });
    });
    const check = () => reg.update().catch(() => {});
    document.addEventListener('visibilitychange', () => { if (!document.hidden) check(); });
    setInterval(check, 30 * 60 * 1000);
    // 版は、いま画面を受け持っている Service Worker に聞く（待っている新しい版ではなく）
    const askVersion = () => navigator.serviceWorker.controller?.postMessage('VERSION');
    askVersion(); navigator.serviceWorker.ready.then(askVersion);
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (!askedReload) askVersion(); });   // 「更新する」のときは読み直した後で聞く
  }).catch(() => {});
}

// ホーム画面への追加の案内（ホーム画面から開いているときは出さない）
export function installHint() {
  if (isStandalone() || settings.get('installHintClosed')) return null;
  if (deferredPrompt) {
    return { text: 'ホーム画面に追加すると、全画面で遊べます', action: 'ホーム画面に追加', run: async () => { deferredPrompt.prompt(); await deferredPrompt.userChoice; deferredPrompt = null; } };
  }
  if (isIOS()) {
    return { text: 'Safariの共有ボタン（□に↑）→「ホーム画面に追加」で、全画面で遊べます', action: null };
  }
  if (/Android/.test(navigator.userAgent)) {
    return { text: 'Chromeの右上「︙」→「ホーム画面に追加」で、全画面で遊べます', action: null };
  }
  return null;
}

export function closeInstallHint() { settings.set('installHintClosed', true); toast('設定からいつでも見られます'); }
