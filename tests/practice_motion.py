# 練習ミニゲームのモーション検証（Playwright）：python tests/practice_motion.py
# BRIEF2 §7-2：
#   - 5場面（trap_ground, trap_chest, pk_dive_r, pk_dive_l, gk_dive）＋ pk_getup_r を
#     0.1 秒ごと 12 コマ並べて tests/out/pr_motion_<場面>.jpg に出力
#   - 全フレーム（1/30秒刻み）で以下を数値計測して合否判定：
#     1) 着いている足のすべり < 1.0 cm/コマ
#     2) 地面めり込み（足裏＋体17関節＋頭頂＋手先） < 1.0 cm
#     3) touch / reach 時刻とボール到達時刻の差 <= 0.05 秒
#     4) ブレンド前後を含む骨の回転飛び < 25.0 度/コマ
import base64
import json
import math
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

PORT = 8781
VIEW_W, VIEW_H = 393, 700
DT = 1.0 / 30.0

MAX_SLIP_CM = 1.0
MAX_PEN_CM = 1.0
MAX_SYNC_S = 0.05
MAX_JUMP_DEG = 25.0

# JS 側で毎フレーム計測するためのスナップショット採取関数
MEASURE_JS = """(targetKey) => {
    const st = window.__practice && window.__practice.state;
    if (!st) return null;
    const obj = st[targetKey];
    if (!obj || !obj.userData || !obj.userData.bones) return null;
    obj.updateMatrixWorld(true);
    const bones = obj.userData.bones;
    const cs = obj.userData._clipState;
    const rec = cs && cs.active && !cs.active.done ? cs.active : null;
    const clip = rec ? rec.clip : null;
    let cL = 0, cR = 0, clipId = null, clipT = null;
    if (rec && clip) {
        const idx = Math.max(0, Math.min(clip.frames - 1, Math.floor(rec.t * clip.fps)));
        cL = (clip.contact && clip.contact.L && clip.contact.L[idx]) ? 1 : 0;
        cR = (clip.contact && clip.contact.R && clip.contact.R[idx]) ? 1 : 0;
        clipId = clip.id;
        clipT = rec.t;
    }

    // THREE.Vector3 の代わりに matrixWorld.elements から直接計算（バンドル非依存）
    const xform = (m, lx, ly, lz) => {
        const e = m.elements;
        return [
            e[0] * lx + e[4] * ly + e[8] * lz + e[12],
            e[1] * lx + e[5] * ly + e[9] * lz + e[13],
            e[2] * lx + e[6] * ly + e[10] * lz + e[14],
        ];
    };

    const solePts = [[0, -0.08, 0.066], [0, -0.08, -0.11], [0, -0.058, -0.196]];
    const feet = {};
    let minY = 999;
    let minPart = '';
    for (const side of ['L', 'R']) {
        const fb = bones['foot' + side];
        if (!fb) continue;
        const pts = solePts.map(([lx, ly, lz]) => xform(fb.matrixWorld, lx, ly, lz));
        feet[side] = pts;
        for (let k = 0; k < pts.length; k++) {
            if (pts[k][1] < minY) { minY = pts[k][1]; minPart = 'foot' + side + '_s' + k; }
        }
    }

    const quats = {};
    for (const [bn, b] of Object.entries(bones)) {
        const q = b.quaternion;
        quats[bn] = [q.x, q.y, q.z, q.w];
        const p = xform(b.matrixWorld, 0, 0, 0);
        if (p[1] < minY) { minY = p[1]; minPart = bn; }
    }
    if (bones.head) {
        const p = xform(bones.head.matrixWorld, 0, 0.08, 0);
        if (p[1] < minY) { minY = p[1]; minPart = 'headTop'; }
    }
    for (const side of ['L', 'R']) {
        const hb = bones['hand' + side];
        if (hb) {
            const p = xform(hb.matrixWorld, 0, -0.08, 0);
            if (p[1] < minY) { minY = p[1]; minPart = 'hand' + side + 'Tip'; }
        }
    }

    return {
        clipId,
        clipT,
        cL,
        cR,
        feet,
        minY,
        minPart,
        quats,
        pos: [obj.position.x, obj.position.y, obj.position.z],
        ball: st.ball ? [st.ball.x, st.ball.y, st.ball.z] : null,
        phase: st.phase,
        idx: st.idx,
        diveVis: st.diveVis || null,
        trapVis: st.trapVis || null,
    };
}"""


def quat_angle_deg(q0, q1):
    dot = abs(q0[0] * q1[0] + q0[1] * q1[1] + q0[2] * q1[2] + q0[3] * q1[3])
    dot = min(1.0, max(0.0, dot))
    return math.degrees(2.0 * math.acos(dot))


def analyze_samples(samples):
    max_slip_cm = 0.0
    max_slip_info = ''
    max_pen_cm = 0.0
    max_pen_info = ''
    max_jump_deg = 0.0
    max_jump_info = ''

    for i, s in enumerate(samples):
        if s is None:
            continue
        pen_cm = max(0.0, -s['minY']) * 100.0
        if pen_cm > max_pen_cm:
            max_pen_cm = pen_cm
            max_pen_info = f"{s['minPart']}@f{i}({s['clipId']})"

        if i == 0 or samples[i - 1] is None:
            continue
        prev = samples[i - 1]
        # 次の本数（次球）へのリセット切替フレームは連続再生ではないため比較対象外
        if s.get('idx') is not None and prev.get('idx') is not None and s['idx'] != prev['idx']:
            continue

        # 接地足すべり（同じクリップ再生中で連続して contact=1 のとき、足裏3点のうち母指球とつま先の最大移動）
        if s['clipId'] and prev['clipId'] == s['clipId']:
            for side, ck in [('L', 'cL'), ('R', 'cR')]:
                if s[ck] == 1 and prev[ck] == 1 and side in s['feet'] and side in prev['feet']:
                    # 母指球(1)とつま先(2)の XZ 移動をチェック
                    for pt_idx in (1, 2):
                        p0 = prev['feet'][side][pt_idx]
                        p1 = s['feet'][side][pt_idx]
                        d_cm = math.hypot(p1[0] - p0[0], p1[2] - p0[2]) * 100.0
                        if d_cm > max_slip_cm:
                            max_slip_cm = d_cm
                            max_slip_info = f"foot{side}_s{pt_idx}@f{i}({s['clipId']})"

        # 骨の回転飛び（クリップ再生中〜ブレンド前後すべて）
        if s['clipId'] or prev['clipId']:
            for bn, q1 in s['quats'].items():
                q0 = prev['quats'].get(bn)
                if not q0:
                    continue
                ang = quat_angle_deg(q0, q1)
                if ang > max_jump_deg:
                    max_jump_deg = ang
                    max_jump_info = f"{bn}@f{i}({prev['clipId']}->{s['clipId']})"

    return {
        'slip_cm': max_slip_cm,
        'slip_info': max_slip_info,
        'pen_cm': max_pen_cm,
        'pen_info': max_pen_info,
        'jump_deg': max_jump_deg,
        'jump_info': max_jump_info,
    }


def make_contact_sheet(pg, name, frames_data, labels):
    """12 コマを 4x3 の1枚 JPEG に並べる（tests/out/pr_motion_<name>.jpg）"""
    out_path = os.path.join(OUT, f'pr_motion_{name}.jpg')
    cols, rows = 4, 3
    tw = 260
    th = int(tw * VIEW_H / VIEW_W)
    hdr = 22
    if HAS_PIL:
        sheet = Image.new('RGB', (cols * tw, rows * (th + hdr)), (8, 12, 20))
        dr = ImageDraw.Draw(sheet)
        for i, pth in enumerate(frames_data[:12]):
            im = Image.open(pth).convert('RGB').resize((tw, th))
            x = (i % cols) * tw
            y = (i // cols) * (th + hdr)
            sheet.paste(im, (x, y + hdr))
            dr.text((x + 6, y + 4), labels[i], fill=(200, 255, 46))
        sheet.save(out_path, quality=88)
    else:
        items = []
        for i, pth in enumerate(frames_data[:12]):
            with open(pth, 'rb') as f:
                b64 = base64.b64encode(f.read()).decode('ascii')
            items.append({'label': labels[i], 'src': 'data:image/png;base64,' + b64})
        data_url = pg.evaluate(
            """async ({items, cols, rows, tw, th, hdr}) => {
                const cv = document.createElement('canvas');
                cv.width = cols * tw;
                cv.height = rows * (th + hdr);
                const g = cv.getContext('2d');
                g.fillStyle = '#080c14';
                g.fillRect(0, 0, cv.width, cv.height);
                g.font = 'bold 12px sans-serif';
                for (let i = 0; i < items.length; i++) {
                    const im = new Image();
                    im.src = items[i].src;
                    await im.decode();
                    const x = (i % cols) * tw, y = Math.floor(i / cols) * (th + hdr);
                    g.fillStyle = '#c8ff2e';
                    g.fillText(items[i].label, x + 6, y + 15);
                    g.drawImage(im, x, y + hdr, tw, th);
                }
                return cv.toDataURL('image/jpeg', 0.88);
            }""",
            {'items': items, 'cols': cols, 'rows': rows, 'tw': tw, 'th': th, 'hdr': hdr},
        )
        raw = base64.b64decode(data_url.split(',', 1)[1])
        with open(out_path, 'wb') as f:
            f.write(raw)
    # 一時コマ PNG を掃除
    for pth in frames_data:
        try:
            os.remove(pth)
        except OSError:
            pass
    return out_path


def step_one(pg):
    pg.evaluate("window.__LR.stage.update(1 / 30, 0);")


def render_now(pg):
    pg.evaluate("window.__LR.stage.frame(0.0001);")


def step_sec(pg, seconds):
    n = max(1, round(seconds * 30))
    pg.evaluate(
        f"""(() => {{
            for (let i = 0; i < {n}; i++) window.__LR.stage.update(1 / 30, 0);
            window.__LR.stage.frame(0.0001);
        }})()"""
    )


def open_practice(pg, game, opts_js='{}'):
    pg.evaluate(f"void window.__LR.goPractice('{game}', {opts_js})")
    pg.wait_for_selector(f'.pr-{game}', timeout=60000)
    pg.evaluate("window.__LR.stage.paused = true")
    # 動き JSON の読み込み完了を待つ
    pg.evaluate("async () => { if (window.__practice?.state?.clipsReady) await window.__practice.state.clipsReady; }")
    step_sec(pg, 0.1)


def close_practice(pg):
    pg.evaluate("window.__practice?.finishNow({ score: 50, stats: {}, summary: 'done' })")
    pg.wait_for_selector('[data-done]', timeout=10000)
    pg.click('[data-done]')
    pg.wait_for_selector('.title h1', timeout=20000)
    pg.evaluate("window.__LR.stage.paused = true")


def record_scene(pg, name, target_key, total_frames, shot_start_frame=0, extra_sheet=None):
    """total_frames 回（1/30秒刻み）進めて全フレーム計測＋0.1秒（3フレーム）ごと12コマ撮影"""
    samples = []
    shot_paths = []
    shot_labels = []
    extra_paths = []
    extra_labels = []

    # frame 0（開始直前）
    samples.append(pg.evaluate(MEASURE_JS, target_key))

    for f in range(total_frames):
        # 撮影タイミング（0.1秒 = 3フレームごと）
        need_shot = f >= shot_start_frame and (f - shot_start_frame) % 3 == 0 and len(shot_paths) < 12
        need_extra = (
            extra_sheet is not None
            and f >= extra_sheet[1]
            and (f - extra_sheet[1]) % 3 == 0
            and len(extra_paths) < 12
        )
        if need_shot or need_extra:
            render_now(pg)
        if need_shot:
            idx = len(shot_paths)
            p = os.path.join(OUT, f'_tmp_{name}_{idx:02d}.png')
            pg.screenshot(path=p)
            shot_paths.append(p)
            shot_labels.append(f'{name}  {idx * 0.1:.1f}s')

        if need_extra:
            ex_name, ex_start = extra_sheet
            idx = len(extra_paths)
            p = os.path.join(OUT, f'_tmp_{ex_name}_{idx:02d}.png')
            pg.screenshot(path=p)
            extra_paths.append(p)
            extra_labels.append(f'{ex_name}  {(f - shot_start_frame) / 30.0:.1f}s')

        step_one(pg)
        samples.append(pg.evaluate(MEASURE_JS, target_key))

    sheet_path = make_contact_sheet(pg, name, shot_paths, shot_labels)
    if extra_sheet is not None and extra_paths:
        make_contact_sheet(pg, extra_sheet[0], extra_paths, extra_labels)

    metrics = analyze_samples(samples)
    last_vis = None
    for s in reversed(samples):
        if s and (s.get('trapVis') or s.get('diveVis')):
            v = s.get('trapVis') or s.get('diveVis')
            if v.get('touchTime') is not None or v.get('reachTime') is not None:
                last_vis = v
                break
    return metrics, last_vis, sheet_path


def run_all():
    srv = subprocess.Popen(
        [sys.executable, '-m', 'http.server', str(PORT), '--bind', '127.0.0.1'],
        cwd=os.path.join(ROOT, 'docs'),
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    time.sleep(0.7)
    ok = True
    results = []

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
            ctx = browser.new_context(
                viewport={'width': VIEW_W, 'height': VIEW_H},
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

            # ── 1. trap_ground（転がるボールへのファーストタッチ） ──
            open_practice(pg, 'trap')
            pg.click('[data-go]')
            step_sec(pg, 2.7)
            # incoming に入って到着 0.50 秒前まで進め、空き側へ弾く
            pg.evaluate("""() => {
                for (let i = 0; i < 180; i++) {
                    const st = window.__practice.state;
                    if (st.phase === 'incoming' && st.arriveT - st.elapsed <= 0.52) {
                        st.triggerFlick(st.gate.openSide > 0 ? 0.9 : -0.9, -0.35, 55);
                        break;
                    }
                    window.__LR.stage.update(1 / 30, 0);
                }
                window.__LR.stage.frame(0.0001);
            }""")
            m, vis, _ = record_scene(pg, 'trap_ground', 'meObj', total_frames=40, shot_start_frame=0)
            sync_diff = abs(vis['touchTime'] - vis['ballArriveTime']) if (vis and vis.get('touchTime') is not None and vis.get('ballArriveTime') is not None) else 9.99
            results.append(('trap_ground', m, 'touch', sync_diff))

            # ── 2. trap_chest（胸トラップ：chest 配球まで進める） ──
            pg.evaluate("""() => {
                for (let i = 0; i < 600; i++) {
                    const st = window.__practice.state;
                    if (st.kind === 'chest' && st.phase === 'incoming' && st.arriveT - st.elapsed <= 0.54) {
                        st.triggerFlick(st.gate.openSide > 0 ? 0.9 : -0.9, -0.35, 55);
                        break;
                    }
                    window.__LR.stage.update(1 / 30, 0);
                }
                window.__LR.stage.frame(0.0001);
            }""")
            m, vis, _ = record_scene(pg, 'trap_chest', 'meObj', total_frames=42, shot_start_frame=0)
            sync_diff = abs(vis['touchTime'] - vis['ballArriveTime']) if (vis and vis.get('touchTime') is not None and vis.get('ballArriveTime') is not None) else 9.99
            results.append(('trap_chest', m, 'touch', sync_diff))
            close_practice(pg)

            # ── 3. pk_dive_r（PK 右ダイブ → 0.3秒待機 → 起き上がり） ──
            open_practice(pg, 'pk', "{ pos: 'GK' }")
            pg.click('[data-go]')
            step_sec(pg, 2.7)
            pg.evaluate("""() => {
                for (let i = 0; i < 300; i++) {
                    const st = window.__practice.state;
                    if (st.phase === 'flight') {
                        st.triggerDive(2.15, 0.90);
                        break;
                    }
                    window.__LR.stage.update(1 / 30, 0);
                }
                window.__LR.stage.frame(0.0001);
            }""")
            m, vis, _ = record_scene(pg, 'pk_dive_r', 'gkObj', total_frames=88, shot_start_frame=0, extra_sheet=('pk_getup_r', 42))
            sync_diff = abs(vis['reachTime'] - vis['ballArriveTime']) if (vis and vis.get('reachTime') is not None and vis.get('ballArriveTime') is not None) else 9.99
            results.append(('pk_dive_r', m, 'reach', sync_diff))
            close_practice(pg)

            # ── 4. pk_dive_l（PK 左ダイブ → 0.3秒待機 → 起き上がり） ──
            open_practice(pg, 'pk', "{ pos: 'GK' }")
            pg.click('[data-go]')
            step_sec(pg, 2.7)
            pg.evaluate("""() => {
                for (let i = 0; i < 300; i++) {
                    const st = window.__practice.state;
                    if (st.phase === 'flight') {
                        st.triggerDive(-2.15, 0.90);
                        break;
                    }
                    window.__LR.stage.update(1 / 30, 0);
                }
                window.__LR.stage.frame(0.0001);
            }""")
            m, vis, _ = record_scene(pg, 'pk_dive_l', 'gkObj', total_frames=88, shot_start_frame=0, extra_sheet=('pk_getup_l', 42))
            sync_diff = abs(vis['reachTime'] - vis['ballArriveTime']) if (vis and vis.get('reachTime') is not None and vis.get('ballArriveTime') is not None) else 9.99
            results.append(('pk_dive_l', m, 'reach', sync_diff))
            close_practice(pg)

            # ── 5. gk_dive（セービング練習のダイブ → 起き上がり） ──
            open_practice(pg, 'gk', "{ pos: 'GK' }")
            pg.click('[data-go]')
            step_sec(pg, 2.7)
            pg.evaluate("""() => {
                for (let i = 0; i < 300; i++) {
                    const st = window.__practice.state;
                    if (st.phase === 'flight') {
                        st.triggerDive(2.10, 0.95);
                        break;
                    }
                    window.__LR.stage.update(1 / 30, 0);
                }
                window.__LR.stage.frame(0.0001);
            }""")
            m, vis, _ = record_scene(pg, 'gk_dive', 'gkObj', total_frames=88, shot_start_frame=0)
            sync_diff = abs(vis['reachTime'] - vis['ballArriveTime']) if (vis and vis.get('reachTime') is not None and vis.get('ballArriveTime') is not None) else 9.99
            results.append(('gk_dive', m, 'reach', sync_diff))
            close_practice(pg)

            if errs:
                print('コンソールエラー:', errs[:5])
                ok = False
            ctx.close()
            browser.close()
    finally:
        srv.terminate()

    print('=== 練習モーション検証（BRIEF2 §7-2） ===')
    print(f"{'場面':<14} | {'足すべり':>9} | {'めり込み':>9} | {'同期差':>9} | {'最大回転飛び':>12} | 判定")
    print('-' * 74)
    for name, m, ev_name, sync_diff in results:
        bad = []
        if m['slip_cm'] >= MAX_SLIP_CM:
            bad.append(f"slip({m['slip_info']})")
        if m['pen_cm'] >= MAX_PEN_CM:
            bad.append(f"pen({m['pen_info']})")
        if sync_diff > MAX_SYNC_S:
            bad.append(f"{ev_name}_sync({sync_diff:.3f}s)")
        if m['jump_deg'] >= MAX_JUMP_DEG:
            bad.append(f"jump({m['jump_info']})")
        status = 'OK' if not bad else 'NG: ' + ', '.join(bad)
        if bad:
            ok = False
        print(f"{name:<14} | {m['slip_cm']:>7.2f}cm | {m['pen_cm']:>7.2f}cm | {sync_diff:>7.3f}s | {m['jump_deg']:>9.1f}deg | {status}")

    print('\nALL OK' if ok else '\nNG')
    return 0 if ok else 1


if __name__ == '__main__':
    sys.exit(run_all())
