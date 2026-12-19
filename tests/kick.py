# キックを、走りながら蹴る状態で数字とコマ撮りで確かめる：python3 tests/kick.py [shot|pass] [L] [quick] [mo] [sp=速さ]
# mo：モーションキャプチャのジョグ（run_jog。試合と同じく 1.2〜5.1 m/s で手で作る走りに重ねる）を読んでから。sp＝走る速さ（既定はシュート 6.6・パス 4.5 m/s）
# 数字：蹴り始めまでの待ち、軸足のすべり、蹴り足のつま先と地面のすき間、当たる瞬間の足の甲の位置（軸足から見て）、振り抜きの高さ
# コマ：横から・斜め後ろから・試合のカメラ（後ろ）から → tests/out/kick_種類.jpg
import os, sys, subprocess, time, base64, io, json
from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw, ImageFont
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE); OUT = os.path.join(HERE, 'out'); os.makedirs(OUT, exist_ok=True)
typ = 'pass' if 'pass' in sys.argv else 'shot'; foot = 'L' if 'L' in sys.argv[1:] else 'R'; quick = 'quick' in sys.argv   # quick：数字だけ（コマ撮りなし）
mo = 'mo' in sys.argv[1:]
SPEED = next((float(a[3:]) for a in sys.argv[1:] if a.startswith('sp=')), 6.6 if typ == 'shot' else 4.5)
TIMES = [0, 0.08, 0.13, 0.18, 0.22, 0.27, 0.33, 0.38, 0.44, 0.52, 0.6, 0.7, 0.8, 0.92] if typ == 'shot' else [0, 0.06, 0.11, 0.15, 0.18, 0.21, 0.24, 0.29, 0.34, 0.42, 0.5, 0.58, 0.66]
JS = r"""
window.__kk = {
  start(speed) { const L = window.__lab; L.spawn(); L.move(true); L.speed(speed); for (let i = 0; i < 120; i++) L.update(1 / 60); },
  probe() {
    const L = window.__lab, a = L.player.userData.anim, B = a.B, k = a.k; L.player.updateMatrixWorld(true);
    const pt = (s, x, y, z) => { const v = new (L.player.position.constructor)(x, y, z).applyMatrix4(B['foot' + s].matrixWorld); return [v.x, v.y, v.z]; };
    const yaw = L.player.rotation.y, f = [-Math.sin(yaw), -Math.cos(yaw)], r = [Math.cos(yaw), -Math.sin(yaw)];
    return { t: k ? k.t : null, lock: a.lock ? [a.lock.x, a.lock.z, a.lock.side] : null, hipsY: B.hips.position.y,
      L: [pt('L', 0, -0.08, 0.066), pt('L', 0, -0.08, -0.11), pt('L', 0, -0.058, -0.196)], R: [pt('R', 0, -0.08, 0.066), pt('R', 0, -0.08, -0.11), pt('R', 0, -0.058, -0.196)],
      instep: (() => { const v = a.instep('__F__'); return [v.x, v.y, v.z]; })(), f, r, legX: a.p ? Array.from(a.p) : null };
  },
};"""
srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8779', '--bind', '127.0.0.1'], cwd=os.path.join(ROOT, 'docs'), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(0.6)
try:
    with sync_playwright() as p:
        b = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        pg = b.new_page(viewport={'width': 300, 'height': 380}); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.goto('http://127.0.0.1:8779/'); pg.wait_for_selector('.title h1', timeout=60000)
        pg.evaluate("window.__LR.lab()"); pg.evaluate(JS.replace('__F__', foot))
        if mo: pg.evaluate("window.__lab.motions(['run_jog'])")
        def run(record, views=None):
            pg.evaluate(f"window.__kk.start({SPEED})")
            if views: pg.evaluate(f"window.__lab.view({views})")
            hit = pg.evaluate(f"window.__lab.player.userData.anim.kick({{type:'{typ}', foot:'{foot}', power:1}})")
            rows, frames, t, dt, v, ti = [], [], 0.0, 1 / 120, SPEED, 0
            while t < hit + 0.75:
                k_t = pg.evaluate("window.__lab.player.userData.anim.k?.t ?? 99")
                if views and ti < len(TIMES) and k_t >= TIMES[ti] - 1e-6:
                    url = pg.evaluate("window.__LR.stage.frame(0).toDataURL('image/jpeg', 0.9)")
                    frames.append((TIMES[ti], Image.open(io.BytesIO(base64.b64decode(url.split(',')[1]))).convert('RGB'))); ti += 1
                if k_t > 0: v = max(2.4 if typ == 'shot' else 3.0, v - 7 * dt)
                pg.evaluate(f"window.__lab.speed({v}); window.__lab.update({dt})"); t += dt
                if record: rows.append(pg.evaluate("window.__kk.probe()"))
            return hit, rows, frames
        hit, rows, _ = run(True)
        pre = hit - {'shot': 0.33, 'pass': 0.24}[typ]
        print(f'{typ}（{foot}足{"・CMU のジョグ" if mo else ""}）：走る速さ {SPEED} m/s、蹴り始めまでの待ち {pre:.2f} 秒、当たるまで {hit:.2f} 秒')
        S = 'L' if foot == 'R' else 'R'; K = foot
        lk = [r for r in rows if r['lock'] and r['lock'][2] == S]
        if lk:
            xs = [r[S][1][0] for r in lk]; zs = [r[S][1][2] for r in lk]
            print(f'  軸足：固定 {len(lk) / 120:.2f} 秒、母指球のずれ 横 {(max(xs) - min(xs)) * 100:.1f}cm・前後 {(max(zs) - min(zs)) * 100:.1f}cm（固定の前後で）')
        imp = min(rows, key=lambda r: abs((r['t'] or 0) - {'shot': 0.33, 'pass': 0.24}[typ]))
        if imp['lock']:
            dx, dz = imp['instep'][0] - imp['lock'][0], imp['instep'][2] - imp['lock'][1]
            fw, rt = dx * imp['f'][0] + dz * imp['f'][1], dx * imp['r'][0] + dz * imp['r'][1]
            print(f'  当たる瞬間の足の甲：軸足の母指球から 前 {fw * 100:+.0f}cm・{"右" if rt > 0 else "左"} {abs(rt) * 100:.0f}cm・高さ {imp["instep"][1] * 100:.0f}cm（ボールの中心は 11cm）')
        win = [r for r in rows if r['t'] is not None and 0.2 <= r['t'] <= 0.42]
        if win: print(f'  振り出し〜当たるまでの蹴り足の最低点：{min(min(pt[1] for pt in r[K]) for r in win) * 100:.1f}cm（0 より上なら地面をこすらない）')
        gnd = [r for r in rows if r['t'] is not None and r['t'] > 0]
        print(f'  腰の高さ：{min(r["hipsY"] for r in gnd):.3f}〜{max(r["hipsY"] for r in gnd):.3f} m')
        under = [r for r in gnd if min(min(pt[1] for pt in r['L']), min(pt[1] for pt in r['R'])) < -0.012]
        print(f'  足が地面にめり込むコマ：{len(under)}（1cm 以上）' + ('：' + '、'.join(f"{r['t']:.3f}秒" for r in under[:6]) if under else ''))
        if 'debug' in sys.argv:
            for r in rows:
                if r['t'] is not None and 0.18 <= r['t'] <= 0.5 and round(r['t'] * 120) % 3 == 0:
                    print(f"    t={r['t']:.3f} 腰 {r['hipsY']:.3f} 蹴り足 かかと {r[K][0][1]*100:5.1f} 母指球 {r[K][1][1]*100:5.1f} つま先 {r[K][2][1]*100:5.1f}  甲 {r['instep'][1]*100:5.1f}  軸足つま先 {r[S][2][1]*100:5.1f}")
        if quick: b.close(); sys.exit(0)
        # コマ撮り
        sheets = []
        for name, view in (('横', "'side', 4.2, 0.95"), ('斜め後ろ', "'qb', 4.6, 0.95"), ('後ろ（試合のカメラ寄り）', "'back', 6.5, 1.4")):
            _, _, fr = run(False, view); sheets.append((name, fr))
        f = next((ImageFont.truetype(x, 18) for x in ['/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc', '/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc'] if os.path.exists(x)), ImageFont.load_default())   # フォントのない環境でも作る
        n = len(TIMES); im = Image.new('RGB', (300 * n, 3 * 380), '#0b0f18'); d = ImageDraw.Draw(im)
        for r, (name, fr) in enumerate(sheets):
            for i, (tt, fimg) in enumerate(fr):
                im.paste(fimg, (i * 300, r * 380)); d.text((i * 300 + 8, r * 380 + 6), f'{tt:.2f}s' + ('  当たる' if abs(tt - {'shot': 0.33, 'pass': 0.24}[typ]) < 1e-6 else ''), font=f, fill='#b6f23a')
            d.text((8, r * 380 + 352), name, font=f, fill='#ffffff')
        name = f'kick_{typ}{"_L" if foot == "L" else ""}{"_mo" if mo else ""}.jpg'
        im.save(os.path.join(OUT, name), quality=88)
        print(f'  tests/out/{name}', 'エラー：' + ('なし' if not errs else ' / '.join(errs[:3])))
        b.close()
finally:
    srv.terminate()
