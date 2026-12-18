# 開発用：試合をする（操作）の動画。パスを呼んで受ける → スティックで運ぶ → なぞってシュート（実際に指の動きを送る）
# python3 tests/dev/play_clip.py 出力.mp4 [fps]
import os, sys, subprocess, time, base64, tempfile
from playwright.sync_api import sync_playwright
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE))
out = sys.argv[1]; fps = int(sys.argv[2]) if len(sys.argv) > 2 else 15
W, H = 393, 852
srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8780', '--bind', '127.0.0.1'], cwd=os.path.join(ROOT, 'docs'), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(0.6); tmp = tempfile.mkdtemp(); n = [0]
try:
    with sync_playwright() as p:
        b = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        ctx = b.new_context(viewport={'width': W, 'height': H}, device_scale_factor=1)
        ctx.add_init_script("try{localStorage.setItem('legend-road.settings.v1', JSON.stringify({quality:'high',installHintClosed:true,ver:2,matchMin:4}))}catch(e){}; window.__playSeed = 7; window.__playTeams = ['kashima', 'urawa'];")
        pg = ctx.new_page(); pg.goto('http://127.0.0.1:8780/'); pg.wait_for_selector('.title h1', timeout=60000); pg.wait_for_timeout(1000)
        pg.click('#play'); pg.click('[data-pos=CF]'); pg.wait_for_selector('.play', timeout=60000); pg.evaluate("window.__LR.stage.paused = true")
        step = 30 // fps
        def frame(k=1):
            for _ in range(k):
                # 画面（DOM の HUD も入れる）をそのまま撮る
                pg.evaluate(f"(() => {{ for (let i = 0; i < {step}; i++) window.__LR.stage.update(1 / 30, 0); window.__LR.stage.frame(0.0001); }})()")
                pg.screenshot(path=os.path.join(tmp, f'f{n[0]:05d}.jpg'), type='jpeg', quality=80); n[0] += 1
        def run(sec):
            pg.evaluate(f"(() => {{ for (let i = 0; i < {round(sec * 30)}; i++) window.__LR.stage.update(1 / 30, 0); }})()")
        # パスを呼んで受けるまで（撮らずに進める）
        for i in range(200):
            pg.evaluate("window.__play.E.humanAct(window.__play.s.M, { type: 'call' })")
            run(0.5)
            if pg.evaluate("(() => { const M = window.__play.s.M; return M.ball.owner === M.me && M.me.z < -14 && M.phase === 'play'; })()"): break
        run(0.2)
        frame(8)
        sx, sy = 72, H - 110
        pg.mouse.move(sx, sy); pg.mouse.down(); pg.mouse.move(sx, sy - 30, steps=2); pg.mouse.move(sx + 8, sy - 60, steps=2)
        for i in range(int(fps * 1.6)):
            frame()
            if pg.evaluate("window.__play.s.M.ball.owner !== window.__play.s.M.me"): break
        pg.mouse.up()
        tgt = pg.evaluate("(() => { const { s, P } = window.__play, c = s.camera; c.updateMatrixWorld(); const v = c.position.clone(); v.set(-2.4, 1.6, -52.5); v.project(c); const r = P.pad.getBoundingClientRect(); return [r.left + (v.x + 1) / 2 * r.width, r.top + (1 - v.y) / 2 * r.height]; })()")
        x0, y0 = W * 0.62, H * 0.62
        pg.mouse.move(x0, y0); pg.mouse.down()
        for k in range(1, 9):
            pg.mouse.move(x0 + (tgt[0] - x0) * k / 8 + 30 * (k / 8) * (1 - k / 8) * 4, y0 + (tgt[1] - y0) * k / 8); frame()
        pg.mouse.up()
        frame(int(fps * 3.5))
        b.close()
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', str(fps), '-i', os.path.join(tmp, 'f%05d.jpg'), '-vf', 'scale=trunc(iw/2)*2:trunc(ih/2)*2', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '23', '-pix_fmt', 'yuv420p', out], check=True)
    print(out, n[0], 'frames')
finally:
    srv.terminate()
