# 設定・エディット・遊び方・セーブの書き出しを操作して撮る：python3 tests/extras_ui.py [機種 ...]（se・15・max。既定は 15）
# 設定 → エディット（まとめて架空・クラブ名・選手と利き足）→ 遊び方 → 書き出し → キャリアで架空の名前が出るか → キャリアの中で実名に戻す
# 出力：tests/out/ex_機種_画面.png、つなげた tests/out/ex_sheet_機種.jpg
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
                path = os.path.join(OUT, f'ex_{dev}_{name}.png'); pg.screenshot(path=path); shots.append((name, path))
                of = pg.evaluate(OVERFLOW)
                if of: print(f'  {name}：はみ出し', of); ok = False
            click = lambda sel: (pg.click(sel), pg.wait_for_timeout(250))
            primary = lambda: click('.cv-foot .btn.primary, .mk-foot .btn.primary')
            sheet_close = lambda: (pg.evaluate("[...document.querySelectorAll('.sheet-wrap')].pop().querySelector('.sheet-head [data-close]').click()"), pg.wait_for_timeout(450))
            sheet_scroll = "(() => { const e = [...document.querySelectorAll('.sheet')].pop(); e.scrollTop = e.scrollHeight; })()"
            def snap_sheet_bottom(name):
                pg.evaluate(sheet_scroll); pg.wait_for_timeout(200); snap(name)
            # 設定
            click('#set'); pg.wait_for_timeout(500); snap('settings'); snap_sheet_bottom('settings_bottom')
            pg.click('.sheet .btn:has-text("エディットを開く")'); pg.wait_for_timeout(700); snap('edit_bulk')
            pg.click('.edit-view .set-row:nth-child(1) .seg button:nth-child(2)'); pg.click('.edit-view .set-row:nth-child(2) .seg button:nth-child(2)'); pg.wait_for_timeout(300); snap('edit_bulk_fict')
            click('.edit .tabs button:nth-child(2)'); snap('edit_clubs'); snap_sheet_bottom('edit_clubs_bottom')
            pg.evaluate("(() => { const e = [...document.querySelectorAll('.sheet')].pop(); e.scrollTop = 0; })()")
            click('.edit-item:nth-child(3)'); pg.wait_for_timeout(500); snap('edit_club_form')
            pg.fill('.edit-form input[aria-label="略称"]', 'サイタマ'); pg.click('.edit-form .btn.primary'); pg.wait_for_timeout(500); snap('edit_clubs_after')
            click('.edit .tabs button:nth-child(3)'); snap('edit_players')
            pg.select_option('.edit .sel', 'kobe'); pg.wait_for_timeout(400); snap('edit_players_kobe')
            click('.edit-row:nth-child(2)'); pg.wait_for_timeout(500); snap('edit_player_form')
            # 名前を直すと背中の表記も名前に合わせて変わる（カナの姓は読み、読めない漢字は空）。背中の表記を入れるとそれが出る
            pg.click('.edit-form .seg button:nth-child(2)'); pg.fill('.edit-form input[aria-label="名前"]', 'コウベ 太郎'); pg.wait_for_timeout(100)
            auto = pg.input_value('.edit-form input[aria-label="背中の表記"]'); print('  名前を「コウベ 太郎」に → 背中の表記', auto); ok = ok and auto == 'KOBE'
            pg.fill('.edit-form input[aria-label="名前"]', '神戸 太郎'); pg.fill('.edit-form input[aria-label="背中の表記"]', 'kobe t'); pg.click('.edit-form .btn.primary'); pg.wait_for_timeout(500); snap('edit_players_after')
            sub = pg.evaluate("document.querySelector('.edit-row:nth-child(2) small.bk').textContent"); print('  一覧の2行目の背中', sub); ok = ok and sub == 'KOBE T'
            # まとめて：背中の名前を出さない → 出すに戻す
            click('.edit .tabs button:nth-child(1)'); pg.click('.edit-view .set-row:nth-child(3) .seg button:nth-child(2)'); pg.wait_for_timeout(300); snap('edit_bulk_noback')
            nb = pg.evaluate("JSON.parse(localStorage.getItem('legend-road.edit.v1')).noBack"); print('  背中の名前を出さない', nb); ok = ok and nb is True
            pg.click('.edit-view .set-row:nth-child(3) .seg button:nth-child(1)'); pg.wait_for_timeout(300)
            sheet_close()
            pg.click('.sheet .btn:has-text("遊び方を見る")'); pg.wait_for_timeout(600); snap('howto'); snap_sheet_bottom('howto_bottom'); sheet_close()
            pg.click('.sheet .btn:has-text("セーブをファイルに書き出す")'); pg.wait_for_timeout(600); snap('export'); sheet_close()
            sheet_close()
            # キャリアを作って、架空の名前が出るか
            click('#new'); pg.wait_for_selector('.slot'); click('.slot'); pg.wait_for_selector('.mk', timeout=60000)
            pg.evaluate("""(async () => { const K = window.__LR.career(), C = K.C;
              const s = C.newCareer({ last: '山田', first: '太郎', back: 'YAMADA', pos: 'CF', foot: 'R', height: 178, origin: 'univ', look: {}, bonus: {} });
              await K.session.start(s, 1); C.join(s, 'urawa', 30);
              for (let i = 0; i < 6; i++) { C.train(s, 'shoot'); while (s.phase === 'trained') { C.announce(s); C.playRound(s); C.next(s); } C.nextWeek(s); }
              await K.session.save(); window.__LR.goTitle(); })()""")
            pg.wait_for_selector('.title h1'); pg.wait_for_timeout(800)
            click('#cont'); pg.wait_for_selector('.slot'); snap('slots_fict'); click('.slot'); pg.wait_for_selector('.me-card'); snap('home_fict')
            click('.cv-nav button:nth-child(3)'); snap('table_fict'); click('.tabs button:nth-child(2)'); snap('scorers_fict')
            # キャリアの中から実名に戻す
            click('.cv-head .icon-btn'); pg.wait_for_timeout(400); pg.click('.sheet-actions .btn:has-text("設定")'); pg.wait_for_timeout(500)
            pg.click('.sheet .btn:has-text("エディットを開く")'); pg.wait_for_timeout(700); click('.edit .tabs button:nth-child(1)')
            pg.click('.edit-view .set-row:nth-child(1) .seg button:nth-child(1)'); pg.click('.edit-view .set-row:nth-child(2) .seg button:nth-child(1)'); pg.wait_for_timeout(300)
            sheet_close(); sheet_close()
            click('.cv-nav button:nth-child(1)'); click('.cv-nav button:nth-child(3)'); click('.tabs button:nth-child(2)'); snap('scorers_real')
            names = pg.evaluate("[...document.querySelectorAll('.cv-body td.name')].slice(0, 5).map((e) => e.textContent.trim())")
            print('  得点（実名に戻したあと）', names)
            if errs: print('  エラー：', errs[:5]); ok = False
            # 一覧の画像
            cols = 6; tw = 300; th = int(tw * H / W); rows = (len(shots) + cols - 1) // cols
            sheet_img = Image.new('RGB', (cols * tw, rows * (th + 24)), (8, 12, 20)); dr = ImageDraw.Draw(sheet_img)
            for i, (n, pth) in enumerate(shots):
                im = Image.open(pth).convert('RGB').resize((tw, th)); x, y = (i % cols) * tw, (i // cols) * (th + 24)
                sheet_img.paste(im, (x, y + 24)); dr.text((x + 6, y + 4), n, fill=(200, 255, 46))
            sp = os.path.join(OUT, f'ex_sheet_{dev}.jpg'); sheet_img.save(sp, quality=82); print(f'tests/out/ex_sheet_{dev}.jpg（{len(shots)}枚）')
            ctx.close()
        b.close()
finally:
    srv.terminate()
print('OK' if ok else 'NG')
