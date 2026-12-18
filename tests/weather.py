# 天気とナイター・スキルの表示を、試合をする（3D）で撮る：python3 tests/weather.py [機種 ...]（se・15・max。既定は 15）
# 晴れ（昼）・くもり（昼）・雨（昼）・雨（ナイター）・雪（昼）・晴れ（ナイター）を、キックオフ（案内の1行目に天気）とプレー中の2枚ずつ。
# そのあと自分にスキルを全部つけて、「★ スキルの名前」の知らせが画面の中に出るか。tests/out/wx_機種_*.png、wx_sheet_機種.jpg
import os, sys, subprocess, time
from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw, ImageFont
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE); OUT = os.path.join(HERE, 'out'); os.makedirs(OUT, exist_ok=True)
DEV = {'se': (375, 667), '15': (393, 852), 'max': (430, 932)}
devs = [a for a in sys.argv[1:] if a in DEV] or ['15']
CONDS = [('sun', False, '晴れ'), ('cloud', False, 'くもり'), ('rain', False, '雨'), ('rain', True, '雨・ナイター'), ('snow', False, '雪'), ('sun', True, '晴れ・ナイター')]
srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8779', '--bind', '127.0.0.1'], cwd=os.path.join(ROOT, 'docs'), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(0.6); ok = True
STEP = "(n) => { for (let i = 0; i < n; i++) window.__LR.stage.update(1 / 30, 0); window.__LR.stage.frame(0.0001); const M = window.__play.s.M; return { t: M.t, ph: M.phase }; }"
# 画面の部品が画面の外・ほかの部品に重なっていないか（案内の1行目・知らせ）
BOX = "(sel) => { const e = document.querySelector(sel); if (!e || !e.offsetParent) return null; const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom, getComputedStyle(e).opacity, e.textContent]; }"
try:
    with sync_playwright() as p:
        b = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        for dev in devs:
            W, H = DEV[dev]
            ctx = b.new_context(viewport={'width': W, 'height': H}, device_scale_factor=2)
            ctx.add_init_script("try{localStorage.setItem('legend-road.settings.v1', JSON.stringify({quality:'high',installHintClosed:true,ver:2,matchMin:4}))}catch(e){}; window.__playSeed = 7; window.__playTeams = ['kashima', 'urawa'];")
            pg = ctx.new_page(); errs = []
            pg.on('pageerror', lambda e: errs.append(str(e)))
            pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' and 'ERR_' not in m.text else None)
            pg.goto('http://127.0.0.1:8779/'); pg.wait_for_selector('.title h1', timeout=60000); pg.wait_for_timeout(1200)
            shots = []
            for i, (wx, night, label) in enumerate(CONDS):
                pg.evaluate("(w) => { window.__play?.stop(); window.__playWx = w; window.__LR.goPlay(); }", {'weather': wx, 'night': night})
                pg.wait_for_function("() => window.__play && window.__play.s && window.__play.s.M.cfg.weather === %r" % wx, timeout=60000)
                pg.wait_for_selector('.play', timeout=60000); pg.evaluate("window.__LR.stage.paused = true")
                pg.evaluate(STEP, 30)
                tg = pg.evaluate(BOX, '.play .howto .tg')
                if not tg or label not in tg[5]: print(f'  NG：案内に「{label}」がない', tg); ok = False
                elif tg[0] < 0 or tg[2] > W + 0.5: print('  NG：案内が画面の外', tg); ok = False
                path = os.path.join(OUT, f'wx_{dev}_{i}a.png'); pg.screenshot(path=path); shots.append((f'{label} 始め', path))
                pg.evaluate(STEP, 240)   # 8 秒（試合が動いているところ）
                path = os.path.join(OUT, f'wx_{dev}_{i}b.png'); pg.screenshot(path=path); shots.append((f'{label} 8秒', path))
            # スキルの知らせ：自分に「ミドルシュート」をつけ、ゴールから 27m で持たせてシュート（エリアの外）
            pg.evaluate("window.__play.s.M.me.skills = new Set(['middle'])")
            got = None
            for k in range(6):
                pg.evaluate("(() => { const M = window.__play.s.M, p = M.me, b = M.ball; if (M.phase !== 'play') return; b.pin = null; M.poss = 0; p.state = 'run'; p.kick = null; p.x = 1; p.z = -25.5; p.vx = p.vz = 0; for (const T of M.teams) for (const q of T.on) if (q !== p && Math.hypot(q.x - p.x, q.z - p.z) < 6) { q.z += q.team === 0 ? 8 : -8; } b.owner = p; b.x = p.x; b.z = p.z - 0.5; b.y = 0.11; b.vx = b.vy = b.vz = 0; })()")
                pg.evaluate(STEP, 3)
                pg.evaluate("(() => { const L = window.__play, M = L.s.M; if (M.ball.owner === M.me) L.E.humanAct(M, { type: 'shot', tx: 2.4, ty: 1.2, power: 0.9 }); })()")
                for j in range(8):
                    pg.evaluate(STEP, 3)
                    got = pg.evaluate(BOX, '.play .pill')
                    if got and got[5].startswith('★') and float(got[4]) > 0.5: break
                    got = None
                if got: break
                pg.evaluate(STEP, 60)
            if not got: print('  NG：スキルの知らせが出ない'); ok = False
            else:
                print(f'  スキルの知らせ「{got[5]}」', [round(v) for v in got[:4]])
                if got[0] < 0 or got[2] > W or got[3] > H: print('  NG：知らせが画面の外'); ok = False
                path = os.path.join(OUT, f'wx_{dev}_skill.png'); pg.screenshot(path=path); shots.append(('スキルの知らせ', path))
            if errs: print('  エラー', errs[:4]); ok = False
            # 一覧
            tw, th = W // 2, H // 2
            FONT = next((ImageFont.truetype(f, 15) for f in ['/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc', '/usr/share/fonts/opentype/ipafont-gothic/ipag.ttf'] if os.path.exists(f)), None)
            sheet = Image.new('RGB', (tw * 4, (th + 22) * ((len(shots) + 3) // 4)), (20, 24, 32)); d = ImageDraw.Draw(sheet)
            for j, (name, path) in enumerate(shots):
                im = Image.open(path).convert('RGB').resize((tw, th)); x, y = (j % 4) * tw, (j // 4) * (th + 22)
                sheet.paste(im, (x, y + 22)); d.text((x + 6, y + 2), name, fill=(230, 230, 230), font=FONT)
            sheet.save(os.path.join(OUT, f'wx_sheet_{dev}.jpg'), quality=86)
            print(dev, 'OK' if ok else 'NG', len(shots), '枚')
            ctx.close()
        b.close()
finally:
    srv.terminate()
print('ALL OK' if ok else 'NG')
sys.exit(0 if ok else 1)
