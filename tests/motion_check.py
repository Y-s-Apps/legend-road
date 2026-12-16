#!/usr/bin/env python3
"""Verify all public/motions/*.json against motion-spec/BRIEF.md §4 and §6."""
import glob
import json
import os
import sys
import numpy as np
from scipy.spatial.transform import Rotation

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
MOTIONS_DIR = os.path.join(ROOT, "public", "motions")

sys.path.insert(0, os.path.join(ROOT, "scripts", "mocap"))
import skeleton as skel17

MAX_FILE_BYTES = 60 * 1024
MAX_TOTAL_BYTES = 600 * 1024
MAX_SLIP_M = 0.010        # < 1.0 cm per frame during contact
MAX_PENETRATION_M = 0.010 # < 1.0 cm below ground y=0


def max_decimals(val) -> int:
    s = f"{val:.10f}".rstrip("0")
    if "." not in s:
        return 0
    return len(s.split(".")[1])


def check_one(path: str, offsets: dict):
    errs = []
    sz = os.path.getsize(path)
    with open(path, "r", encoding="utf-8") as f:
        m = json.load(f)

    mid = m.get("id", os.path.basename(path))
    fps = m.get("fps", 0)
    F = m.get("frames", 0)
    loop = m.get("loop", False)

    if sz > MAX_FILE_BYTES:
        errs.append(f"file too large: {sz/1024:.1f}KB > 60KB")
    if fps <= 0 or F < 2:
        errs.append(f"invalid fps/frames: fps={fps}, frames={F}")

    # Schema & source
    src = m.get("source", {})
    if not src.get("url") or not src.get("license"):
        errs.append("missing source.url or source.license")

    root = np.array(m.get("root", []), dtype=np.float64)
    if root.shape != (F, 3) or not np.all(np.isfinite(root)):
        errs.append(f"invalid root shape {root.shape}")
        return mid, sz, {}, errs

    if abs(root[0, 0]) > 0.002 or abs(root[0, 2]) > 0.002:
        errs.append(f"frame 0 root xz not zero: ({root[0,0]:.4f}, {root[0,2]:.4f})")

    # Rotations
    rot_dict = m.get("rot", {})
    quats = {}
    max_qnorm_err = 0.0
    max_dec = 0
    for bn in skel17.BONES_17:
        if bn not in rot_dict:
            errs.append(f"missing bone {bn}")
            continue
        arr = np.array(rot_dict[bn], dtype=np.float64)
        if arr.shape != (F, 4) or not np.all(np.isfinite(arr)):
            errs.append(f"invalid rot[{bn}] shape {arr.shape}")
            continue
        norms = np.linalg.norm(arr, axis=-1)
        max_qnorm_err = max(max_qnorm_err, float(np.max(np.abs(norms - 1.0))))
        quats[bn] = arr / np.maximum(norms[:, None], 1e-12)
        # Spot-check decimal places on first & last frame
        for v in rot_dict[bn][0] + rot_dict[bn][-1]:
            max_dec = max(max_dec, max_decimals(v))

    if max_qnorm_err > 0.005:
        errs.append(f"quaternion norm drift {max_qnorm_err:.4f}")
    if max_dec > 4:
        errs.append(f"rot precision > 4 decimals ({max_dec})")
    if len(quats) != len(skel17.BONES_17):
        return mid, sz, {}, errs

    # Contact
    contact = m.get("contact", {})
    for side in ("L", "R"):
        c = contact.get(side, [])
        if len(c) != F or any(x not in (0, 1) for x in c):
            errs.append(f"invalid contact.{side}")

    # Forward Kinematics on player.glb skeleton
    wp, wr = skel17.fk_17(root, quats, offsets)
    sL = skel17.sole_positions(wp, wr, "L")  # (F, 3, 3): heel, ball, toe
    sR = skel17.sole_positions(wp, wr, "R")

    min_y = float(min(sL[:, :, 1].min(), sR[:, :, 1].min()))
    pen_cm = max(0.0, -min_y) * 100.0
    if min_y < -MAX_PENETRATION_M:
        errs.append(f"ground penetration {pen_cm:.2f}cm >= 1.0cm")

    # Foot sliding during contact (toe XZ displacement per frame)
    max_slip = 0.0
    for side, spts in [("L", sL), ("R", sR)]:
        c = contact.get(side, [])
        for f in range(1, F):
            if c[f] == 1 and c[f - 1] == 1:
                d = float(np.linalg.norm(spts[f, 2, [0, 2]] - spts[f - 1, 2, [0, 2]]))
                max_slip = max(max_slip, d)
    if max_slip >= MAX_SLIP_M:
        errs.append(f"foot slip {max_slip*100:.2f}cm/f >= 1.0cm/f")

    # Anatomical hinge checks (knees bend negative X, elbows bend positive X)
    shinL_x = Rotation.from_quat(quats["shinL"]).as_euler("XYZ", degrees=True)[:, 0]
    shinR_x = Rotation.from_quat(quats["shinR"]).as_euler("XYZ", degrees=True)[:, 0]
    foreL_x = Rotation.from_quat(quats["foreL"]).as_euler("XYZ", degrees=True)[:, 0]
    foreR_x = Rotation.from_quat(quats["foreR"]).as_euler("XYZ", degrees=True)[:, 0]
    max_knee_pos = float(max(shinL_x.max(), shinR_x.max()))
    min_elbow_neg = float(min(foreL_x.min(), foreR_x.min()))
    if max_knee_pos > 10.0:
        errs.append(f"knee hyperextension +{max_knee_pos:.1f}deg")
    if min_elbow_neg < -15.0:
        errs.append(f"elbow hyperextension {min_elbow_neg:.1f}deg")

    # Loop continuity check
    wrap_deg = 0.0
    wrap_xy_cm = 0.0
    ev = m.get("events", {})
    if loop:
        if "cycle" not in ev or "speed" not in ev:
            errs.append("loop motion missing events.cycle or events.speed")
        if root[-1, 2] >= -0.05:
            errs.append(f"loop motion does not progress toward -Z (z_end={root[-1,2]:.3f})")
        # Predict frame F from frame F-1 using average step velocity, compare with frame 0
        for ax in (0, 1):
            v = 0.5 * ((root[1, ax] - root[0, ax]) + (root[-1, ax] - root[-2, ax]))
            gap = abs((root[-1, ax] + v) - root[0, ax]) * 100.0
            wrap_xy_cm = max(wrap_xy_cm, float(gap))
        if wrap_xy_cm > 3.0:
            errs.append(f"loop root XY wrap gap {wrap_xy_cm:.2f}cm > 3.0cm")
        for bn in skel17.BONES_17:
            R0 = Rotation.from_quat(quats[bn][0])
            R1 = Rotation.from_quat(quats[bn][1])
            Rm1 = Rotation.from_quat(quats[bn][-1])
            Rm2 = Rotation.from_quat(quats[bn][-2])
            w_avg = 0.5 * ((R0.inv() * R1).as_rotvec() + (Rm2.inv() * Rm1).as_rotvec())
            R_pred = Rm1 * Rotation.from_rotvec(w_avg)
            ang = float(np.rad2deg(np.linalg.norm((R_pred.inv() * R0).as_rotvec())))
            wrap_deg = max(wrap_deg, ang)
        if wrap_deg > 12.0:
            errs.append(f"loop rotation wrap gap {wrap_deg:.1f}deg > 12deg")

    # Kick events check
    if mid.startswith(("shot_", "pass_")):
        hit = ev.get("hit")
        dur = F / float(fps)
        if not isinstance(hit, (int, float)) or not (0.0 < hit < dur):
            errs.append(f"kick motion invalid events.hit={hit} (dur={dur:.2f}s)")

    metrics = {
        "frames": F,
        "dur_s": F / float(fps),
        "loop": loop,
        "size_kb": sz / 1024.0,
        "slip_cm": max_slip * 100.0,
        "pen_cm": pen_cm,
        "wrap_deg": wrap_deg,
        "wrap_xy_cm": wrap_xy_cm,
        "knee_max": max_knee_pos,
        "elbow_min": min_elbow_neg,
        "events": ev,
    }
    return mid, sz, metrics, errs


def main():
    files = sorted(glob.glob(os.path.join(MOTIONS_DIR, "*.json")))
    if not files:
        print("ERROR: No motion JSON files found in public/motions/")
        sys.exit(1)

    offsets, _ = skel17.load_glb_skeleton()
    total_sz = 0
    all_errs = []

    print(
        f"{'ID':12s} | {'F':>3s} {'Dur':>5s} | {'Size':>6s} | {'Slip':>6s} | {'Pen':>6s} | "
        f"{'Wrap':>12s} | {'KneeMax':>7s} {'ElbMin':>7s} | Status"
    )
    print("-" * 92)
    for p in files:
        mid, sz, mt, errs = check_one(p, offsets)
        total_sz += sz
        if mt:
            wrap_s = f"{mt['wrap_deg']:4.1f}d/{mt['wrap_xy_cm']:3.1f}cm" if mt["loop"] else "-"
            status = "OK" if not errs else "FAIL: " + "; ".join(errs)
            print(
                f"{mid:12s} | {mt['frames']:3d} {mt['dur_s']:4.2f}s | {mt['size_kb']:5.1f}K | "
                f"{mt['slip_cm']:5.2f}c | {mt['pen_cm']:5.2f}c | {wrap_s:>12s} | "
                f"{mt['knee_max']:+6.1f}d {mt['elbow_min']:+6.1f}d | {status}"
            )
        else:
            print(f"{mid:12s} | ERROR: {'; '.join(errs)}")
        for e in errs:
            all_errs.append(f"{mid}: {e}")

    print("-" * 92)
    print(f"Total: {len(files)} files, {total_sz/1024:.1f} KB / {MAX_TOTAL_BYTES/1024:.0f} KB")
    if total_sz > MAX_TOTAL_BYTES:
        all_errs.append(f"total size {total_sz/1024:.1f}KB > 600KB")

    if all_errs:
        print("\nFAILED:")
        for e in all_errs:
            print("  -", e)
        sys.exit(1)
    else:
        print("\nALL OK")


if __name__ == "__main__":
    main()
