// 画面の大きさ（3Dの描画と、画面いっぱいの部品で共有する）
// iPhone でホーム画面から開いたとき（standalone）に、ステータスバーの下まで広げる設定（black-translucent）だと、
// innerHeight と「高さ 100%」がステータスバーの高さぶん短くなり、画面のいちばん下に黒い帯が残る（WebKit の既知の不具合）。
// そのときは画面そのものの高さ（screen.height。iPhone は向きによらず縦の値）を使う。
const iosStandalone = () => navigator.standalone === true;

export function appSize() {
  const w = innerWidth; let h = innerHeight;
  if (iosStandalone() && h > w) {
    const sh = Math.max(screen.width, screen.height);
    if (sh > h && sh - h <= 80) h = sh;      // ステータスバーぶん（47〜62pt）だけ短いときに限る
  }
  return { w, h };
}

// CSS の --app-h に高さを入れる（body・#stage・#ui・シートが使う）
export function fitViewport() {
  const apply = () => document.documentElement.style.setProperty('--app-h', appSize().h + 'px');
  apply();
  addEventListener('resize', apply);
  addEventListener('orientationchange', () => setTimeout(apply, 250));
  return apply;
}
