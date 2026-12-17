# 開発用：試合を見る（3D）で、決めた出来事（goal・save・cross・through・block・touch・out など）の前後を動画にする
# python3 tests/dev/watch_event.py 出力.mp4 出来事 [何番目(1〜)] [前の秒] [後の秒] [near|wide] [ホーム] [アウェイ] [シード]
# 例：python3 tests/dev/watch_event.py goal.mp4 goal 1 2.5 2.5   ／ kick の種類で探すときは kick:cross・kick:through・out:corner のように書く
# 同じページの中で一度先まで進めて時刻を探し、読みなおしてから撮る（ブラウザの試合は node の試合と少し違う流れになることがあるため）
import os, sys, subprocess, time, base64, tempfile
from playwright.sync_api import sync_playwright
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE))
out, what = sys.argv[1], sys.argv[2]
nth = int(sys.argv[3]) if len(sys.argv) > 3 else 1
pre = float(sys.argv[4]) if len(sys.argv) > 4 else 2.5
post = float(sys.argv[5]) if len(sys.argv) > 5 else 2.5
view = sys.argv[6] if len(sys.argv) > 6 else 'near'
home = sys.argv[7] if len(sys.argv) > 7 else 'kashima'; away = sys.argv[8] if len(sys.argv) > 8 else 'urawa'; seed = int(sys.argv[9]) if len(sys.argv) > 9 else 21
typ, _, kind = what.partition(':')
srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8775', '--bind', '127.0.0.1'], cwd=os.path.join(ROOT, 'docs'), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(0.6); tmp = tempfile.mkdtemp(); fps = 15
def open_page(b):
    ctx = b.new_context(viewport={'width': 393, 'height': 852}, device_scale_factor=1, is_mobile=True, has_touch=True)
    ctx.add_init_script("try{localStorage.setItem('legend-road.settings.v1', JSON.stringify({quality:'high',installHintClosed:true,ver:2,matchMin:4}))}catch(e){}; window.__watchSeed = %d; window.__watchTeams = ['%s', '%s'];" % (seed, home, away))
    pg = ctx.new_page(); pg.goto('http://127.0.0.1:8775/'); pg.wait_for_selector('.title h1', timeout=60000); pg.wait_for_timeout(800)
    pg.click('#cam'); pg.wait_for_selector('.watch', timeout=60000); pg.evaluate("window.__LR.stage.paused = true")
    if view == 'near': pg.click('.vw button:nth-child(2)')
    return ctx, pg
try:
    with sync_playwright() as p:
        b = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        ctx, pg = open_page(b)
        T = pg.evaluate("""([typ, kind, nth]) => { const M = window.__watch.M; let n = 0, k = 0;
          while (M.phase !== 'end' && n < 30 * 600) { window.__LR.stage.update(1 / 30, 0); n++;
            const hit = M.events.filter((e) => e.type === typ && (!kind || e.kind === kind)); if (hit.length >= nth) return hit[nth - 1].t; }
          return -1; }""", [typ, kind, nth])
        ctx.close()
        if T < 0: print('見つからない', what); sys.exit(1)
        ctx, pg = open_page(b)
        t0 = max(0, T - pre)
        pg.evaluate(f"(() => {{ for (let i = 0; i < {round(t0 * 30)}; i++) window.__LR.stage.update(1 / 30, 0); }})()")
        n = round((pre + post) * fps); step = 30 // fps
        for i in range(n):
            data = pg.evaluate(f"(() => {{ for (let i = 0; i < {step}; i++) window.__LR.stage.update(1 / 30, 0); return window.__LR.stage.frame(0.0001).toDataURL('image/jpeg', 0.82); }})()")
            open(os.path.join(tmp, f'f{i:05d}.jpg'), 'wb').write(base64.b64decode(data.split(',')[1]))
        b.close()
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', str(fps), '-i', os.path.join(tmp, 'f%05d.jpg'), '-vf', 'scale=trunc(iw/2)*2:trunc(ih/2)*2', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '23', '-pix_fmt', 'yuv420p', out], check=True)
    print(out, what, '時刻', round(T, 1), '秒', n, 'コマ')
finally:
    srv.terminate()
