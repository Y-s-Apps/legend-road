# 自分が GK の「試合をする」を、指の動きを送って試して撮る：python3 tests/gk.py [機種 ...]（se・15・max。既定は 15）
# タイトルで GK を選ぶ → キックオフ（GK のカメラ・案内）→ 枠へのシュート（0.3倍・「跳べ！」）→ 弾いて横っ飛び → クロス（落ちる所の白い輪）→ 輪をタップで飛び出す
# → 取ったら味方へなぞって投げる → 相手の PK（蹴る前に山をはる・助走から 0.3倍）→ ゴールキックを自分で蹴る。tests/out/gk_機種_*.png、gk_sheet_機種.jpg
import os, sys, subprocess, time
from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE); OUT = os.path.join(HERE, 'out'); os.makedirs(OUT, exist_ok=True)
DEV = {'se': (375, 667), '15': (393, 852), 'max': (430, 932)}
devs = [a for a in sys.argv[1:] if a in DEV] or ['15']
HZ = 52.5
srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8783', '--bind', '127.0.0.1'], cwd=os.path.join(ROOT, 'docs'), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(0.6); ok = True
STEP = """(n) => { for (let i = 0; i < n; i++) window.__LR.stage.update(1 / 30, 0); window.__LR.stage.frame(0.0001); const L = window.__play, M = L.s.M, me = M.me, P = me.gkPlan;
  return { t: M.t, ph: M.phase, slow: L.s.slow, st: me.state, x: me.x, z: me.z, plan: P && P.human ? { x: P.x, y: P.y, t: P.t - M.t } : null, own: M.ball.owner === me, held: M.ball.held, b: [M.ball.x, M.ball.y, M.ball.z], ev: M.events.length,
    hint: document.querySelector('.play .setp.on b')?.textContent || '', dark: document.querySelector('.play').classList.contains('slow-decide') }; }"""
EVS = "(n) => window.__play.s.M.events.slice(n).map((e) => [e.type, e.id === window.__play.s.M.me.id, e.kind || e.how || ''])"
PROJ = "([x, y, z]) => { const { s, P } = window.__play, c = s.camera; c.updateMatrixWorld(); const v = c.position.clone(); v.set(x, y, z); v.project(c); const r = P.pad.getBoundingClientRect(); return [r.left + (v.x + 1) / 2 * r.width, r.top + (1 - v.y) / 2 * r.height, v.z < 1]; }"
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
            pg.goto('http://127.0.0.1:8783/'); pg.wait_for_selector('.title h1', timeout=60000); pg.wait_for_timeout(1000)
            shots = []
            def snap(name):
                path = os.path.join(OUT, f'gk_{dev}_{name}.png'); pg.screenshot(path=path); shots.append((name, path))
                over = pg.evaluate("[...document.querySelectorAll('.play *, .sheet *')].filter((e) => e.offsetParent && e.scrollWidth > e.clientWidth + 1 && !e.matches('canvas')).map((e) => e.className).slice(0, 4)")
                if over: print('  はみ出し', name, over)
            pg.click('#play'); pg.wait_for_selector('[data-pos=GK]'); pg.wait_for_timeout(500); snap('choose')
            pg.click('[data-pos=GK]'); pg.wait_for_selector('.play', timeout=60000)
            pg.evaluate("window.__LR.stage.paused = true")
            def step(n): return pg.evaluate(STEP, n)
            def flick(dx, dy, x0=None, y0=None):
                x0 = W * 0.5 if x0 is None else x0; y0 = H * 0.58 if y0 is None else y0
                pg.mouse.move(x0, y0); pg.mouse.down(); pg.mouse.move(x0 + dx * 0.5, y0 + dy * 0.5); pg.mouse.move(x0 + dx, y0 + dy); pg.mouse.up()
            def to_play(r):
                for _ in range(80):
                    if r['ph'] == 'play': break
                    r = step(5)
                return r
            r = step(45)
            isgk = pg.evaluate("window.__play.s.M.me.role.g")
            print(f'  自分のポジション：{isgk}')
            if isgk != 'GK': print('  NG：GK にならない'); ok = False
            snap('kickoff')
            # 1. 枠へのシュート：相手（チーム1 は +z へ攻める）の FW を箱の外に置いて、ゴールの右下へ打たせる
            r = to_play(r)
            setup = """(o) => { const L = window.__play, M = L.s.M, me = M.me, A = M.teams[1], s = A.on.find((q) => q.role.g === 'CF') || A.on[10];
              for (const q of M.teams[0].on) if (q !== me && q.z > 20) q.z = 5;
              for (const q of A.on) if (q !== s && q.z > 25) q.z = 10;
              me.x = 0; me.z = 50.5; me.vx = me.vz = 0; me.state = 'run'; s.x = o.x; s.z = o.z; s.fx = 0; s.fz = 1; s.vx = s.vz = 0; return s.id; }"""
            pg.evaluate(setup, {'x': 5, 'z': 34})
            pg.evaluate("() => { const L = window.__play, M = L.s.M, s = M.teams[1].on.find((q) => q.role.g === 'CF') || M.teams[1].on[10]; L.E.testKick(M, s, { type: 'shot', human: { tx: 2.4, ty: 0.7, power: 0.55 } }); }")
            ev0 = r['ev']; seen = None
            for _ in range(40):
                r = step(1)
                if r['plan'] and r['slow'] < 0.5: seen = r; break
            if not seen: print('  NG：シュートで GK のスローにならない', r); ok = False
            else:
                step(2); r = step(1); snap('shot')
                print(f'  シュート：スロー ×{r["slow"]:.2f}・案内「{r["hint"]}」・暗く {r["dark"]}・飛んでくる所 x={r["plan"]["x"]:.1f} y={r["plan"]["y"]:.1f}（あと {r["plan"]["t"]:.2f} 秒）')
                if abs(r['slow'] - 0.3) > 0.03: print('  NG：0.3倍でない'); ok = False
                if r['hint'] != '跳べ！': print('  NG：案内が出ない'); ok = False
                # 画面の上で、GK から飛んでくる所への向きに弾く（上ほど高く）
                gp = pg.evaluate(PROJ, [r['x'], 1.0, r['z']]); tp = pg.evaluate(PROJ, [r['plan']['x'], r['plan']['y'], HZ - 0.3])
                flick(tp[0] - gp[0], -30 * r['plan']['y'])   # 飛んでくる所へ向けて弾く（長さも画面の上の距離）
                r = step(2)
                print(f'  弾いた：状態 {r["st"]}・スロー ×{r["slow"]:.2f}')
                dived = any(e[0] == 'gkDive' for e in pg.evaluate(EVS, ev0))
                if not dived: print('  NG：跳ばない'); ok = False
                r = step(4); snap('dive')
                r = step(40)
                evs = pg.evaluate(EVS, ev0)
                res = [e[0] for e in evs if e[0] in ('save', 'goal', 'post')]
                print(f'  結果：{res[:3]}・取った {r["own"]}')
                snap('save')
            # 2. クロス：相手のウイングを右の深い所に置いて、ゴール前へ上げさせる → 落ちる所の白い輪 → タップで飛び出す
            r = to_play(step(1))
            pg.evaluate(setup, {'x': -26, 'z': 44})
            pg.evaluate("() => { const L = window.__play, M = L.s.M, s = M.teams[1].on.find((q) => q.role.g === 'CF') || M.teams[1].on[10]; L.E.testKick(M, s, { type: 'pass', kind: 'cross', P: { x: -1, z: 47.5 } }); }")
            ev0 = r['ev']; land = None
            for _ in range(40):
                r = step(1)
                land = pg.evaluate("(() => { const L = window.__play, M = L.s.M; return L.E.crossLanding(M, M.me); })()")
                if land and r['b'][1] > 1.5: break
            r = step(8)   # カメラが落ちる所へ向くまで（実時間 0.27 秒）
            if not land: print('  NG：クロスの落ちる所が出ない'); ok = False
            else:
                r = step(3); snap('cross')
                sp = pg.evaluate(PROJ, [land['x'], 0, land['z']])
                print(f'  クロス：落ちる所 ({land["x"]:.1f}, {land["z"]:.1f})・画面 {[round(sp[0]), round(sp[1])]}')
                if not (0 <= sp[0] <= W and 60 <= sp[1] <= H - 40): print('  NG：落ちる所が画面の外'); ok = False
                pg.mouse.click(sp[0], sp[1]); r = step(1)
                rushed = any(e[0] == 'gkRush' for e in pg.evaluate(EVS, ev0))
                print(f'  輪をタップ：飛び出し {rushed}')
                if not rushed: print('  NG：タップで飛び出さない'); ok = False
                for _ in range(30):
                    r = step(2)
                    if r['own'] or r['ph'] != 'play': break
                print(f'  取った：{r["own"]}（持つ {r["held"]}）')
                snap('claim')
            # 3. 持ったら：案内「キャッチ」→ いちばん近い味方へなぞって投げる
            r = step(1)
            if not (r['own'] and r['held']):
                pg.evaluate("(() => { const M = window.__play.s.M, me = M.me, b = M.ball; M.phase = 'play'; M.restart = null; b.pin = null; b.owner = me; b.held = true; me.holdUntil = M.t; b.x = me.x; b.z = me.z; b.y = 1.1; b.vx = b.vy = b.vz = 0; M.poss = 0; me.state = 'run'; me.kick = null; })()")
                r = step(2)
            snap('hold')
            print(f'  持った：案内「{r["hint"]}」')
            if r['hint'] != 'キャッチ': print('  NG：持ったときの案内が出ない'); ok = False
            mate = pg.evaluate("(() => { const M = window.__play.s.M, me = M.me; const m = M.teams[0].on.filter((q) => q !== me).sort((a, c) => Math.hypot(a.x - me.x, a.z - me.z) - Math.hypot(c.x - me.x, c.z - me.z))[0]; return [m.x, 1, m.z]; })()")
            a = pg.evaluate(PROJ, [r['x'], 1, r['z']]); z = pg.evaluate(PROJ, mate)
            ev0 = r['ev']
            pg.mouse.move(a[0], a[1]); pg.mouse.down()
            for i in range(1, 9): pg.mouse.move(a[0] + (z[0] - a[0]) * i / 8, a[1] + (z[1] - a[1]) * i / 8); pg.wait_for_timeout(30)
            pg.mouse.up(); r = step(20)
            thrown = [e for e in pg.evaluate(EVS, ev0) if e[0] == 'kick' and e[1]]
            print(f'  なぞって投げた：{thrown[:1]}')
            if not thrown: print('  NG：投げない'); ok = False
            snap('throw')
            # 4. 相手の PK：待っているあいだに弾く（山をはる）→ 助走から 0.3倍
            r = step(30)
            pg.evaluate("() => { const L = window.__play; L.E.testSetPiece(L.s.M, 'penalty', 0, 52.5 - 11, { team: 1 }); }")
            r = step(10)
            for _ in range(30):
                if r['ph'] == 'dead' and r['hint'] == 'PK': break
                r = step(3)
            snap('pk_wait')
            print(f'  PK の待ち：案内「{r["hint"]}」')
            if r['hint'] != 'PK': print('  NG：PK の案内が出ない'); ok = False
            ev0 = r['ev']; flick(-100, -20); r = step(1)
            guessed = any(e[0] == 'gkGuess' for e in pg.evaluate(EVS, ev0))
            print(f'  蹴る前に弾いた：山をはった {guessed}')
            if not guessed: print('  NG：山をはれない'); ok = False
            slow_seen = 1
            for _ in range(90):
                r = step(1); slow_seen = min(slow_seen, r['slow'])
                if r['ph'] == 'play' and r['slow'] < 0.5: break
            step(6); snap('pk_run')
            print(f'  PK の助走：スロー ×{slow_seen:.2f}')
            if abs(slow_seen - 0.3) > 0.03: print('  NG：PK の助走が 0.3倍でない'); ok = False
            r = step(20); snap('pk_after'); r = step(40)
            res = [e[0] for e in pg.evaluate(EVS, ev0) if e[0] in ('save', 'goal', 'post', 'gkDive')]
            print(f'  PK の結果：{res}')
            # 5. ゴールキック：自分で蹴る（案内「ゴールキック」→ 前の味方へなぞる）。PK の出来事の帯が消えてから
            r = step(150)
            pg.evaluate("() => { const L = window.__play; L.E.testSetPiece(L.s.M, 'goalkick', 5, 52.5 - 5.5, { team: 0 }); }")
            r = step(10)
            for _ in range(40):
                if r['ph'] == 'dead' and r['hint'] == 'ゴールキック': break
                r = step(3)
            r = step(20)   # カメラが落ち着くまで
            snap('gk_ready')
            print(f'  ゴールキックの待ち：案内「{r["hint"]}」')
            if r['hint'] != 'ゴールキック': print('  NG：ゴールキックの案内が出ない'); ok = False
            bp = pg.evaluate(PROJ, [r['b'][0], 0.11, r['b'][2]])
            if not (bp[2] and 0 <= bp[0] <= W and 60 <= bp[1] <= H - 40): print('  NG：ボールが画面の外', [round(bp[0]), round(bp[1])]); ok = False
            mate = pg.evaluate("(() => { const M = window.__play.s.M, me = M.me; const m = M.teams[0].on.filter((q) => q !== me && q.z < me.z - 18 && q.z > me.z - 34).sort((a, c) => a.z - c.z)[0] || M.teams[0].on.filter((q) => q !== me).sort((a, c) => a.z - c.z)[0]; return [m.x, 1, m.z]; })()")
            z = pg.evaluate(PROJ, mate)
            ev0 = r['ev']
            pg.mouse.move(bp[0], bp[1] - 6); pg.mouse.down()
            for i in range(1, 9): pg.mouse.move(bp[0] + (z[0] - bp[0]) * i / 8, bp[1] - 6 + (z[1] - bp[1] + 6) * i / 8); pg.wait_for_timeout(40)
            pg.mouse.up(); r = step(12); snap('gk_kick')
            kicked = [e for e in pg.evaluate(EVS, ev0) if e[0] == 'kick' and e[1]]
            print(f'  ゴールキックをなぞって蹴った：{kicked[:1]}')
            if not kicked: print('  NG：ゴールキックを蹴らない'); ok = False
            r = step(30); snap('gk_after')
            if errs: print('  エラー', errs[:4]); ok = False
            sh = Image.new('RGB', (W * len(shots) // 2 + 10 * len(shots), H // 2 + 28), (12, 20, 36)); d = ImageDraw.Draw(sh)
            for i, (nm, path) in enumerate(shots):
                im = Image.open(path).convert('RGB').resize((W // 2, H // 2)); sh.paste(im, (i * (W // 2 + 10), 28)); d.text((i * (W // 2 + 10) + 4, 8), nm, fill=(220, 230, 240))
            sh.save(os.path.join(OUT, f'gk_sheet_{dev}.jpg'), quality=86)
            print(dev, 'OK' if ok else 'NG'); ctx.close()
        b.close()
finally:
    srv.terminate()
print('ALL OK' if ok else 'NG あり')
sys.exit(0 if ok else 1)
