# 試合を見る（試作）を撮る：python3 tests/watch.py [機種 ...]（se・15・max。既定は 15）
# 決めた組み合わせとシードで、キックオフ・試合中（広く・近く）・ゴールの前後・ハーフタイム・試合終了を撮る → tests/out/wt_機種_*.png、wt_sheet_機種.jpg
import os, sys, subprocess, time
from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE); OUT = os.path.join(HERE, 'out'); os.makedirs(OUT, exist_ok=True)
DEV = {'se': (375, 667), '15': (393, 852), 'max': (430, 932)}
devs = [a for a in sys.argv[1:] if a in DEV] or ['15']
srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8773', '--bind', '127.0.0.1'], cwd=os.path.join(ROOT, 'docs'), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(0.6); ok = True
try:
    with sync_playwright() as p:
        b = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        for dev in devs:
            W, H = DEV[dev]
            ctx = b.new_context(viewport={'width': W, 'height': H}, device_scale_factor=2, is_mobile=True, has_touch=True)
            ctx.add_init_script("try{localStorage.setItem('legend-road.settings.v1', JSON.stringify({quality:'high',installHintClosed:true,ver:2,matchMin:4}))}catch(e){}; window.__watchSeed = 21; window.__watchTeams = ['kashima', 'urawa'];")
            pg = ctx.new_page(); errs = []
            pg.on('pageerror', lambda e: errs.append(str(e)))
            pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' and 'ERR_' not in m.text else None)
            pg.goto('http://127.0.0.1:8773/'); pg.wait_for_selector('.title h1', timeout=60000); pg.wait_for_timeout(1200)
            pg.click('#cam'); pg.wait_for_selector('.watch', timeout=60000)
            pg.evaluate("window.__LR.stage.paused = true")
            shots = []; t = [0.0]
            def run(T):
                n = max(0, round((T - t[0]) * 30)); t[0] += n / 30
                pg.evaluate(f"(() => {{ for (let i = 0; i < {n}; i++) window.__LR.stage.update(1 / 30, 0); window.__LR.stage.frame(0.0001); }})()")
            def snap(name):
                path = os.path.join(OUT, f'wt_{dev}_{name}.png'); pg.screenshot(path=path); shots.append((name, path))
                over = pg.evaluate("[...document.querySelectorAll('.watch *')].filter((e) => e.offsetParent && (e.scrollWidth > e.clientWidth + 1)).map((e) => e.className).slice(0, 4)")
                if over: print('  はみ出し', name, over)
            run(1.0); snap('kickoff')
            run(14); snap('play1')
            pg.click('.vw button:nth-child(2)'); run(16); snap('near1'); run(19); snap('near2'); run(22); snap('near3')
            pg.click('.vw button:nth-child(1)')
            # 最初のゴールまで進める（なければ前半の終わりまで）
            g = pg.evaluate("(() => { const M = window.__watch.M; let n = 0; while (M.phase !== 'end' && !M.goals.length && n < 30 * 300) { window.__LR.stage.update(1 / 30, 0); n++; } return [n, M.goals.length, M.clock]; })()")
            t[0] += g[0] / 30; print('  ゴールまで', round(g[0] / 30, 1), '秒', g)
            run(t[0] + 0.3); snap('goal')
            run(t[0] + 2.0); snap('goal2')
            pg.evaluate("(() => { const M = window.__watch.M; let n = 0; while (M.phase !== 'half' && M.half === 1 && n < 30 * 400) { window.__LR.stage.update(1 / 30, 0); n++; } window.__LR.stage.frame(0.0001); })()"); snap('halftime')
            pg.click('.sp button:nth-child(3)')
            pg.evaluate("(() => { const M = window.__watch.M; let n = 0; while (M.phase !== 'end' && n < 30 * 600) { window.__LR.stage.update(1 / 30, 0); n++; } window.__LR.stage.frame(0.0001); })()"); pg.wait_for_timeout(300); snap('end')
            if errs: print('  エラー：', errs[:5]); ok = False
            cols = 5; tw = 300; th = int(tw * H / W); rows = (len(shots) + cols - 1) // cols
            sheet = Image.new('RGB', (cols * tw, rows * (th + 24)), (8, 12, 20)); dr = ImageDraw.Draw(sheet)
            for i, (n, pth) in enumerate(shots):
                im = Image.open(pth).convert('RGB').resize((tw, th)); x, y = (i % cols) * tw, (i // cols) * (th + 24)
                sheet.paste(im, (x, y + 24)); dr.text((x + 6, y + 4), n, fill=(200, 255, 46))
            sheet.save(os.path.join(OUT, f'wt_sheet_{dev}.jpg'), quality=85); print(f'tests/out/wt_sheet_{dev}.jpg（{len(shots)}枚）')
            ctx.close()
        b.close()
finally:
    srv.terminate()
print('OK' if ok else 'NG')
