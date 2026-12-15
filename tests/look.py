# 選手モデルの「描き方」の違いを並べて撮る：python3 tests/look.py player.glb [face_01.png] [head_detail.png] [scalp_short.png] [normal_map.png] [--closeup]
# 行：A 今の描き方（光り方が全身同じ）／B 部位ごとの光り方＋映り込み／C さらに法線マップ（normal_map.png があるとき）
# 列：頭のアップ 正面・斜め前・横、上半身 斜め前。--closeup でアップ用の光（斜め上前の主光＋後ろからのふちの光）
# 出力：tests/out/look_compare.jpg（--closeup のときは look_compare_closeup.jpg）
import os, sys, subprocess, time, base64, io
from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw, ImageFont
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE); OUT = os.path.join(HERE, 'out'); os.makedirs(OUT, exist_ok=True)
args = sys.argv[1:]
closeup = '--closeup' in args
glb = next((a for a in args if a.endswith('.glb')), os.path.join(ROOT, 'model-spec', 'reference_player.glb'))
pngs = [a for a in args if a.endswith('.png')]
pick = lambda key: next((a for a in pngs if key in os.path.basename(a)), None)
files = {'face': pick('face'), 'headDetail': pick('detail'), 'scalp': pick('scalp'), 'normalMap': pick('normal')}
b64 = lambda f: base64.b64encode(open(f, 'rb').read()).decode()
rows = [('A 今の描き方', {'flatLook': True}, False), ('B 部位ごとの光り方＋映り込み', {}, True)]
if files['normalMap']: rows.append(('C B＋法線マップ', {'useNormal': True}, True))
views = [("'front', 0.75, 1.66", 300, 360), ("'qf', 0.75, 1.66", 300, 360), ("'side', 0.75, 1.66", 300, 360), ("'qf', 2.3, 1.35", 300, 360)]
srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8775', '--bind', '127.0.0.1'], cwd=os.path.join(ROOT, 'docs'), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(0.6)
try:
    with sync_playwright() as p:
        b = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        pg = b.new_page(viewport={'width': 300, 'height': 360}); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.add_init_script("localStorage.setItem('legend-road.settings.v1', JSON.stringify({quality:'high'}))")
        pg.goto('http://127.0.0.1:8775/'); pg.wait_for_selector('.title h1', timeout=60000)
        pg.evaluate("document.fonts.load('700 64px Oswald').then(() => window.__LR.lab())"); pg.wait_for_timeout(300)
        pg.evaluate("(b64) => { const s = atob(b64), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); window.__glb = u.buffer; }", b64(glb))
        imgs = {k: 'data:image/png;base64,' + b64(f) for k, f in files.items() if f}
        pg.evaluate("async (o) => { const L = window.__lab; window.__imgs = {}; for (const k in o) window.__imgs[k] = await L.img(o[k]); }", imgs)
        shots = []
        for label, opt, env in rows:
            pg.evaluate("""async ([opt, env, closeup]) => { const L = window.__lab, I = window.__imgs, x = { ...opt };
                for (const k of ['face', 'headDetail', 'scalp']) if (I[k]) x[k] = I[k];
                if (opt.useNormal && I.normalMap) x.normalMap = I.normalMap;
                await L.look({ env, closeup });
                await L.spawnGLB(window.__glb.slice(0), x); L.speed(0); for (let i = 0; i < 30; i++) L.update(1 / 60); }""", [opt, env, closeup])
            row = []
            for v, w, h in views:
                pg.set_viewport_size({'width': w, 'height': h})
                url = pg.evaluate(f"(() => {{ const L = window.__lab; L.view({v}); return window.__LR.stage.frame(0).toDataURL('image/png'); }})()")
                row.append(Image.open(io.BytesIO(base64.b64decode(url.split(',')[1]))).convert('RGB'))
            shots.append((label, row))
        f = ImageFont.truetype('/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc', 22)
        W = 300 * len(views); im = Image.new('RGB', (W, len(shots) * (360 + 40)), '#101820'); d = ImageDraw.Draw(im)
        for r, (label, row) in enumerate(shots):
            y = r * 400; d.text((12, y + 6), label, font=f, fill='#b6f23a')
            for i, s in enumerate(row): im.paste(s, (i * 300, y + 40))
        name = 'look_compare_closeup.jpg' if closeup else 'look_compare.jpg'
        im.save(os.path.join(OUT, name), quality=90)
        print('tests/out/' + name, 'エラー：' + ('なし' if not errs else ' / '.join(errs[:3])))
        b.close()
finally:
    srv.terminate()
