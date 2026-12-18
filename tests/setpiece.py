# 自分のセットプレーを画面で試して撮る：python3 tests/setpiece.py [機種 ...]（se・15・max。既定は 15）
# 試合をする（練習試合）で、決めた場所の FK（壁）・CK・PK・スローインにする（engine の testSetPiece）→ ボールの所に着く（案内・カメラ）
# → 指でなぞる（途中で線と照準を撮る）→ 蹴る（PK は 0.3倍）→ 結果。tests/out/sp_機種_場面.png、sp_sheet_機種.jpg
# 数字：案内が画面の中で、スコア・ミニマップ・名前と重ならない／ねらう所が画面に見える／なぞったら蹴る／PK のスロー／FK の壁が跳ぶ／エラー 0
import os, sys, subprocess, time
from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE); OUT = os.path.join(HERE, 'out'); os.makedirs(OUT, exist_ok=True)
DEV = {'se': (375, 667), '15': (393, 852), 'max': (430, 932)}
devs = [a for a in sys.argv[1:] if a in DEV] or ['15']
srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8781', '--bind', '127.0.0.1'], cwd=os.path.join(ROOT, 'docs'), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(0.6); ok = True
HZ, HX = 52.5, 34
STEP = """(n) => { for (let i = 0; i < n; i++) window.__LR.stage.update(1 / 30, 0); window.__LR.stage.frame(0.0001);
  const { s } = window.__play, M = s.M, R = M.restart, me = M.me;
  return { t: M.t, ph: M.phase, ready: !!(R && R.ready && R.taker === me), type: R?.type ?? null, slow: s.slow, kick: me.state === 'kick', shot: !!M.shot,
    events: M.events.slice(-12).map((e) => e.type), setp: document.querySelector('.play .setp')?.classList.contains('on') ?? false }; }"""
# 画面の点（ピッチの座標 → 画面の座標）
PROJ = """([x, y, z]) => { const { s } = window.__play, c = s.camera, el = window.__play.P.pad, r = el.getBoundingClientRect(); const v = s.ball.position.clone(); v.set(x, y, z); v.project(c);
  return [r.left + (v.x + 1) / 2 * r.width, r.top + (1 - v.y) / 2 * r.height, v.z < 1]; }"""
LAYOUT = """(() => { const q = (s) => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom, +getComputedStyle(e).opacity]; };
  return { b: q('.play .setp b'), sp: q('.play .setp span'), score: q('.play .score'), mm: q('.play .minimap'), np: q('.play .nameplate'), stick: q('.play .stick'), vw: innerWidth, vh: innerHeight,
    lines: (() => { const e = document.querySelector('.play .setp span'); if (!e) return 0; const r = e.getClientRects(); return Math.round(e.getBoundingClientRect().height / parseFloat(getComputedStyle(e).lineHeight)); })() }; })()"""
# 場面：testSetPiece の引数、なぞる先（ピッチの座標）、ふくらみ（px。正＝右）、なぞる時間（秒）
SCENES = [
    ('fk', 'FK（右 22m・壁）', [9, -(HZ - 20)], [3.0, 2.1, -HZ], -40, 0.34),
    ('corner', 'CK（右）', [HX - 0.4, -(HZ - 0.4)], [-1.0, 0, -(HZ - 7)], 26, 0.32),
    ('penalty', 'PK', [0, -(HZ - 11)], [-3.0, 0.5, -HZ], 0, 0.22),
    ('throw', 'スローイン（左）', [-HX, -18], None, 0, 0.3),
]
hit = lambda a, b: a and b and a[0] < b[2] and b[0] < a[2] and a[1] < b[3] and b[1] < a[3]
try:
    with sync_playwright() as pw:
        br = pw.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'])
        for dev in devs:
            W, H = DEV[dev]
            ctx = br.new_context(viewport={'width': W, 'height': H}, device_scale_factor=2)
            ctx.add_init_script("try{localStorage.setItem('legend-road.settings.v1', JSON.stringify({quality:'high',installHintClosed:true,ver:2,matchMin:4}))}catch(e){}; window.__playSeed = 11; window.__playTeams = ['kawasakif', 'kobe'];")
            pg = ctx.new_page(); errs = []
            pg.on('pageerror', lambda e: errs.append(str(e)))
            pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' and 'ERR_' not in m.text else None)
            pg.goto('http://127.0.0.1:8781/'); pg.wait_for_selector('.title h1', timeout=60000); pg.wait_for_timeout(1000)
            pg.click('#play'); pg.click('[data-pos=CF]'); pg.wait_for_selector('.play', timeout=60000)
            pg.evaluate("window.__LR.stage.paused = true")
            shots = []
            def step(n): return pg.evaluate(STEP, n)
            def snap(name):
                path = os.path.join(OUT, f'sp_{dev}_{name}.png'); pg.screenshot(path=path); shots.append((name, path))
            r = step(50)
            for _ in range(60):
                if r['ph'] == 'play': break
                r = step(10)
            for key, label, at, aim, bend, dur in SCENES:
                pg.evaluate("([k, x, z]) => { const L = window.__play; return !!L.E.testSetPiece(L.s.M, k, x, z, { taker: L.s.M.me }); }", [key, at[0], at[1]])
                r = step(1)
                for _ in range(40):
                    if r['ready'] and r['setp']: break
                    r = step(3)
                r = step(40)   # カメラが落ち着くまで
                if not (r['ready'] and r['setp']): print(f'  NG {label}：キッカーの待ちにならない', r); ok = False; continue
                step(9)   # カメラを切り替えたときの暗転（0.25 秒）が明けてから撮る
                fade = pg.evaluate("+getComputedStyle(document.querySelector('.play .cutfade')).opacity")
                if fade > 0.05: print(f'  NG {label}：切り替えの暗転が残っている（{fade}）'); ok = False
                snap(f'{key}_ready')
                lay = pg.evaluate(LAYOUT)
                bad = []
                for k in ('b', 'sp'):
                    L = lay[k]
                    if L[4] < 0.5: bad.append(f'{k} が見えない')
                    if L[0] < 0 or L[2] > lay['vw'] or L[1] < 0 or L[3] > lay['vh']: bad.append(f'{k} が画面の外')
                    for o in ('score', 'mm', 'np'):
                        if hit(L, lay[o]): bad.append(f'{k} と {o} が重なる')
                if lay['stick'] and lay['stick'][4] > 0.6: bad.append('スティックが出ている')
                # ねらう所が画面に見えるか（上下の UI を除いた範囲）
                ball = pg.evaluate("(() => { const b = window.__play.s.M.ball; return [b.x, 0.11, b.z]; })()")
                bp = pg.evaluate(PROJ, ball)
                tgt = aim if aim else [ball[0] * 0.3, 0, ball[2] - 10]
                tp = pg.evaluate(PROJ, tgt)
                for nm, p in (('ボール', bp), ('ねらう所', tp)):
                    if not (p[2] and 0 <= p[0] <= W and 60 <= p[1] <= H - 40): bad.append(f'{nm}が画面の外 {[round(p[0]), round(p[1])]}')
                print(f'  {label}：待ち OK、案内 {lay["lines"]}行、{"表示 OK" if not bad else bad}')
                if bad: ok = False
                # なぞる：ボールのあたり → ねらう所（ふくらみをつけて）。途中で撮る
                x0, y0 = bp[0], max(bp[1] - 6, 70)
                if key == 'throw':   # スローイン：味方をタップ
                    mate = pg.evaluate("""(() => { const { s } = window.__play, M = s.M, me = M.me, b = M.ball; const m = M.teams[0].on.filter((q) => q !== me && q.role.g !== 'GK').sort((a, c) => Math.hypot(a.x - b.x, a.z - b.z) - Math.hypot(c.x - b.x, c.z - b.z))[0]; return [m.x, 1.0, m.z]; })()""")
                    mp = pg.evaluate(PROJ, mate)
                    pg.mouse.click(mp[0], mp[1])
                else:
                    x1, y1 = tp[0], tp[1]
                    nx, ny = -(y1 - y0), (x1 - x0); ln = (nx * nx + ny * ny) ** 0.5 or 1
                    pg.mouse.move(x0, y0); pg.mouse.down()
                    N = 8
                    for i in range(1, N + 1):
                        u = i / N; bb = 4 * u * (1 - u) * bend
                        pg.mouse.move(x0 + (x1 - x0) * u + nx / ln * bb, y0 + (y1 - y0) * u + ny / ln * bb); pg.wait_for_timeout(int(dur * 1000 / N))
                        if i == N - 2: step(1); snap(f'{key}_aim')
                    pg.mouse.up()
                r = step(1)
                kicked = r['kick'] or r['ph'] == 'play'
                if not kicked: print(f'  NG {label}：なぞっても蹴らない', r); ok = False; continue
                # 蹴るまで・飛んでいるあいだ
                seen_slow, wall_up, snapped, res = 1.0, 0.0, False, None
                ev0 = pg.evaluate("window.__play.s.M.events.length")
                for i in range(200):
                    r = step(1)
                    seen_slow = min(seen_slow, r['slow'])
                    if key == 'fk': wall_up = max(wall_up, pg.evaluate("(() => { const { s } = window.__play, M = s.M; return Math.max(0, ...M.teams[1].on.filter((p) => p.wallUntil).map((p) => s.objOf(p).position.y)); })()"))
                    kicked_now = pg.evaluate("(n) => window.__play.s.M.events.slice(n).some((e) => e.type === 'kick')", ev0)
                    if (key == 'penalty' and kicked_now and not snapped) or (key != 'penalty' and i == 9): snap(f'{key}_kick'); snapped = True
                    res = pg.evaluate("([n, thr]) => { const e = window.__play.s.M.events.slice(n).find((x) => ['goal', 'save', 'block', 'restart', 'offside', 'claim'].includes(x.type) || (thr && x.type === 'kick')); return e ? e.type : null; }", [ev0, key == 'throw'])
                    if res and (key != 'throw' or i > 20): break
                snap(f'{key}_after')
                note = f'スロー最小 {seen_slow:.2f}' + (f'、壁の跳び {wall_up:.2f}m' if key == 'fk' else '')
                print(f'  {label}：蹴った → {res}（{note}）')
                if key == 'penalty' and abs(seen_slow - 0.3) > 0.02: print('  NG：PK が 0.3倍にならない'); ok = False
                if key != 'penalty' and seen_slow < 0.99: print('  NG：PK 以外でスローになった'); ok = False
                if key == 'fk' and wall_up < 0.2: print('  NG：壁が跳ばない'); ok = False
                r = step(60)
            # 一覧
            ims = [Image.open(p).convert('RGB') for _, p in shots]
            if ims:
                w, h = ims[0].size; s = 0.36; tw, th = int(w * s), int(h * s); cols = 4; rows = (len(ims) + cols - 1) // cols
                sheet = Image.new('RGB', (cols * tw, rows * (th + 22)), (14, 18, 28)); d = ImageDraw.Draw(sheet)
                for i, ((name, _), im) in enumerate(zip(shots, ims)):
                    x, y = (i % cols) * tw, (i // cols) * (th + 22); sheet.paste(im.resize((tw, th)), (x, y + 22)); d.text((x + 6, y + 5), name, fill=(220, 230, 240))
                sheet.save(os.path.join(OUT, f'sp_sheet_{dev}.jpg'), quality=86)
            if errs: print('  コンソールのエラー：', errs[:5]); ok = False
            ctx.close()
        br.close()
finally:
    srv.terminate()
print('ALL OK' if ok else 'NG あり')
sys.exit(0 if ok else 1)
