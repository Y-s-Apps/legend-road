# 開発用：観客の声のつながりを、ゲームと同じ鳴らし方で録って聞く・図にする
# python3 tests/dev/crowd_rec.py [秒] [a|b]  → tests/out/crowd_watch.mp3（試合を見る：鹿島 対 浦和・シード47）、crowd_duel.mp3（決断スロー → 抜いた）、crowd_watch.png（熱さ・ざわめき・反応の図）
#   a・b：アウェイ席の声の案（設定の awayVoice）。つけると crowd_watch_away_a.mp3 のように名前に足す（2026-12-17、聞き比べ用）
# 描画は止めて、試合だけを実時間で進める（音は本物の時間で鳴る）。MediaRecorder で録って ffmpeg で mp3 に
import os, sys, subprocess, time, json, base64
from playwright.sync_api import sync_playwright
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE)); OUT = os.path.join(ROOT, 'tests', 'out'); os.makedirs(OUT, exist_ok=True)
SEC = float(sys.argv[1]) if len(sys.argv) > 1 else 75
VOICE = sys.argv[2] if len(sys.argv) > 2 else None
SUF = f'_away_{VOICE}' if VOICE else ''
srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8781', '--bind', '127.0.0.1'], cwd=os.path.join(ROOT, 'docs'), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(0.6)
REC = """async ([sec, drive]) => {
  const A = window.__LR.audio, stream = A.tap(), rec = new MediaRecorder(stream, { mimeType: 'audio/webm;codecs=opus', audioBitsPerSecond: 160000 }), parts = [];
  rec.ondataavailable = (e) => parts.push(e.data); rec.start(250);
  const log = [], t0 = performance.now(); let n = 0;
  await new Promise((res) => { const id = setInterval(() => {
    const el = (performance.now() - t0) / 1000;
    while (n < el * 30) { window.__LR.stage.update(1 / 30, 0); n++; if (drive) drive(el); }
    const d = A.debug(); if (d) log.push({ ...d, ctxT: d.t, t: +el.toFixed(2) });
    if (el >= sec) { clearInterval(id); res(); }
  }, 50); });
  rec.stop(); await new Promise((r) => (rec.onstop = r));
  const blob = new Blob(parts, { type: 'audio/webm' }), buf = new Uint8Array(await blob.arrayBuffer());
  let s = ''; for (let i = 0; i < buf.length; i += 0x8000) s += String.fromCharCode.apply(null, buf.subarray(i, i + 0x8000));
  const M = (window.__recPlay ? window.__play.s : window.__watch).M;
  return { b64: btoa(s), log, events: M.events.filter((e) => ['shot', 'save', 'post', 'goal', 'beat', 'tackle', 'halftime', 'restart'].includes(e.type)).map((e) => ({ type: e.type, t: e.t, kind: e.kind, duel: e.duel })) };
}"""
def save(name, r):
    webm = os.path.join(OUT, name + '.webm'); open(webm, 'wb').write(base64.b64decode(r['b64']))
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', webm, '-ac', '2', '-ar', '44100', '-b:a', '160k', os.path.join(OUT, name + '.mp3')]); os.remove(webm)
    json.dump({'log': r['log'], 'events': r['events']}, open(os.path.join(OUT, name + '.json'), 'w'))
    print(name, '：', len(r['log']), '点、出来事', [(e['type'], round(e['t'], 1)) for e in r['events'] if e['type'] != 'restart'])
try:
    with sync_playwright() as pw:
        br = pw.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'])
        ctx = br.new_context(viewport={'width': 393, 'height': 852})
        ctx.add_init_script("try{localStorage.setItem('legend-road.settings.v1', JSON.stringify({quality:'low',installHintClosed:true,ver:2,matchMin:4,volume:100" + (f",awayVoice:'{VOICE}'" if VOICE else '') + "}))}catch(e){}; window.__watchSeed = 47; window.__watchTeams = ['kashima', 'urawa']; window.__playSeed = 11; window.__playTeams = ['kawasakif', 'kobe'];")
        pg = ctx.new_page(); pg.on('pageerror', lambda e: print('エラー', e))
        pg.goto('http://127.0.0.1:8781/'); pg.wait_for_selector('.title h1', timeout=60000); pg.wait_for_timeout(800)
        pg.mouse.click(196, 200)   # タイトルのタップで音を有効に
        pg.evaluate("window.__LR.goWatch()"); pg.wait_for_selector('.watch', timeout=60000)
        pg.evaluate("window.__LR.stage.paused = true"); pg.wait_for_timeout(1500)
        # ゴールを入れる（ホーム 20 秒・アウェイ 50 秒すぎの、プレーが続いているとき）：ボールをゴールの前に置いて、ネットへ
        pg.evaluate("""window.__drive = (() => { const done = {}; return (el) => { const M = window.__watch.M, b = M.ball;
          for (const [at, ti] of [[20, 0], [50, 1]]) { if (el < at || done[at] || M.phase !== 'play') continue; done[at] = true;
            const T = M.teams[ti], O = M.teams[1 - ti], k = T.k, by = T.on.find((p) => p.role.g === 'CF') || T.on[10], g = O.on.find((p) => p.role.g === 'GK');
            if (g) { g.x = 18; g.state = 'run'; g.gkPlan = null; }
            Object.assign(b, { owner: null, held: false, frozen: false, x: 0.5, y: 0.6, z: -k * 46, vx: 0, vy: 1, vz: -k * 24, spin: 0, path: null, last: by, lastTeam: ti, kind: 'shot' }); M.poss = -1; } }; })()""")
        save('crowd_watch' + SUF, pg.evaluate("async (sec) => { const f = " + REC + "; return f([sec, window.__drive]); }", SEC))
        # 決断スロー：自分にボールを持たせて DF 1人 → 0.6 秒後に空いている側へ → 抜けたら一手
        pg.evaluate("window.__LR.goPlay()"); pg.wait_for_selector('.play', timeout=60000)
        pg.evaluate("window.__LR.stage.paused = true; for (let i = 0; i < 120; i++) window.__LR.stage.update(1 / 30, 0)")
        pg.evaluate("""(() => { const M = window.__play.s.M, p = M.me, b = M.ball, O = M.teams[1], side = 1;
          p.x = 14; p.z = -27; p.vx = 0; p.vz = -2; p.state = 'run';
          const defs = O.on.filter((o) => o.role.g !== 'GK').sort((a, c) => Math.hypot(a.x - p.x, a.z - p.z) - Math.hypot(c.x - p.x, c.z - p.z));
          const d = defs[0]; d.x = 13.4; d.z = -33; d.state = 'run'; d.a.def = 25; d.a.tkl = 25; d.a.acc = 30; defs.slice(1).forEach((o, i) => { o.x = -20 + (i % 3) * 4; o.z = -10 + i * 2.2; });
          b.owner = p; b.x = p.x; b.z = p.z - 0.5; M.poss = 0;
          // 1.8 秒（実時間）たったら空いている側を選ぶ。選ぶまではスティックで前へ
          let done = false; window.__drive = (el) => { const ctl = window.__play.ctl; if (!done && ctl.director.phase === 'decide' && el > 1.6) { const sp = ctl.director.spot, r = ctl.director.pick(sp.lanes[sp.open >= 0 ? 'in' : 'line']); if (r) window.__play.E.humanAct(M, r.cmd); done = true; } }; })()""")
        pg.evaluate("window.__recPlay = true")
        save('crowd_duel' + SUF, pg.evaluate("async (sec) => { const f = " + REC + "; return f([sec, window.__drive]); }", 9))
        br.close()
finally:
    srv.terminate()
