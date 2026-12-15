# 外で作った選手モデルの頭と首を、ゲームの光で見る：python3 tests/face.py player.glb [face_01.png] [head_detail.png] [beard_01.png] [scalp_short.png]
# 出力：tests/out/face_review.jpg（上：頭のアップ 正面・斜め前・横・斜め後ろ・後ろ／下：全身・試合カメラ）
import os, sys, subprocess, time, base64, io
from playwright.sync_api import sync_playwright
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE); OUT = os.path.join(HERE, 'out'); os.makedirs(OUT, exist_ok=True)
args = sys.argv[1:]
glb = next((a for a in args if a.endswith('.glb')), os.path.join(ROOT, 'model-spec', 'reference_player.glb'))
pngs = [a for a in args if a.endswith('.png')]
pick = lambda key: next((a for a in pngs if key in os.path.basename(a)), None)
face, detail, beard, scalp = pick('face'), pick('detail'), pick('beard'), pick('scalp')
b64 = lambda f: base64.b64encode(open(f, 'rb').read()).decode()
srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8774', '--bind', '127.0.0.1'], cwd=os.path.join(ROOT, 'docs'), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(0.6)
try:
    with sync_playwright() as p:
        b = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        pg = b.new_page(viewport={'width': 360, 'height': 420}); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.goto('http://127.0.0.1:8774/'); pg.wait_for_selector('.title h1', timeout=60000)
        pg.evaluate("document.fonts.load('700 64px Oswald').then(() => window.__LR.lab())"); pg.wait_for_timeout(300)
        pg.evaluate("(b64) => { const s = atob(b64), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); window.__glb = u.buffer; }", b64(glb))
        opts = {}
        for key, f in (('face', face), ('headDetail', detail), ('beard', beard), ('scalp', scalp)):
            if f: opts[key] = 'data:image/png;base64,' + b64(f)
        pg.evaluate("""async (o) => { const L = window.__lab, x = {};
            for (const k in o) x[k] = await L.img(o[k]);
            await L.spawnGLB(window.__glb.slice(0), x); L.speed(0); for (let i = 0; i < 30; i++) L.update(1 / 60); }""", opts)
        def grab(view, w=360, h=420):
            pg.set_viewport_size({'width': w, 'height': h})
            url = pg.evaluate(f"(() => {{ const L = window.__lab; L.view({view}); return window.__LR.stage.frame(0).toDataURL('image/png'); }})()")
            return Image.open(io.BytesIO(base64.b64decode(url.split(',')[1]))).convert('RGB')
        top = [grab(v) for v in ("'front', 1.05, 1.66", "'qf', 1.05, 1.66", "'side', 1.05, 1.66", "'qb', 1.05, 1.64", "'back', 1.05, 1.64")]
        bot = [grab("'qf', 4.6, 0.95", 360, 640), grab("'back', 4.6, 0.95", 360, 640), grab("'game'", 640, 640)]
        W = 360 * 5; im = Image.new('RGB', (W, 420 + 640), '#101820')
        for i, f in enumerate(top): im.paste(f, (i * 360, 0))
        x = 0
        for f in bot: im.paste(f, (x, 420)); x += f.width
        im.save(os.path.join(OUT, 'face_review.jpg'), quality=90)
        print('tests/out/face_review.jpg', '顔の画像：' + (os.path.basename(face) if face else 'なし（ゲームの簡単な顔）'), 'エラー：' + ('なし' if not errs else ' / '.join(errs[:3])))
        b.close()
finally:
    srv.terminate()
