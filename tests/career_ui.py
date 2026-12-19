# キャリアの画面を通しで操作して撮る：python3 tests/career_ui.py [機種 ...]（se・15・max。既定は 15）
# タイトル → 新しく始める（枠1）→ 選手作成5段 → 入団オファー → ホーム → 練習 → 結果 → メンバー発表 → 試合 → 結果 → 次の週 →
# 14週を早送り → 選手（成長）・順位・得点・日程・ニュース・記録・メニュー → タイトル（続きから）
# 出力：tests/out/cv_機種_画面.png、つなげた tests/out/cv_sheet_機種.jpg。文字のはみ出し（横スクロール）とエラーも調べる
import os, sys, subprocess, time
from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw, ImageFont
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE); OUT = os.path.join(HERE, 'out'); os.makedirs(OUT, exist_ok=True)
DEVICES = {'se': (375, 667, 20, 0), '15': (393, 852, 59, 34), 'max': (430, 932, 59, 34)}
want = [a for a in sys.argv[1:] if a in DEVICES] or ['15']
srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8779', '--bind', '127.0.0.1'], cwd=os.path.join(ROOT, 'docs'), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(0.6)
ok = True
# 横にはみ出している要素（文字が部品からはみ出す・横スクロールが出る）を探す
OVERFLOW = """(() => { const out = []; const W = innerWidth;
  for (const e of document.querySelectorAll('#ui *, .sheet *')) { const r = e.getBoundingClientRect(); if (!r.width) continue;
    if (r.right > W + 0.5 || r.left < -0.5) out.push((e.className || e.tagName) + ' ' + Math.round(r.left) + '〜' + Math.round(r.right));
    if (e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).overflowX !== 'auto' && !['INPUT'].includes(e.tagName) && e.clientWidth > 0 && getComputedStyle(e).display !== 'inline') out.push('はみ出し ' + (e.className || e.tagName) + ' ' + e.scrollWidth + '>' + e.clientWidth + ' 「' + (e.textContent || '').slice(0, 16) + '」'); }
  return [...new Set(out)].slice(0, 8); })()"""
try:
    with sync_playwright() as p:
        b = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        for dev in want:
            W, H, st, sb = DEVICES[dev]; shots = []
            ctx = b.new_context(viewport={'width': W, 'height': H}, device_scale_factor=2, is_mobile=True, has_touch=True)
            ctx.add_init_script("try{localStorage.setItem('legend-road.settings.v1', JSON.stringify({quality:'high',installHintClosed:true}))}catch(e){}"
                                f"document.addEventListener('DOMContentLoaded', () => {{ const s = document.createElement('style'); s.textContent = ':root {{ --st: {st}px !important; --sb: {sb}px !important; }}'; document.head.appendChild(s); }});")
            pg = ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e))); pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' and 'ERR_' not in m.text else None)
            pg.goto('http://127.0.0.1:8779/'); pg.wait_for_selector('.title h1', timeout=90000)
            pg.evaluate("document.fonts.load('700 64px Oswald')"); pg.wait_for_timeout(800)
            def snap(name, scroll=None):
                global ok
                pg.wait_for_timeout(350)
                if scroll: pg.evaluate(f"(() => {{ const e = document.querySelector('{scroll}'); if (e) e.scrollTop = e.scrollHeight; }})()"); pg.wait_for_timeout(150)
                if not pg.evaluate('window.__LR.stage.paused'): pg.evaluate('window.__LR.stage.frame(0.0001)')
                path = os.path.join(OUT, f'cv_{dev}_{name}.png'); pg.screenshot(path=path); shots.append((name, path))
                of = pg.evaluate(OVERFLOW)
                if of: print(f'  {name}：はみ出し', of); ok = False
            click = lambda sel: (pg.click(sel), pg.wait_for_timeout(250))
            primary = lambda: click('.cv-foot .btn.primary, .mk-foot .btn.primary')
            # タイトル → 枠を選ぶ
            click('#new'); pg.wait_for_selector('.slot'); snap('slots')
            click('.slot'); pg.wait_for_selector('.mk', timeout=60000); pg.wait_for_timeout(1500); snap('mk1_empty')
            pg.fill('input[aria-label="姓"]', '山田'); pg.fill('input[aria-label="名"]', '太郎'); pg.fill('input[aria-label="背中の表記"]', 'yamada'); snap('mk1')
            primary(); snap('mk2')
            pg.click('.chips.c3 button:nth-child(3)'); pg.wait_for_timeout(200); snap('mk2_both'); pg.click('.chips.c3 button:nth-child(1)'); pg.wait_for_timeout(100)   # 利き足：両足（能力のポイント −3）を見て、右足に戻す
            primary(); pg.wait_for_timeout(1500); snap('mk3')
            pg.click('.chips.c3 button:nth-child(6)'); pg.wait_for_timeout(1500); snap('mk3_curly')
            primary(); pg.wait_for_timeout(800)
            for i in range(4): pg.click('.attr:nth-child(1) .step button:last-child'); pg.click('.attr:nth-child(2) .step button:last-child'); pg.wait_for_timeout(50)
            snap('mk4'); snap('mk4_bottom', '.mk-body')
            primary(); snap('mk5')
            primary(); pg.wait_for_selector('.offer', timeout=30000); snap('offers'); snap('offers_bottom', '.cv-body')
            pg.click('.offer:nth-of-type(1) .btn.primary'); pg.wait_for_selector('.me-card'); snap('home'); snap('home_bottom', '.cv-body')
            primary(); pg.wait_for_selector('.menu'); snap('practice')
            click('.menu button:has-text("フィジカル")'); snap('practice_res')   # ミニゲームのないメニュー（ミニゲームは tests/practice_ui.py）
            click('.cv-foot [data-k="home"]'); primary(); snap('announce')   # 練習の結果：「ホームへ」（右の「能力を上げる」は選手タブへ）
            click('.cv-foot [data-k="auto"]') if pg.query_selector('.cv-foot [data-k="auto"]') else primary()   # 先発・ベンチのときは「結果だけ見る」（3Dの試合は tests/career_play.py）
            pg.wait_for_selector('.feed'); pg.wait_for_timeout(2500); snap('match')
            click('.cv-foot .btn'); pg.wait_for_timeout(300); snap('match_end')
            click('.cv-foot .btn'); pg.wait_for_selector('.res-big, .others'); snap('result'); snap('result_bottom', '.cv-body')
            primary(); snap('home_played')
            primary(); pg.wait_for_timeout(200); snap('home_done')
            primary(); pg.wait_for_timeout(200)
            # 14週ぶん早送り（自動で練習・発表・試合・成長はしない）
            pg.evaluate("""(() => { const K = window.__LR.career(), C = K.C, s = K.session.state;
              for (let i = 0; i < 16; i++) { C.train(s, 'pass'); while (s.phase === 'trained') { C.announce(s); C.playRound(s); C.next(s); } C.nextWeek(s); } K.session.save(); })()""")
            click('.cv-nav button:nth-child(2)'); snap('player'); snap('player_bottom', '.cv-body')
            click('.attr .grow:not([disabled])') if pg.query_selector('.attr .grow:not([disabled])') else None
            click('.cv-nav button:nth-child(3)'); snap('table'); snap('table_bottom', '.cv-body')
            click('.tabs button:nth-child(2)'); snap('goals')
            click('.tabs button:nth-child(4)'); snap('cups'); snap('cups_bottom', '.cv-body')
            click('.tabs button:nth-child(5)'); snap('fixtures')
            click('.cv-nav button:nth-child(4)'); snap('news')
            click('.cv-nav button:nth-child(5)'); snap('record'); snap('record_bottom', '.cv-body')
            click('.cv-nav button:nth-child(1)'); snap('home_w16')
            click('.cv-head .icon-btn'); pg.wait_for_timeout(400); snap('menu')
            pg.click('.sheet-actions .btn:has-text("タイトルにもどる")'); pg.wait_for_selector('.title h1'); pg.wait_for_timeout(1200); snap('title_cont')
            click('#cont'); pg.wait_for_selector('.slot'); snap('load')
            # 続きから → シーズンの最後まで早送り → シーズン終了・オフシーズン（決めごとを見せるため、オファー・更新・背番号・引退の打診を足す）→ 引退 → 殿堂
            click('.slot'); pg.wait_for_selector('.me-card')
            pg.evaluate("""(() => { const K = window.__LR.career(), C = K.C, s = K.session.state;
              while (s.phase !== 'seasonEnd') { C.train(s, 'pass'); while (s.phase === 'trained') { C.announce(s); C.playRound(s); C.next(s); } C.nextWeek(s); } K.session.save(); })()""")
            click('.cv-nav button:nth-child(2)'); click('.cv-nav button:nth-child(1)'); snap('season_end'); snap('season_end_bottom', '.cv-body')
            primary(); pg.wait_for_timeout(300)
            pg.evaluate("""(() => { const K = window.__LR.career(), s = K.session.state, me = s.me, other = ['urawa', 'kyoto'].find((c) => c !== me.club);
              s.pending = [{ type: 'renew', years: 3, salary: 1200 }, { type: 'number', nums: [10, 7] }, { type: 'transfer', window: 'summer', offers: [{ club: other, kind: 'transfer', years: 3, salary: 1500, nums: [14, 17, 20, 23], outlook: 'bench', strength: 72.1 }] }, { type: 'retire', forced: false }]; })()""")
            click('.cv-nav button:nth-child(2)'); click('.cv-nav button:nth-child(1)'); snap('offseason'); snap('offseason_bottom', '.cv-body')
            click('.cv-head .icon-btn'); pg.wait_for_timeout(400); snap('menu_off')
            pg.click('.sheet-head [data-close]'); pg.wait_for_timeout(400)
            # 決めごとを片づけて 2シーズン目へ → 記録（シーズンごと）・メニュー（移籍希望）
            pg.evaluate("(() => { window.__LR.career().session.state.pending = []; })()")
            click('.cv-nav button:nth-child(2)'); click('.cv-nav button:nth-child(1)'); snap('offseason_empty')
            primary(); pg.wait_for_selector('.me-card'); snap('season2')
            click('.cv-nav button:nth-child(5)'); snap('record2'); snap('record2_bottom', '.cv-body')
            click('.cv-nav button:nth-child(1)'); click('.cv-head .icon-btn'); pg.wait_for_timeout(400); snap('menu_season')
            pg.click('.sheet-actions .btn:has-text("移籍希望を出す")'); pg.wait_for_timeout(700); snap('move_ask')
            pg.click('.sheet .btn.primary'); pg.wait_for_timeout(600); click('.cv-nav button:nth-child(2)'); snap('player_move')
            # 31歳にして、上げられない能力を見る
            pg.evaluate("(() => { const K = window.__LR.career(); K.session.state.me.age = 31; K.session.state.me.gp = 300; })()")
            click('.cv-nav button:nth-child(1)'); click('.cv-nav button:nth-child(2)'); snap('player_31')
            pg.evaluate("(() => { const K = window.__LR.career(); K.session.state.me.skills = ['cut', 'through']; })()")
            click('.cv-nav button:nth-child(1)'); click('.cv-nav button:nth-child(2)'); snap('player_skills', '.cv-body')
            pg.evaluate("""(() => { const K = window.__LR.career(), C = K.C, s = K.session.state;
              while (s.phase !== 'seasonEnd') { if (s.phase === 'week') C.train(s, 'pass'); while (s.phase === 'trained') { C.announce(s); C.playRound(s); C.next(s); } if (s.phase === 'done' || s.phase === 'week') C.nextWeek(s); } C.offseason(s); s.pending = []; K.session.save(); })()""")
            click('.cv-nav button:nth-child(2)'); click('.cv-nav button:nth-child(1)')
            click('.cv-head .icon-btn'); pg.wait_for_timeout(400)
            pg.click('.sheet-actions .btn:has-text("現役を引退する")'); pg.wait_for_timeout(700); snap('retire_ask')
            click('.sheet .btn.primary'); pg.wait_for_timeout(600); snap('retired'); snap('retired_bottom', '.cv-body')
            primary(); pg.wait_for_selector('.title h1'); pg.wait_for_timeout(800)
            click('#hall'); pg.wait_for_timeout(500); snap('hall')
            if errs: print('  エラー：', errs[:5]); ok = False
            # 一覧
            f = next((ImageFont.truetype(x, 22) for x in ['/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc', '/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc'] if os.path.exists(x)), ImageFont.load_default())   # フォントのない環境でも一覧を作る
            hh = 760; ims = [(lab, Image.open(pth).convert('RGB')) for lab, pth in shots]; ims = [(lab, im.resize((round(im.width * hh / im.height), hh))) for lab, im in ims]
            per = 8; rows = [ims[i:i + per] for i in range(0, len(ims), per)]; cw = max(im.width for _, im in ims)
            sh = Image.new('RGB', ((cw + 12) * per, (hh + 40) * len(rows)), '#0b0f18'); d = ImageDraw.Draw(sh)
            for j, row in enumerate(rows):
                for i, (lab, im) in enumerate(row): x, y = i * (cw + 12), j * (hh + 40); sh.paste(im, (x, y + 40)); d.text((x + 6, y + 6), lab, font=f, fill='#b6f23a')
            sh.save(os.path.join(OUT, f'cv_sheet_{dev}.jpg'), quality=82); print(f'tests/out/cv_sheet_{dev}.jpg（{len(shots)}枚）')
            ctx.close()
        b.close()
finally:
    srv.terminate()
print('OK' if ok else '問題あり')
