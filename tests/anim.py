# 選手モデルと動きのコマ撮り：python3 tests/anim.py [名前...]
# 出力は tests/out/anim_*.jpg。開発用の場面（window.__LR.lab()）を1コマずつ進めて撮る（実時間では動かさない）
#   model … 立ち姿を前後左右から   gait … 歩き・ジョグ・走り・全力の1周期   kick … シュートとパス
#   stop … 走って止まる            stance … 守備の構えとGK                  kits … ユニフォームと体格の違い
import os, sys, subprocess, time, base64, io
from playwright.sync_api import sync_playwright
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE); OUT = os.path.join(HERE, 'out'); os.makedirs(OUT, exist_ok=True)
want = sys.argv[1:] or ['model', 'gait', 'kick', 'stop', 'stance', 'kits']
srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8768', '--bind', '127.0.0.1'], cwd=os.path.join(ROOT, 'docs'), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(0.6)

def sheet(name, frames, cols):
    w, h = frames[0].size; rows = (len(frames) + cols - 1) // cols
    im = Image.new('RGB', (w * cols, h * rows), '#101820')
    for i, f in enumerate(frames): im.paste(f, ((i % cols) * w, (i // cols) * h))
    im.save(os.path.join(OUT, f'anim_{name}.jpg'), quality=88); print('anim_' + name, len(frames), 'frames')

try:
    with sync_playwright() as p:
        b = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        def page(w, h):
            ctx = b.new_context(viewport={'width': w, 'height': h}, device_scale_factor=1)
            ctx.add_init_script("try{localStorage.setItem('legend-road.settings.v1', JSON.stringify({quality:'high',installHintClosed:true}))}catch(e){}")
            pg = ctx.new_page(); pg.on('pageerror', lambda e: print('PAGE ERROR', e)); pg.on('console', lambda m: print('CONSOLE', m.text) if m.type == 'error' else None)
            pg.goto('http://127.0.0.1:8768/'); pg.wait_for_selector('.title h1', timeout=60000)
            pg.evaluate("document.fonts.load('700 64px Oswald').then(() => { window.__LR.lab(); })"); pg.wait_for_timeout(300)
            return pg
        def grab(pg, js='', dt=0):
            url = pg.evaluate(f"(() => {{ const L = window.__lab; {js}; return window.__LR.stage.frame({dt}).toDataURL('image/jpeg', 0.9); }})()")
            return Image.open(io.BytesIO(base64.b64decode(url.split(',')[1]))).convert('RGB')
        def step(pg, n, dt): pg.evaluate(f"for (let i = 0; i < {n}; i++) window.__lab.update({dt})")

        if 'model' in want:
            pg = page(420, 620); fr = []
            for v in ['front', 'qf', 'side', 'q', 'back']: fr.append(grab(pg, f"L.view('{v}', 4.6, 0.92)"))
            for v, d, h in [('front', 1.6, 1.52), ('qf', 1.6, 1.52), ('back', 1.9, 1.38), ('side', 2.4, 0.42), ('q', 2.4, 1.15)]: fr.append(grab(pg, f"L.view('{v}', {d}, {h})"))
            sheet('model', fr, 5)
        if 'gait' in want:
            pg = page(300, 400); fr = []
            for sp in [1.4, 3.4, 6.2, 8.6]:
                pg.evaluate(f"window.__lab.view('side', 6.4, 0.95); window.__lab.speed({sp})"); step(pg, 120, 1 / 60)
                per = (1.25 + 0.37 * sp) / sp
                for i in range(8): fr.append(grab(pg)); step(pg, 6, per / 48)
            sheet('gait', fr, 8)
            fr = []
            for v in ['back', 'qf']:
                pg.evaluate(f"window.__lab.view('{v}', 6.4, 0.95); window.__lab.speed(6.2)"); per = (1.25 + 0.37 * 6.2) / 6.2
                for i in range(8): fr.append(grab(pg)); step(pg, 6, per / 48)
            sheet('gait_back', fr, 8)
        if 'kick' in want:
            pg = page(300, 400)
            for typ, n, dt in [('shot', 12, 0.06), ('pass', 10, 0.05)]:
                fr = []
                for v, foot in [('side', 'R'), ('qf', 'R'), ('left', 'L')]:
                    pg.evaluate(f"window.__lab.spawn(); window.__lab.view('{v}', 6.4, 0.95); window.__lab.speed(3.2)"); step(pg, 60, 1 / 60)
                    pg.evaluate(f"window.__lab.player.userData.anim.kick({{type:'{typ}', foot:'{foot}', power:1}})")
                    for i in range(n): fr.append(grab(pg)); step(pg, 6, dt / 6)
                sheet('kick_' + typ, fr, n)
        if 'stop' in want:
            pg = page(300, 400); fr = []
            pg.evaluate("window.__lab.view('side', 6.4, 0.95); window.__lab.speed(7.5)"); step(pg, 120, 1 / 60)
            pg.evaluate("window.__stopV = 7.5")
            for i in range(12):
                fr.append(grab(pg))
                pg.evaluate("for (let i = 0; i < 6; i++) { window.__stopV = Math.max(0, window.__stopV - 8 / 60); window.__lab.speed(window.__stopV); window.__lab.update(1 / 60); }")
            sheet('stop', fr, 12)
        if 'stance' in want:
            pg = page(300, 400); fr = []
            for mode, kit in [('jockey', 'red'), ('gk', 'keeper')]:
                pg.evaluate(f"window.__lab.spawn({{kit:'{kit}', num: 4}}); window.__lab.player.userData.anim.mode = '{mode}'; window.__lab.speed(0)"); step(pg, 60, 1 / 60)
                for v in ['front', 'qf', 'side', 'back']: fr.append(grab(pg, f"L.view('{v}', 6.0, 0.85)"))
            sheet('stance', fr, 4)
        if 'kits' in want:
            pg = page(300, 400); fr = []
            for o in ["{kit:'white'}", "{kit:'red', num: 9, name:'', hairStyle:'volume', hair:'#5b4326', skin:'#e2b48e', height:1.86}", "{kit:'red', pattern:'stripes', shirt2:'#1a1a1e', num: 10, name:'', hairStyle:'buzz', skin:'#8d5a3c', height:1.72, build:1.05}",
                      "{kit:'white', pattern:'hoops', shirt2:'#1f4fa8', ink:'#10245a', trim:'#1f4fa8', sleeve:'#f4f6fa', socks:'#1f4fa8', num: 7, name:'', hairStyle:'volume', hair:'#c9b27a', skin:'#e8c4a0'}", "{kit:'keeper', num: 1, name:'', height:1.9}", "{kit:'keeper2', num: 21, name:'', hairStyle:'buzz', height:1.88}"]:
                pg.evaluate(f"window.__lab.spawn({o}); window.__lab.speed(0)"); step(pg, 30, 1 / 60)
                fr.append(grab(pg, "L.view('qf', 5.4, 0.95)")); fr.append(grab(pg, "L.view('back', 5.4, 0.95)"))
            sheet('kits', fr, 6)
        b.close()
finally:
    srv.terminate()
