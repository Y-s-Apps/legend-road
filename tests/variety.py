# 髪型・髪色・顔のパターンを、ゲームと同じ読みこみ（models.js）で並べて撮る。
#   python3 tests/variety.py styles|colors|faces|races|face|mouth|parts|mix|camcmp|types|typesbig [--models DIR] [--detail hi|game|far] [--cam tele|wide] [--style S] [--hair #hex] [--face b] [--race eu] [--skin #hex] [--out 名前.jpg]
#   styles：髪型 10 × 正面・斜め前・横・斜め後ろ・後ろ / colors：髪色 7 × 髪型 6 / faces：顔 12 × 正面・斜め前・横・全身 / camcmp：カメラ2通り × 顔 12 / races：顔立ち 6 × 顔 8（--view front|qf|side）
# --light close|game|create：光（アップ用・スタジアム・選手作成の画面）。look：顔 4 × 3 方向で、質感と光を見る。types：顔のタイプ 4（looks.js の FACE_TYPES）× 3 方向
# --models を渡すと、モデルと画像をそのフォルダから読む（public/models に置く前の確かめ用）。出力：tests/out/variety_*.jpg
import os, sys, subprocess, time, base64, io, json, mimetypes
from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE); OUT = os.path.join(HERE, 'out'); os.makedirs(OUT, exist_ok=True)
args = sys.argv[1:]; mode = args[0] if args and not args[0].startswith('--') else 'styles'
opt = lambda k, d=None: args[args.index('--' + k) + 1] if '--' + k in args else d
models = opt('models'); detail = opt('detail', 'hi'); cam_mode = opt('cam', 'tele'); name = opt('out', f'variety_{mode}.jpg')
STYLES = ['short', 'volume', 'fade', 'twoblock', 'mash', 'curly', 'mohawk', 'buzz', 'fringe', 'center']
COLORS = [('black', '#2a2a30'), ('darkbrown', '#3d2b20'), ('brown', '#553a24'), ('lightbrown', '#86603a'), ('blond', '#cfae6c'), ('ash', '#a39c92'), ('red', '#74301f')]
FACES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l']
base = {k: opt(k) for k in ('hair', 'skin') if opt(k)}
if opt('style'): base['hairStyle'] = opt('style')
if opt('face'): base['faceShape'] = opt('face')
if opt('race'): base['race'] = opt('race')
# アップのカメラ：0.62m・28° だと鼻先まで 45cm しかなく中央が膨らんでほおが広く見えるため、既定は 1.6m・11.5°（望遠ポートレート）で撮る
if cam_mode == 'wide':
    HEAD = {'front': "'front', 0.62, 1.69, 28", 'qf': "'qf', 0.62, 1.69, 28", 'side': "'side', 0.62, 1.69, 28", 'qb': "'qb', 0.7, 1.685, 28", 'back': "'back', 0.7, 1.685, 28", 'top': "'front', 0.75, 1.72, 28"}
else:
    HEAD = {'front': "'front', 1.6, 1.685, 11.5", 'qf': "'qf', 1.65, 1.685, 12.5", 'side': "'side', 1.7, 1.685, 14.0", 'qb': "'qb', 1.75, 1.685, 12.2", 'back': "'back', 1.75, 1.685, 12.0", 'top': "'front', 1.8, 1.71, 12.5"}
HEAD.update(
    wide_front="'front', 0.62, 1.69, 28", tele_front="'front', 1.6, 1.685, 11.5",
    wide_qf="'qf', 0.62, 1.69, 28", tele_qf="'qf', 1.65, 1.685, 12.2",
    body="'qf', 2.4, 1.3",
    far6="'front', 6.0, 1.55, 7", far6q="'qf', 6.0, 1.55, 7",
    big_front="'front', 1.35, 1.68, 11.5", big_qf="'qf', 1.4, 1.68, 12.2", big_side="'side', 1.45, 1.68, 12.6",
    hand="'qf', 0.5, 0.84, 28, 0.2", handb="'back', 0.5, 0.84, 28, 0.2",
    mouth="'front', 0.7, 1.585, 9", mouthq="'qf', 0.7, 1.585, 9", eye="'front', 0.7, 1.66, 9",
    collar="'front', 0.62, 1.5, 28", collarb="'back', 0.62, 1.5, 28", shoulder="'qf', 0.8, 1.42, 28", upper="'front', 1.6, 1.42, 28", backfull="'back', 4.4, 0.95, 28"
)
if mode == 'styles': rows = [(s, [({**base, 'hairStyle': s}, v) for v in ('front', 'qf', 'side', 'qb', 'back')]) for s in STYLES]; cell = (300, 330)
elif mode == 'colors': rows = [(n, [({**base, 'hair': h, 'hairStyle': s}, 'qf') for s in ('short', 'fringe', 'center', 'twoblock', 'curly', 'buzz')]) for n, h in COLORS]; cell = (280, 310)
elif mode == 'faces': rows = [(f, [({'hairStyle': 'short', **base, 'faceShape': f}, v) for v in ('front', 'qf', 'side')] + [({'hairStyle': 'short', **base, 'faceShape': f}, 'body')]) for f in FACES]; cell = (320, 360)
elif mode == 'camcmp':
    rows = [(f'{f} (0.62m/28 vs 1.6m/11.5)', [({'hairStyle': 'short', **base, 'faceShape': f}, v) for v in ('wide_front', 'tele_front', 'wide_qf', 'tele_qf')]) for f in FACES]; cell = (280, 315)
elif mode == 'races':     # 顔立ち 6 × 顔のパターン 8（顔立ちごとにありがちな肌・髪・目の色で）
    RACE_LOOK = {'as': ('#e2ad82', '#2a2a30', None), 'eu': ('#e8c4a0', '#553a24', '#4a7199'), 'af': ('#7c4f35', '#17130f', '#3d2616'),
                 'la': ('#c99672', '#2e1f15', '#6a4428'), 'heu': ('#e2b48e', '#2e1f15', '#7b6131'), 'haf': ('#a9744f', '#17130f', '#3d2616')}
    view = opt('view', 'front')
    rows = [(r, [({'hairStyle': 'buzz' if r in ('af', 'haf') else 'short', 'skin': sk, 'hair': hc, **({'eyeColor': ec} if ec else {}), **base, 'race': r, 'faceShape': f}, view) for f in ('a', 'b', 'd', 'e', 'f', 'i', 'k', 'h')]) for r, (sk, hc, ec) in RACE_LOOK.items()]; cell = (260, 290)
elif mode == 'look': rows = [(f, [({'hairStyle': 'short', **base, 'faceShape': f}, v) for v in ('front', 'qf', 'side')]) for f in ('a', 'd', 'h', 'j')]; cell = (400, 450)     # 質感と光を見る：顔 4 × 正面・斜め前・横
elif mode == 'face': rows = [('', [(base, v) for v in ('big_front', 'big_qf', 'big_side')]), ('', [(base, v) for v in ('hand', 'upper', 'backfull')])]; cell = (640, 720)
elif mode == 'mouth': rows = [('', [(base, v) for v in ('mouth', 'mouthq', 'eye')])]; cell = (560, 420)
elif mode == 'parts': rows = [('', [(base, v) for v in ('collar', 'collarb', 'shoulder', 'hand', 'handb')])]; cell = (520, 560)
elif mode == 'types': rows = None; cell = (400, 450)
elif mode == 'typesbig': rows = None; cell = (640, 720)     # 顔のタイプ 4 を正面のアップで（2026-12-18、ほおのへこみ・生え際の帯を見る）
else: rows = None; cell = (300, 330)

srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8784', '--bind', '127.0.0.1'], cwd=os.path.join(ROOT, 'docs'), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(0.6)
try:
    with sync_playwright() as p:
        b = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        ctx = b.new_context(viewport={'width': cell[0], 'height': cell[1]}, service_workers='block'); pg = ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        if models:
            def serve(route):
                f = os.path.join(models, os.path.basename(route.request.url.split('?')[0]))
                route.fulfill(path=f, content_type=mimetypes.guess_type(f)[0] or 'application/octet-stream') if os.path.exists(f) else route.fulfill(status=404, body='')
            pg.route('**/models/*', serve)
        pg.add_init_script("try{localStorage.setItem('legend-road.settings.v1', JSON.stringify({quality:'high',installHintClosed:true}))}catch(e){}")
        pg.goto('http://127.0.0.1:8784/'); pg.wait_for_selector('.title h1', timeout=90000)
        pg.evaluate("document.fonts.load('700 64px Oswald').then(() => window.__LR.lab())"); pg.wait_for_timeout(300)
        # 光：close＝アップ用の光と映りこみ（既定）、game＝試合・選手作成と同じスタジアムの光、create＝選手作成の画面の光（顔を照らす光とふちの光、映りこみ）
        light = opt('light', 'close')
        pg.evaluate("window.__lab.look(%s)" % {'close': '{ env: true, closeup: true }', 'game': '{}', 'create': '{ create: true }'}[light])
        def shot(o, view):
            pg.evaluate("""async ([o, detail]) => { const L = window.__lab; await L.spawnModel({ res: 2048, ...o }, detail); L.speed(0); L.player.userData.anim.t = 0; for (let i = 0; i < 20; i++) L.update(1 / 60); }""", [o, detail])
            url = pg.evaluate(f"(() => {{ const L = window.__lab; L.view({HEAD[view]}); return window.__LR.stage.frame(0).toDataURL('image/jpeg', 0.92); }})()")
            return Image.open(io.BytesIO(base64.b64decode(url.split(',')[1]))).convert('RGB')
        if mode == 'types':      # 顔のタイプ 4 × 正面・斜め前・横（2026-12-18、パーツの作り分けを見比べる）
            rows = [(t['id'], [(t['look'], v) for v in ('front', 'qf', 'side')]) for t in pg.evaluate("window.__LR.types()")]
        if mode == 'typesbig':
            ts = pg.evaluate("window.__LR.types()"); rows = [('', [(t['look'], 'big_front') for t in ts[:2]]), ('', [(t['look'], 'big_front') for t in ts[2:]])]
        if mode == 'mix':
            looks = pg.evaluate("window.__LR.looks(12, %d)" % int(opt('seed', '7')))
            rows = [('', [(l, 'qf') for l in looks[i:i + 6]]) for i in (0, 6)]
        im = Image.new('RGB', (cell[0] * max(len(r[1]) for r in rows), cell[1] * len(rows)), '#101820'); dr = ImageDraw.Draw(im)
        for j, (label, cells) in enumerate(rows):
            for i, (o, view) in enumerate(cells): im.paste(shot(o, view), (i * cell[0], j * cell[1]))
            if label: dr.rectangle((0, j * cell[1], 7 * len(label) + 14, j * cell[1] + 20), fill='#101820'); dr.text((6, j * cell[1] + 4), label, fill='#c8ff2e')
        im.save(os.path.join(OUT, name), quality=88); print('tests/out/' + name, 'エラー：' + ('なし' if not errs else ' / '.join(errs[:3]))); b.close()
finally:
    srv.terminate()
