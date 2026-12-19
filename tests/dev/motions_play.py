# 開発用：試合をする（3D）で、自分の選手の動き（public/motions）をコマ撮りで並べる：python3 tests/dev/motions_play.py
# トラップ（足もとへのパス）・胸トラップ（浮き球）・ヘディング（クロス）・スライディング・ゴールのあと喜ぶ → tests/out/mo_*.jpg（1行に 8 コマ）
import os, sys, subprocess, time
from playwright.sync_api import sync_playwright
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE)); OUT = os.path.join(ROOT, 'tests', 'out'); os.makedirs(OUT, exist_ok=True)
W, H = 393, 852
srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8784', '--bind', '127.0.0.1'], cwd=os.path.join(ROOT, 'docs'), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(0.6)
STEP = "(n) => { for (let i = 0; i < n; i++) window.__LR.stage.update(1 / 30, 0); window.__LR.stage.frame(0.0001); const M = window.__play.s.M, o = window.__play.s.objOf(M.me); return { ph: M.phase, mo: o.userData.mo?.id || '', st: M.me.state }; }"
# 自分のまわりを空けて、味方 m に (dx, dz) から蹴らせる準備
PREP = """(o) => { const L = window.__play, M = L.s.M, me = M.me; M.phase = 'play'; M.restart = null;
  me.x = 0; me.z = 10; me.vx = me.vz = 0; me.fx = 0; me.fz = -1; me.state = 'run'; me.kick = null;
  for (const T of M.teams) for (const q of T.on) if (q !== me && Math.hypot(q.x - me.x, q.z - me.z) < 14) { q.x += q.x > 0 ? 12 : -12; }
  const m = M.teams[0].on.filter((q) => q !== me && q.role.g !== 'GK')[0]; m.x = o.x; m.z = o.z; m.vx = m.vz = 0; m.fx = -o.x; m.fz = 10 - o.z;
  L.E.testKick(M, m, o.act); }"""
try:
    with sync_playwright() as p:
        b = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        ctx = b.new_context(viewport={'width': W, 'height': H}, device_scale_factor=2)
        ctx.add_init_script("try{localStorage.setItem('legend-road.settings.v1', JSON.stringify({quality:'high',installHintClosed:true,ver:2,matchMin:4}))}catch(e){}; window.__playSeed = 7; window.__playTeams = ['kashima', 'urawa'];")
        pg = ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.goto('http://127.0.0.1:8784/'); pg.wait_for_selector('.title h1', timeout=60000); pg.wait_for_timeout(1000)
        pg.click('#play'); pg.click('[data-pos=CF]'); pg.wait_for_selector('.play', timeout=60000)
        pg.evaluate("window.__LR.stage.paused = true; document.querySelector('.play .howto')?.classList.add('off')")
        def step(n): return pg.evaluate(STEP, n)
        r = step(40)
        for _ in range(60):
            if r['ph'] == 'play': break
            r = step(5)
        def film(name, every, n, pre=None):
            frames = []; seen = set(); log = []
            for i in range(n):
                r = step(every); seen.add(r['mo']); log.append(r['st'])
                c = pg.evaluate("() => { const { s, P } = window.__play, o = s.objOf(s.M.me), c = s.camera; c.updateMatrixWorld(); const v = o.position.clone(); v.y = 0.9; v.project(c); const r = P.pad.getBoundingClientRect(); return [r.left + (v.x + 1) / 2 * r.width, r.top + (1 - v.y) / 2 * r.height]; }")
                cx = max(80, min(W - 80, c[0])); cy = max(110, min(H - 110, c[1]))
                path = f'/tmp/mo_{i}.jpg'; pg.screenshot(path=path, type='jpeg', quality=85, clip={'x': cx - 80, 'y': cy - 110, 'width': 160, 'height': 220}); frames.append(path)
            ims = [Image.open(f) for f in frames]
            sh = Image.new('RGB', (len(ims) * ims[0].width, ims[0].height))
            for i, im in enumerate(ims): sh.paste(im, (i * im.width, 0))
            sh.save(os.path.join(OUT, f'mo_{name}.jpg'), quality=82); print(name, '動き', sorted(x for x in seen if x), log)
        # トラップ：右前 14m の味方から、足もとへのグラウンダー
        pg.evaluate(PREP, {'x': 8, 'z': 22, 'act': {'type': 'pass', 'to': None, 'kind': 'short', 'P': {'x': 0, 'z': 10}}})
        pg.evaluate("(() => { const M = window.__play.s.M; const m = M.teams[0].on.filter((q) => q !== M.me && q.role.g !== 'GK')[0]; m.kick.to = M.me; })()")
        film('trap', 3, 14)
        # 胸トラップ：近くからの浮き球（遠くからの浮き球は、頭の高さで届いてヘディングになる）
        pg.evaluate(PREP, {'x': -4, 'z': 22, 'act': {'type': 'pass', 'kind': 'loft', 'P': {'x': 0, 'z': 10}}})
        pg.evaluate("(() => { const M = window.__play.s.M; const m = M.teams[0].on.filter((q) => q !== M.me && q.role.g !== 'GK')[0]; m.kick.to = M.me; })()")
        film('chest', 5, 8)
        # ヘディング：サイドからのクロス（自分は相手ゴール前）
        pg.evaluate("""(() => { const L = window.__play, M = L.s.M, me = M.me; M.phase = 'play'; M.restart = null; me.x = 0; me.z = -44; me.vx = me.vz = 0; me.fx = 0; me.fz = -1; me.state = 'run';
          for (const T of M.teams) for (const q of T.on) if (q !== me && q.role.g !== 'GK' && Math.hypot(q.x - me.x, q.z - me.z) < 10) q.x += q.x > 0 ? 9 : -9;
          const m = M.teams[0].on.filter((q) => q !== me && q.role.g !== 'GK')[0]; m.x = -27; m.z = -44; m.vx = m.vz = 0; m.fx = 1; m.fz = 0;
          L.E.testKick(M, m, { type: 'pass', kind: 'cross', P: { x: 0, z: -44 }, to: me }); const d = M.teams[1].on.find((q) => q.role.g === 'CB'); if (d) { d.x = 9; d.z = -46.5; } })()""")   # オフサイドにならないよう、相手の CB を自分より奥に
        film('header', 3, 18)
        # スライディング：相手が持って前へ運ぶ → 自分から弾く
        pg.evaluate("""(() => { const L = window.__play, M = L.s.M, me = M.me, b = M.ball; M.phase = 'play'; M.restart = null; me.x = 0; me.z = -10; me.vx = me.vz = 0; me.state = 'run';
          const f = M.teams[1].on.filter((q) => q.role.g !== 'GK')[0]; f.x = 1.5; f.z = -7; f.vx = 0; f.vz = 3; f.state = 'run'; f.kick = null; b.owner = f; b.held = false; b.pin = null; b.x = f.x; b.z = f.z + 0.5; M.poss = 1;
          const dx = f.x - me.x, dz = f.z - me.z, d = Math.hypot(dx, dz); L.E.humanAct(M, { type: 'slide', dir: { x: dx / d, z: dz / d } }); })()""")
        film('slide', 3, 8)
        # ゴールのあと喜ぶ：自分が 6m からがら空きのゴールへ
        pg.evaluate("""(() => { const L = window.__play, M = L.s.M, me = M.me; M.phase = 'play'; M.restart = null; me.x = 0; me.z = -46; me.fx = 0; me.fz = -1; me.vx = me.vz = 0;
          const gk = M.teams[1].on.find((q) => q.role.g === 'GK'); gk.x = 24; gk.z = -40; for (const q of M.teams[1].on) if (q !== gk && Math.hypot(q.x - me.x, q.z - me.z) < 12) q.x += 14;
          L.E.testKick(M, me, { type: 'shot', human: { tx: -2, ty: 0.5, power: 0.6 } }); })()""")
        film('celebrate', 8, 10)
        print('出来事', pg.evaluate("(() => { const M = window.__play.s.M; return [M.phase, M.ball.x.toFixed(1), M.ball.y.toFixed(1), M.ball.z.toFixed(1), M.events.slice(-12).map((e) => e.type + (e.id === M.me.id ? '*' : '') + (e.kind ? ':' + e.kind : ''))]; })()"))
        if errs: print('エラー', errs[:3])
        b.close()
finally:
    srv.terminate()
