#!/usr/bin/env python3
"""Render front/side/back/top contact sheets for public/motions/*.json -> tests/out/motion_<id>.jpg."""
import base64
import glob
import io
import json
import os
import socket
import subprocess
import sys
import time
from PIL import Image, ImageDraw
from playwright.sync_api import sync_playwright

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
MOTIONS_DIR = os.path.join(ROOT, "public", "motions")
OUT_DIR = os.path.join(HERE, "out")
os.makedirs(OUT_DIR, exist_ok=True)

EVENT_KEYS = ("hit", "peak", "reach", "land", "up", "touch", "rest")


def free_port() -> int:
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
        s.bind(("127.0.0.1", 0))
        return s.getsockname()[1]


def pick_frames(motion: dict, n_cols: int = 8):
    F = motion["frames"]
    if F <= n_cols:
        return list(range(F))
    idxs = [int(round(i * (F - 1) / (n_cols - 1))) for i in range(n_cols)]
    ev = motion.get("events", {})
    used = set()
    for key in EVENT_KEYS:
        if key in ev:
            target_f = min(F - 1, max(0, int(round(ev[key] * motion["fps"]))))
            candidates = [i for i in range(len(idxs)) if i not in used]
            if candidates:
                nearest = min(candidates, key=lambda i: abs(idxs[i] - target_f))
                idxs[nearest] = target_f
                used.add(nearest)
    idxs.sort()
    return idxs


def render_motions(want=None):
    files = sorted(glob.glob(os.path.join(MOTIONS_DIR, "*.json")))
    if want:
        files = [f for f in files if os.path.splitext(os.path.basename(f))[0] in want]
    if not files:
        print("No motion JSON files matched.")
        sys.exit(1)

    port = free_port()
    srv = subprocess.Popen(
        [sys.executable, "-m", "http.server", str(port), "--bind", "127.0.0.1"],
        cwd=ROOT,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    time.sleep(0.5)

    W, H = 240, 280
    views = [("front", "FRONT"), ("side", "SIDE"), ("back", "BACK"), ("top", "TOP")]

    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(
                args=[
                    "--use-gl=angle",
                    "--use-angle=swiftshader",
                    "--enable-unsafe-swiftshader",
                    "--ignore-gpu-blocklist",
                ]
            )
            ctx = browser.new_context(viewport={"width": W, "height": H}, device_scale_factor=1)
            pg = ctx.new_page()
            pg.on("pageerror", lambda e: print("PAGE ERROR:", e))
            pg.goto(f"http://127.0.0.1:{port}/tests/dev/motion_view.html?headless=1&w={W}&h={H}")
            pg.wait_for_function("window.ready === true", timeout=30000)

            for path in files:
                with open(path, "r", encoding="utf-8") as f:
                    m = json.load(f)
                mid = m["id"]
                rel_url = f"/public/motions/{os.path.basename(path)}"
                pg.evaluate(f"window.loadMotion({json.dumps(rel_url)})")
                frames = pick_frames(m, 8)
                n_cols = len(frames)

                sheet = Image.new("RGB", (W * n_cols, H * len(views) + 28), (16, 24, 34))
                draw = ImageDraw.Draw(sheet)
                ev_str = " ".join(f"{k}={v}" for k, v in m.get("events", {}).items())
                src = m.get("source", {})
                if src.get("tool") == "Blender":
                    src_str = f"Blender/{src.get('base', '')}"
                else:
                    src_str = f"{src.get('db', '')} {src.get('subject', '')}_{src.get('trial', '')}"
                title = f"{mid} | {m['frames']}f ({m['frames']/m['fps']:.2f}s) loop={m['loop']} {ev_str} | {src_str}"
                draw.text((10, 6), title, fill=(235, 245, 255))

                ev_frames = {}
                for k in EVENT_KEYS:
                    if k in m.get("events", {}):
                        ef = min(m["frames"] - 1, max(0, int(round(m["events"][k] * m["fps"]))))
                        ev_frames.setdefault(ef, []).append(k.upper())

                # Use slightly wider camera for diving / sliding motions
                dist = 4.0 if mid.startswith(("gk_dive_", "slide_")) else 3.5

                for row_i, (vkey, vlabel) in enumerate(views):
                    vdist = dist + (0.4 if vkey == "top" else 0.0)
                    for col_i, fi in enumerate(frames):
                        pg.evaluate(
                            f"window.setFrame({fi}); "
                            f"window.setView({json.dumps(vkey)}, {{dist: {vdist}, height: 1.0}})"
                        )
                        data_url = pg.evaluate("window.grab()")
                        im = Image.open(io.BytesIO(base64.b64decode(data_url.split(",")[1]))).convert("RGB")
                        x0, y0 = col_i * W, 28 + row_i * H
                        sheet.paste(im, (x0, y0))

                        cL = "L" if m["contact"]["L"][fi] else "."
                        cR = "R" if m["contact"]["R"][fi] else "."
                        ev_tags = ev_frames.get(fi, [])
                        tag = f"{vlabel} f={fi} ({fi/m['fps']:.2f}s) [{cL}{cR}]"
                        if ev_tags:
                            tag += " " + "/".join(ev_tags)
                        draw.rectangle([x0, y0, x0 + W, y0 + 18], fill=(12, 18, 28))
                        draw.text((x0 + 4, y0 + 2), tag, fill=(255, 210, 90) if ev_tags else (210, 225, 240))

                out_p = os.path.join(OUT_DIR, f"motion_{mid}.jpg")
                sheet.save(out_p, quality=88)
                print(f"Saved {out_p} ({n_cols}x{len(views)} tiles)")

            browser.close()
    finally:
        srv.terminate()


if __name__ == "__main__":
    want = set(sys.argv[1:]) if len(sys.argv) > 1 else None
    render_motions(want)
