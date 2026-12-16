# LEGEND ROAD のスモークテスト（python3 tests/smoke.py）
# docs/ を GitHub Pages と同じ /legend-road/ の下で配信し、スマホ縦画面で次を確かめる：
#   1) エラーなしで起動  2) manifest とアイコン  3) Service Worker が効く
#   4) 機内モード（オフライン）でも起動  5) 新しい版の案内から更新できる  6) 試合カメラの試作が動く
import os, sys, shutil, subprocess, time, json, tempfile
from playwright.sync_api import sync_playwright

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
OUT = os.path.join(HERE, 'out'); os.makedirs(OUT, exist_ok=True)
pages = tempfile.mkdtemp(); site = os.path.join(pages, 'legend-road')
shutil.copytree(os.path.join(ROOT, 'docs'), site)
PORT = 8766; URL = f'http://127.0.0.1:{PORT}/legend-road/'
srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(PORT), '--bind', '127.0.0.1'], cwd=pages, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(0.8)
ok = True
def check(name, cond, info=''):
    global ok
    print(('OK   ' if cond else 'NG   ') + name + (f'  ({info})' if info else '')); ok &= bool(cond)

try:
    with sync_playwright() as p:
        b = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        ctx = b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, is_mobile=True, has_touch=True,
                            user_agent='Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1')
        ctx.add_init_script("try{localStorage.setItem('legend-road.settings.v1', JSON.stringify({quality:'high'}))}catch(e){}")
        pg = ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
        pg.goto(URL); pg.wait_for_selector('.title h1', timeout=60000)
        pg.wait_for_function('navigator.serviceWorker && navigator.serviceWorker.controller !== null', timeout=60000)
        check('起動してタイトルが出る', pg.locator('.title h1').count() == 1)
        man = pg.evaluate("fetch('manifest.webmanifest').then(r=>r.json())")
        check('manifest：全画面・縦・アイコン3つ', man['display'] == 'standalone' and man['orientation'] == 'portrait' and len(man['icons']) == 3)
        sizes = pg.evaluate("Promise.all(['icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png','icons/apple-touch-icon.png'].map(u=>fetch(u).then(r=>r.ok)))")
        check('アイコンが全部ある', all(sizes))
        check('Service Worker が画面を制御している', pg.evaluate('!!navigator.serviceWorker.controller'))
        ver = pg.evaluate("fetch('version.json').then(r=>r.json()).then(j=>j.version)")
        pg.wait_for_timeout(2500)
        pg.screenshot(path=os.path.join(OUT, 'title.png'))
        check('インストールの案内（iPhone）が出る', pg.locator('.install:not([hidden])').count() == 1)

        # 機内モード
        ctx.set_offline(True)
        pg.reload(); pg.wait_for_selector('.title h1', timeout=30000); pg.wait_for_timeout(1500)
        check('オフラインでも起動する', pg.locator('.title h1').count() == 1)
        pg.screenshot(path=os.path.join(OUT, 'title_offline.png'))
        ctx.set_offline(False)

        # 試合を見る（試合エンジンの AI どうし）
        pg.click('#cam'); pg.wait_for_selector('.watch', timeout=30000); pg.wait_for_timeout(4000)
        clk = pg.locator('.watch .clock').inner_text(); t1 = pg.evaluate('window.__watch.M.t')
        check('試合を見る：試合が進む', t1 > 0.5 and "'" in clk, f'{clk}・{t1:.1f}秒')
        pg.screenshot(path=os.path.join(OUT, 'watch.png'))
        pg.click('.back'); pg.wait_for_selector('.title h1')
        # 試合カメラの試作（ドリブル → シュートの決まった場面。開発用）
        pg.evaluate('window.__LR.goCameraTest()'); pg.wait_for_selector('.camtest', timeout=20000); pg.wait_for_timeout(3500)
        fps = pg.locator('.fps').inner_text()
        check('試合カメラの試作が動く', 'fps' in fps, fps + '（テスト環境はGPUなしなので遅い）')
        pg.screenshot(path=os.path.join(OUT, 'camtest.png'))
        pg.click('.back'); pg.wait_for_selector('.title h1')

        # 新しい版：sw.js を書き換えて更新を検知させる
        def new_version(v, old):
            sw = os.path.join(site, 'sw.js'); t = open(sw).read()
            assert old in t, 'sw.js に版がない'
            open(sw, 'w').write(t.replace(old, v))
            with open(os.path.join(site, 'version.json'), 'w') as f: json.dump({'version': v}, f)
        new_version('test-new', ver)
        pg.evaluate("navigator.serviceWorker.getRegistration().then(r=>r.update())")
        pg.wait_for_selector('.update', timeout=30000)
        check('新しい版の案内が出る', pg.locator('.update').count() == 1)
        pg.screenshot(path=os.path.join(OUT, 'update.png'))
        with pg.expect_navigation(timeout=30000):
            pg.click('.update button')
        pg.wait_for_selector('.title h1', timeout=30000)
        check('「更新する」で新しい版に切り替わる', pg.locator('.update').count() == 0)
        has_toast = lambda page, t: page.wait_for_function(f"(document.querySelector('#toast')?.textContent || '').includes('{t}')", timeout=15000) and True
        check('切り替わったら「新しい版になりました」が出る', has_toast(pg, '新しい版になりました'))
        pg.wait_for_function("document.querySelector('.ver').textContent.includes('test-new')", timeout=15000)
        check('タイトルの下に新しい版の番号が出る', 'test-new' in pg.locator('.ver').inner_text(), pg.locator('.ver').inner_text())

        # 設定の「更新を確かめる」：最新なら「最新です」
        pg.click('#set'); pg.click('.ver-row button')
        check('設定の「更新を確かめる」で最新とわかる', has_toast(pg, '最新です'))
        pg.keyboard.press('Escape'); pg.wait_for_timeout(300)

        # iPhone でよくある流れ：新しい版が届いたあと、アプリが閉じられて、次に開いたら新しい版
        new_version('test-new2', 'test-new')
        pg.evaluate("navigator.serviceWorker.getRegistration().then(r=>r.update())")
        pg.wait_for_selector('.update', timeout=30000)
        pg.close(); pg = ctx.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.goto(URL); pg.wait_for_selector('.title h1', timeout=30000)
        check('閉じて開き直すと新しい版になり、そのことが出る', has_toast(pg, '新しい版になりました'))
        pg.wait_for_function("document.querySelector('.ver').textContent.includes('test-new2')", timeout=15000)

        real = [e for e in errs if 'favicon' not in e]
        check('コンソールにエラーがない', not real, '; '.join(real[:3]))
        b.close()
finally:
    srv.terminate(); shutil.rmtree(pages, ignore_errors=True)
print('ALL OK' if ok else 'SOME CHECKS FAILED')
sys.exit(0 if ok else 1)
