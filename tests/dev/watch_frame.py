# 開発用：試合を見る（3D）で、ボールが画面の見える範囲（上下の UI を除く）に入っている割合を数える
# python3 tests/dev/watch_frame.py [wide|near] [秒]
import os, sys, subprocess, time
from playwright.sync_api import sync_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
view = sys.argv[1] if len(sys.argv) > 1 else 'wide'; sec = int(sys.argv[2]) if len(sys.argv) > 2 else 240
srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8776', '--bind', '127.0.0.1'], cwd=os.path.join(ROOT, 'docs'), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(0.6)
try:
    with sync_playwright() as p:
        b = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        ctx = b.new_context(viewport={'width': 393, 'height': 852}, is_mobile=True, has_touch=True)
        ctx.add_init_script("try{localStorage.setItem('legend-road.settings.v1', JSON.stringify({quality:'low',installHintClosed:true,ver:2,matchMin:4}))}catch(e){}; window.__watchSeed = 21; window.__watchTeams = ['kashima', 'urawa'];")
        pg = ctx.new_page(); pg.goto('http://127.0.0.1:8776/'); pg.wait_for_selector('.title h1', timeout=60000); pg.wait_for_timeout(800)
        pg.click('#cam'); pg.wait_for_selector('.watch', timeout=60000); pg.evaluate("window.__LR.stage.paused = true")
        if view == 'near': pg.click('.vw button:nth-child(2)')
        r = pg.evaluate("""(sec) => { const W = window.__watch, M = W.M, c = W.camera; let n = 0, out = 0, far = 0, worst = [];
          for (let i = 0; i < sec * 30; i++) { window.__LR.stage.update(1 / 30, 0); if (M.phase !== 'play') continue;
            c.updateMatrixWorld(); const v = c.position.clone().set(M.ball.x, Math.max(0.11, M.ball.y), M.ball.z).project(c); n++;
            const o = Math.abs(v.x) > 0.92 || v.y > 0.76 || v.y < -0.7 || v.z > 1; if (o) { out++; if (worst.length < 6 && i % 15 === 0) worst.push([M.t.toFixed(1), v.x.toFixed(2), v.y.toFixed(2)]); }
            if (Math.abs(v.x) > 1.3 || v.y > 1.2 || v.y < -1.2) far++; }
          return { n, out: (100 * out / n).toFixed(1) + '%', far: (100 * far / n).toFixed(1) + '%', worst }; }""", sec)
        print(view, r)
        b.close()
finally: srv.terminate()
