#!/usr/bin/env python3
"""Verify all public/motions/*.json against motion-spec/BRIEF.md & BRIEF2.md."""
import glob
import json
import math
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
MAX_SLIP_M = 0.010         # < 1.0 cm per frame during contact
MAX_PENETRATION_M = 0.010  # < 1.0 cm below ground y=0 (feet AND full body)
MAX_JUMP_DEG_BLENDER = 30.0  # <= 30 deg per frame for Blender-authored motions

HEAD_TOP_LOCAL = np.array([0.0, 0.080, 0.0], dtype=np.float64)
HAND_TIP_LOCAL = np.array([0.0, -0.080, 0.0], dtype=np.float64)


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

    # Schema & source (accept CMU format or BRIEF2 Blender format)
    src = m.get("source", {})
    is_blender = src.get("tool") == "Blender"
    if is_blender:
        if not src.get("base") or not src.get("license"):
            errs.append("missing Blender source.base or source.license")
    else:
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
    max_jump_deg = 0.0
    max_jump_bone = ""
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
        qn = arr / np.maximum(norms[:, None], 1e-12)
        quats[bn] = qn
        # Per-frame rotation jump check
        dots = np.clip(np.abs(np.sum(qn[:-1] * qn[1:], axis=-1)), 0.0, 1.0)
        angs = np.rad2deg(2.0 * np.arccos(dots))
        bn_max = float(np.max(angs)) if len(angs) else 0.0
        if bn_max > max_jump_deg:
            max_jump_deg = bn_max
            max_jump_bone = f"{bn}@f{int(np.argmax(angs)) + 1}"
        # Spot-check decimal places on first & last frame
        for v in rot_dict[bn][0] + rot_dict[bn][-1]:
            max_dec = max(max_dec, max_decimals(v))

    if max_qnorm_err > 0.005:
        errs.append(f"quaternion norm drift {max_qnorm_err:.4f}")
    if max_dec > 4:
        errs.append(f"rot precision > 4 decimals ({max_dec})")
    if is_blender and max_jump_deg > MAX_JUMP_DEG_BLENDER:
        errs.append(f"bone jump {max_jump_deg:.1f}deg ({max_jump_bone}) > {MAX_JUMP_DEG_BLENDER:.0f}deg")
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

    min_sole_y = float(min(sL[:, :, 1].min(), sR[:, :, 1].min()))

    # Full-body ground penetration check (all 17 joints + head top + hand tips)
    min_body_y = min_sole_y
    worst_part = "sole"
    for bn in skel17.BONES_17:
        by = float(wp[bn][:, 1].min())
        if by < min_body_y:
            min_body_y = by
            worst_part = f"{bn}@f{int(np.argmin(wp[bn][:, 1]))}"
    head_top = wp["head"] + np.einsum("fij,j->fi", wr["head"], HEAD_TOP_LOCAL)
    if float(head_top[:, 1].min()) < min_body_y:
        min_body_y = float(head_top[:, 1].min())
        worst_part = f"headTop@f{int(np.argmin(head_top[:, 1]))}"
    for side in ("L", "R"):
        hn = "hand" + side
        ht = wp[hn] + np.einsum("fij,j->fi", wr[hn], HAND_TIP_LOCAL)
        if float(ht[:, 1].min()) < min_body_y:
            min_body_y = float(ht[:, 1].min())
            worst_part = f"{hn}Tip@f{int(np.argmin(ht[:, 1]))}"

    pen_cm = max(0.0, -min_body_y) * 100.0
    if min_body_y < -MAX_PENETRATION_M:
        errs.append(f"ground penetration {pen_cm:.2f}cm ({worst_part}) >= 1.0cm")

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
    dur = F / float(fps)
    if loop:
        if "cycle" not in ev or "speed" not in ev:
            errs.append("loop motion missing events.cycle or events.speed")
        if root[-1, 2] >= -0.05:
            errs.append(f"loop motion does not progress toward -Z (z_end={root[-1,2]:.3f})")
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

    # Motion-specific event checks
    if mid.startswith(("shot_", "pass_")):
        hit = ev.get("hit")
        if not isinstance(hit, (int, float)) or not (0.0 < hit < dur):
            errs.append(f"kick motion invalid events.hit={hit} (dur={dur:.2f}s)")
    elif mid.startswith("gk_dive_"):
        reach, land = ev.get("reach"), ev.get("land")
        if not (isinstance(reach, (int, float)) and isinstance(land, (int, float)) and 0.0 < reach < land < dur):
            errs.append(f"gk_dive invalid events reach={reach}, land={land} (dur={dur:.2f}s)")
    elif mid.startswith("gk_getup"):
        up = ev.get("up")
        if not (isinstance(up, (int, float)) and 0.0 < up < dur):
            errs.append(f"{mid} invalid events.up={up} (dur={dur:.2f}s)")
    elif mid.startswith("slide_"):
        touch, rest = ev.get("touch"), ev.get("rest")
        if not (isinstance(touch, (int, float)) and isinstance(rest, (int, float)) and 0.0 < touch < rest < dur):
            errs.append(f"slide invalid events touch={touch}, rest={rest} (dur={dur:.2f}s)")
    elif mid.startswith("trap_"):
        touch = ev.get("touch")
        if not (isinstance(touch, (int, float)) and 0.0 < touch < dur):
            errs.append(f"trap invalid events.touch={touch} (dur={dur:.2f}s)")

    # Inside-foot trap pose & cushion checks (FIX2.md §1)
    trap_metrics = None
    if mid in ("trap_r", "trap_l") and isinstance(ev.get("touch"), (int, float)):
        side = "R" if mid == "trap_r" else "L"
        sup = "L" if side == "R" else "R"
        sign = 1.0 if side == "R" else -1.0
        s_rec = sR if side == "R" else sL
        f_t = min(F - 1, max(0, int(round(ev["touch"] * fps))))

        ball_t = s_rec[f_t, 1]
        hips_t = wp["hips"][f_t]
        chest_t = wp["chest"][f_t]
        lat_m = float(sign * (ball_t[0] - hips_t[0]))
        fwd_m = float(-(ball_t[2] - hips_t[2]))
        height_m = float(ball_t[1])
        toe_vec = s_rec[f_t, 2] - s_rec[f_t, 0]
        toe_yaw_deg = float(math.degrees(math.atan2(sign * toe_vec[0], -toe_vec[2])))
        knee_rec_deg = float(-Rotation.from_quat(quats["shin" + side][f_t]).as_euler("XYZ", degrees=True)[0])
        knee_sup_deg = float(-Rotation.from_quat(quats["shin" + sup][f_t]).as_euler("XYZ", degrees=True)[0])
        chest_fwd_m = float(-(chest_t[2] - hips_t[2]))

        # Cushion window: 0.10..0.15s after touch
        cush_frames = [fc for fc in range(f_t + 1, F) if 0.10 - 1e-6 <= (fc - f_t) / float(fps) <= 0.15 + 1e-6]
        if not cush_frames:
            errs.append(f"no cushion frame in +0.10..0.15s after touch f={f_t}")
            cush_fwd_m = 0.0
            cush_pull_m = 0.0
            f_cush = f_t
        else:
            # Peak pullback within the 0.10..0.15s cushion window
            f_cush = min(cush_frames, key=lambda fc: float(-(s_rec[fc, 1, 2] - wp["hips"][fc, 2])))
            cush_fwd_m = float(-(s_rec[f_cush, 1, 2] - wp["hips"][f_cush, 2]))
            cush_pull_m = float(fwd_m - cush_fwd_m)

        if not (0.12 <= lat_m <= 0.25):
            errs.append(f"trap touch lat={lat_m:+.3f}m out of [+0.12, +0.25]")
        if not (0.20 <= fwd_m <= 0.35):
            errs.append(f"trap touch fwd={fwd_m:+.3f}m out of [+0.20, +0.35]")
        if not (0.04 <= height_m <= 0.10):
            errs.append(f"trap touch height={height_m:.3f}m out of [0.04, 0.10]")
        if not (60.0 <= toe_yaw_deg <= 85.0):
            errs.append(f"trap touch toe_yaw={toe_yaw_deg:.1f}deg out of [60, 85]")
        if not (25.0 <= knee_rec_deg <= 45.0):
            errs.append(f"trap touch knee_rec={knee_rec_deg:.1f}deg out of [25, 45]")
        if not (20.0 <= knee_sup_deg <= 35.0):
            errs.append(f"trap touch knee_sup={knee_sup_deg:.1f}deg out of [20, 35]")
        if not (0.05 <= chest_fwd_m <= 0.12):
            errs.append(f"trap touch chest_fwd={chest_fwd_m:+.3f}m out of [+0.05, +0.12]")
        if cush_frames:
            if not (0.08 <= cush_pull_m <= 0.15):
                errs.append(f"trap cushion pullback={cush_pull_m:.3f}m (f={f_cush}) out of [0.08, 0.15]")
            if cush_fwd_m < 0.05:
                errs.append(f"trap cushion fwd={cush_fwd_m:+.3f}m (f={f_cush}) < +0.05m")

        trap_metrics = {
            "f_touch": f_t,
            "f_cush": f_cush,
            "lat_m": lat_m,
            "fwd_m": fwd_m,
            "height_m": height_m,
            "toe_yaw_deg": toe_yaw_deg,
            "knee_rec_deg": knee_rec_deg,
            "knee_sup_deg": knee_sup_deg,
            "chest_fwd_m": chest_fwd_m,
            "cush_pull_m": cush_pull_m,
            "cush_fwd_m": cush_fwd_m,
        }

    metrics = {
        "frames": F,
        "dur_s": dur,
        "loop": loop,
        "size_kb": sz / 1024.0,
        "slip_cm": max_slip * 100.0,
        "pen_cm": pen_cm,
        "min_body_y": min_body_y,
        "max_jump_deg": max_jump_deg,
        "wrap_deg": wrap_deg,
        "wrap_xy_cm": wrap_xy_cm,
        "knee_max": max_knee_pos,
        "elbow_min": min_elbow_neg,
        "events": ev,
        "trap": trap_metrics,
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
        f"{'Jump':>6s} | {'Wrap':>12s} | {'KneeMax':>7s} {'ElbMin':>7s} | Status"
    )
    print("-" * 102)
    trap_rows = []
    for p in files:
        mid, sz, mt, errs = check_one(p, offsets)
        total_sz += sz
        if mt:
            wrap_s = f"{mt['wrap_deg']:4.1f}d/{mt['wrap_xy_cm']:3.1f}cm" if mt["loop"] else "-"
            status = "OK" if not errs else "FAIL: " + "; ".join(errs)
            print(
                f"{mid:12s} | {mt['frames']:3d} {mt['dur_s']:4.2f}s | {mt['size_kb']:5.1f}K | "
                f"{mt['slip_cm']:5.2f}c | {mt['pen_cm']:5.2f}c | {mt['max_jump_deg']:5.1f}d | {wrap_s:>12s} | "
                f"{mt['knee_max']:+6.1f}d {mt['elbow_min']:+6.1f}d | {status}"
            )
            if mt.get("trap"):
                trap_rows.append((mid, mt["trap"]))
        else:
            print(f"{mid:12s} | ERROR: {'; '.join(errs)}")
        for e in errs:
            all_errs.append(f"{mid}: {e}")

    print("-" * 102)
    print(f"Total: {len(files)} files, {total_sz/1024:.1f} KB / {MAX_TOTAL_BYTES/1024:.0f} KB")
    if total_sz > MAX_TOTAL_BYTES:
        all_errs.append(f"total size {total_sz/1024:.1f}KB > 600KB")

    if trap_rows:
        print("\nInside-foot trap checks (FIX2.md §1):")
        for mid, tm in trap_rows:
            print(
                f"  {mid:7s} (touch=f{tm['f_touch']}, cush=f{tm['f_cush']}): "
                f"lat={tm['lat_m']:+.3f}m fwd={tm['fwd_m']:+.3f}m h={tm['height_m']:.3f}m "
                f"toe={tm['toe_yaw_deg']:.1f}d kneeR/L={tm['knee_rec_deg']:.1f}d/{tm['knee_sup_deg']:.1f}d "
                f"chest={tm['chest_fwd_m']:+.3f}m | pull={tm['cush_pull_m']:.3f}m cushFwd={tm['cush_fwd_m']:+.3f}m"
            )

    # Seam continuity checks: gk_dive_r[-1] == gk_getup[0], gk_dive_l[-1] == gk_getup_l[0] (FIX2.md §2)
    by_id = {os.path.splitext(os.path.basename(p))[0]: p for p in files}
    print("\nGK dive -> getup seam checks (FIX2.md §2):")
    for dive_id, getup_id in (("gk_dive_r", "gk_getup"), ("gk_dive_l", "gk_getup_l")):
        if dive_id not in by_id or getup_id not in by_id:
            all_errs.append(f"seam check missing {dive_id} or {getup_id}")
            continue
        with open(by_id[dive_id], "r", encoding="utf-8") as f:
            dm = json.load(f)
        with open(by_id[getup_id], "r", encoding="utf-8") as f:
            gm = json.load(f)
        dy = abs(dm["root"][-1][1] - gm["root"][0][1])
        max_ang = 0.0
        for bn in skel17.BONES_17:
            q1 = np.array(dm["rot"][bn][-1], dtype=np.float64)
            q2 = np.array(gm["rot"][bn][0], dtype=np.float64)
            q1 /= max(float(np.linalg.norm(q1)), 1e-12)
            q2 /= max(float(np.linalg.norm(q2)), 1e-12)
            dot = min(1.0, abs(float(np.dot(q1, q2))))
            max_ang = max(max_ang, math.degrees(2.0 * math.acos(dot)))
        seam_ok = dy <= 0.005 and max_ang <= 1.0
        print(f"  {dive_id}[-1] -> {getup_id}[0]: dy={dy*100:.2f}cm, max_rot_diff={max_ang:.2f}deg | {'OK' if seam_ok else 'FAIL'}")
        if not seam_ok:
            all_errs.append(f"seam {dive_id}->{getup_id}: dy={dy:.4f}m, max_rot_diff={max_ang:.2f}deg")

    if all_errs:
        print("\nFAILED:")
        for e in all_errs:
            print("  -", e)
        sys.exit(1)
    else:
        print("\nALL OK")


if __name__ == "__main__":
    main()
