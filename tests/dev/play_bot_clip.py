# 開発用：試合をする（操作）を、ページの中のボット（human_sim と同じ考え）で操作して撮る。変な動きを目で探すため
# python3 tests/dev/play_bot_clip.py 出力.mp4 秒 [fps] [開始秒] [moves]
# moves を付けると、ボットの代わりに決めたスティックの動き（走る → 離す → 走る → 切り返す → 横へ）を送る（止まり方・切り返しを見る）
import os, sys, subprocess, time, tempfile
from playwright.sync_api import sync_playwright
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE))
out, sec = sys.argv[1], float(sys.argv[2]); fps = int(sys.argv[3]) if len(sys.argv) > 3 else 10; t0 = float(sys.argv[4]) if len(sys.argv) > 4 else 0
W, H = 393, 852
MOVES = 'moves' in sys.argv
MOVE = """(() => { const L = window.__play, M = L.s.M, E = L.E, me = M.me; const t = (window.__mvT = (window.__mvT || 0) + 1 / 30);
  const seq = [[1.8, { x: 0, z: -1, mag: 1, dash: true }], [2.8, null], [4.3, { x: 0, z: -1, mag: 1, dash: true }], [5.8, { x: 0, z: 1, mag: 1, dash: true }], [7.0, { x: 1, z: 0, mag: 1, dash: true }], [99, null]];
  window.__botS = seq.find((q) => t < q[0])[1];
})()"""
BOT = """(() => { const L = window.__play, M = L.s.M, E = L.E, me = M.me, B = window.__bot ||= { next: 0, stick: null, until: 0 };
  if (me.on && M.phase === 'play' && M.t >= B.next) {
    B.next = M.t + 0.3; const b = M.ball, O = M.teams[1], T = M.teams[0], r = Math.random;
    if (b.owner === me && me.state === 'run') {
      const dg = Math.hypot(me.x, me.z + 52.5), opp = O.on.reduce((m, o) => Math.min(m, Math.hypot(o.x - me.x, o.z - me.z)), 99);
      if (dg < 24 && r() < 0.5) { E.humanAct(M, { type: 'shot', tx: (r() < 0.5 ? -1 : 1) * 3, ty: 0.5, power: 0.9 }); B.stick = null; }
      else if (opp < 2.6 && r() < 0.3) E.humanAct(M, { type: r() < 0.5 ? 'cut' : 'stepover', dir: { x: r() < 0.5 ? -1 : 1, z: -0.3 } });
      else if (r() < 0.3) { const m = T.on.filter((q) => q !== me && q.role.g !== 'GK').sort((a, c) => a.z - c.z)[Math.floor(r() * 3)]; E.humanAct(M, { type: 'pass', to: m }); B.stick = null; }
      else { B.stick = { x: -me.x * 0.03 + (r() - 0.5) * 0.5, z: -1, mag: 0.9, dash: r() < 0.4 }; const l = Math.hypot(B.stick.x, B.stick.z); B.stick.x /= l; B.stick.z /= l; B.until = M.t + 0.9; }
    } else if (b.owner && b.owner.team === 1 && Math.hypot(b.owner.x - me.x, b.owner.z - me.z) < 10) { E.humanAct(M, { type: 'press', on: b.owner }); B.stick = null; }
    else if (b.owner && b.owner.team === 0 && b.owner !== me) { if (r() < 0.15) E.humanAct(M, { type: 'call' }); if (r() < 0.2) { B.stick = { x: (r() - 0.5), z: -1, mag: 1, dash: true }; const l = Math.hypot(B.stick.x, B.stick.z); B.stick.x /= l; B.stick.z /= l; B.until = M.t + 1.0; } }
    if (B.stick && M.t > B.until) B.stick = null;
  }
  window.__botS = B.stick;
})()"""
srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8783', '--bind', '127.0.0.1'], cwd=os.path.join(ROOT, 'docs'), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(0.6); tmp = tempfile.mkdtemp(); n = 0
try:
    with sync_playwright() as p:
        b = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        ctx = b.new_context(viewport={'width': W, 'height': H}, device_scale_factor=1)
        ctx.add_init_script("try{localStorage.setItem('legend-road.settings.v1', JSON.stringify({quality:'high',installHintClosed:true,ver:2,matchMin:4}))}catch(e){}; window.__playSeed = 7; window.__playTeams = ['kashima', 'urawa'];")
        pg = ctx.new_page(); pg.goto('http://127.0.0.1:8783/'); pg.wait_for_selector('.title h1', timeout=60000); pg.wait_for_timeout(800)
        pg.click('#play'); pg.click('[data-pos=CF]'); pg.wait_for_selector('.play', timeout=60000); pg.evaluate("window.__LR.stage.paused = true")
        # ボットはスティックの代わりに humanInput を毎コマ呼ぶので、controls のスティック（null）で上書きされないよう frame の後に呼ぶ
        pg.evaluate("window.__botStep = (k) => { for (let i = 0; i < k; i++) { window.__LR.stage.update(1 / 30, 0); " + (MOVE if MOVES else BOT) + " } }")
        # 画面のスティック（controls.frame）が毎コマ null を入れるので、エンジンが読む口をボットの値に差しかえる
        pg.evaluate("(() => { const h = window.__play.s.M.hin; Object.defineProperty(h, 'stick', { get: () => window.__botS || null, set: () => {} }); })()")
        if t0 > 0: pg.evaluate(f"window.__botStep({round(t0 * 30)})")
        step = 30 // fps
        for i in range(int(sec * fps)):
            pg.evaluate(f"window.__botStep({step}); window.__LR.stage.frame(0.0001)")
            pg.screenshot(path=os.path.join(tmp, f'f{n:05d}.jpg'), type='jpeg', quality=75); n += 1
        b.close()
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', str(fps), '-i', os.path.join(tmp, 'f%05d.jpg'), '-vf', 'scale=trunc(iw/2)*2:trunc(ih/2)*2', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '24', '-pix_fmt', 'yuv420p', out], check=True)
    print(out, n, 'frames')
finally:
    srv.terminate()
