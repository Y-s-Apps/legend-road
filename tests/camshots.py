# 試合カメラの試作を、決めた時刻まで進めて撮る：python3 tests/camshots.py [秒 ...]（既定は 走り・シュート前後・止まるところ）
# 出力は tests/out/cam_*.png と、タイトルの title.png。実時間では動かさず、1/30秒ずつ進める
import os, sys, subprocess, time, base64
from playwright.sync_api import sync_playwright
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE); OUT = os.path.join(HERE, 'out'); os.makedirs(OUT, exist_ok=True)
times = [float(a) for a in sys.argv[1:]] or [2.0, 5.0, 7.75, 7.95, 8.3, 9.6]
srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8770', '--bind', '127.0.0.1'], cwd=os.path.join(ROOT, 'docs'), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(0.6)
try:
    with sync_playwright() as p:
        b = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        ctx = b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, is_mobile=True, has_touch=True)
        ctx.add_init_script("try{localStorage.setItem('legend-road.settings.v1', JSON.stringify({quality:'high',installHintClosed:true}))}catch(e){}")
        pg = ctx.new_page(); pg.on('pageerror', lambda e: print('PAGE ERROR', e))
        pg.goto('http://127.0.0.1:8770/'); pg.wait_for_selector('.title h1', timeout=60000)
        pg.evaluate("document.fonts.load('700 64px Oswald')"); pg.wait_for_timeout(1500); pg.evaluate("window.__LR.stage.paused = true; window.__LR.stage.frame(0.016)")
        pg.screenshot(path=os.path.join(OUT, 'title.png')); print('title')
        pg.evaluate("window.__LR.stage.paused = false; window.__LR.goCameraTest()"); pg.wait_for_selector('.camtest')   # タイトルの「試合を見る」は試合エンジンの画面になったので、試作の場面は直接開く
        pg.evaluate("window.__LR.stage.paused = true"); t = 0.0
        pg.evaluate("document.querySelector('.camtest').click()")   # 最初から
        for T in times:
            n = max(0, round((T - t) * 30)); t += n / 30
            pg.evaluate(f"for (let i = 0; i < {n}; i++) window.__LR.stage.update(1 / 30, 0); window.__LR.stage.frame(0.0001)")
            pg.screenshot(path=os.path.join(OUT, f'cam_{T:.2f}.png')); print('cam', T)
        b.close()
finally:
    srv.terminate()
