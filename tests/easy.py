# かんたん操作（片手）を画面で試して撮る：python3 tests/easy.py [機種 ...]（se・15・max。既定は 15）→ tests/out/ea_機種_*.png、ea_sheet_機種.jpg
# スティックが出ない → 芝をタップ＝そこへ走る（行き先の輪）→ 着いたら止まる（勝手に動かない）→ 走る途中で自分をタップ＝止まって呼ぶ → 長押し＝ダッシュ
# → ボールを持って、あいている所へなぞる＝その道のとおりにドリブル（白い線・残りの道）→ 自分をタップ＝止まる → 味方をタップ＝パス
import os, sys, subprocess, time, math
from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE); OUT = os.path.join(HERE, 'out'); os.makedirs(OUT, exist_ok=True)
DEV = {'se': (375, 667), '15': (393, 852), 'max': (430, 932)}
devs = [a for a in sys.argv[1:] if a in DEV] or ['15']
srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8785', '--bind', '127.0.0.1'], cwd=os.path.join(ROOT, 'docs'), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(0.6); ok = True
STEP = """(n) => { for (let i = 0; i < n; i++) { window.__LR.stage.update(1 / 30, 0); const M = window.__play.s.M; if ((M.pass && !M.pass.done && M.pass.to === M.me) || M.ball.owner === M.me || M.phase !== 'play') window.__eaBusy = true; } window.__LR.stage.frame(0.0001);
  const { s } = window.__play, M = s.M, p = M.me, mv = M.hin.moveTo;
  return { t: M.t, ph: M.phase, own: M.ball.owner === p, me: [p.x, p.z], v: Math.hypot(p.vx, p.vz), slow: s.slow, mv: mv && { x: mv.x, z: mv.z, dash: mv.dash, path: mv.path ? mv.path.length : 0 } }; }"""
# 芝の点 → 画面の点（パッドの中の px）。近くに選手がいなければ true
PROJ = """([x, z]) => { const { s, P } = window.__play, c = s.camera; c.updateMatrixWorld(); const v = c.position.clone(); v.set(x, 0, z); v.project(c); const r = P.pad.getBoundingClientRect();
  const sx = r.left + (v.x + 1) / 2 * r.width, sy = r.top + (1 - v.y) / 2 * r.height; let free = true;
  for (const T of s.M.teams) for (const q of T.on) { const w = s.objOf(q).position.clone(); w.y = 1; w.project(c); if (Math.hypot(r.left + (w.x + 1) / 2 * r.width - sx, r.top + (1 - w.y) / 2 * r.height - sy) < 60) free = false; }
  return [sx, sy, free && v.z < 1 && sx > 20 && sx < r.width - 20 && sy > 120 && sy < r.height - 140]; }"""
# まわりを空けて、自分にボールを持たせる（ゴールの 40m 前）
HOLD = """() => { const M = window.__play.s.M, p = M.me, b = M.ball; p.x = 4; p.z = -12; p.vx = p.vz = 0; p.fx = 0; p.fz = -1; p.state = 'run'; p.kick = null; M.hin.moveTo = null;
  for (const T of M.teams) for (const q of T.on) if (q !== p && q.role.g !== 'GK' && Math.hypot(q.x - p.x, q.z - p.z) < 16) { q.z += q.team === 0 ? 16 : -22; q.vx = q.vz = 0; }
  b.owner = p; b.held = false; b.pin = null; b.x = p.x; b.z = p.z - 0.5; b.y = 0.11; b.vx = b.vy = b.vz = 0; M.poss = 0; M.pass = null; }"""
try:
    with sync_playwright() as pw:
        br = pw.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        for dev in devs:
            W, H = DEV[dev]
            ctx = br.new_context(viewport={'width': W, 'height': H}, device_scale_factor=2, has_touch=False)
            ctx.add_init_script("try{localStorage.setItem('legend-road.settings.v1', JSON.stringify({quality:'high',installHintClosed:true,ver:2,matchMin:4,control:'easy'}))}catch(e){}; window.__playSeed = 7; window.__playTeams = ['kashima', 'urawa'];")
            pg = ctx.new_page(); errs = []
            pg.on('pageerror', lambda e: errs.append(str(e)))
            pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' and 'ERR_' not in m.text else None)
            pg.goto('http://127.0.0.1:8785/'); pg.wait_for_selector('.title h1', timeout=60000); pg.wait_for_timeout(1000)
            pg.click('#play'); pg.click('[data-pos=CF]'); pg.wait_for_selector('.play', timeout=60000)
            pg.evaluate("window.__LR.stage.paused = true")
            shots = []
            def step(n): return pg.evaluate(STEP, n)
            def snap(name):
                path = os.path.join(OUT, f'ea_{dev}_{name}.png'); pg.screenshot(path=path); shots.append((name, path))
                over = pg.evaluate("[...document.querySelectorAll('.play *')].filter((e) => e.offsetParent && e.scrollWidth > e.clientWidth + 1 && !e.matches('canvas')).map((e) => e.className).slice(0, 4)")
                if over: print('  はみ出し', name, over)
            def NG(msg):
                global ok
                print('  NG：' + msg); ok = False
            r = step(45)
            for _ in range(80):
                if r['ph'] == 'play': break
                r = step(5)
            mode = pg.evaluate("[window.__play.ctl.mode, document.querySelector('.play').classList.contains('easy'), getComputedStyle(document.querySelector('.play .stick')).display, document.querySelector('.play .howto').innerText.replace(/\\n/g, ' / ')]")
            print(f'  操作の型：{mode[0]}・スティック {mode[2]}・案内「{mode[3]}」')
            if mode[0] != 'easy' or mode[2] != 'none': NG('かんたん操作になっていない')
            snap('start')
            # 1) 芝をタップ＝そこへ走る。相手のボールにしておく（味方から自分へのパスで、受けに行かないように）
            THEIRS = """() => { const M = window.__play.s.M, O = M.teams[1], b = M.ball; const c = O.on.filter((q) => q.role.g === 'CB').sort((a, d) => a.z - d.z)[0]; c.x = -6; c.z = -40; c.vx = c.vz = 0; c.state = 'run'; c.kick = null;
              b.owner = c; b.held = false; b.pin = null; b.x = c.x; b.z = c.z + 0.5; b.y = 0.11; b.vx = b.vy = b.vz = 0; M.poss = 1; M.pass = null; }"""
            pg.evaluate(THEIRS)
            r = step(2); me = r['me']; tgt = None
            for dx, dz in [(0, -10), (6, -9), (-6, -9), (8, -5), (-8, -5), (0, -6)]:
                pt = pg.evaluate(PROJ, [me[0] + dx, me[1] + dz])
                if pt[2]: tgt = (me[0] + dx, me[1] + dz, pt); break
            # 自分へのパス・自分が持った・止まったプレーがあったか（そのときは受けに行くので、「勝手に動く」には数えない）
            BUSY = "(n0) => { const b = !!window.__eaBusy; window.__eaBusy = false; return b; }"
            if not tgt: NG('タップできる空いた芝がない')
            else:
                n0 = pg.evaluate(BUSY, 0)
                pg.mouse.click(tgt[2][0], tgt[2][1]); r = step(1)
                d0 = math.hypot(r['me'][0] - tgt[0], r['me'][1] - tgt[1])
                if not r['mv']: NG('タップしても行き先が決まらない')
                else: print(f'  タップした芝の点 ({tgt[0]:.1f}, {tgt[1]:.1f}) → 行き先 ({r["mv"]["x"]:.1f}, {r["mv"]["z"]:.1f})')
                r = step(20); snap('tap')
                r = step(70)
                d1 = math.hypot(r['me'][0] - tgt[0], r['me'][1] - tgt[1]); busy = pg.evaluate(BUSY, n0)
                print(f'  タップで走った：行き先まで {d0:.1f}m → {d1:.1f}m（3秒）、行き先 {"あり" if r["mv"] else "なし（着いた）"}{"（とちゅうで自分へのパス・再開あり）" if busy else ""}')
                if d1 > 1.5 and not busy: NG('タップした所へ着かない')
                # 2) 着いたら止まる（勝手に動かない）
                n0 = pg.evaluate(BUSY, 0); p0 = r['me']; r = step(60); drift = math.hypot(r['me'][0] - p0[0], r['me'][1] - p0[1]); busy = pg.evaluate(BUSY, n0)
                print(f'  着いたあと 2 秒で動いた距離 {drift:.2f}m{"（自分へのパス・再開あり）" if busy else ""}')
                if drift > 0.6 and not busy: NG('操作していないのに動く')
            # 2.5) 走っている途中で自分をタップ＝止まって、パスを呼ぶ
            ME = "(() => { const { s, P } = window.__play, c = s.camera, v = s.objOf(s.M.me).position.clone(); v.y = 1; v.project(c); const r = P.pad.getBoundingClientRect(); return [r.left + (v.x + 1) / 2 * r.width, r.top + (1 - v.y) / 2 * r.height]; })()"
            r = step(1); me = r['me']; tgt = None
            for dx, dz in [(0, -10), (6, -9), (-6, -9), (8, -5), (-8, -5)]:
                pt = pg.evaluate(PROJ, [me[0] + dx, me[1] + dz])
                if pt[2]: tgt = pt; break
            if tgt and r['ph'] == 'play':
                pg.mouse.click(tgt[0], tgt[1]); r = step(12)
                sp = pg.evaluate(ME); pg.mouse.click(sp[0], sp[1]); r = step(1)
                called = pg.evaluate("(() => { const M = window.__play.s.M; return M.events.slice(-6).some((e) => e.type === 'call' && e.id === M.me.id); })()")
                print(f'  走っている途中で自分をタップ：行き先 {"なし（止まる）" if not r["mv"] else "あり"}・パスを呼んだ {called}')
                if r['mv'] or not called: NG('走っている途中で自分をタップしても、止まって呼ばない')
                r = step(30)
            # 3) 長押し＝ダッシュ
            CLEAR = "() => { const M = window.__play.s.M, p = M.me; for (const T of M.teams) for (const q of T.on) if (q !== p && q.role.g !== 'GK' && q !== M.ball.owner && Math.hypot(q.x - p.x, q.z - p.z) < 16) { q.x += q.x > p.x ? 14 : -14; q.vx = q.vz = 0; } }"
            pg.evaluate(THEIRS); pg.evaluate(CLEAR); r = step(3); me = r['me']; tgt = None
            for dx, dz in [(0, -12), (7, -10), (-7, -10), (9, -6), (-9, -6)]:
                pt = pg.evaluate(PROJ, [me[0] + dx, me[1] + dz])
                if pt[2]: tgt = pt; break
            if tgt and r['ph'] == 'play':
                pg.mouse.move(tgt[0], tgt[1]); pg.mouse.down(); pg.wait_for_timeout(520); r = step(1)
                pill = pg.evaluate("document.querySelector('.play .pill').textContent")
                pg.mouse.up(); r = step(24)
                print(f'  長押し：ダッシュ {bool(r["mv"] and r["mv"]["dash"])}・知らせ「{pill}」・速さ {r["v"]:.1f} m/s')
                if not (r['mv'] and r['mv']['dash']): NG('長押しでダッシュにならない')
            else: NG(f'長押しを試せない（空いた芝がない・{r["ph"]}）')
            # 4) ボールを持って、あいている所へなぞる＝ドリブル
            pg.evaluate(HOLD); r = step(40); pg.evaluate(HOLD); r = step(1)   # カメラが追いつくまで待ってから、もう一度持たせる
            me = r['me']; pts = [pg.evaluate(PROJ, [me[0] + 4 * math.sin(math.pi * u), me[1] - 0.6 - 12 * u]) for u in [i / 10 for i in range(11)]]
            pg.mouse.move(pts[0][0], pts[0][1]); pg.mouse.down()
            for q in pts[1:]: pg.mouse.move(q[0], q[1], steps=2); pg.wait_for_timeout(45)
            r = step(1); snap('draw')
            col = pg.evaluate("(() => { const s = window.__play.s; let c = null; s.scene.traverse((o) => { if (o.isMesh && o.renderOrder === 7 && o.geometry.drawRange.count > 0 && o.geometry.drawRange.count < 1e6) c = o.material.color.getHexString(); }); return c; })()")
            print(f'  なぞっている間のスロー {r["slow"]}・線の色 #{col}（白＝ドリブルの道）')
            if col != 'ffffff': NG('あいている所へなぞった線が、ドリブルの白い線にならない')
            pg.mouse.up(); r = step(1)
            if not (r['mv'] and r['mv']['path'] > 2 and r['own']): NG(f'なぞってもドリブルの道にならない {r}')
            path = pg.evaluate("window.__play.s.M.hin.moveTo?.path?.map((q) => [q.x, q.z]) || []")
            dev_max = 0; owned = True
            for k in range(6):
                r = step(8)
                if k == 1: snap('dribble')
                owned = owned and r['own']
                if path:
                    x, z = r['me']; best = 99
                    for i in range(len(path) - 1):
                        ax, az = path[i]; bx, bz = path[i + 1]; dx, dz = bx - ax, bz - az; L2 = dx * dx + dz * dz or 1e-6
                        u = max(0, min(1, ((x - ax) * dx + (z - az) * dz) / L2)); best = min(best, math.hypot(ax + dx * u - x, az + dz * u - z))
                    dev_max = max(dev_max, best)
            print(f'  ドリブル：道からのずれ 最大 {dev_max:.2f}m・ボールを持ったまま {owned}・進んだ {me[1] - r["me"][1]:.1f}m（1.6 秒）')
            if dev_max > 1.2: NG('なぞった道をたどらない')
            # 5) 自分をタップ＝止まる
            if r['own']:
                sp = pg.evaluate(ME)
                pg.mouse.click(sp[0], sp[1]); r = step(20)
                print(f'  自分をタップ：行き先 {"なし（止まる）" if not r["mv"] else "あり"}・速さ {r["v"]:.1f} m/s')
                if r['mv']: NG('自分をタップしても止まらない')
            # 6) 味方をタップ＝パス（前に味方を1人置く）
            MATE = "() => { const M = window.__play.s.M, p = M.me; const m = M.teams[0].on.find((q) => q !== p && q.role.g !== 'GK'); m.x = p.x - 3; m.z = p.z - 10; m.vx = m.vz = 0; m.state = 'run'; }"
            pg.evaluate(HOLD); pg.evaluate(MATE); r = step(40); pg.evaluate(HOLD); pg.evaluate(MATE); r = step(4)
            mate = pg.evaluate("""(() => { const { s, P } = window.__play, M = s.M, c = s.camera, r = P.pad.getBoundingClientRect(); for (const q of M.teams[0].on) { if (q === M.me || q.role.g === 'GK') continue; const v = s.objOf(q).position.clone(); v.y = 1; v.project(c); const x = r.left + (v.x + 1) / 2 * r.width, y = r.top + (1 - v.y) / 2 * r.height; if (v.z < 1 && x > 30 && x < r.width - 30 && y > 130 && y < r.height - 150) return [x, y, q.id]; } return null; })()""")
            if not mate: NG('画面に味方がいない（味方をタップを試せない）')
            if mate:
                pg.mouse.click(mate[0], mate[1]); r = step(25)
                kicked = pg.evaluate("(() => { const M = window.__play.s.M; return M.events.slice(-30).some((e) => e.type === 'kick' && e.id === M.me.id); })()")
                print(f'  味方をタップ：パス {kicked}'); snap('pass')
                if not kicked: NG('味方をタップしてもパスにならない')
            if errs: print('  エラー：', errs[:5]); ok = False
            cols = 3; tw = 300; th = int(tw * H / W); rows = (len(shots) + cols - 1) // cols
            sheet = Image.new('RGB', (cols * tw, rows * (th + 24)), (8, 12, 20)); dr = ImageDraw.Draw(sheet)
            for i, (n, pth) in enumerate(shots):
                im = Image.open(pth).convert('RGB').resize((tw, th)); x, y = (i % cols) * tw, (i // cols) * (th + 24)
                sheet.paste(im, (x, y + 24)); dr.text((x + 6, y + 4), n, fill=(200, 255, 46))
            sheet.save(os.path.join(OUT, f'ea_sheet_{dev}.jpg'), quality=85); print(f'tests/out/ea_sheet_{dev}.jpg（{len(shots)}枚）')
            ctx.close()
        br.close()
finally:
    srv.terminate()
print('OK' if ok else 'NG')
