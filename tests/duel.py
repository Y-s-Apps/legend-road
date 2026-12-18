# 1対1 の決断スローを画面で試して撮る：python3 tests/duel.py [機種 ...] [easy]（se・15・max。既定は 15。easy＝かんたん操作で → due_*）
# 相手ゴールの 26m 前で自分にボールを持たせ、DF を1人だけ前に置く → 決断スロー（0.25倍・矢印・「縦へ突破」「中へカットイン」・こもった観客の声）
# → 空いている側へ弾く → 実時間で勝負 → 抜いたら決断の後の一手（0.35倍）。tests/out/du_機種_*.png、du_sheet_機種.jpg
import os, sys, subprocess, time, json
from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE); OUT = os.path.join(HERE, 'out'); os.makedirs(OUT, exist_ok=True)
DEV = {'se': (375, 667), '15': (393, 852), 'max': (430, 932)}
devs = [a for a in sys.argv[1:] if a in DEV] or ['15']
EASY = 'easy' in sys.argv[1:]   # かんたん操作で（python3 tests/duel.py 15 se max easy）→ tests/out/due_*
PRE = 'due' if EASY else 'du'
srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8779', '--bind', '127.0.0.1'], cwd=os.path.join(ROOT, 'docs'), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(0.6); ok = True
STEP = """(n) => { for (let i = 0; i < n; i++) window.__LR.stage.update(1 / 30, 0); window.__LR.stage.frame(0.0001);
  const { s, ctl } = window.__play, M = s.M, D = ctl.director, a = window.__LR.audio.debug();
  return { t: M.t, ph: M.phase, own: M.ball.owner === M.me, slow: s.slow, duel: D.phase, remain: D.remain, audio: a && { lp: Math.round(a.lp), slow: +a.slow.toFixed(2), heat: +a.heat.toFixed(2), cur: a.cur } }; }"""
# 自分にボールを持たせ、DF 1人だけを前に置く（ほかの相手は遠くへ）
SETUP = """(side) => { const M = window.__play.s.M, p = M.me, b = M.ball, O = M.teams[1];
  p.x = 14 * side; p.z = -27; p.vx = 0; p.vz = -2; p.fx = 0; p.fz = -1; p.state = 'run';
  const defs = O.on.filter((o) => o.role.g !== 'GK').sort((a, c) => Math.hypot(a.x - p.x, a.z - p.z) - Math.hypot(c.x - p.x, c.z - p.z));
  const d = defs[0]; d.x = p.x - 0.5 * side; d.z = -33; d.vx = 0; d.vz = 0; d.state = 'run'; d.fx = 0; d.fz = 1;
  defs.slice(1).forEach((o, i) => { o.x = -20 * side + (i % 3) * 4 * side; o.z = -14 + i * 2.2; o.vx = o.vz = 0; });
  for (const q of M.teams[0].on) if (q !== p && Math.hypot(q.x - p.x, q.z - p.z) < 6) q.z += 8;
  b.owner = p; b.held = false; b.x = p.x; b.z = p.z - 0.5; b.y = 0.11; b.vx = b.vy = b.vz = 0; M.poss = 0; return d.id; }"""
try:
    with sync_playwright() as pw:
        br = pw.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'])
        for dev in devs:
            W, H = DEV[dev]
            ctx = br.new_context(viewport={'width': W, 'height': H}, device_scale_factor=2)
            ctx.add_init_script("try{localStorage.setItem('legend-road.settings.v1', JSON.stringify({quality:'high',installHintClosed:true,ver:2,matchMin:4,control:'" + ('easy' if EASY else 'standard') + "'}))}catch(e){}; window.__playSeed = 11; window.__playTeams = ['kawasakif', 'kobe'];")
            pg = ctx.new_page(); errs = []
            pg.on('pageerror', lambda e: errs.append(str(e)))
            pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' and 'ERR_' not in m.text else None)
            pg.goto('http://127.0.0.1:8779/'); pg.wait_for_selector('.title h1', timeout=60000); pg.wait_for_timeout(1000)
            pg.click('#play'); pg.click('[data-pos=CF]'); pg.wait_for_selector('.play', timeout=60000)
            pg.evaluate("window.__LR.stage.paused = true")
            shots = []
            def step(n): return pg.evaluate(STEP, n)
            def snap(name):
                path = os.path.join(OUT, f'{PRE}_{dev}_{name}.png'); pg.screenshot(path=path); shots.append((name, path))
            r = step(50)
            for _ in range(60):
                if r['ph'] == 'play': break
                r = step(10)
            got = None
            for tryN, side in enumerate([1, -1, 1, -1]):
                pg.evaluate(SETUP, side)
                r = step(2)
                if r['duel'] != 'decide': print(f'  決断スローにならない（{side}）：', r); continue
                r = step(14); snap(f'decide{tryN}')
                # 表示：ラベルが画面の中・重ならない・スコアやミニマップと重ならない
                lay = pg.evaluate("""(() => { const q = (s) => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom, +getComputedStyle(e).opacity]; };
                  return { on: document.querySelector('.play .duel').classList.contains('on'), line: q('.duel .dl.line'), in: q('.duel .dl.in'), dz: q('.duel .dz'), dq: q('.duel .dq'), score: q('.play .score'), mm: q('.play .minimap'), np: q('.play .nameplate'), vw: innerWidth, vh: innerHeight }; })()""")
                hit = lambda a, b: a and b and a[0] < b[2] and b[0] < a[2] and a[1] < b[3] and b[1] < a[3]
                bad = []
                for k in ('line', 'in'):
                    L = lay[k]
                    if L[4] < 0.5: bad.append(f'{k} が見えない')
                    if L[0] < 0 or L[2] > lay['vw'] or L[1] < 0 or L[3] > lay['vh']: bad.append(f'{k} が画面の外')
                    for o in ('score', 'mm', 'np', 'dz', 'dq'):
                        if hit(L, lay[o]): bad.append(f'{k} と {o} が重なる')
                if hit(lay['line'], lay['in']): bad.append('ラベルどうしが重なる')
                print(f'  決断スロー：倍率 {r["slow"]}、残り {r["remain"]:.2f}秒、音 {r["audio"]}、表示 {"OK" if not bad else bad}')
                if abs(r['slow'] - 0.25) > 0.01: print('  NG：0.25倍になっていない'); ok = False
                if r['audio'] and r['audio']['lp'] > 1000: print('  NG：観客の声がこもっていない'); ok = False
                if bad: ok = False
                # 空いている側の矢印の向きへ弾く（画面の右寄りから、0.1 秒で 50px）
                sp = pg.evaluate("""(() => { const { s, ctl } = window.__play, sp = ctl.director.spot, c = s.camera, el = window.__play.P.pad, r = el.getBoundingClientRect();
                  const side = sp.open >= 0 ? 'in' : 'line', L = sp.lanes[side], p = s.objOf(s.M.me).position;
                  const pr = (x, z) => { const v = p.clone(); v.set(x, 0, z); v.project(c); return [r.left + (v.x + 1) / 2 * r.width, r.top + (1 - v.y) / 2 * r.height]; };
                  const a = pr(p.x, p.z), b = pr(p.x + L.x * 4, p.z + L.z * 4); return { side, dx: b[0] - a[0], dy: b[1] - a[1] }; })()""")
                l = (sp['dx'] ** 2 + sp['dy'] ** 2) ** 0.5; ux, uy = sp['dx'] / l, sp['dy'] / l
                how = 'タップ' if tryN % 2 == 0 else '弾いた'
                if how == 'タップ':   # 矢印の先の文字（「縦へ突破」「中へカットイン」）をタップ
                    L = lay['line' if sp['side'] == 'line' else 'in']
                    pg.mouse.click((L[0] + L[2]) / 2, (L[1] + L[3]) / 2)
                else:
                    x0, y0 = W * 0.62, H * 0.42
                    pg.mouse.move(x0, y0); pg.mouse.down(); pg.mouse.move(x0 + ux * 25, y0 + uy * 25); pg.mouse.move(x0 + ux * 50, y0 + uy * 50); pg.mouse.up()
                r = step(2); snap(f'pick{tryN}')
                print(f'  {how}：{sp["side"]} → {r["duel"]}、倍率 {r["slow"]}')
                picked = pg.evaluate("(() => { const M = window.__play.s.M; const e = M.events.slice(-20).reverse().find((x) => x.type === 'duel' && x.id === M.me.id); return e ? e.side : null; })()")
                if picked != sp['side']: print(f'  NG：{how}で選んだ向きがちがう（{picked}）'); ok = False
                if r['slow'] < 1 and r['duel'] == 'decide': print('  NG：弾いても実時間に戻らない'); ok = False
                res = None
                for _ in range(40):
                    r = step(3)
                    res = pg.evaluate("(() => { const M = window.__play.s.M; return M.events.slice(-30).reverse().find((e) => (e.type === 'beat' && e.id === M.me.id && e.duel) || ((e.type === 'tackle' || e.type === 'foul') && e.on === M.me.id)) || null; })()")
                    if res: break
                print(f'  勝負：{res and ("抜いた" if res["type"] == "beat" else "反則で止められた" if res["type"] == "foul" else "止められた")}（{r["duel"]}、倍率 {r["slow"]}、音 {r["audio"]}）')
                if not res: print('  NG：勝負がつかない'); ok = False; continue
                r = step(6); snap(f'result{tryN}')
                if res['type'] == 'beat':
                    if r['duel'] != 'follow' or abs(r['slow'] - 0.35) > 0.01: print('  NG：抜いたあとに一手のスロー（0.35倍）にならない', r); ok = False
                    got = True; break
            if not got: print('  （4回とも止められた：一手のスローは撮れていない）')
            # まんなか（|x| < 10）では「右へ抜く・左へ切り返す／抜いてシュート」（サイドの「縦へ突破・抜いてクロス」ではない）
            def play_on(r):
                for _ in range(80):
                    if r['ph'] == 'play': break
                    r = step(10)
                return r
            r = play_on(step(1)); pg.evaluate("window.__play.s.M.poss = 1"); step(1); r = play_on(step(140))   # 攻撃を終わらせて、クールダウン（4 秒）を待つ
            pg.evaluate(SETUP, 0.1); r = step(2)
            if r['duel'] != 'decide': print('  NG：まんなかで決断スローにならない', r); ok = False
            else:
                r = step(14); snap('central')
                tx = pg.evaluate("[...document.querySelectorAll('.duel .dl')].map((e) => e.innerText.replace(/\\s+/g, ' '))")
                print('  まんなか：', tx)
                if not any('右へ' in t or '左へ' in t for t in tx) or any('クロス' in t for t in tx): print('  NG：まんなかの文字がちがう'); ok = False
                lay = pg.evaluate("(() => { const q = (s) => { const r = document.querySelector(s).getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom]; }; return { line: q('.duel .dl.line'), in: q('.duel .dl.in'), dq: q('.duel .dq') }; })()")
                hit = lambda a, b: a[0] < b[2] and b[0] < a[2] and a[1] < b[3] and b[1] < a[3]
                if hit(lay['line'], lay['dq']) or hit(lay['in'], lay['dq']) or hit(lay['line'], lay['in']): print('  NG：まんなかの文字が重なる', lay); ok = False
            if not shots: print('  NG：撮れたものがない'); ok = False; ctx.close(); continue
            if errs: print('  エラー：', errs[:5]); ok = False
            cols = 3; tw = 300; th = int(tw * H / W); rows = (len(shots) + cols - 1) // cols
            sheet = Image.new('RGB', (cols * tw, rows * (th + 24)), (8, 12, 20)); dr = ImageDraw.Draw(sheet)
            for i, (n, pth) in enumerate(shots):
                im = Image.open(pth).convert('RGB').resize((tw, th)); x, y = (i % cols) * tw, (i // cols) * (th + 24)
                sheet.paste(im, (x, y + 24)); dr.text((x + 6, y + 4), n, fill=(200, 255, 46))
            sheet.save(os.path.join(OUT, f'{PRE}_sheet_{dev}.jpg'), quality=85); print(f'tests/out/{PRE}_sheet_{dev}.jpg（{len(shots)}枚）')
            ctx.close()
        br.close()
finally:
    srv.terminate()
print('OK' if ok else 'NG')
