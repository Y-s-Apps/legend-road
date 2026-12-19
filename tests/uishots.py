# UI の細部を見るために、スマホの大きさごとに全画面を撮る：python3 tests/uishots.py [機種 ...]
# 機種：se（375×667）、15（393×852）、max（430×932）。既定は3つとも。
# iPhone のホーム画面アプリ（standalone）も再現する：画面（screen）は機種の大きさ、innerHeight はステータスバーぶん短い（WebKit の不具合と同じ）。
# 出力：tests/out/ui_機種_画面.png と、つなげた tests/out/ui_sheet.jpg。あわせて、3Dの描画が画面の下まで届いているかを数字で確かめる
import os, sys, subprocess, time
from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw, ImageFont
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE); OUT = os.path.join(HERE, 'out'); os.makedirs(OUT, exist_ok=True)
DEVICES = {'se': (375, 667, 20, 0), '15': (393, 852, 59, 34), 'max': (430, 932, 59, 34)}   # 幅, 高さ, ステータスバー（上の安全域）, ホームバー（下の安全域）
want = [a for a in sys.argv[1:] if a in DEVICES] or list(DEVICES)
srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8778', '--bind', '127.0.0.1'], cwd=os.path.join(ROOT, 'docs'), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(0.6)
shots, ok = [], True
try:
    with sync_playwright() as p:
        b = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        for dev in want:
            W, H, st, sb = DEVICES[dev]
            short = H - st if st >= 47 else H      # ステータスバーぶん短く報告される（ノッチ・アイランドのある機種）
            ctx = b.new_context(viewport={'width': W, 'height': short}, screen={'width': W, 'height': H}, device_scale_factor=2, is_mobile=True, has_touch=True)
            ctx.add_init_script("try{localStorage.setItem('legend-road.settings.v1', JSON.stringify({quality:'high',installHintClosed:true}))}catch(e){}"
                                "Object.defineProperty(navigator, 'standalone', { get: () => true });"
                                f"document.addEventListener('DOMContentLoaded', () => {{ const s = document.createElement('style'); s.textContent = ':root {{ --st: {st}px !important; --sb: {sb}px !important; }}'; document.head.appendChild(s); }});")
            pg = ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
            pg.goto('http://127.0.0.1:8778/'); pg.wait_for_selector('.title h1', timeout=60000)
            pg.evaluate("document.fonts.load('700 64px Oswald')"); pg.wait_for_timeout(1200)
            # 3Dの描画の大きさ：画面（screen.height）まで届いているか
            r = pg.evaluate("(() => { const c = document.getElementById('stage'), b = c.getBoundingClientRect(); return { css: b.height, buf: c.height, dpr: devicePixelRatio, screen: screen.height, ui: document.getElementById('ui').getBoundingClientRect().height }; })()")
            full = abs(r['css'] - H) < 1 and abs(r['ui'] - H) < 1 and abs(r['buf'] - H * min(r['dpr'], 2)) < 2
            ok = ok and full
            print(f'{dev}: 画面 {W}×{H}、innerHeight {short}、3D {r["css"]:.0f}（描画 {r["buf"]}px）、UI {r["ui"]:.0f} →', '下まで届いている' if full else '足りない')
            def snap(name):
                pg.set_viewport_size({'width': W, 'height': H}); pg.wait_for_timeout(150); pg.evaluate('window.__LR.stage.frame(0.0001)')   # 大きさが変わると描画が消えるので描き直す
                path = os.path.join(OUT, f'ui_{dev}_{name}.png'); pg.screenshot(path=path)
                pg.set_viewport_size({'width': W, 'height': short}); shots.append((f'{dev} {name}', path))
            pg.evaluate("window.__LR.stage.paused = true; window.__LR.stage.frame(0.016)"); snap('title')
            pg.evaluate("window.__LR.stage.paused = false")
            pg.click('#set'); pg.wait_for_timeout(600); snap('settings')
            pg.evaluate("document.querySelector('.sheet-wrap')?.click()"); pg.wait_for_timeout(500)
            pg.click('#cam'); pg.wait_for_selector('.camtest')
            pg.evaluate("window.__LR.stage.paused = true; document.querySelector('.camtest').click()")
            t = 0.0
            for T in (1.0, 4.6):
                n = round((T - t) * 30); t += n / 30
                pg.evaluate(f"for (let i = 0; i < {n}; i++) window.__LR.stage.update(1 / 30, 0); window.__LR.stage.frame(0.0001)")
                snap(f'cam{T:.1f}')
            if errs: print('  エラー：', errs[:3]); ok = False
            ctx.close()
        b.close()
finally:
    srv.terminate()
# 一覧にする（横に並べて縮小）
f = ImageFont.truetype(next((q for q in ('/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc', '/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc') if os.path.exists(q))), 22)   # Noto がない環境は wqy
ims = [(lab, Image.open(pth).convert('RGB')) for lab, pth in shots]
hh = 900; row = [(lab, im.resize((round(im.width * hh / im.height), hh))) for lab, im in ims]
sheet = Image.new('RGB', (sum(im.width for _, im in row) + 12 * len(row), hh + 40), '#0b0f18'); d = ImageDraw.Draw(sheet); x = 0
for lab, im in row: sheet.paste(im, (x, 40)); d.text((x + 6, 6), lab, font=f, fill='#b6f23a'); x += im.width + 12
sheet.save(os.path.join(OUT, 'ui_sheet.jpg'), quality=85)
print('tests/out/ui_sheet.jpg', 'OK' if ok else '問題あり')
