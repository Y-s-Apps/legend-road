# 試合をする（操作）を、指の動きを送って試して撮る：python3 tests/play.py [機種 ...]（se・15・max。既定は 15）
# キックオフ → スティックで走る → パスを呼んで受ける → なぞる（スロー・線・照準）→ シュート → 試合終了。tests/out/pl_機種_*.png、pl_sheet_機種.jpg
import os, sys, subprocess, time, json
from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE); OUT = os.path.join(HERE, 'out'); os.makedirs(OUT, exist_ok=True)
DEV = {'se': (375, 667), '15': (393, 852), 'max': (430, 932)}
devs = [a for a in sys.argv[1:] if a in DEV] or ['15']
srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8778', '--bind', '127.0.0.1'], cwd=os.path.join(ROOT, 'docs'), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(0.6); ok = True
STEP = "(n) => { for (let i = 0; i < n; i++) window.__LR.stage.update(1 / 30, 0); window.__LR.stage.frame(0.0001); const M = window.__play.s.M; return { t: M.t, ph: M.phase, own: M.ball.owner === M.me, me: [M.me.x, M.me.z], b: [M.ball.x, M.ball.z], sc: [M.teams[0].score, M.teams[1].score], slow: window.__play.s.slow }; }"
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
            pg.goto('http://127.0.0.1:8778/'); pg.wait_for_selector('.title h1', timeout=60000); pg.wait_for_timeout(1200)
            pg.click('#play'); pg.click('[data-pos=CF]'); pg.wait_for_selector('.play', timeout=60000)
            pg.evaluate("window.__LR.stage.paused = true")
            shots = []; log = []
            def step(n):
                r = pg.evaluate(STEP, n); log.append(r); return r
            def snap(name):
                path = os.path.join(OUT, f'pl_{dev}_{name}.png'); pg.screenshot(path=path); shots.append((name, path))
                over = pg.evaluate("[...document.querySelectorAll('.play *')].filter((e) => e.offsetParent && e.scrollWidth > e.clientWidth + 1 && !e.matches('canvas')).map((e) => e.className).slice(0, 4)")
                if over: print('  はみ出し', name, over)
            r = step(45); snap('kickoff')
            # スティック：左下で押して上へ（画面の奥＝攻める向き）
            sx, sy = 72, H - 110
            pg.mouse.move(sx, sy); pg.mouse.down(); pg.mouse.move(sx, sy - 30, steps=3); pg.mouse.move(sx + 6, sy - 60, steps=3)
            z0 = r['me'][1]; r = step(60); snap('stick')
            moved = z0 - r['me'][1]
            print(f'  スティックで前へ {moved:.1f}m（2秒）')
            if moved < 4: print('  NG：スティックで前へ進まない'); ok = False
            pg.mouse.up()
            # 右の指でパスを要求：味方が持っているとき、だれもいない所をタップ
            for _ in range(60):
                if r['ph'] == 'play': break
                r = step(5)
            pg.evaluate("(() => { const M = window.__play.s.M, me = M.me, b = M.ball; if (M.phase !== 'play') return; const m = M.teams[0].on.filter((q) => q !== me && q.role.g !== 'GK').sort((a, c) => Math.hypot(a.x - me.x, a.z - me.z) - Math.hypot(c.x - me.x, c.z - me.z))[1]; b.owner = m; b.held = false; b.pin = null; M.poss = 0; m.state = 'run'; m.kick = null; })()")
            r = step(1)
            spot = pg.evaluate("""(() => { const { s } = window.__play, M = s.M, el = window.__play.P.pad, r = el.getBoundingClientRect(); const pts = []; for (const T of M.teams) for (const p of T.on) { const v = s.objOf(p).position.clone(); v.y = 1; v.project(s.camera); pts.push([r.left + (v.x + 1) / 2 * r.width, r.top + (1 - v.y) / 2 * r.height]); }
              for (const [fx, fy] of [[0.8, 0.3], [0.2, 0.3], [0.8, 0.55], [0.5, 0.25], [0.85, 0.45]]) { const x = r.width * fx, y = r.height * fy; if (pts.every(([a, b]) => Math.hypot(a - x, b - y) > 70)) return [x, y]; } return null; })()""")
            if spot:
                pg.mouse.click(spot[0], spot[1]); r = step(1)
                called = pg.evaluate("(() => { const M = window.__play.s.M; return M.events.slice(-10).some((e) => e.type === 'call' && e.id === M.me.id); })()")
                print(f'  あいている所をタップでパスを要求：{called}')
                if not called: print('  NG：パスを要求できない'); ok = False
            # パスを呼ぶ → 受ける → スティックでゴールから 28m まで運ぶ（とられたらやり直し。最大 4 回）
            got = False; first = True
            for tryN in range(4):
                for i in range(40):
                    pg.evaluate("window.__play.E.humanAct(window.__play.s.M, { type: 'call' })")
                    r = step(30)
                    if r['own']: break
                if not r['own']: continue
                if first: step(2); snap('own'); first = False
                pg.mouse.move(sx, sy); pg.mouse.down(); pg.mouse.move(sx, sy - 60, steps=4)
                for i in range(25):
                    r = step(6)
                    if not r['own'] or ((r['me'][0]) ** 2 + (r['me'][1] + 52.5) ** 2) ** 0.5 < 28: break
                pg.mouse.up()
                if r['own'] and ((r['me'][0]) ** 2 + (r['me'][1] + 52.5) ** 2) ** 0.5 < 30: got = True; break   # 遠くで受けて、運びきれなかったときはやり直し
            print(f'  受けて運んだ：{got}（{r["t"]:.0f}秒、ゴールまで {((r["me"][0]) ** 2 + (r["me"][1] + 52.5) ** 2) ** 0.5:.0f}m）')
            if not got:
                # 4回とも途中でとられた（シードしだい）：なぞる → シュートを確かめるために、ゴールの 26m 前で自分にボールを持たせる
                for _ in range(80):
                    if r['ph'] == 'play': break
                    r = step(5)
                pg.evaluate("(() => { const M = window.__play.s.M, p = M.me, b = M.ball; b.pin = null; M.poss = 0; p.state = 'run'; p.kick = null; p.x = 1; p.z = -26.5; p.vx = p.vz = 0; for (const T of M.teams) for (const q of T.on) if (q !== p && Math.hypot(q.x - p.x, q.z - p.z) < 6) { q.z += q.team === 0 ? 8 : -8; } b.owner = p; b.x = p.x; b.z = p.z - 0.5; b.y = 0.11; b.vx = b.vy = b.vz = 0; })()")
                r = step(3); got = r['own']; print(f'  （ゴールの前で持たせた：{got}）')
            if got:
                # なぞる：ボールのあたりからゴールの右下へ（実時間で 0.5 秒かけて）
                tgt = pg.evaluate("(() => { const { s, P } = window.__play, c = s.camera; c.updateMatrixWorld(); const v = c.position.clone(); v.set(2.6, 0.5, -52.5); v.project(c); const r = P.pad.getBoundingClientRect(); return [r.left + (v.x + 1) / 2 * r.width, r.top + (1 - v.y) / 2 * r.height, v.x, v.y, v.z, r.width]; })()")
                print('  ゴールの右下（画面）：', [round(x, 2) for x in tgt])
                x0, y0 = W * 0.6, H * 0.6
                pg.mouse.move(x0, y0); pg.mouse.down()
                for k in range(1, 9):
                    pg.mouse.move(x0 + (tgt[0] - x0) * k / 8, y0 + (tgt[1] - y0) * k / 8); pg.wait_for_timeout(60)
                r = step(1)
                snap('draw')
                print(f'  なぞっている間のスロー：{r["slow"]}')
                if r['slow'] >= 1: print('  NG：なぞっている間にスローにならない'); ok = False
                pg.mouse.up()
                r = step(20); snap('shot')
                ev = pg.evaluate("window.__play.s.M.events.filter((e) => e.type === 'shot' && e.id === window.__play.s.M.me.id).length")
                print(f'  自分のシュート：{ev}')
                if ev < 1: print('  NG：なぞってもシュートにならない'); ok = False
                r = step(60)
            # 試合の終わりまで
            pg.evaluate("(() => { const M = window.__play.s.M; let n = 0; while (M.phase !== 'end' && n < 30 * 600) { window.__LR.stage.update(1 / 30, 0); n++; } window.__LR.stage.frame(0.0001); })()")
            pg.wait_for_timeout(300); snap('end')
            end = pg.evaluate("document.querySelector('.play .end .st').textContent")
            print('  試合終了：', end)
            if errs: print('  エラー：', errs[:5]); ok = False
            cols = 3; tw = 300; th = int(tw * H / W); rows = (len(shots) + cols - 1) // cols
            sheet = Image.new('RGB', (cols * tw, rows * (th + 24)), (8, 12, 20)); dr = ImageDraw.Draw(sheet)
            for i, (n, pth) in enumerate(shots):
                im = Image.open(pth).convert('RGB').resize((tw, th)); x, y = (i % cols) * tw, (i // cols) * (th + 24)
                sheet.paste(im, (x, y + 24)); dr.text((x + 6, y + 4), n, fill=(200, 255, 46))
            sheet.save(os.path.join(OUT, f'pl_sheet_{dev}.jpg'), quality=85); print(f'tests/out/pl_sheet_{dev}.jpg（{len(shots)}枚）')
            ctx.close()
        b.close()
finally:
    srv.terminate()
print('OK' if ok else 'NG')
