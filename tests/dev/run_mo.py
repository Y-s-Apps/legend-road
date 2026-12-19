# 開発用：走りのコマ撮りを、手で作る走りとモーションキャプチャ（CMU のジョグ）で並べる：python3 tests/dev/run_mo.py [速さ ...]
# 試合と同じ選手モデル（spawnPlayer の 'game'）を、横から。1行＝1つの速さの1周期（8 コマ）。上が手で作る走り、下が CMU → tests/out/run_mo.jpg
import os, sys, subprocess, time, base64, io
from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE)); OUT = os.path.join(ROOT, 'tests', 'out'); os.makedirs(OUT, exist_ok=True)
speeds = [float(a) for a in sys.argv[1:]] or [1.8, 3.0, 4.2]
srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8785', '--bind', '127.0.0.1'], cwd=os.path.join(ROOT, 'docs'), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(0.6)
try:
    with sync_playwright() as p:
        b = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        ctx = b.new_context(viewport={'width': 260, 'height': 340}, device_scale_factor=1)
        ctx.add_init_script("try{localStorage.setItem('legend-road.settings.v1', JSON.stringify({quality:'high',installHintClosed:true}))}catch(e){}")
        pg = ctx.new_page(); pg.on('pageerror', lambda e: print('PAGE ERROR', e))
        pg.goto('http://127.0.0.1:8785/'); pg.wait_for_selector('.title h1', timeout=60000)
        pg.evaluate("window.__LR.lab()"); pg.wait_for_timeout(300)
        pg.evaluate("(async () => { await window.__lab.motions(['run_jog']); await window.__lab.spawnModel({}, 'game'); })()"); pg.wait_for_timeout(4000)
        def grab():
            url = pg.evaluate("window.__lab.view('side', 5.2, 0.9); window.__LR.stage.frame(0).toDataURL('image/jpeg', 0.88)")
            return Image.open(io.BytesIO(base64.b64decode(url.split(',')[1]))).convert('RGB')
        rows = []
        for sp in speeds:
            for on in (False, True):
                pg.evaluate(f"window.__lab.player.userData.anim.runMo = {'true' if on else 'false'}; window.__lab.speed({sp}); window.__lab.move(true)")
                pg.evaluate("for (let i = 0; i < 120; i++) window.__lab.update(1 / 60)")
                per = (1.25 + 0.37 * sp) / sp; fr = []
                for i in range(8):
                    fr.append(grab()); pg.evaluate(f"for (let i = 0; i < 6; i++) window.__lab.update({per / 48})")
                rows.append((f'{sp} m/s ' + ('CMU' if on else '手で作る'), fr))
        w, h = rows[0][1][0].size
        im = Image.new('RGB', (w * 8, (h + 18) * len(rows)), '#101820'); d = ImageDraw.Draw(im)
        for r, (lab, fr) in enumerate(rows):
            for i, f in enumerate(fr): im.paste(f, (i * w, r * (h + 18) + 18))
            d.text((6, r * (h + 18) + 3), lab.replace('手で作る', 'hand'), fill=(230, 230, 230))
        im.save(os.path.join(OUT, 'run_mo.jpg'), quality=86); print('tests/out/run_mo.jpg', len(rows), 'rows')
        b.close()
finally:
    srv.terminate()
