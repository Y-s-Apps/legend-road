# 選手作成の「見た目」画面を 3 機種（se・15・max）で検査し、上から下までスクロールして撮る（face-spec/BRIEF.md §3-4）：
#   python3 tests/face_ui.py [機種 ...]
#   - 髪型 10 個・顔 12 個・顔立ち 4 個のボタンが横にはみ出さないこと
#   - ボタンの文字が 2 行に折り返さないこと（すべてのボタンで文字の行数が 1 行）
#   - 新しい髪型（前髪おろし・センターパート）と新しい顔、顔立ち（欧米・アフリカ）と目の色を選んだ状態も撮る
#   出力：tests/out/face_ui_<機種>_*.png、つなげた tests/out/face_ui_sheet.jpg
import os, sys, subprocess, time
from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUT = os.path.join(HERE, 'out'); os.makedirs(OUT, exist_ok=True)
DEVICES = {'se': (375, 667, 20, 0), '15': (393, 852, 59, 34), 'max': (430, 932, 59, 34)}
want = [a for a in sys.argv[1:] if a in DEVICES] or ['15', 'se', 'max']

CHECK_CHIPS = """(() => {
  const W = innerWidth, issues = [];
  const btns = [...document.querySelectorAll('.mk-body .chips.c3 .chip-btn, .mk-body .chips.c4 .chip-btn')];
  const heights = btns.map(b => Math.round(b.getBoundingClientRect().height));
  const minH = Math.min(...heights);
  for (const b of btns) {
    const r = b.getBoundingClientRect();
    const txt = (b.textContent || '').trim();
    if (r.right > W + 0.5 || r.left < -0.5) issues.push(`画面外: ${txt} (${Math.round(r.left)}..${Math.round(r.right)})`);
    if (b.scrollWidth > b.clientWidth + 1) issues.push(`横はみ出し: ${txt} (${b.scrollWidth}>${b.clientWidth})`);
    const range = document.createRange();
    range.selectNodeContents(b);
    const rects = [...range.getClientRects()].filter(x => x.width > 1 && x.height > 1);
    if (rects.length > 1 || Math.round(r.height) > minH + 6) issues.push(`2行折り返し: ${txt} (rects=${rects.length}, h=${Math.round(r.height)}, minH=${minH})`);
  }
  return { count: btns.length, minH, maxH: Math.max(...heights), issues };
})()"""

srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8789', '--bind', '127.0.0.1'], cwd=os.path.join(ROOT, 'docs'), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(0.6)
ok = True
all_shots = []
try:
    with sync_playwright() as p:
        b = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        for dev in want:
            W, H, st, sb = DEVICES[dev]
            ctx = b.new_context(viewport={'width': W, 'height': H}, device_scale_factor=2, is_mobile=True, has_touch=True)
            ctx.add_init_script("try{localStorage.setItem('legend-road.settings.v1', JSON.stringify({quality:'high',installHintClosed:true}))}catch(e){}"
                                f"document.addEventListener('DOMContentLoaded', () => {{ const s = document.createElement('style'); s.textContent = ':root {{ --st: {st}px !important; --sb: {sb}px !important; }}'; document.head.appendChild(s); }});")
            pg = ctx.new_page(); errs = []
            pg.on('pageerror', lambda e: errs.append(str(e)))
            pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' and 'ERR_' not in m.text else None)
            pg.goto('http://127.0.0.1:8789/'); pg.wait_for_selector('.title h1', timeout=90000)
            pg.evaluate("document.fonts.load('700 64px Oswald')"); pg.wait_for_timeout(800)
            pg.click('#new'); pg.wait_for_selector('.slot'); pg.click('.slot'); pg.wait_for_selector('.mk', timeout=60000); pg.wait_for_timeout(1000)
            pg.fill('input[aria-label="姓"]', '山田'); pg.fill('input[aria-label="名"]', '太郎'); pg.fill('input[aria-label="背中の表記"]', 'YAMADA')
            pg.click('.mk-foot .btn.primary'); pg.wait_for_timeout(300)
            pg.click('.mk-foot .btn.primary'); pg.wait_for_timeout(1200)

            res = pg.evaluate(CHECK_CHIPS)
            cond = res['count'] == 26 and not res['issues'] and not errs
            print(('OK   ' if cond else 'NG   ') + f'{dev} ({W}x{H})：ボタン {res["count"]} 個（高さ {res["minH"]}〜{res["maxH"]}px）' + (f' 問題={res["issues"]}' if res['issues'] else '') + (f' err={errs[:2]}' if errs else ''))
            ok &= cond

            def snap(tag, scroll_ratio=None):
                if scroll_ratio is not None:
                    pg.evaluate(f"(() => {{ const e = document.querySelector('.mk-body'); e.scrollTop = (e.scrollHeight - e.clientHeight) * {scroll_ratio}; }})()")
                    pg.wait_for_timeout(200)
                pg.evaluate('window.__LR.stage.frame(0.0001)')
                pth = os.path.join(OUT, f'face_ui_{dev}_{tag}.png')
                pg.screenshot(path=pth)
                all_shots.append((f'{dev}_{tag}', pth))

            # 上（髪型 10 個）：前髪おろし、センターパートも選ぶ
            pg.click('.mk-body .fl:nth-child(1) .chips.c3 button:nth-child(9)'); pg.wait_for_timeout(800)
            snap('hair_fringe', 0.0)
            pg.click('.mk-body .fl:nth-child(1) .chips.c3 button:nth-child(10)'); pg.wait_for_timeout(800)
            snap('hair_center', 0.0)
            # 中〜下（顔 12 個・肌・スパイク）までスクロール
            pg.click('.mk-body .fl:nth-child(3) .chips.c3 button:nth-child(7)'); pg.wait_for_timeout(800)
            snap('faces_mid', 0.62)
            pg.click('.mk-body .fl:nth-child(3) .chips.c3 button:nth-child(11)'); pg.wait_for_timeout(800)
            snap('faces_bot', 1.0)
            # 顔立ち（欧米＋青い目、アフリカ＋濃い肌）
            pg.click('.mk-body .fl:nth-child(4) .chips.c4 button:nth-child(2)'); pg.click('.mk-body .fl:nth-child(6) .swatches button:nth-child(5)'); pg.wait_for_timeout(900)
            snap('race_eu', 0.62)
            pg.click('.mk-body .fl:nth-child(4) .chips.c4 button:nth-child(3)'); pg.click('.mk-body .fl:nth-child(5) .swatches button:nth-child(6)'); pg.click('.mk-body .fl:nth-child(6) .swatches button:nth-child(2)'); pg.wait_for_timeout(900)
            snap('race_af', 1.0)
            ctx.close()

        # 確認用シート（1枚に並べる）
        hh = 640
        ims = [(lab, Image.open(pth).convert('RGB')) for lab, pth in all_shots]
        ims = [(lab, im.resize((round(im.width * hh / im.height), hh))) for lab, im in ims]
        cols = 4; rows = (len(ims) + cols - 1) // cols; cw = max(im.width for _, im in ims)
        sh = Image.new('RGB', ((cw + 12) * cols, (hh + 32) * rows), '#0b0f18'); dr = ImageDraw.Draw(sh)
        for i, (lab, im) in enumerate(ims):
            x, y = (i % cols) * (cw + 12), (i // cols) * (hh + 32)
            sh.paste(im, (x, y + 28)); dr.text((x + 6, y + 6), lab, fill='#c8ff2e')
        sh.save(os.path.join(OUT, 'face_ui_sheet.jpg'), quality=85)
        print('tests/out/face_ui_sheet.jpg')
        b.close()
finally:
    srv.terminate()
print('ALL OK' if ok else 'SOME CHECKS FAILED')
sys.exit(0 if ok else 1)
