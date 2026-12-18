# GLB の選手の顔を大きく撮る（アップ用の光）：python3 tests/closeup.py player.glb [face_01.png head_detail.png brows.png scalp_full.png hair_strands.png normal_map.png] [--style volume] [--face a]
# 出力：tests/out/closeup.jpg（正面・斜め前・横・斜め後ろ・後ろ の頭、上半身、全身の後ろ）
import os, sys, subprocess, time, base64, io
from playwright.sync_api import sync_playwright
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE); OUT = os.path.join(HERE, 'out'); os.makedirs(OUT, exist_ok=True)
args = sys.argv[1:]; glb = next((a for a in args if a.endswith('.glb')), os.path.join(ROOT, 'public/models/player_hi.glb')); pngs = [a for a in args if a.endswith('.png')]
style = args[args.index('--style') + 1] if '--style' in args else 'short'
face = args[args.index('--face') + 1] if '--face' in args else 'a'
name = args[args.index('--out') + 1] if '--out' in args else 'closeup.jpg'
mdir = os.path.dirname(os.path.abspath(glb))
if not pngs:
    scalp_map = {'fade': 'scalp_fade.png', 'twoblock': 'scalp_fade.png', 'buzz': 'scalp_buzz.png', 'center': 'scalp_part.png'}
    strand_map = {'curly': 'hair_strands_curly.png', 'buzz': None}
    for fn in ('face_01.png', 'head_detail.png', 'brows.png', scalp_map.get(style, 'scalp_full.png'), strand_map.get(style, 'hair_strands.png')):
        if fn and os.path.exists(os.path.join(mdir, fn)): pngs.append(os.path.join(mdir, fn))
pick = lambda key: next((a for a in pngs if key in os.path.basename(a)), None)
files = {'face': pick('face'), 'headDetail': pick('detail'), 'brows': pick('brows'), 'scalp': pick('scalp'), 'hairStrands': pick('strands'), 'normalMap': pick('normal'), 'beard': pick('beard')}
b64 = lambda f: base64.b64encode(open(f, 'rb').read()).decode()
srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8783', '--bind', '127.0.0.1'], cwd=os.path.join(ROOT, 'docs'), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(0.6)
try:
    with sync_playwright() as p:
        b = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        pg = b.new_page(viewport={'width': 420, 'height': 480}); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.add_init_script("try{localStorage.setItem('legend-road.settings.v1', JSON.stringify({quality:'high',installHintClosed:true}))}catch(e){}")
        pg.goto('http://127.0.0.1:8783/'); pg.wait_for_selector('.title h1', timeout=60000)
        pg.evaluate("document.fonts.load('700 64px Oswald').then(() => window.__LR.lab())"); pg.wait_for_timeout(300)
        pg.evaluate("(b64) => { const s = atob(b64), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); window.__glb = u.buffer; }", b64(glb))
        pg.evaluate("""async ([o, style, face]) => { const L = window.__lab, x = { hairStyle: style, faceShape: face, res: 2048 };
            for (const k in o) x[k] = await L.img(o[k]);
            await L.look({ env: true, closeup: true });
            await L.spawnGLB(window.__glb.slice(0), x); L.speed(0); for (let i = 0; i < 30; i++) L.update(1 / 60); }""", [{k: 'data:image/png;base64,' + b64(f) for k, f in files.items() if f}, style, face])
        def grab(view, w=420, h=480):
            pg.set_viewport_size({'width': w, 'height': h})
            url = pg.evaluate(f"(() => {{ const L = window.__lab; L.view({view}); return window.__LR.stage.frame(0).toDataURL('image/png'); }})()")
            return Image.open(io.BytesIO(base64.b64decode(url.split(',')[1]))).convert('RGB')
        top = [grab(v) for v in ("'front', 1.6, 1.685, 11.5", "'qf', 1.65, 1.685, 12.5", "'side', 1.7, 1.685, 14.0", "'qb', 1.75, 1.68, 12.2", "'back', 1.75, 1.68, 12.0")]
        bot = [grab("'front', 1.5, 1.45", 420, 480), grab("'qf', 2.4, 1.3", 420, 480), grab("'back', 2.6, 1.25", 420, 480), grab("'qf', 4.6, 0.95", 420, 480), grab("'back', 4.6, 0.95", 420, 480)]
        im = Image.new('RGB', (420 * 5, 960), '#101820')
        for i, f in enumerate(top): im.paste(f, (i * 420, 0))
        for i, f in enumerate(bot): im.paste(f, (i * 420, 480))
        im.save(os.path.join(OUT, name), quality=90); print('tests/out/' + name, 'エラー：' + ('なし' if not errs else ' / '.join(errs[:3]))); b.close()
finally:
    srv.terminate()
