# 画面を撮るだけの小さなスクリプト：python3 tests/shot.py title|camtest [待ち秒]
import os, sys, subprocess, time
from playwright.sync_api import sync_playwright
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE); OUT = os.path.join(HERE, 'out'); os.makedirs(OUT, exist_ok=True)
what = sys.argv[1] if len(sys.argv) > 1 else 'title'; wait = float(sys.argv[2]) if len(sys.argv) > 2 else 2.5
srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8767', '--bind', '127.0.0.1'], cwd=os.path.join(ROOT, 'docs'), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(0.6)
try:
    with sync_playwright() as p:
        b = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        ctx = b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, is_mobile=True, has_touch=True)
        ctx.add_init_script("try{localStorage.setItem('legend-road.settings.v1', JSON.stringify({quality:'high',installHintClosed:true}))}catch(e){}")
        pg = ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.goto('http://127.0.0.1:8767/'); pg.wait_for_selector('.title h1', timeout=60000)
        if what == 'camtest': pg.click('#cam'); pg.wait_for_selector('.camtest')
        pg.wait_for_timeout(wait * 1000); pg.screenshot(path=os.path.join(OUT, f'{what}.png')); print(what, 'ok', errs[:3]); b.close()
finally:
    srv.terminate()
