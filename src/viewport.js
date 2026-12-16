// 画面の大きさ（3Dの描画と、画面いっぱいの部品で共有する）
// iPhone でホーム画面から開いたとき（standalone）に、ステータスバーの下まで広げる設定（black-translucent）だと、
// innerHeight と「高さ 100%」がステータスバーの高さぶん短くなり、画面のいちばん下に黒い帯が残る（WebKit の既知の不具合）。
// そのときは画面そのものの高さ（screen.height。iPhone は向きによらず縦の値）を使う。
// iPhone のホーム画面アプリか：navigator.standalone（iOS だけにある）が true か、iOS で manifest の display（standalone・fullscreen）として開いているか
// （Android はナビゲーションバーぶん innerHeight が短いのが正しいので、ここに入れない）
const iosStandalone = () => navigator.standalone === true || ('standalone' in navigator && !!window.matchMedia?.('(display-mode: standalone), (display-mode: fullscreen)').matches);

export function appSize() {
  const w = innerWidth; let h = innerHeight;
  if (iosStandalone() && h > w) {
    const sh = Math.max(screen.width, screen.height);
    if (sh > h && sh - h <= 80) h = sh;      // ステータスバーぶん（47〜62pt）だけ短いときに限る
  }
  return { w, h };
}

// CSS の --app-h に高さを入れる（body・#stage・#ui・シートが使う）
// iOS 26 では、キーボードを閉じたあと表示の位置（visualViewport.offsetTop）が戻らず、画面がずれて下が切れたままになることがある（WebKit の既知の不具合）。
// 文字の入力から離れたら、いちばん上へ戻して大きさを入れなおす（ゆうてぃー「すべての画面で下が切れる」。背中の表記を入れたあとから）
// ホーム画面アプリでは、キーボードを一度出すと表示の高さが縮んだまま戻らない（強制終了するまで下に黒い帯）不具合もある。
// そのときは、画面いっぱいの要素を一瞬 display:none にして描きなおさせると、WebKit が高さを測りなおす（scrollTo や visualViewport を見るだけでは直らない）
let maxH = innerHeight;
function heal() {
  if (maxH - innerHeight <= 4) return false;   // 縮んだまま（ひっかかっている）のときだけ
  for (const id of ['stage', 'ui']) { const el = document.getElementById(id); if (!el) continue; el.style.display = 'none'; void el.offsetHeight; el.style.display = ''; }
  return true;
}
export function fitViewport() {
  const apply = () => { maxH = Math.max(maxH, innerHeight); document.documentElement.style.setProperty('--app-h', appSize().h + 'px'); };
  const reset = () => { if (scrollX || scrollY) scrollTo(0, 0); heal(); apply(); };
  apply();
  addEventListener('resize', apply);
  addEventListener('orientationchange', () => { maxH = 0; setTimeout(apply, 250); });
  addEventListener('focusout', (e) => { if (e.target?.matches?.('input, textarea')) { setTimeout(reset, 140); setTimeout(reset, 500); } });
  window.visualViewport?.addEventListener('resize', () => { if (!document.activeElement?.matches?.('input, textarea')) setTimeout(reset, 140); });
  return apply;
}
