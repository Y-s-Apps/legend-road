# タイトル画面を3機種で確かめる：python3 tests/title_ui.py [se 15 max]
# - ホーム画面アプリの状態（uishots.py と同じ）で、はじめの演出をコマで止めて撮る（0・0.3・0.6・0.9・1.25 秒）→ tests/out/tl_機種_intro.jpg、最後のコマ tl_機種.png
# - ロゴ・タグライン・ボタン・版が画面の中で重ならない、ボタンの高さ 44px 以上、ロゴの左右に 16px 以上
# - 3D の選手（頭から足もとのボールまで）が、タグラインとボタンのあいだに入る（ボタンに隠れない）
# - 演出は 1.2 秒までに終わる。はじめのコマでもボタンが押せる（いちばん上にある）
# - 2回目（試合を見るから戻る）は 0.25 秒まで。動きを減らす設定では演出なし
# - ブラウザで開いたとき（ホーム画面への追加の案内が出る）も、選手が案内とボタンに隠れない
import os, sys, subprocess, time, json
from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw, ImageFont
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE); OUT = os.path.join(HERE, 'out'); os.makedirs(OUT, exist_ok=True)
DEVICES = {'se': (375, 667, 20, 0), '15': (393, 852, 59, 34), 'max': (430, 932, 59, 34)}
want = [a for a in sys.argv[1:] if a in DEVICES] or list(DEVICES)
PORT = 8791
srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(PORT), '--bind', '127.0.0.1'], cwd=os.path.join(ROOT, 'docs'), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(0.6)
FONT = next((p for p in ('/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc', '/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc') if os.path.exists(p)), None)
ok = True
def check(name, cond, info=''):
    global ok
    ok = ok and bool(cond)
    print(('  OK  ' if cond else '  NG  ') + name + (f'  {info}' if info else ''))

# 画面の部品の位置と、3D の選手を画面に写した位置
MEASURE = r"""(() => {
  const r = (q) => { const e = document.querySelector(q); if (!e || e.hidden) return null; const b = e.getBoundingClientRect(); return { x: b.left, y: b.top, w: b.width, h: b.height, b: b.bottom, r: b.right }; };
  const btns = [...document.querySelectorAll('.title-menu .btn')].map((e) => { const b = e.getBoundingClientRect(); return { id: e.id, x: b.left, y: b.top, w: b.width, h: b.height, b: b.bottom, r: b.right }; });
  const cam = window.__LR.stage.camera; cam.updateMatrixWorld();
  const V = cam.matrixWorldInverse.elements, P = cam.projectionMatrix.elements, W = innerWidth, H = innerHeight;
  const proj = ([x, y, z]) => {
    const v = [0, 1, 2, 3].map((i) => V[i] * x + V[4 + i] * y + V[8 + i] * z + V[12 + i]);
    const c = [0, 1, 2, 3].map((i) => P[i] * v[0] + P[4 + i] * v[1] + P[8 + i] * v[2] + P[12 + i] * v[3]);
    return [(c[0] / c[3] * 0.5 + 0.5) * W, (0.5 - c[1] / c[3] * 0.5) * H];
  };
  // 選手は (0, 0, 6)、身長 1.8m（髪で 1.84m）。足もとのボールは (0.42, 0.11, 5.72)、半径 0.11
  const pts = [[0, 1.84, 6], [-0.32, 0, 6], [0.32, 0, 6], [0.42, 0, 5.72], [0.53, 0.11, 5.72], [-0.3, 1.45, 6], [0.3, 1.45, 6]].map(proj);
  const ys = pts.map((p) => p[1]), xs = pts.map((p) => p[0]);
  const hit = (q) => { const e = document.querySelector(q), b = e.getBoundingClientRect(), t = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2); return !!t && (t === e || e.contains(t)); };
  const anims = document.getAnimations().map((a) => { const t = a.effect.getComputedTiming(); return t.delay + t.activeDuration; });
  return { W, H, logo: r('.title-logo svg'), tag: r('.tagline span'), mute: r('#mute'), ver: r('.ver'), install: r('.install'), btns,
    player: { top: Math.min(...ys), bottom: Math.max(...ys), left: Math.min(...xs), right: Math.max(...xs) }, hitNew: hit('#new'), hitPlay: hit('#play'),
    animEnd: anims.length ? Math.max(...anims) : 0, nAnim: anims.length, cls: document.querySelector('.title').className };
})()"""

def overl(a, b):
    return a and b and a['x'] < b['r'] - 0.5 and b['x'] < a['r'] - 0.5 and a['y'] < b['b'] - 0.5 and b['y'] < a['b'] - 0.5

def layout(dev, m, label):
    W, H = m['W'], m['H']
    lg, tg, mu, ve = m['logo'], m['tag'], m['mute'], m['ver']
    check(f'{label}: ロゴの左右に 16px 以上', lg['x'] >= 16 and W - lg['r'] >= 16, f"左 {lg['x']:.0f}・右 {W - lg['r']:.0f}・幅 {lg['w']:.0f}×{lg['h']:.0f}")
    check(f'{label}: ロゴが音のボタンに重ならない', not overl(lg, mu), f"ロゴの上 {lg['y']:.0f}・音のボタンの下 {mu['b']:.0f}")
    check(f'{label}: タグラインがロゴの下', tg['y'] >= lg['b'] - 1, f"{tg['y']:.0f}〜{tg['b']:.0f}")
    hs = [b['h'] for b in m['btns']]
    check(f'{label}: ボタンの高さ 44px 以上', min(hs) >= 44, ' '.join(f'{b["id"]} {b["h"]:.0f}' for b in m['btns']))
    bad = [(a['id'], b['id']) for i, a in enumerate(m['btns']) for b in m['btns'][i + 1:] if overl(a, b)]
    check(f'{label}: ボタンどうしが重ならない', not bad, str(bad) if bad else '')
    top = min(b['y'] for b in m['btns']); bot = max(b['b'] for b in m['btns'])
    check(f'{label}: ボタンがタグラインより下・版より上', top >= tg['b'] and bot <= ve['y'], f"ボタン {top:.0f}〜{bot:.0f}・版 {ve['y']:.0f}")
    check(f'{label}: 版が画面の中', ve['b'] <= H, f"{ve['b']:.0f} / {H}")
    p = m['player']; lim = m['install']['y'] if m['install'] else top
    check(f'{label}: 選手がタグラインとボタンのあいだ', p['top'] >= tg['b'] - 2 and p['bottom'] <= lim + 2,
          f"選手 {p['top']:.0f}〜{p['bottom']:.0f}（高さ {p['bottom'] - p['top']:.0f}）・あいだ {tg['b']:.0f}〜{lim:.0f}")
    check(f'{label}: 選手が画面の横の中', p['left'] >= 0 and p['right'] <= W, f"{p['left']:.0f}〜{p['right']:.0f}")

try:
    with sync_playwright() as pw:
        br = pw.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        font = ImageFont.truetype(FONT, 22) if FONT else ImageFont.load_default()
        for dev in want:
            W, H, st, sb = DEVICES[dev]
            print(f'[{dev}] {W}×{H}')
            short = H - st if st >= 47 else H
            ctx = br.new_context(viewport={'width': W, 'height': short}, screen={'width': W, 'height': H}, device_scale_factor=2, is_mobile=True, has_touch=True)
            ctx.add_init_script("try{localStorage.setItem('legend-road.settings.v1', JSON.stringify({quality:'high',installHintClosed:true}))}catch(e){}"
                                "Object.defineProperty(navigator, 'standalone', { get: () => true });"
                                f"document.addEventListener('DOMContentLoaded', () => {{ const s = document.createElement('style'); s.textContent = ':root {{ --st: {st}px !important; --sb: {sb}px !important; }}'; document.head.appendChild(s); }});")
            pg = ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
            # CSS の演出の時計を止めておく（開いた瞬間から、コマを決めて進める）
            cdp = ctx.new_cdp_session(pg); cdp.send('Animation.enable'); cdp.send('Animation.setPlaybackRate', {'playbackRate': 0})
            pg.goto(f'http://127.0.0.1:{PORT}/'); pg.wait_for_selector('.title h1', timeout=60000)
            pg.evaluate("window.__LR.stage.paused = true")
            pg.set_viewport_size({'width': W, 'height': H})
            pg.evaluate("document.fonts.load('700 16px Oswald')"); pg.wait_for_timeout(300)
            pg.evaluate("window.__LR.title().intro()")   # 3D の寄りもはじめから
            m0 = pg.evaluate(MEASURE)
            check('はじめは演出つき（intro）', 'intro' in m0['cls'], m0['cls'])
            check('演出は 1.2 秒までに終わる', 0 < m0['animEnd'] <= 1200, f"{m0['animEnd']:.0f}ms・{m0['nAnim']} 個")
            frames = []
            # はじめのコマ：演出をぜんぶ 0 に戻し、3D の寄りもはじめから
            pg.evaluate("document.getAnimations().forEach((a) => { a.pause(); a.currentTime = 0; }); window.__LR.stage.frame(0.0001)")
            prev = 0.0
            for T in (0.0, 0.3, 0.6, 0.9, 1.25):
                pg.evaluate(f"document.getAnimations().forEach((a) => {{ a.currentTime = {T * 1000}; }})")
                step = T - prev; prev = T
                pg.evaluate(f"(() => {{ let s = {step}; while (s > 1e-6) {{ const d = Math.min(0.05, s); window.__LR.stage.frame(d); s -= d; }} window.__LR.stage.frame(0.0001); }})()")
                path = os.path.join(OUT, f'tl_{dev}_{T:.2f}.png'); pg.screenshot(path=path); frames.append((T, path))
                if T == 0.0:
                    m = pg.evaluate(MEASURE)
                    check('はじめのコマでもボタンが押せる', m['hitNew'] and m['hitPlay'])
            pg.evaluate("document.getAnimations().forEach((a) => a.finish())"); cdp.send('Animation.setPlaybackRate', {'playbackRate': 1})
            m = pg.evaluate(MEASURE)
            layout(dev, m, '演出のあと')
            Image.open(frames[-1][1]).save(os.path.join(OUT, f'tl_{dev}.png'))
            # 一覧（演出のコマ）
            ims = [(f'{T:.2f}s', Image.open(pth).convert('RGB')) for T, pth in frames]
            hh = 760; row = [(lab, im.resize((round(im.width * hh / im.height), hh))) for lab, im in ims]
            sh = Image.new('RGB', (sum(im.width for _, im in row) + 12 * len(row), hh + 40), '#0b0f18'); d = ImageDraw.Draw(sh); x = 0
            for lab, im in row: sh.paste(im, (x, 40)); d.text((x + 6, 6), f'{dev} {lab}', font=font, fill='#b6f23a'); x += im.width + 12
            sh.save(os.path.join(OUT, f'tl_{dev}_intro.jpg'), quality=86)
            for T, pth in frames: os.remove(pth)
            # 2回目：試合を見る → 戻る
            pg.evaluate("window.__LR.stage.paused = false")
            pg.click('#cam'); pg.wait_for_selector('.camtest, .watch', timeout=30000); pg.wait_for_timeout(500)
            cdp.send('Animation.setPlaybackRate', {'playbackRate': 0})
            pg.evaluate("document.querySelector('.back')?.click()"); pg.wait_for_selector('.title h1', timeout=30000)
            m2 = pg.evaluate(MEASURE)
            pg.evaluate("document.getAnimations().forEach((a) => a.finish())"); cdp.send('Animation.setPlaybackRate', {'playbackRate': 1})
            check('2回目は短い演出（again）', 'again' in m2['cls'] and 0 < m2['animEnd'] <= 260, f"{m2['cls']}・{m2['animEnd']:.0f}ms")
            pg.wait_for_timeout(400); pg.evaluate("window.__LR.stage.paused = true; window.__LR.stage.frame(0.0001)")
            layout(dev, pg.evaluate(MEASURE), '2回目')
            if errs: print('  エラー：', errs[:3])
            check('エラーなし', not errs)
            ctx.close()
            # 動きを減らす設定：演出なし
            ctx = br.new_context(viewport={'width': W, 'height': H}, device_scale_factor=1, is_mobile=True, has_touch=True, reduced_motion='reduce')
            ctx.add_init_script("try{localStorage.setItem('legend-road.settings.v1', JSON.stringify({quality:'high',installHintClosed:true}))}catch(e){}")
            pg = ctx.new_page(); pg.goto(f'http://127.0.0.1:{PORT}/'); pg.wait_for_selector('.title h1', timeout=60000)
            m3 = pg.evaluate(MEASURE)
            check('動きを減らす設定では演出なし', m3['nAnim'] == 0, f"{m3['nAnim']} 個")
            ctx.close()
            # ブラウザで開いたとき：ホーム画面への追加の案内（iPhone の Safari）
            ctx = br.new_context(viewport={'width': W, 'height': H - (st if st >= 47 else 0) - 80}, device_scale_factor=2, is_mobile=True, has_touch=True,
                                 user_agent='Mozilla/5.0 (iPhone; CPU iPhone OS 26_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.1 Mobile/15E148 Safari/604.1')
            ctx.add_init_script("try{localStorage.setItem('legend-road.settings.v1', JSON.stringify({quality:'high'}))}catch(e){}")
            pg = ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
            pg.goto(f'http://127.0.0.1:{PORT}/'); pg.wait_for_selector('.title h1', timeout=60000); pg.wait_for_timeout(1500)
            pg.evaluate("window.__LR.stage.paused = true; window.__LR.stage.frame(0.0001)")
            m4 = pg.evaluate(MEASURE)
            check('ブラウザ：追加の案内が出る', m4['install'] is not None)
            if m4['install']:
                check('ブラウザ：案内がボタンとタグラインに重ならない', m4['install']['b'] <= min(b['y'] for b in m4['btns']) and m4['install']['y'] >= m4['tag']['b'])
            layout(dev, m4, 'ブラウザ（案内つき）')
            pg.screenshot(path=os.path.join(OUT, f'tl_{dev}_browser.png'))
            check('ブラウザ：エラーなし', not errs, str(errs[:2]))
            ctx.close()
        br.close()
finally:
    srv.terminate()
print('ALL OK' if ok else '問題あり')
sys.exit(0 if ok else 1)
