"""Common Blender utilities for building LEGEND ROAD 17-bone motions.

Coordinate conventions (LEGEND ROAD):
  +X = right, +Y = up, -Z = forward (+Z = back), units = meters.
  Rest pose: all 17 bones have identity local rotation [0, 0, 0, 1].

When public/models/player.glb is imported into Blender:
  Blender world -> Game world: (x_g, y_g, z_g) = (x_b, z_b, -y_b).
  Every bone's local axes (matrix_local) match Game (+X, +Y, +Z) directly!
  Therefore PoseBone.rotation_quaternion (w, x, y, z) maps directly to
  LEGEND ROAD local quaternion [x, y, z, w].
"""
import json
import math
import os
import numpy as np
import bpy
from mathutils import Euler, Quaternion, Vector

BONES_17 = [
    "hips", "spine", "chest", "neck", "head",
    "armL", "foreL", "handL",
    "armR", "foreR", "handR",
    "legL", "shinL", "footL",
    "legR", "shinR", "footR",
]

PARENTS = {
    "hips": None,
    "spine": "hips",
    "chest": "spine",
    "neck": "chest",
    "head": "neck",
    "armL": "chest",
    "foreL": "armL",
    "handL": "foreL",
    "armR": "chest",
    "foreR": "armR",
    "handR": "foreR",
    "legL": "hips",
    "shinL": "legL",
    "footL": "shinL",
    "legR": "hips",
    "shinR": "legR",
    "footR": "shinR",
}

MIRROR_SWAP = {
    "armL": "armR", "armR": "armL",
    "foreL": "foreR", "foreR": "foreL",
    "handL": "handR", "handR": "handL",
    "legL": "legR", "legR": "legL",
    "shinL": "shinR", "shinR": "shinL",
    "footL": "footR", "footR": "footL",
}

# Sole points relative to footL / footR bone (matches src/three/anim.js & skeleton.py)
# [heel, ball, toe]
SOLE_LOCAL = np.array([
    [0.0, -0.080,  0.066],
    [0.0, -0.080, -0.110],
    [0.0, -0.058, -0.196],
], dtype=np.float64)


def repo_root() -> str:
    return os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))


def bl_to_game_vec(v) -> np.ndarray:
    """Convert Blender Z-up vector (x_b, y_b, z_b) to Game Y-up (x_g, y_g, z_g)."""
    return np.array([float(v[0]), float(v[2]), float(-v[1])], dtype=np.float64)


def quat_xyzw_to_mat(q: np.ndarray) -> np.ndarray:
    """Convert xyzw quaternion (4,) or (N,4) to rotation matrix (3,3) or (N,3,3)."""
    q = np.asarray(q, dtype=np.float64)
    single = (q.ndim == 1)
    if single:
        q = q[None, :]
    n = np.linalg.norm(q, axis=-1, keepdims=True)
    q = q / np.maximum(n, 1e-12)
    x, y, z, w = q[:, 0], q[:, 1], q[:, 2], q[:, 3]
    R = np.empty((len(q), 3, 3), dtype=np.float64)
    R[:, 0, 0] = 1 - 2 * (y * y + z * z)
    R[:, 0, 1] = 2 * (x * y - z * w)
    R[:, 0, 2] = 2 * (x * z + y * w)
    R[:, 1, 0] = 2 * (x * y + z * w)
    R[:, 1, 1] = 1 - 2 * (x * x + z * z)
    R[:, 1, 2] = 2 * (y * z - x * w)
    R[:, 2, 0] = 2 * (x * z - y * w)
    R[:, 2, 1] = 2 * (y * z + x * w)
    R[:, 2, 2] = 1 - 2 * (x * x + y * y)
    return R[0] if single else R


def mat_to_quat_xyzw(R: np.ndarray) -> np.ndarray:
    """Convert (3,3) rotation matrix to xyzw quaternion (4,)."""
    from mathutils import Matrix
    m = Matrix((
        (float(R[0, 0]), float(R[0, 1]), float(R[0, 2])),
        (float(R[1, 0]), float(R[1, 1]), float(R[1, 2])),
        (float(R[2, 0]), float(R[2, 1]), float(R[2, 2])),
    ))
    q = m.to_quaternion()
    return np.array([q.x, q.y, q.z, q.w], dtype=np.float64)


def euler_deg_to_bl_quat(deg_xyz) -> Quaternion:
    """Convert (rx, ry, rz) or (rx, ry, rz, order) in degrees to Blender Quaternion (w,x,y,z)."""
    order = "XYZ"
    if len(deg_xyz) == 4:
        rx, ry, rz, order = float(deg_xyz[0]), float(deg_xyz[1]), float(deg_xyz[2]), str(deg_xyz[3])
    else:
        rx, ry, rz = float(deg_xyz[0]), float(deg_xyz[1]), float(deg_xyz[2])
    return Euler((math.radians(rx), math.radians(ry), math.radians(rz)), order).to_quaternion()


def ensure_quat_continuity(quats: np.ndarray) -> np.ndarray:
    """Ensure consecutive xyzw quaternions stay in the same hemisphere."""
    out = quats.copy()
    if len(out) == 0:
        return out
    if out[0, 3] < 0:
        out[0] = -out[0]
    for i in range(1, len(out)):
        if np.dot(out[i - 1], out[i]) < 0:
            out[i] = -out[i]
    return out


def slerp_xyzw(q0: np.ndarray, q1: np.ndarray, t: float) -> np.ndarray:
    """Spherical linear interpolation between two xyzw quaternions."""
    b0 = Quaternion((float(q0[3]), float(q0[0]), float(q0[1]), float(q0[2])))
    b1 = Quaternion((float(q1[3]), float(q1[0]), float(q1[1]), float(q1[2])))
    if b0.dot(b1) < 0:
        b1 = -b1
    qm = b0.slerp(b1, float(t))
    return np.array([qm.x, qm.y, qm.z, qm.w], dtype=np.float64)


def load_player_rig(glb_path: str = None):
    """Reset Blender scene, import public/models/player.glb, return (arm, offsets, rest_world)."""
    if glb_path is None:
        glb_path = os.path.join(repo_root(), "public", "models", "player.glb")
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=glb_path)

    arm = None
    for obj in bpy.data.objects:
        if obj.type == "ARMATURE":
            arm = obj
            break
    if arm is None:
        raise RuntimeError("No armature found in player.glb")

    bpy.context.scene.render.fps = 30
    rest_world = {}
    for bn in BONES_17:
        b = arm.data.bones[bn]
        rest_world[bn] = bl_to_game_vec(arm.matrix_world @ b.head_local)

    offsets = {}
    for bn in BONES_17:
        p = PARENTS[bn]
        offsets[bn] = rest_world[bn].copy() if p is None else (rest_world[bn] - rest_world[p])

    for bn in BONES_17:
        pb = arm.pose.bones[bn]
        pb.rotation_mode = "QUATERNION"
        pb.location = (0.0, 0.0, 0.0)
        pb.rotation_quaternion = (1.0, 0.0, 0.0, 0.0)

    return arm, offsets, rest_world


def fk_17(root_pos: np.ndarray, local_quats: dict, offsets: dict):
    """Forward kinematics in Game coordinates."""
    world_pos = {}
    world_rot = {}
    for bn in BONES_17:
        R_loc = quat_xyzw_to_mat(local_quats[bn])
        p = PARENTS[bn]
        if p is None:
            world_pos[bn] = root_pos.copy()
            world_rot[bn] = R_loc
        else:
            world_pos[bn] = world_pos[p] + np.einsum("fij,j->fi", world_rot[p], offsets[bn])
            world_rot[bn] = world_rot[p] @ R_loc
    return world_pos, world_rot


def sole_positions(world_pos: dict, world_rot: dict, side: str) -> np.ndarray:
    fn = "foot" + side
    fp = world_pos[fn]
    fr = world_rot[fn]
    return fp[:, None, :] + np.einsum("fij,kj->fki", fr, SOLE_LOCAL)


def _set_action_fcurve_interpolation(arm, mode: str = "BEZIER", handle: str = "AUTO_CLAMPED"):
    """Set interpolation and handle type on all FCurves (supports Blender 4.x & 5.x slotted actions)."""
    if not arm.animation_data or not arm.animation_data.action:
        return
    act = arm.animation_data.action
    fcurves = []
    if hasattr(act, "fcurves"):
        fcurves = list(act.fcurves)
    elif hasattr(act, "layers"):
        slot = arm.animation_data.action_slot
        for layer in act.layers:
            for strip in layer.strips:
                cbag = strip.channelbag(slot) if slot is not None else None
                if cbag is not None:
                    fcurves.extend(cbag.fcurves)
    for fc in fcurves:
        for kp in fc.keyframe_points:
            kp.interpolation = mode
            if mode == "BEZIER":
                kp.handle_left_type = handle
                kp.handle_right_type = handle


def bake_keyframes_in_blender(
    arm,
    rest_world: dict,
    keyframes: list,
    total_frames: int,
    fps: int = 30,
    save_blend_path: str = None,
):
    """Insert keyframes onto the Blender armature, evaluate every frame, return (root, rot).

    keyframes: list of dicts, each:
      {
        "f": int,                  # 0-based frame index
        "hips_pos": [x, y, z],     # Game world hips position (meters)
        "rot": {bone: [rx, ry, rz], ...},  # degrees, XYZ Euler; omitted bones default to [0,0,0]
      }
    """
    scene = bpy.context.scene
    scene.render.fps = fps
    scene.frame_start = 0
    scene.frame_end = total_frames - 1

    # Clear previous animation data
    if arm.animation_data:
        arm.animation_data_clear()

    rest_hips_g = rest_world["hips"]
    prev_quats = {bn: Quaternion((1.0, 0.0, 0.0, 0.0)) for bn in BONES_17}

    kfs = sorted(keyframes, key=lambda k: k["f"])
    for kf in kfs:
        f = int(kf["f"])
        hx, hy, hz = kf["hips_pos"]
        pb_hips = arm.pose.bones["hips"]
        pb_hips.location = Vector((
            float(hx) - float(rest_hips_g[0]),
            float(hy) - float(rest_hips_g[1]),
            float(hz) - float(rest_hips_g[2]),
        ))
        pb_hips.keyframe_insert(data_path="location", frame=f)

        rot_map = kf.get("rot", {})
        for bn in BONES_17:
            deg = rot_map.get(bn, (0.0, 0.0, 0.0))
            q = euler_deg_to_bl_quat(deg)
            if prev_quats[bn].dot(q) < 0.0:
                q = -q
            prev_quats[bn] = q.copy()
            pb = arm.pose.bones[bn]
            pb.rotation_mode = "QUATERNION"
            pb.rotation_quaternion = q
            pb.keyframe_insert(data_path="rotation_quaternion", frame=f)

    _set_action_fcurve_interpolation(arm, mode="BEZIER", handle="AUTO_CLAMPED")

    if save_blend_path:
        os.makedirs(os.path.dirname(save_blend_path), exist_ok=True)
        bpy.ops.wm.save_as_mainfile(filepath=save_blend_path)

    # Sample every frame from Blender's evaluated pose
    root = np.zeros((total_frames, 3), dtype=np.float64)
    rot = {bn: np.zeros((total_frames, 4), dtype=np.float64) for bn in BONES_17}

    for f in range(total_frames):
        scene.frame_set(f)
        bpy.context.view_layer.update()
        pb_hips = arm.pose.bones["hips"]
        hips_world_g = bl_to_game_vec(arm.matrix_world @ pb_hips.head)
        root[f] = hips_world_g
        for bn in BONES_17:
            q = arm.pose.bones[bn].rotation_quaternion.normalized()
            rot[bn][f] = [q.x, q.y, q.z, q.w]

    for bn in BONES_17:
        rot[bn] = ensure_quat_continuity(rot[bn])

    return root, rot


def _solve_2bone_leg_ik(
    hip_pos: np.ndarray,
    ankle_target: np.ndarray,
    R_hips: np.ndarray,
    off_shin: np.ndarray,
    off_foot: np.ndarray,
    pole_world: np.ndarray,
    R_foot_world: np.ndarray,
    min_knee_bend_deg: float = 4.0,
):
    """Analytic 2-bone leg IK in Game coordinates (+Y up, -Z forward, knee bends -X).

    Returns (q_leg_local, q_shin_local, q_foot_local) as xyzw arrays.
    """
    L1 = float(np.linalg.norm(off_shin))
    L2 = float(np.linalg.norm(off_foot))
    # Rest bone unit directions (almost [0, -1, 0])
    d1_rest = off_shin / L1
    d2_rest = off_foot / L2

    vec = ankle_target - hip_pos
    dist = float(np.linalg.norm(vec))
    min_bend_rad = math.radians(min_knee_bend_deg)
    max_reach = math.sqrt(L1 * L1 + L2 * L2 + 2 * L1 * L2 * math.cos(min_bend_rad))
    min_reach = abs(L1 - L2) + 0.02
    dist_c = max(min_reach, min(max_reach, dist))

    e_dir = vec / max(dist, 1e-9)

    # Pole vector projected perpendicular to hip->ankle line (points where the knee bends forward)
    p_perp = pole_world - np.dot(pole_world, e_dir) * e_dir
    if np.linalg.norm(p_perp) < 1e-6:
        p_perp = np.array([0.0, 0.0, -1.0]) - np.dot(np.array([0.0, 0.0, -1.0]), e_dir) * e_dir
    p_perp = p_perp / np.linalg.norm(p_perp)

    # Law of cosines for triangle (hip, knee, ankle)
    cos_a = (L1 * L1 + dist_c * dist_c - L2 * L2) / (2.0 * L1 * dist_c)
    cos_a = max(-1.0, min(1.0, cos_a))
    sin_a = math.sqrt(max(0.0, 1.0 - cos_a * cos_a))

    knee_pos = hip_pos + L1 * (cos_a * e_dir + sin_a * p_perp)

    # Leg world frame: -Y along (knee - hip), +X = (-Z_knee_plane) x (+Y)
    # Wait: knee bends toward p_perp (forward = -Z), so leg's +X (right) = (+Y_leg) x (+Z_leg)
    # Since +Y_leg = -(knee - hip)/L1 and forward (-Z_leg) is aligned with p_perp:
    # +X_leg = p_perp x (+Y_leg) -> let's verify with rest pose:
    # rest: +Y_leg = (0,1,0), p_perp = (0,0,-1) -> p_perp x (+Y) = (0,0,-1) x (0,1,0) = (+1, 0, 0) = +X! Exact!
    ey1 = -(knee_pos - hip_pos)
    ey1 /= np.linalg.norm(ey1)
    ex1 = np.cross(p_perp, ey1)
    ex1 /= np.linalg.norm(ex1)
    ez1 = np.cross(ex1, ey1)
    R_leg_w = np.stack([ex1, ey1, ez1], axis=-1)

    # Shin world frame shares the exact same hinge axis ex1 (+X)!
    ey2 = -(ankle_target - knee_pos)
    ey2 /= np.linalg.norm(ey2)
    ez2 = np.cross(ex1, ey2)
    ez2 /= np.linalg.norm(ez2)
    ex2 = np.cross(ey2, ez2)
    R_shin_w = np.stack([ex2, ey2, ez2], axis=-1)

    # Account for small X-offset in rest off_shin/off_foot (0.005m) via exact rotation correction
    # Actually R_leg_w @ d1_rest vs (knee_pos - hip_pos)/L1 is within 0.6 deg, which is < 5mm.
    # Let's refine R_leg_w so R_leg_w @ off_shin matches (knee_pos - hip_pos) to 0.0mm:
    v1_cur = R_leg_w @ d1_rest
    v1_tgt = -ey1
    c1 = np.cross(v1_cur, v1_tgt)
    s1 = float(np.linalg.norm(c1))
    if s1 > 1e-8:
        axis1 = c1 / s1
        ang1 = math.atan2(s1, float(np.dot(v1_cur, v1_tgt)))
        q_corr1 = Quaternion(Vector(axis1.tolist()), ang1).to_matrix()
        R_leg_w = np.array(q_corr1, dtype=np.float64) @ R_leg_w

    # Recompute exact knee pos after R_leg_w
    knee_exact = hip_pos + R_leg_w @ off_shin
    v2_tgt = ankle_target - knee_exact
    v2_tgt /= max(float(np.linalg.norm(v2_tgt)), 1e-9)
    # Build R_shin_w from hinge axis ex_hinge = R_leg_w[:, 0]
    ex_h = R_leg_w[:, 0]
    ey2 = -v2_tgt
    ez2 = np.cross(ex_h, ey2)
    ez2 /= np.linalg.norm(ez2)
    ex2 = np.cross(ey2, ez2)
    R_shin_w = np.stack([ex2, ey2, ez2], axis=-1)
    v2_cur = R_shin_w @ d2_rest
    c2 = np.cross(v2_cur, v2_tgt)
    s2 = float(np.linalg.norm(c2))
    if s2 > 1e-8:
        axis2 = c2 / s2
        ang2 = math.atan2(s2, float(np.dot(v2_cur, v2_tgt)))
        q_corr2 = Quaternion(Vector(axis2.tolist()), ang2).to_matrix()
        R_shin_w = np.array(q_corr2, dtype=np.float64) @ R_shin_w

    R_leg_loc = R_hips.T @ R_leg_w
    R_shin_loc = R_leg_w.T @ R_shin_w
    R_foot_loc = R_shin_w.T @ R_foot_world

    return (
        mat_to_quat_xyzw(R_leg_loc),
        mat_to_quat_xyzw(R_shin_loc),
        mat_to_quat_xyzw(R_foot_loc),
    )


def lock_planted_feet(
    root: np.ndarray,
    rot: dict,
    contact: dict,
    offsets: dict,
    blend_frames: int = 3,
):
    """Lock planted feet (contact == 1) to ground y=0 with zero XZ sliding using 2-bone leg IK."""
    F = len(root)
    root = root.copy()
    rot = {bn: arr.copy() for bn, arr in rot.items()}

    wp, wr = fk_17(root, rot, offsets)

    for side in ("L", "R"):
        c = contact[side]
        leg_bn = "leg" + side
        shin_bn = "shin" + side
        foot_bn = "foot" + side

        # Find contiguous planted spans [s, e] inclusive
        spans = []
        i = 0
        while i < F:
            if c[i] == 1:
                j = i
                while j + 1 < F and c[j + 1] == 1:
                    j += 1
                spans.append((i, j))
                i = j + 1
            else:
                i += 1

        for s, e in spans:
            # Anchor at frame s (or average if short): flatten foot onto y=0 preserving yaw
            f_ref = s
            R_f0 = wr[foot_bn][f_ref]
            # Extract forward (-Z) projected onto horizontal XZ plane for yaw
            fwd = -R_f0[:, 2]
            fwd_xz = np.array([fwd[0], 0.0, fwd[2]], dtype=np.float64)
            if np.linalg.norm(fwd_xz) < 1e-4:
                fwd_xz = np.array([0.0, 0.0, -1.0])
            fwd_xz /= np.linalg.norm(fwd_xz)
            ey_f = np.array([0.0, 1.0, 0.0])
            ez_f = -fwd_xz
            ex_f = np.cross(ey_f, ez_f)
            R_foot_flat = np.stack([ex_f, ey_f, ez_f], axis=-1)

            # Anchor ankle XZ at f_ref and Y = 0.0802 so heel & ball sit cleanly at y = +0.0002 >= 0
            anchor_ankle = np.array([
                wp[foot_bn][f_ref, 0],
                0.0802,
                wp[foot_bn][f_ref, 2],
            ], dtype=np.float64)

            # Save pre-IK rotations at boundary frames for smooth delta fade-out
            pre_rot_s = {bn: rot[bn][s].copy() for bn in (leg_bn, shin_bn, foot_bn)}
            pre_rot_e = {bn: rot[bn][e].copy() for bn in (leg_bn, shin_bn, foot_bn)}

            for f in range(s, e + 1):
                R_hips = quat_xyzw_to_mat(rot["hips"][f])
                hip_pos = root[f] + R_hips @ offsets[leg_bn]

                # Ensure hip can reach ankle_target; if slightly too high, lower hips Y
                L1 = float(np.linalg.norm(offsets[shin_bn]))
                L2 = float(np.linalg.norm(offsets[foot_bn]))
                max_r = math.sqrt(L1 * L1 + L2 * L2 + 2 * L1 * L2 * math.cos(math.radians(5.0)))
                d_cur = float(np.linalg.norm(anchor_ankle - hip_pos))
                if d_cur > max_r:
                    # Lower hips vertically so distance equals max_r
                    dxz2 = (anchor_ankle[0] - hip_pos[0]) ** 2 + (anchor_ankle[2] - hip_pos[2]) ** 2
                    if dxz2 < max_r * max_r:
                        max_dy = math.sqrt(max_r * max_r - dxz2)
                        new_hip_y = anchor_ankle[1] + max_dy
                        delta_y = new_hip_y - hip_pos[1]
                        if delta_y < 0:
                            root[f, 1] += delta_y
                            hip_pos = root[f] + R_hips @ offsets[leg_bn]

                # Pole direction: blend of foot forward and original knee bend direction
                knee_orig = wp[shin_bn][f]
                mid_orig = 0.5 * (wp[leg_bn][f] + wp[foot_bn][f])
                pole_fk = knee_orig - mid_orig
                if np.linalg.norm(pole_fk) > 0.03:
                    pole_dir = 0.5 * (pole_fk / np.linalg.norm(pole_fk)) + 0.5 * fwd_xz
                else:
                    pole_dir = fwd_xz

                ql, qs, qf = _solve_2bone_leg_ik(
                    hip_pos, anchor_ankle, R_hips,
                    offsets[shin_bn], offsets[foot_bn],
                    pole_dir, R_foot_flat,
                    min_knee_bend_deg=5.0,
                )
                rot[leg_bn][f] = ql
                rot[shin_bn][f] = qs
                rot[foot_bn][f] = qf

            # Smooth delta blend-in before span start (s) and blend-out after span end (e)
            def _apply_delta_blend(fb_idx, ref_idx, pre_ref, weight):
                for bn in (leg_bn, shin_bn, foot_bn):
                    R_pre = quat_xyzw_to_mat(pre_ref[bn])
                    R_ik = quat_xyzw_to_mat(rot[bn][ref_idx])
                    R_delta = R_ik @ R_pre.T
                    q_delta = mat_to_quat_xyzw(R_delta)
                    q_id = np.array([0.0, 0.0, 0.0, 1.0], dtype=np.float64)
                    q_scaled = slerp_xyzw(q_id, q_delta, weight)
                    R_cur = quat_xyzw_to_mat(rot[bn][fb_idx])
                    rot[bn][fb_idx] = mat_to_quat_xyzw(quat_xyzw_to_mat(q_scaled) @ R_cur)

            if s > 0 and blend_frames > 0:
                for k in range(1, blend_frames + 1):
                    fb = s - k
                    if fb < 0 or c[fb] == 1:
                        break
                    w = (blend_frames + 1 - k) / float(blend_frames + 1)
                    _apply_delta_blend(fb, s, pre_rot_s, w)
            if e < F - 1 and blend_frames > 0:
                for k in range(1, blend_frames + 1):
                    fa = e + k
                    if fa >= F or c[fa] == 1:
                        break
                    w = (blend_frames + 1 - k) / float(blend_frames + 1)
                    _apply_delta_blend(fa, e, pre_rot_e, w)

        for bn in (leg_bn, shin_bn, foot_bn):
            rot[bn] = ensure_quat_continuity(rot[bn])

    return root, rot


def apply_motion_to_blender_and_measure_mesh(arm, rest_world: dict, root: np.ndarray, rot: dict):
    """Apply final motion back to Blender rig and measure evaluated body mesh min Y (game up).

    Returns (min_mesh_y, worst_frame, min_bone_y, worst_bone_name).
    """
    body_obj = bpy.data.objects.get("body")
    rest_hips_g = rest_world["hips"]
    F = len(root)
    min_mesh_y = 1e9
    worst_f = 0
    min_bone_y = 1e9
    worst_bn = ""

    # Clear animation so manual pose setting takes immediate effect
    if arm.animation_data:
        arm.animation_data_clear()

    for f in range(F):
        hx, hy, hz = root[f]
        pb_h = arm.pose.bones["hips"]
        pb_h.location = Vector((
            float(hx) - float(rest_hips_g[0]),
            float(hy) - float(rest_hips_g[1]),
            float(hz) - float(rest_hips_g[2]),
        ))
        for bn in BONES_17:
            q = rot[bn][f]
            pb = arm.pose.bones[bn]
            pb.rotation_mode = "QUATERNION"
            pb.rotation_quaternion = Quaternion((float(q[3]), float(q[0]), float(q[1]), float(q[2])))

        bpy.context.view_layer.update()
        for bn in BONES_17:
            pos_g = bl_to_game_vec(arm.matrix_world @ arm.pose.bones[bn].head)
            if pos_g[1] < min_bone_y:
                min_bone_y = float(pos_g[1])
                worst_bn = f"{bn}@f{f}"

        if body_obj is not None:
            deps = bpy.context.evaluated_depsgraph_get()
            eval_obj = body_obj.evaluated_get(deps)
            mesh = eval_obj.to_mesh()
            mat = eval_obj.matrix_world
            # Game Y is Blender Z
            zs = [(mat @ v.co).z for v in mesh.vertices]
            eval_obj.to_mesh_clear()
            fz = float(min(zs))
            if fz < min_mesh_y:
                min_mesh_y = fz
                worst_f = f

    return min_mesh_y, worst_f, min_bone_y, worst_bn


def mirror_quat_xyzw(q: np.ndarray) -> np.ndarray:
    out = q.copy()
    out[..., 1] = -out[..., 1]
    out[..., 2] = -out[..., 2]
    return out


def mirror_motion_dict(motion: dict, new_id: str) -> dict:
    """Create a left/right mirrored motion dict across the YZ plane (X -> -X)."""
    out = {
        "id": new_id,
        "fps": motion["fps"],
        "frames": motion["frames"],
        "loop": motion["loop"],
        "root": [[round(-p[0], 4), p[1], p[2]] for p in motion["root"]],
        "rot": {},
        "contact": {
            "L": list(motion["contact"]["R"]),
            "R": list(motion["contact"]["L"]),
        },
        "events": dict(motion["events"]),
        "source": dict(motion["source"]),
    }
    out["source"]["note"] = (out["source"].get("note", "") + " (mirrored X)").strip()
    for bn in BONES_17:
        src_bn = MIRROR_SWAP.get(bn, bn)
        arr = np.array(motion["rot"][src_bn], dtype=np.float64)
        m = ensure_quat_continuity(mirror_quat_xyzw(arr))
        out["rot"][bn] = [[round(float(x), 4) for x in row] for row in m]
    return out


def format_and_save_json(
    motion_id: str,
    fps: int,
    root: np.ndarray,
    rot: dict,
    contact: dict,
    events: dict,
    source: dict,
    out_dir: str = None,
) -> tuple:
    """Format to BRIEF §4 JSON schema (4 decimals), save to public/motions/<id>.json."""
    if out_dir is None:
        out_dir = os.path.join(repo_root(), "public", "motions")
    os.makedirs(out_dir, exist_ok=True)

    # Shift root XZ so frame 0 has x = z = 0
    root_s = root.copy()
    root_s[:, 0] -= root_s[0, 0]
    root_s[:, 2] -= root_s[0, 2]

    root_out = [[round(float(x), 4) for x in row] for row in root_s]
    rot_out = {}
    for bn in BONES_17:
        arr = rot[bn]
        norms = np.linalg.norm(arr, axis=-1, keepdims=True)
        arr = arr / np.maximum(norms, 1e-12)
        arr = ensure_quat_continuity(arr)
        rot_out[bn] = [[round(float(x), 4) for x in row] for row in arr]

    motion = {
        "id": motion_id,
        "fps": int(fps),
        "frames": int(len(root_s)),
        "loop": False,
        "root": root_out,
        "rot": rot_out,
        "contact": {
            "L": [int(x) for x in contact["L"]],
            "R": [int(x) for x in contact["R"]],
        },
        "events": events,
        "source": source,
    }

    path = os.path.join(out_dir, f"{motion_id}.json")
    text = json.dumps(motion, ensure_ascii=False, separators=(",", ":"))
    with open(path, "w", encoding="utf-8") as f:
        f.write(text)
    return motion, os.path.getsize(path)
