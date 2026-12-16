# 開発用：試合を見る（3D）を、決めた時刻から動画にする（動きのなめらかさ・足のすべり・向きを目で見る）
# python3 tests/dev/watch_clip.py 出力.mp4 開始秒 長さ秒 [near|wide] [fps]
import os, sys, subprocess, time, base64, tempfile
from playwright.sync_api import sync_playwright
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE))
out, t0, dur = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]); view = sys.argv[4] if len(sys.argv) > 4 else 'near'; fps = int(sys.argv[5]) if len(sys.argv) > 5 else 15
srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8774', '--bind', '127.0.0.1'], cwd=os.path.join(ROOT, 'docs'), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(0.6); tmp = tempfile.mkdtemp()
try:
    with sync_playwright() as p:
        b = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        ctx = b.new_context(viewport={'width': 393, 'height': 852}, device_scale_factor=1, is_mobile=True, has_touch=True)
        ctx.add_init_script("try{localStorage.setItem('legend-road.settings.v1', JSON.stringify({quality:'high',installHintClosed:true,ver:2,matchMin:4}))}catch(e){}; window.__watchSeed = 21; window.__watchTeams = ['kashima', 'urawa'];")
        pg = ctx.new_page(); pg.goto('http://127.0.0.1:8774/'); pg.wait_for_selector('.title h1', timeout=60000); pg.wait_for_timeout(1000)
        pg.click('#cam'); pg.wait_for_selector('.watch', timeout=60000); pg.evaluate("window.__LR.stage.paused = true")
        if view == 'near': pg.click('.vw button:nth-child(2)')
        pg.evaluate(f"(() => {{ for (let i = 0; i < {round(t0 * 30)}; i++) window.__LR.stage.update(1 / 30, 0); }})()")
        n = round(dur * fps); step = 30 // fps
        for i in range(n):
            data = pg.evaluate(f"(() => {{ for (let i = 0; i < {step}; i++) window.__LR.stage.update(1 / 30, 0); return window.__LR.stage.frame(0.0001).toDataURL('image/jpeg', 0.8); }})()")
            open(os.path.join(tmp, f'f{i:05d}.jpg'), 'wb').write(base64.b64decode(data.split(',')[1]))
        b.close()
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', str(fps), '-i', os.path.join(tmp, 'f%05d.jpg'), '-vf', 'scale=trunc(iw/2)*2:trunc(ih/2)*2', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '23', '-pix_fmt', 'yuv420p', out], check=True)
    print(out, n, 'frames')
finally:
    srv.terminate()
