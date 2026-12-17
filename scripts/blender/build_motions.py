#!/usr/bin/env python3
"""Build LEGEND ROAD Blender-authored motions into public/motions/*.json.

Usage:
  blender --background --python scripts/blender/build_motions.py
  blender --background --python scripts/blender/build_motions.py -- --save-blend
  blender --background --python scripts/blender/build_motions.py -- gk_dive_r slide_r
"""
import math
import os
import sys
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
if HERE not in sys.path:
    sys.path.insert(0, HERE)

import common
import motions_def


def _max_frame_jump_deg(rot: dict) -> tuple:
    max_deg = 0.0
    worst = ""
    for bn, arr in rot.items():
        for f in range(1, len(arr)):
            dot = abs(float(np.dot(arr[f - 1], arr[f])))
            dot = min(1.0, max(-1.0, dot))
            ang = math.degrees(2.0 * math.acos(dot))
            if ang > max_deg:
                max_deg = ang
                worst = f"{bn}@f{f}"
    return max_deg, worst


def build_all(selected_ids=None, save_blend=False):
    root_dir = common.repo_root()
    out_dir = os.path.join(root_dir, "public", "motions")
    raw_dir = os.path.join(HERE, "raw")

    arm, offsets, rest_world = common.load_player_rig()
    total_bytes = 0
    built_count = 0

    for spec_fn in motions_def.ALL_SPECS:
        spec = spec_fn()
        mid = spec["id"]
        if selected_ids and mid not in selected_ids and spec.get("mirror_id") not in selected_ids:
            continue

        blend_path = os.path.join(raw_dir, f"{mid}.blend") if save_blend else None

        root, rot = common.bake_keyframes_in_blender(
            arm=arm,
            rest_world=rest_world,
            keyframes=spec["keyframes"],
            total_frames=spec["frames"],
            fps=spec["fps"],
            save_blend_path=blend_path,
        )

        # Lock planted feet (contact == 1) with 2-bone leg IK
        root, rot = common.lock_planted_feet(
            root=root,
            rot=rot,
            contact=spec["contact"],
            offsets=offsets,
            blend_frames=3,
        )

        # Shift root XZ so frame 0 is strictly at x = z = 0 before mesh check
        root[:, 0] -= root[0, 0]
        root[:, 2] -= root[0, 2]

        # Measure evaluated body mesh & bone heights in Blender
        min_mesh_y, worst_mf, min_bone_y, worst_bn = common.apply_motion_to_blender_and_measure_mesh(
            arm, rest_world, root, rot
        )
        wp, wr = common.fk_17(root, rot, offsets)
        sL = common.sole_positions(wp, wr, "L")
        sR = common.sole_positions(wp, wr, "R")
        min_sole_y = float(min(sL[:, :, 1].min(), sR[:, :, 1].min()))
        max_jump, worst_j = _max_frame_jump_deg(rot)

        motion, sz = common.format_and_save_json(
            motion_id=mid,
            fps=spec["fps"],
            root=root,
            rot=rot,
            contact=spec["contact"],
            events=spec["events"],
            source=spec["source"],
            out_dir=out_dir,
        )
        total_bytes += sz
        built_count += 1
        print(
            f"[BUILD] {mid:11s} | {spec['frames']:2d}f ({spec['frames']/spec['fps']:.2f}s) | "
            f"{sz/1024:4.1f}KB | soleY={min_sole_y:+.3f}m boneY={min_bone_y:+.3f}m({worst_bn}) "
            f"meshY={min_mesh_y:+.3f}m(@f{worst_mf}) | maxJump={max_jump:4.1f}d({worst_j})"
        )

        mirror_id = spec.get("mirror_id")
        if mirror_id:
            m_motion = common.mirror_motion_dict(motion, mirror_id)
            m_path = os.path.join(out_dir, f"{mirror_id}.json")
            import json
            text = json.dumps(m_motion, ensure_ascii=False, separators=(",", ":"))
            with open(m_path, "w", encoding="utf-8") as f:
                f.write(text)
            msz = os.path.getsize(m_path)
            total_bytes += msz
            built_count += 1
            print(
                f"[BUILD] {mirror_id:11s} | {m_motion['frames']:2d}f ({m_motion['frames']/m_motion['fps']:.2f}s) | "
                f"{msz/1024:4.1f}KB | (mirrored from {mid})"
            )

    print(f"\nBuilt {built_count} Blender motions ({total_bytes/1024:.1f} KB).")


def main():
    argv = sys.argv
    extra = argv[argv.index("--") + 1:] if "--" in argv else []
    save_blend = "--save-blend" in extra
    selected = {a for a in extra if not a.startswith("--")} or None
    build_all(selected_ids=selected, save_blend=save_blend)


if __name__ == "__main__":
    main()
