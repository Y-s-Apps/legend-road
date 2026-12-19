# チュートリアルと操作方法のページを、指の動きで試して撮る：python3 tests/tutorial.py [機種 ...] [std easy gk] [first]
# 機種：se・15・max（既定 15）。std・easy・gk：やるチュートリアル（既定ぜんぶ）。first：はじめての試合の前の「チュートリアルをやる？」・メニュー・操作方法のページも
# 1つずつの場面で、めあてのとおりに指を動かし（スティック・タップ・なぞる・弾く）、「できた」で次へ進むか、カードが画面の中か・はみ出し・エラーを見る → tests/out/tu_機種_*.png、tu_sheet_機種.jpg
import os, sys, subprocess, time, math
from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw, ImageFont
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE); OUT = os.path.join(HERE, 'out'); os.makedirs(OUT, exist_ok=True)
DEV = {'se': (375, 667), '15': (393, 852), 'max': (430, 932)}
devs = [a for a in sys.argv[1:] if a in DEV] or ['15']
tracks = [{'std': 'standard', 'easy': 'easy', 'gk': 'gk'}[a] for a in sys.argv[1:] if a in ('std', 'easy', 'gk')] or ['standard', 'easy', 'gk']
FIRST = 'first' in sys.argv[1:]
srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8779', '--bind', '127.0.0.1'], cwd=os.path.join(ROOT, 'docs'), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(0.6); ok = True
def NG(msg):
    global ok; ok = False; print('  NG：' + msg)

STEP = "(n) => { for (let i = 0; i < n; i++) window.__LR.stage.update(1 / 30, 0); window.__LR.stage.frame(0.0001); }"
# いまの場面のようす（画面の座標つき）
INFO = """() => {
  const L = window.__play, T = window.__tut; if (!L || !T) return null;
  const { s } = L, M = s.M, el = L.P.pad, r = el.getBoundingClientRect();
  const scr = (x, y, z) => { const v = new s.camera.position.constructor(x, y, z); v.project(s.camera); return [r.left + (v.x + 1) / 2 * r.width, r.top + (1 - v.y) / 2 * r.height, v.z < 1]; };
  const pos = (p) => { const o = s.objOf(p); return o ? o.position : p; };
  const at = (p, y = 1) => { const q = pos(p); return scr(q.x, y, q.z); };
  const c = T.c || {}, me = M.me, b = M.ball;
  const foe = b.owner && b.owner.team === 1 ? b.owner : null;
  const mates = M.teams[0].on.filter((q) => q !== me && Math.hypot(q.x - me.x, q.z - me.z) < 30).map((q) => at(q));
  const card = document.querySelector('.tutc'), cr = card?.getBoundingClientRect();
  return { phase: T.phase, i: T.index, id: T.step?.id, t: c.t || 0, tries: c.n || 0, mp: M.phase, own: b.owner === me, held: b.held,
    me: at(me), meW: [me.x, me.z], mark: T.mark ? scr(T.mark.x, 0, T.mark.z) : null, markW: T.mark,
    mate: c.mate ? at(c.mate) : null, def: c.def ? at(c.def) : null, foe: foe ? at(foe) : null, mates,
    goal: scr(0, 1.2, -52.5), goalR: scr(2.6, 1.9, -52.5), goalL: scr(-2.6, 1.9, -52.5),
    duel: document.querySelector('.play .duel')?.classList.contains('on'), dphase: L.ctl.director.phase,
    gk: me.gkPlan && me.gkPlan.human ? { x: me.gkPlan.x, y: me.gkPlan.y, side: scr(me.gkPlan.x, 0, me.z), meS: scr(me.x, 0, me.z) } : null,
    ready: !!(M.restart && M.restart.ready && M.restart.taker === me),
    card: cr ? [cr.left, cr.top, cr.right, cr.bottom, getComputedStyle(card).opacity] : null, W: innerWidth, H: innerHeight };
}"""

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
            pg.goto('http://127.0.0.1:8779/'); pg.wait_for_selector('.title h1', timeout=60000); pg.wait_for_timeout(1000)
            shots = []
            def snap(name, full=False):
                path = os.path.join(OUT, f'tu_{dev}_{name}.png'); pg.screenshot(path=path); shots.append((name, path))
                over = pg.evaluate("[...document.querySelectorAll('.play *, .sheet *')].filter((e) => e.offsetParent && e.scrollWidth > e.clientWidth + 1 && !e.matches('canvas, .sheet, .sheet-body')).map((e) => e.className).slice(0, 4)")
                if over: NG(f'はみ出し {name} {over}')
            def step(n=1): pg.evaluate(STEP, n)
            def info(): return pg.evaluate(INFO)
            def tap(x, y): pg.mouse.click(x, y); step(1)
            def swipe(pts, dur=0.35):
                pg.mouse.move(*pts[0]); pg.mouse.down(); n = 10
                for k in range(1, n + 1):
                    u = k / n; seg = u * (len(pts) - 1); i = min(len(pts) - 2, int(seg)); f = seg - i
                    x = pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f; y = pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f
                    pg.mouse.move(x, y); pg.wait_for_timeout(int(dur * 1000 / n))
                pg.mouse.up(); step(1)
            def flick(x0, y0, dx, dy):
                pg.mouse.move(x0, y0); pg.mouse.down(); pg.mouse.move(x0 + dx * 0.5, y0 + dy * 0.5); pg.mouse.move(x0 + dx, y0 + dy); pg.mouse.up(); step(1)
            def stick_hold(dx, dy, frames):   # スティック（左下の決まった場所）を dx, dy の向きへ倒して frames コマ
                c = pg.evaluate("(() => { const e = document.querySelector('.play .stick'); if (!e || getComputedStyle(e).display === 'none') return null; const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; })()")
                if not c: return False
                l = math.hypot(dx, dy) or 1
                pg.mouse.move(c[0], c[1]); pg.mouse.down(); pg.mouse.move(c[0] + dx / l * 25, c[1] + dy / l * 25, steps=2); pg.mouse.move(c[0] + dx / l * 45, c[1] + dy / l * 45, steps=2)
                step(frames); pg.mouse.up(); step(1); return True
            def empty_spot(r):
                pts = [r['me']] + r['mates'] + ([r['foe']] if r['foe'] else [])
                for fx, fy in [(0.8, 0.4), (0.2, 0.4), (0.8, 0.6), (0.5, 0.3), (0.25, 0.62)]:
                    x, y = W * fx, H * fy
                    if all(math.hypot(a[0] - x, a[1] - y) > 70 for a in pts): return (x, y)
                return (W * 0.8, H * 0.4)
            def card_ok(name):
                r = info()
                if r and r['card'] and float(r['card'][4]) > 0.5:
                    L, T, R, B = r['card'][:4]
                    if L < 0 or R > W + 0.5 or T < 0: NG(f'カードが画面の外 {name} {r["card"]}')
                return r

            def run_track(track):
                pg.evaluate("(t) => { window.__play?.stop(); window.__tut = null; window.__LR.goTutorial(t, { next: '試合をはじめる' }).then((v) => { window.__tutDone = v; }); }", track)
                pg.wait_for_selector('.play .tutm:not([hidden])', timeout=60000)
                pg.evaluate("window.__LR.stage.paused = true"); step(2)
                snap(f'{track}_intro')
                pg.click('.play .tutm .btn.primary'); step(3)
                seen = set(); done_steps = []; t0 = time.time(); last = None; tries_max = 0
                for loop in range(900):
                    r = info()
                    if r is None: step(5); continue
                    if r['phase'] == 'end' or pg.evaluate("!document.querySelector('.play .tutm').hidden"): break
                    sid = r['id']
                    if r['phase'] == 'go' and (sid, r['tries']) not in seen:
                        seen.add((sid, r['tries'])); step(6); card_ok(sid)
                        if r['tries'] == 0: snap(f'{track}_{r["i"] + 1}_{sid}')
                        tries_max = max(tries_max, r['tries']); r = info()
                    if r['phase'] != 'go': step(4); continue
                    # めあてどおりに指を動かす
                    if sid in ('move',):
                        if track == 'easy': tap(r['mark'][0], r['mark'][1]); step(20)
                        else: stick_hold(r['mark'][0] - r['me'][0], r['mark'][1] - r['me'][1], 20)
                    elif sid == 'dribble':
                        m = r['mark']; me = r['me']; mid = ((me[0] + m[0]) / 2 - 40, (me[1] + m[1]) / 2)
                        swipe([(me[0], me[1] - 30), mid, (m[0], m[1])], 0.9); step(25)
                    elif sid == 'pass':
                        if r['own'] and r['mate']: tap(r['mate'][0], r['mate'][1] + 10); step(8)
                        else: step(5)
                    elif sid == 'call':
                        if track == 'easy': tap(r['me'][0], r['me'][1] + 10)
                        else: x, y = empty_spot(r); tap(x, y)
                        step(25)
                    elif sid == 'shoot':
                        if r['own']: swipe([(W * 0.5, H * 0.72), (r['goalR'][0], r['goalR'][1])], 0.3); step(20)
                        else: step(5)
                    elif sid == 'duel':
                        if r['duel'] and r['dphase'] == 'decide':
                            step(3); snap(f'{track}_duel_decide')
                            lab = pg.evaluate("(() => { const e = document.querySelector('.play .duel .dl.in'); const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; })()")
                            tap(lab[0], lab[1]); step(10); snap(f'{track}_duel_go')
                        elif r['own'] and r['def']:
                            if track == 'easy': tap(r['def'][0], r['def'][1] + 30); step(6)
                            else: stick_hold(r['def'][0] - r['me'][0], r['def'][1] - r['me'][1], 6)
                        else: step(4)
                    elif sid == 'defend':
                        if r['foe']: tap(r['foe'][0], r['foe'][1] + 10); step(20)
                        else: step(5)
                    elif sid == 'fk':
                        if r['ready']: step(6); snap(f'{track}_fk_ready'); swipe([(W * 0.5, H * 0.75), (r['goalL'][0], r['goalL'][1] - 6)], 0.45); step(20)
                        else: step(6)
                    elif sid == 'gkMove':
                        stick_hold(-1, 0, 30)
                    elif sid == 'gkShot':
                        if r['gk']:
                            step(2); snap(f'{track}_gk_slow')
                            g = r['gk']; dx = g['side'][0] - g['meS'][0]; dy = -30 if g['y'] > 1.2 else -6
                            flick(W * 0.5, H * 0.55, max(-70, min(70, dx if abs(dx) > 14 else (20 if dx >= 0 else -20))), dy); step(15)
                        else: step(2)
                    elif sid == 'gkCross':
                        land = pg.evaluate("(() => { const L = window.__play, s = L.s, M = s.M, r = L.P.pad.getBoundingClientRect(); const o = L.ov; const m = s.scene.children.find((x) => x.geometry && x.geometry.type === 'RingGeometry' && x.visible && Math.abs(x.geometry.parameters.innerRadius - 0.9) < 0.01); if (!m) return null; const v = m.position.clone(); v.project(s.camera); return [r.left + (v.x + 1) / 2 * r.width, r.top + (1 - v.y) / 2 * r.height]; })()")
                        if land: step(1); snap(f'{track}_gk_land'); tap(land[0], land[1]); step(20)
                        else: step(2)
                    elif sid == 'gkThrow':
                        if r['own'] and r['mates']:
                            m = sorted(r['mates'], key=lambda a: math.hypot(a[0] - r['me'][0], a[1] - r['me'][1]))[0]
                            swipe([(r['me'][0], r['me'][1] - 20), (m[0], m[1])], 0.6); step(15)
                        else: step(4)
                    else: step(5)
                    if time.time() - t0 > 240: NG(f'{track} 時間がかかりすぎ（{sid}）'); break
                    if r['phase'] == 'go' and r['t'] > 25: NG(f'{track} {sid} が進まない'); pg.evaluate("window.__tut.skip()"); step(3)
                step(4); snap(f'{track}_end')
                done = pg.evaluate("window.__tut.phase")
                print(f'  {track}：{"最後まで" if done == "end" else "途中 " + str(done)}・場面 {len({s for s, _ in seen})}・やりなおし最大 {tries_max}・{time.time() - t0:.0f}秒')
                if done != 'end': NG(f'{track} が最後まで進まない')
                pg.click('.play .tutm .btn.primary'); pg.wait_for_function("window.__tutDone === 'next'", timeout=10000)
                pg.evaluate("window.__tutDone = null")

            for track in tracks: run_track(track)

            if FIRST:
                # はじめての試合：チュートリアルをやるか聞く → とばす → 試合。キックオフの案内は1行。メニュー → 操作方法のページ（3つのタブ）
                pg.evaluate("window.__play?.stop(); localStorage.removeItem('legend-road.settings.v1'); window.__tutorialTest = true; window.__LR.goTitle()")
                pg.evaluate("(() => { const k = 'legend-road.settings.v1'; localStorage.setItem(k, JSON.stringify({quality:'high',installHintClosed:true,ver:2,matchMin:4})); })()")
                pg.reload(); pg.wait_for_selector('.title h1', timeout=60000); pg.evaluate("window.__tutorialTest = true"); pg.wait_for_timeout(800)
                pg.click('#play'); pg.wait_for_timeout(500); snap('play_sheet')
                pg.click('[data-pos=CF]'); pg.wait_for_selector('.sheet h2:has-text("はじめての試合")', timeout=10000); pg.wait_for_timeout(500); snap('first_ask')
                pg.click('.sheet .btn[data-close]'); pg.wait_for_selector('.play', timeout=60000); pg.evaluate("window.__LR.stage.paused = true"); step(30)
                lines = pg.evaluate("document.querySelector('.play .howto').innerText.split('\\n').filter(Boolean)")
                print('  キックオフの案内：', lines)
                if len(lines) != 1: NG('キックオフの案内が1行でない')
                snap('kickoff')
                pg.click('.play .back.menu'); pg.wait_for_timeout(600); snap('menu')
                pg.click('.sheet .btn[data-k=man]'); pg.wait_for_selector('.manual', timeout=10000); pg.wait_for_timeout(600); snap('manual_std')
                for k, nm in [(1, 'easy'), (2, 'gk')]:
                    pg.evaluate("(k) => document.querySelectorAll('.manual .seg button')[k].click()", k); pg.wait_for_timeout(250); snap(f'manual_{nm}')
                pg.evaluate("document.querySelector('.manual').closest('.sheet').scrollTop = 99999"); pg.wait_for_timeout(250); snap('manual_gk_bottom')
                # はじめの1回だけ：もう一度「試合をする」では聞かない
                seen_flag = pg.evaluate("JSON.parse(localStorage.getItem('legend-road.settings.v1')).tutorial")
                print('  やった（聞いた）印：', seen_flag)
                if not (seen_flag or {}).get('standard'): NG('はじめての印が残らない')

            if errs: NG(f'エラー {errs[:3]}')
            # 並べた一覧
            cols = 5; tw = 220; th = int(tw * H / W); rows = (len(shots) + cols - 1) // cols
            sheet = Image.new('RGB', (cols * tw, rows * (th + 22)), (20, 20, 24)); dr = ImageDraw.Draw(sheet)
            try: font = ImageFont.truetype('/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc', 14)
            except Exception: font = None
            for i, (nm, path) in enumerate(shots):
                im = Image.open(path).convert('RGB').resize((tw, th)); x, y = (i % cols) * tw, (i // cols) * (th + 22)
                sheet.paste(im, (x, y + 22)); dr.text((x + 4, y + 3), nm, fill=(230, 230, 230), font=font)
            sheet.save(os.path.join(OUT, f'tu_sheet_{dev}.jpg'), quality=85)
            ctx.close()
        b.close()
finally:
    srv.terminate()
print('ALL OK' if ok else 'NG あり')
sys.exit(0 if ok else 1)
