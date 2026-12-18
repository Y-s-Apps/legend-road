# 練習ミニゲーム 6種の画面テスト（Playwright）：python3 tests/practice_ui.py [se|15|max ...]
# 3機種（se 375x667・15 393x852・max 430x932）で、各ゲームの説明・プレー中（PK はスロー場面も）・結果を撮る
# 出力：tests/out/pr_機種_ゲーム_場面.png、tests/out/pr_sheet_機種.jpg
import base64
import os
import subprocess
import sys
import time
from playwright.sync_api import sync_playwright

try:
    from PIL import Image, ImageDraw
    HAS_PIL = True
except ImportError:
    HAS_PIL = False

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUT = os.path.join(HERE, 'out')
os.makedirs(OUT, exist_ok=True)

DEV = {'se': (375, 667), '15': (393, 852), 'max': (430, 932)}
GAMES = ['shoot', 'pass', 'duel', 'gk', 'trap', 'pk']
devs = [a for a in sys.argv[1:] if a in DEV] or ['se', '15', 'max']

PORT = 8779
srv = subprocess.Popen(
    [sys.executable, '-m', 'http.server', str(PORT), '--bind', '127.0.0.1'],
    cwd=os.path.join(ROOT, 'docs'),
    stdout=subprocess.DEVNULL,
    stderr=subprocess.DEVNULL,
)
time.sleep(0.7)
ok = True


def make_sheet(pg_for_sheet, dev, W, H, shots):
    out_path = os.path.join(OUT, f'pr_sheet_{dev}.jpg')
    cols = 3
    tw = 300
    th = int(tw * H / W)
    rows = (len(shots) + cols - 1) // cols
    if HAS_PIL:
        sheet = Image.new('RGB', (cols * tw, rows * (th + 24)), (8, 12, 20))
        dr = ImageDraw.Draw(sheet)
        for i, (label, pth) in enumerate(shots):
            im = Image.open(pth).convert('RGB').resize((tw, th))
            x, y = (i % cols) * tw, (i // cols) * (th + 24)
            sheet.paste(im, (x, y + 24))
            dr.text((x + 6, y + 4), label, fill=(200, 255, 46))
        sheet.save(out_path, quality=85)
    else:
        # Pillow が無い環境では Chromium の Canvas で一覧 JPEG を生成
        items = []
        for label, pth in shots:
            with open(pth, 'rb') as f:
                b64 = base64.b64encode(f.read()).decode('ascii')
            items.append({'label': label, 'src': 'data:image/png;base64,' + b64})
        data_url = pg_for_sheet.evaluate(
            """async ({items, cols, rows, tw, th}) => {
                const cv = document.createElement('canvas');
                cv.width = cols * tw;
                cv.height = rows * (th + 24);
                const g = cv.getContext('2d');
                g.fillStyle = '#080c14';
                g.fillRect(0, 0, cv.width, cv.height);
                g.font = 'bold 13px sans-serif';
                for (let i = 0; i < items.length; i++) {
                    const im = new Image();
                    im.src = items[i].src;
                    await im.decode();
                    const x = (i % cols) * tw, y = Math.floor(i / cols) * (th + 24);
                    g.fillStyle = '#c8ff2e';
                    g.fillText(items[i].label, x + 6, y + 17);
                    g.drawImage(im, x, y + 24, tw, th);
                }
                return cv.toDataURL('image/jpeg', 0.85);
            }""",
            {'items': items, 'cols': cols, 'rows': rows, 'tw': tw, 'th': th},
        )
        raw = base64.b64decode(data_url.split(',', 1)[1])
        with open(out_path, 'wb') as f:
            f.write(raw)
    print(f'tests/out/pr_sheet_{dev}.jpg（{len(shots)}枚）')


def check_layout(pg, W, H, tag):
    issues = pg.evaluate(
        """([W, H]) => {
            const bad = [];
            const root = document.querySelector('.pr-screen');
            if (!root) return ['pr-screen missing'];
            for (const el of root.querySelectorAll('*')) {
                const st = getComputedStyle(el);
                if (st.display === 'none' || st.visibility === 'hidden' || st.opacity === '0') continue;
                if (el.offsetParent === null && st.position !== 'fixed') continue;
                const r = el.getBoundingClientRect();
                if (r.width === 0 || r.height === 0) continue;
                if (el.scrollWidth > el.clientWidth + 2 && st.overflowX !== 'hidden' && st.overflowX !== 'auto') {
                    bad.push('overflow:' + (el.className || el.tagName));
                }
                if (r.left < -2 || r.right > W + 2 || r.bottom > H + 2) {
                    bad.push('clip:' + (el.className || el.tagName));
                }
            }
            return bad.slice(0, 6);
        }""",
        [W, H],
    )
    if issues:
        print(f'  はみ出し/崩れ [{tag}]: {issues}')
        return False
    return True


def step_frames(pg, seconds):
    n = max(1, round(seconds * 30))
    pg.evaluate(
        f"""(() => {{
            for (let i = 0; i < {n}; i++) window.__LR.stage.update(1 / 30, 0);
            window.__LR.stage.frame(0.0001);
        }})()"""
    )


try:
    with sync_playwright() as p:
        browser = p.chromium.launch(
            args=[
                '--use-gl=angle',
                '--use-angle=swiftshader',
                '--enable-unsafe-swiftshader',
                '--ignore-gpu-blocklist',
            ]
        )
        for dev in devs:
            W, H = DEV[dev]
            print(f'--- {dev} ({W}x{H}) ---')
            ctx = browser.new_context(
                viewport={'width': W, 'height': H},
                device_scale_factor=2,
                is_mobile=True,
                has_touch=True,
            )
            ctx.add_init_script(
                "try{localStorage.setItem('legend-road.settings.v1', JSON.stringify({quality:'high',installHintClosed:true,ver:2,matchMin:4}))}catch(e){}"
            )
            pg = ctx.new_page()
            errs = []
            pg.on('pageerror', lambda e: errs.append(str(e)))
            pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' and 'ERR_' not in m.text else None)

            pg.goto(f'http://127.0.0.1:{PORT}/', wait_until='domcontentloaded')
            pg.wait_for_selector('.title h1', timeout=60000)
            pg.evaluate("window.__LR.stage.paused = true")
            pg.wait_for_timeout(300)

            shots = []
            for game in GAMES:
                opts_js = "{ pos: 'GK' }" if game == 'pk' else '{}'
                pg.evaluate(f"void window.__LR.goPractice('{game}', {opts_js})")
                pg.wait_for_selector(f'.pr-{game}', timeout=60000)
                pg.evaluate("window.__LR.stage.paused = true")
                pg.evaluate("async () => { if (window.__practice?.state?.clipsReady) await window.__practice.state.clipsReady; }")
                step_frames(pg, 0.2)

                # 1. 説明画面
                p_intro = os.path.join(OUT, f'pr_{dev}_{game}_intro.png')
                pg.screenshot(path=p_intro)
                shots.append((f'{game} intro', p_intro))
                ok &= check_layout(pg, W, H, f'{dev}_{game}_intro')

                # 2. プレー中（はじめる → カウントダウン → プレー中）
                pg.click('[data-go]')
                step_frames(pg, 2.7)

                # ゲームごとに自然な操作を1回入れて見栄えを確かめる
                if game == 'shoot':
                    # なぞり途中のスロー＆芝の上の線を見せる
                    pg.evaluate(
                        """(() => {
                            const el = document.querySelector('.pr-touch');
                            const r = el.getBoundingClientRect();
                            const fire = (t, x, y) => el.dispatchEvent(new PointerEvent(t, { bubbles: true, pointerId: 1, pointerType: 'touch', clientX: x, clientY: y }));
                            fire('pointerdown', r.width * 0.52, r.height * 0.72);
                            for (let i = 1; i <= 8; i++) {
                                const u = i / 8;
                                fire('pointermove', r.width * (0.52 + 0.14 * u + Math.sin(Math.PI * u) * 0.08), r.height * (0.72 - 0.34 * u));
                            }
                        })()"""
                    )
                    step_frames(pg, 0.25)
                elif game == 'pass':
                    # 右の味方へタップしてパス飛行中を撮る
                    pg.evaluate(
                        """(() => {
                            const el = document.querySelector('.pr-touch');
                            const r = el.getBoundingClientRect();
                            const fire = (t, x, y) => el.dispatchEvent(new PointerEvent(t, { bubbles: true, pointerId: 1, pointerType: 'touch', clientX: x, clientY: y }));
                            fire('pointerdown', r.width * 0.78, r.height * 0.56);
                            fire('pointerup', r.width * 0.78, r.height * 0.56);
                        })()"""
                    )
                    step_frames(pg, 0.45)
                elif game == 'duel':
                    # スティックを右上へ倒してドリブル中を撮る
                    pg.evaluate(
                        """(() => {
                            const el = document.querySelector('.pr-touch');
                            const r = el.getBoundingClientRect();
                            const fire = (t, x, y) => el.dispatchEvent(new PointerEvent(t, { bubbles: true, pointerId: 2, pointerType: 'touch', clientX: x, clientY: y }));
                            fire('pointerdown', r.width * 0.20, r.height * 0.78);
                            fire('pointermove', r.width * 0.24, r.height * 0.71);
                        })()"""
                    )
                    step_frames(pg, 0.9)
                elif game == 'gk':
                    # シュート飛来中→ダイブ中を撮る
                    pg.evaluate(
                        """(() => {
                            for (let i = 0; i < 150; i++) {
                                const st = window.__practice.state;
                                if (st && st.phase === 'flight') {
                                    st.triggerDive(2.1, 0.95);
                                    break;
                                }
                                window.__LR.stage.update(1 / 30, 0);
                            }
                            window.__LR.stage.frame(0.0001);
                        })()"""
                    )
                    step_frames(pg, 0.35)
                elif game == 'trap':
                    # 配球中に空き側へ弾いてファーストタッチ動作を撮る
                    pg.evaluate(
                        """(() => {
                            for (let i = 0; i < 180; i++) {
                                const st = window.__practice.state;
                                if (st && st.phase === 'incoming' && st.arriveT - st.elapsed <= 0.48) {
                                    st.triggerFlick(st.gate.openSide > 0 ? 0.9 : -0.9, -0.35, 55);
                                    break;
                                }
                                window.__LR.stage.update(1 / 30, 0);
                            }
                            window.__LR.stage.frame(0.0001);
                        })()"""
                    )
                    step_frames(pg, 0.35)
                elif game == 'pk':
                    # 1) スロー演出（端の暗幕＋助走読み）を撮る
                    slow_ok = pg.evaluate(
                        """(() => {
                            for (let i = 0; i < 240; i++) {
                                const st = window.__practice.state;
                                if (st && st.slowActive) {
                                    for (let j = 0; j < 8; j++) window.__LR.stage.update(1 / 30, 0);
                                    window.__LR.stage.frame(0.0001);
                                    const vig = document.querySelector('.pr-slow-vignette');
                                    return !!(vig && !vig.hidden);
                                }
                                window.__LR.stage.update(1 / 30, 0);
                            }
                            return false;
                        })()"""
                    )
                    if not slow_ok:
                        print(f'  PKスロー演出未確認 [{dev}]')
                        ok = False
                    p_slow = os.path.join(OUT, f'pr_{dev}_pk_slow.png')
                    pg.screenshot(path=p_slow)
                    shots.append(('pk slow', p_slow))
                    ok &= check_layout(pg, W, H, f'{dev}_pk_slow')

                    # 2) 蹴った直後にダイブして本物の横っ飛びを撮る
                    pg.evaluate(
                        """(() => {
                            for (let i = 0; i < 240; i++) {
                                const st = window.__practice.state;
                                if (st && st.phase === 'flight') {
                                    const side = (st.shotPlan && st.shotPlan.tx < 0) ? -1 : 1;
                                    st.triggerDive(side * 2.2, 0.95);
                                    break;
                                }
                                window.__LR.stage.update(1 / 30, 0);
                            }
                            window.__LR.stage.frame(0.0001);
                        })()"""
                    )
                    step_frames(pg, 0.35)

                p_play = os.path.join(OUT, f'pr_{dev}_{game}_play.png')
                pg.screenshot(path=p_play)
                shots.append((f'{game} play', p_play))
                ok &= check_layout(pg, W, H, f'{dev}_{game}_play')

                # 入力を離す（なぞり・スティック解除）
                pg.evaluate(
                    """(() => {
                        const el = document.querySelector('.pr-touch');
                        if (!el) return;
                        const r = el.getBoundingClientRect();
                        for (const id of [1, 2]) {
                            el.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerId: id, pointerType: 'touch', clientX: r.width * 0.65, clientY: r.height * 0.38 }));
                        }
                    })()"""
                )

                # 3. 結果画面まで進める
                pg.evaluate(
                    """(() => {
                        let n = 0;
                        while (window.__practice && window.__practice.phase !== 'result' && n < 30 * 48) {
                            window.__LR.stage.update(1 / 30, 0);
                            n++;
                        }
                        window.__LR.stage.frame(0.0001);
                    })()"""
                )
                pg.wait_for_selector('[data-result]:not([hidden])', timeout=15000)
                p_res = os.path.join(OUT, f'pr_{dev}_{game}_result.png')
                pg.screenshot(path=p_res)
                shots.append((f'{game} result', p_res))
                ok &= check_layout(pg, W, H, f'{dev}_{game}_result')

                # 「おわる」を押してタイトルに戻る＆戻り値を確認
                pg.click('[data-done]')
                pg.wait_for_selector('.title h1', timeout=20000)
                pg.evaluate("window.__LR.stage.paused = true")
                res_val = pg.evaluate("window.__practiceResult")
                if not res_val or not isinstance(res_val.get('score'), (int, float)) or not res_val.get('summary'):
                    print(f'  戻り値NG [{dev}_{game}]: {res_val}')
                    ok = False
                else:
                    print(f'  {game}: OK (score={res_val["score"]})')

            if errs:
                print(f'  コンソールエラー [{dev}]:', errs[:5])
                ok = False
            make_sheet(pg, dev, W, H, shots)
            ctx.close()
        browser.close()
finally:
    srv.terminate()

print('ALL OK' if ok else 'NG')
sys.exit(0 if ok else 1)
