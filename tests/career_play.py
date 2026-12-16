# キャリアの試合を3Dで遊ぶ流れを撮る：python3 tests/career_play.py [機種 ...]（既定は 15）
# 選手作成 → 入団 →（先発になるよう能力と信頼度を上げる）→ 練習 → メンバー発表（試合をする・結果だけ見る）→ 3Dの試合 → 残りを早送り → 試合結果
import os, sys, subprocess, time
from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE); OUT = os.path.join(HERE, 'out'); os.makedirs(OUT, exist_ok=True)
DEVICES = {'se': (375, 667, 20, 0), '15': (393, 852, 59, 34), 'max': (430, 932, 59, 34)}
want = [a for a in sys.argv[1:] if a in DEVICES] or ['15']
srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8782', '--bind', '127.0.0.1'], cwd=os.path.join(ROOT, 'docs'), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(0.6); ok = True
try:
    with sync_playwright() as p:
        b = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        for dev in want:
            W, H, st, sb = DEVICES[dev]; shots = []
            ctx = b.new_context(viewport={'width': W, 'height': H}, device_scale_factor=2, is_mobile=True, has_touch=True)
            ctx.add_init_script("try{localStorage.setItem('legend-road.settings.v1', JSON.stringify({quality:'high',installHintClosed:true,ver:2,matchMin:4}))}catch(e){}"
                                f"document.addEventListener('DOMContentLoaded', () => {{ const s = document.createElement('style'); s.textContent = ':root {{ --st: {st}px !important; --sb: {sb}px !important; }}'; document.head.appendChild(s); }});")
            pg = ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e))); pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' and 'ERR_' not in m.text else None)
            pg.goto('http://127.0.0.1:8782/'); pg.wait_for_selector('.title h1', timeout=90000); pg.wait_for_timeout(800)
            def snap(name):
                pg.wait_for_timeout(300)
                if not pg.evaluate('window.__LR.stage.paused'): pg.evaluate('window.__LR.stage.frame(0.0001)')
                path = os.path.join(OUT, f'cp_{dev}_{name}.png'); pg.screenshot(path=path); shots.append((name, path))
            click = lambda sel: (pg.click(sel), pg.wait_for_timeout(250))
            primary = lambda: click('.cv-foot .btn.primary, .mk-foot .btn.primary')
            click('#new'); pg.wait_for_selector('.slot'); click('.slot'); pg.wait_for_selector('.mk', timeout=60000); pg.wait_for_timeout(1200)
            pg.fill('input[aria-label="姓"]', '山田'); pg.fill('input[aria-label="名"]', '太郎'); pg.fill('input[aria-label="背中の表記"]', 'yamada')
            for i in range(5): primary(); pg.wait_for_timeout(600)
            pg.wait_for_selector('.offer', timeout=30000); pg.click('.offer:nth-of-type(1) .btn.primary'); pg.wait_for_selector('.me-card')
            # 先発に選ばれるように：能力と信頼度を上げる
            pg.evaluate("""(() => { const K = window.__LR.career(), s = K.session.state, me = s.me; for (const k in me.attrs) me.attrs[k] = Math.min(99, me.attrs[k] + 18); me.ovr += 18; me.trust = 100; me.cond = 5; K.session.save(); })()""")
            primary(); pg.wait_for_selector('.menu'); click('.menu button:has-text("フィジカル")'); click('.cv-foot [data-k="home"]'); primary()
            pg.wait_for_selector('.big-role'); snap('announce')
            role = pg.evaluate("document.querySelector('.big-role .r').textContent")
            print('  メンバー発表：', role)
            if not pg.query_selector('.cv-foot [data-k="live"]'): print('  NG：「試合をする」がない'); ok = False
            else:
                click('.cv-foot [data-k="live"]'); pg.wait_for_selector('.play', timeout=60000)
                pg.evaluate('window.__LR.stage.paused = true')
                pg.evaluate("(() => { for (let i = 0; i < 90; i++) window.__LR.stage.update(1 / 30, 0); window.__LR.stage.frame(0.0001); })()"); snap('live')
                tag = pg.evaluate("document.querySelector('.play .howto .tg').textContent"); print('  試合の案内：', tag)
                pg.evaluate("window.__play.finish(); for (let i = 0; i < 3; i++) window.__LR.stage.update(1 / 30, 0); window.__LR.stage.frame(0.0001)"); pg.wait_for_timeout(300); snap('live_end')
                click('.play .end .btn.primary'); pg.wait_for_selector('.res-big', timeout=30000); snap('result')
                pg.evaluate("document.querySelector('.cv-body').scrollTop = 9999"); snap('result_bottom')
                txt = pg.evaluate("document.querySelector('.res-big').textContent"); print('  結果：', txt[:60])
                if '評価点' not in txt: print('  NG：評価点がない'); ok = False
            if errs: print('  エラー：', errs[:5]); ok = False
            cols = 3; tw = 300; th = int(tw * H / W); rows = (len(shots) + cols - 1) // cols
            sheet = Image.new('RGB', (cols * tw, rows * (th + 24)), (8, 12, 20)); dr = ImageDraw.Draw(sheet)
            for i, (n, pth) in enumerate(shots):
                im = Image.open(pth).convert('RGB').resize((tw, th)); x, y = (i % cols) * tw, (i // cols) * (th + 24)
                sheet.paste(im, (x, y + 24)); dr.text((x + 6, y + 4), n, fill=(200, 255, 46))
            sheet.save(os.path.join(OUT, f'cp_sheet_{dev}.jpg'), quality=85); print(f'tests/out/cp_sheet_{dev}.jpg（{len(shots)}枚）')
            ctx.close()
        b.close()
finally:
    srv.terminate()
print('OK' if ok else 'NG')
