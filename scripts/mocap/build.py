#!/usr/bin/env python3
"""Convert selected CMU mocap trials into public/motions/<id>.json for LEGEND ROAD."""
import json
import os
import sys
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
RAW_CMU = os.path.join(HERE, "raw", "cmu")
OUT_DIR = os.path.join(ROOT, "public", "motions")

sys.path.insert(0, HERE)
import skeleton as skel17
import retarget

CMU_LICENSE = "CMU Mocap Database (free for all uses, commercial OK, no resale of raw/converted data)"


def cmu_url(subj: int, trial: int) -> str:
    return f"http://mocap.cs.cmu.edu/subjects/{subj:02d}/{subj:02d}_{trial:02d}.amc"


def detect_hit_time(res: dict, side: str = "R", offsets: dict = None) -> float:
    """Detect ball-impact time (seconds) as peak forward speed of kicking instep."""
    if offsets is None:
        offsets, _ = skel17.load_glb_skeleton()
    wp, wr = skel17.fk_17(res["root"], res["rot"], offsets)
    fn = "foot" + side
    instep = wp[fn] + np.einsum("fij,j->fi", wr[fn], skel17.INSTEP_LOCAL)
    vel = np.diff(instep, axis=0) * res["fps"]
    # Kick goes toward -Z; pick peak speed in middle 70% of clip
    spd = np.linalg.norm(vel, axis=1)
    n = len(spd)
    lo, hi = int(0.15 * n), int(0.85 * n)
    pk = lo + int(np.argmax(spd[lo:hi]))
    return round(float((pk + 0.5) / res["fps"]), 3)


def format_motion_json(motion_id: str, res: dict, events: dict, source: dict) -> dict:
    """Round numbers to 4 decimal places and assemble the BRIEF §4 JSON schema."""
    root_out = [[round(float(x), 4) for x in row] for row in res["root"]]
    rot_out = {}
    for bn in skel17.BONES_17:
        arr = res["rot"][bn]
        # Re-normalize before rounding so ||q|| == 1.0000
        norms = np.linalg.norm(arr, axis=-1, keepdims=True)
        arr = arr / np.maximum(norms, 1e-12)
        rot_out[bn] = [[round(float(x), 4) for x in row] for row in arr]

    return {
        "id": motion_id,
        "fps": int(res["fps"]),
        "frames": int(res["frames"]),
        "loop": bool(res["loop"]),
        "root": root_out,
        "rot": rot_out,
        "contact": {
            "L": [int(x) for x in res["contact"]["L"]],
            "R": [int(x) for x in res["contact"]["R"]],
        },
        "events": events,
        "source": source,
    }


def save_json(motion: dict) -> int:
    os.makedirs(OUT_DIR, exist_ok=True)
    path = os.path.join(OUT_DIR, f"{motion['id']}.json")
    text = json.dumps(motion, ensure_ascii=False, separators=(",", ":"))
    with open(path, "w", encoding="utf-8") as f:
        f.write(text)
    return os.path.getsize(path)


# Declarative specification of all motions to convert from CMU
SPECS = [
    {
        "id": "run_jog",
        "subj": 35,
        "trial": 17,
        "start": 22,
        "end": 111,
        "loop": True,
        "align_mode": "velocity",
        "contact_y_thresh": 0.045,
        "contact_v_thresh": 0.85,
        "smooth_sigma": 0.4,
        "note": "run/jog 1-cycle (flight-to-flight)",
    },
    {
        "id": "run_sprint",
        "subj": 143,
        "trial": 1,
        "start": 27,
        "end": 70,
        "loop": True,
        "align_mode": "velocity",
        "contact_y_thresh": 0.055,
        "contact_v_thresh": 1.30,
        "smooth_sigma": 0.3,
        "note": "fast sprint 1-cycle (flight-to-flight)",
    },
    {
        "id": "shot_r",
        "subj": 11,
        "trial": 1,
        "start": 255,
        "end": 480,
        "loop": False,
        "align_mode": "velocity",
        "align_range": (255, 415),
        "contact_y_thresh": 0.045,
        "contact_v_thresh": 0.75,
        "smooth_sigma": 0.4,
        "kick_side": "R",
        "mirror_id": "shot_l",
        "note": "soccer - kick ball (strong right-foot shot with 2-3 step approach and high follow-through)",
    },
    {
        "id": "pass_r",
        "subj": 10,
        "trial": 2,
        "start": 225,
        "end": 415,
        "loop": False,
        "align_mode": "velocity",
        "align_range": (225, 360),
        "contact_y_thresh": 0.045,
        "contact_v_thresh": 0.70,
        "smooth_sigma": 0.4,
        "kick_side": "R",
        "mirror_id": "pass_l",
        "note": "soccer - kick ball (controlled inside-of-foot ground pass)",
    },
    {
        "id": "stop",
        "subj": 143,
        "trial": 2,
        "start": 10,
        "end": 175,
        "loop": False,
        "align_mode": "velocity",
        "align_range": (10, 90),
        "contact_y_thresh": 0.048,
        "contact_v_thresh": 0.85,
        "smooth_sigma": 0.4,
        "note": "Run to Stop (braking from sprint to standstill)",
    },
    {
        "id": "cut_180",
        "subj": 143,
        "trial": 42,
        "start": 195,
        "end": 385,
        "loop": False,
        "align_mode": "velocity",
        "align_range": (195, 265),
        "contact_y_thresh": 0.048,
        "contact_v_thresh": 0.90,
        "smooth_sigma": 0.4,
        "note": "Run 180-degree turnaround cut",
    },
    {
        "id": "header",
        "subj": 16,
        "trial": 3,
        "start": 115,
        "end": 295,
        "loop": False,
        "align_mode": "pelvis",
        "align_range": (115, 130),
        "contact_y_thresh": 0.045,
        "contact_v_thresh": 0.65,
        "smooth_sigma": 0.4,
        "jump_peak": True,
        "note": "high jump (vertical leap for aerial header)",
    },
    {
        "id": "celebrate",
        "subj": 142,
        "trial": 9,
        "start": 1485,
        "end": 1665,
        "loop": False,
        "align_mode": "pelvis",
        "align_range": (1530, 1560),
        "contact_y_thresh": 0.048,
        "contact_v_thresh": 0.75,
        "smooth_sigma": 0.4,
        "note": "Joy (goal celebration leap with both arms raised)",
    },
]


def build_all():
    offsets, _ = skel17.load_glb_skeleton()
    total_bytes = 0
    built = []

    for spec in SPECS:
        s = f"{spec['subj']:02d}"
        asf_p = os.path.join(RAW_CMU, s, f"{s}.asf")
        amc_p = os.path.join(RAW_CMU, s, f"{s}_{spec['trial']:02d}.amc")
        if not (os.path.exists(asf_p) and os.path.exists(amc_p)):
            raise FileNotFoundError(f"Missing raw CMU file: {amc_p}. Run scripts/mocap/fetch.py first.")

        res = retarget.retarget_segment(
            asf_path=asf_p,
            amc_path=amc_p,
            start_frame=spec["start"],
            end_frame=spec["end"],
            align_mode=spec.get("align_mode", "velocity"),
            align_range=spec.get("align_range"),
            loop=spec["loop"],
            contact_y_thresh=spec.get("contact_y_thresh", 0.045),
            contact_v_thresh=spec.get("contact_v_thresh", 0.70),
            smooth_sigma=spec.get("smooth_sigma", 0.0),
        )

        events = {}
        if spec["loop"]:
            F = res["frames"]
            cyc = round(F / float(res["fps"]), 3)
            # Forward displacement over 1 full cycle (F steps)
            dz = float(res["root"][-1, 2] - res["root"][0, 2]) * (F / (F - 1.0))
            spd = round(abs(dz) / cyc, 2)
            events["cycle"] = cyc
            events["speed"] = spd
        if "kick_side" in spec:
            events["hit"] = detect_hit_time(res, spec["kick_side"], offsets)
        if spec.get("jump_peak"):
            pk = int(np.argmax(res["root"][:, 1]))
            events["peak"] = round(pk / float(res["fps"]), 3)

        source = {
            "db": "CMU",
            "subject": spec["subj"],
            "trial": spec["trial"],
            "frames_src": [spec["start"], spec["end"]],
            "url": cmu_url(spec["subj"], spec["trial"]),
            "license": CMU_LICENSE,
            "note": spec["note"],
        }

        motion = format_motion_json(spec["id"], res, events, source)
        sz = save_json(motion)
        total_bytes += sz
        built.append((spec["id"], res["frames"], sz, events))
        print(f"Built {spec['id']:12s}: {res['frames']:3d} frames ({res['frames']/30:.2f}s), {sz/1024:5.1f} KB, events={events}")

        if "mirror_id" in spec:
            m_motion = skel17.mirror_motion_dict(motion, spec["mirror_id"])
            msz = save_json(m_motion)
            total_bytes += msz
            built.append((spec["mirror_id"], m_motion["frames"], msz, m_motion["events"]))
            print(f"Built {spec['mirror_id']:12s}: {m_motion['frames']:3d} frames ({m_motion['frames']/30:.2f}s), {msz/1024:5.1f} KB (mirrored)")

    print(f"\nTotal: {len(built)} motions, {total_bytes/1024:.1f} KB (limit: 600.0 KB)")


if __name__ == "__main__":
    build_all()
