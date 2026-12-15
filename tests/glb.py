# 外部の選手モデル（GLB）の読み込みテスト：python3 tests/glb.py [player.glb]（既定は model-spec/reference_player.glb）
# 1) model-spec/check_model.py で規格を調べる  2) ゲームに読み込み、今の選手と同じ角度・同じ動きで撮って並べる → tests/out/glb_compare.jpg
import os, sys, subprocess, time, base64, io
from playwright.sync_api import sync_playwright
from PIL import Image, ImageChops, ImageStat
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE); OUT = os.path.join(HERE, 'out'); os.makedirs(OUT, exist_ok=True)
glb = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'model-spec', 'reference_player.glb')
print(subprocess.run([sys.executable, os.path.join(ROOT, 'model-spec', 'check_model.py'), glb], capture_output=True, text=True).stdout.strip().splitlines()[-1])
srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8772', '--bind', '127.0.0.1'], cwd=os.path.join(ROOT, 'docs'), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(0.6)
try:
    with sync_playwright() as p:
        b = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        pg = b.new_page(viewport={'width': 300, 'height': 420}); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e))); pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
        pg.goto('http://127.0.0.1:8772/'); pg.wait_for_selector('.title h1', timeout=60000)
        pg.evaluate("document.fonts.load('700 64px Oswald').then(() => window.__LR.lab())"); pg.wait_for_timeout(300)
        # GLB はページへ直接わたす（Service Worker が間に入るので、ネットワークの差し替えは使わない）
        pg.evaluate("(b64) => { const s = atob(b64), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); window.__glb = u.buffer; }", base64.b64encode(open(glb, 'rb').read()).decode())
        def grab(js):
            url = pg.evaluate(f"(async () => {{ const L = window.__lab; {js}; return window.__LR.stage.frame(0).toDataURL('image/png'); }})()")
            return Image.open(io.BytesIO(base64.b64decode(url.split(',')[1]))).convert('RGB')
        shots = [('front', 0, "L.view('front', 4.6, 0.92)"), ('back', 0, "L.view('back', 4.6, 0.92)"), ('qf', 0, "L.view('qf', 1.6, 1.52)"), ('back_close', 0, "L.view('back', 1.9, 1.38)"),
                 ('run', 6.2, "L.view('side', 5.2, 0.95)"), ('kick', 3.2, "L.view('qf', 5.2, 0.95)")]
        rows = []
        for src in ('proc', 'glb'):
            row = []
            for name, sp, view in shots:
                pg.evaluate("window.__lab.spawn()" if src == 'proc' else "window.__lab.spawnGLB(window.__glb.slice(0))")
                pg.evaluate(f"(() => {{ const L = window.__lab, a = L.player.userData.anim; a.t = 0; a.phase = 0; L.speed({sp}); for (let i = 0; i < 90; i++) L.update(1 / 60); if ('{name}' === 'kick') {{ a.kick({{ type: 'shot', foot: 'R' }}); for (let i = 0; i < 17; i++) L.update(1 / 60); }} }})()")
                row.append(grab(view))
            rows.append(row)
        diffs = [ImageStat.Stat(ImageChops.difference(a, c)).mean for a, c in zip(*rows)]
        w, h = rows[0][0].size; im = Image.new('RGB', (w * len(shots), h * 2))
        for r, row in enumerate(rows):
            for i, f in enumerate(row): im.paste(f, (i * w, r * h))
        im.save(os.path.join(OUT, 'glb_compare.jpg'), quality=88)
        print('上：今の選手　下：GLB　→ tests/out/glb_compare.jpg')
        for (name, _, _), d in zip(shots, diffs): print(f'  {name:<11} 画素の差の平均 {sum(d) / 3:.2f}')
        print('エラー：' + ('なし' if not errs else ' / '.join(errs[:3])))
        b.close()
finally:
    srv.terminate()
