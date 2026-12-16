"""Retarget CMU ASF/AMC motions to LEGEND ROAD's 17-bone skeleton.

Coordinate convention (LEGEND ROAD):
  +Y = up, -Z = forward, +X = right, meters, height = 1.80m.
  Rest pose: all 17 bones have identity rotation [0, 0, 0, 1] (attention pose).
"""
import numpy as np
from scipy.spatial.transform import Rotation, Slerp

import asf_amc
import skeleton as skel17


def _norm(v: np.ndarray, eps: float = 1e-9) -> np.ndarray:
    n = np.linalg.norm(v, axis=-1, keepdims=True)
    return v / np.maximum(n, eps)


def _frame_from_y_x(y_dir: np.ndarray, x_hint: np.ndarray) -> np.ndarray:
    """Build (..., 3, 3) orthonormal matrix [ex, ey, ez] from +Y and +X hint."""
    ey = _norm(y_dir)
    ez = _norm(np.cross(x_hint, ey))
    ex = np.cross(ey, ez)
    return np.stack([ex, ey, ez], axis=-1)


def _frame_from_neg_y_x(neg_y_dir: np.ndarray, x_hint: np.ndarray) -> np.ndarray:
    """Build (..., 3, 3) orthonormal matrix [ex, ey, ez] from -Y and +X hint."""
    return _frame_from_y_x(-neg_y_dir, x_hint)


def _frame_from_neg_z_x(neg_z_dir: np.ndarray, x_hint: np.ndarray) -> np.ndarray:
    """Build (..., 3, 3) orthonormal matrix [ex, ey, ez] from -Z and +X hint."""
    ez = _norm(-neg_z_dir)
    ey = _norm(np.cross(ez, x_hint))
    ex = np.cross(ey, ez)
    return np.stack([ex, ey, ez], axis=-1)


def _rot_y(angle_rad: float) -> np.ndarray:
    c, s = np.cos(angle_rad), np.sin(angle_rad)
    return np.array([[c, 0.0, s], [0.0, 1.0, 0.0], [-s, 0.0, c]], dtype=np.float64)


def _rot_x(angle_rad: float) -> np.ndarray:
    c, s = np.cos(angle_rad), np.sin(angle_rad)
    return np.array([[1.0, 0.0, 0.0], [0.0, c, -s], [0.0, s, c]], dtype=np.float64)


def compute_subject_scale(cmu_skel: dict, target_rest_world: dict) -> float:
    """Scale CMU subject leg length to match LEGEND ROAD's player.glb."""
    _, ep_rest, _ = asf_amc.compute_rest_pose(cmu_skel)
    # Use hip-to-ankle vertical span in rest pose (plus ankle height ~0.08m)
    l_leg = (cmu_skel["bones"]["lfemur"].length + cmu_skel["bones"]["ltibia"].length)
    r_leg = (cmu_skel["bones"]["rfemur"].length + cmu_skel["bones"]["rtibia"].length)
    src_leg = 0.5 * (l_leg + r_leg)
    tgt_leg = (
        np.linalg.norm(target_rest_world["shinL"] - target_rest_world["legL"])
        + np.linalg.norm(target_rest_world["footL"] - target_rest_world["shinL"])
    )
    return float(tgt_leg / src_leg)


def _foot_rest_pitch_offset(cmu_skel: dict, side: str) -> float:
    """Compute downward pitch angle (rad) of CMU foot bone in bind pose.

    In CMU ASF rest pose, `lfoot` points along +Z and slightly -Y.
    We want flat-standing CMU foot to correspond to identity rotation in LEGEND ROAD.
    """
    b = cmu_skel["bones"][side + "foot"]
    # After 180 deg Y rotation, forward is -Z_game = +Z_cmu, up is +Y.
    # Pitch of foot vector relative to horizontal (+Z_cmu):
    # positive pitch around +X_game lifts -Z_game toward +Y_game.
    # In rest pose, d = (dx, dy, dz) with dz > 0, dy < 0 -> pitched down by atan2(dy, dz) < 0.
    return float(np.arctan2(b.direction[1], max(1e-6, b.direction[2])))


def retarget_segment(
    asf_path: str,
    amc_path: str,
    src_fps: float = 120.0,
    target_fps: float = 30.0,
    start_frame: int = 0,
    end_frame: int = None,
    align_mode: str = "velocity",
    align_range: tuple = None,
    yaw_offset_deg: float = 0.0,
    loop: bool = False,
    contact_y_thresh: float = 0.045,
    contact_v_thresh: float = 0.70,
    lock_feet: bool = True,
    smooth_sigma: float = 0.0,
    glb_path: str = None,
):
    """Retarget a CMU ASF/AMC slice to LEGEND ROAD 17-bone format.

    Returns dict with:
      root: (F, 3) float64
      rot: dict[bone -> (F, 4)] xyzw float64
      contact: {'L': list[int], 'R': list[int]}
      scale: float
      src_frames: (start_frame, end_frame)
    """
    offsets, rest_world = skel17.load_glb_skeleton(glb_path)
    cmu_skel = asf_amc.parse_asf(asf_path)
    frames_all = asf_amc.parse_amc(amc_path, cmu_skel)
    if end_frame is None or end_frame > len(frames_all):
        end_frame = len(frames_all)

    # Include a small pad around segment for clean resampling/velocities
    sp_all, ep_all, wr_all = asf_amc.compute_fk(cmu_skel, frames_all)

    scale = compute_subject_scale(cmu_skel, rest_world)

    # Slice [start_frame : end_frame]
    # For loop=True, we resample across [start_frame, end_frame) into exact integer frames
    dur_sec = (end_frame - start_frame) / src_fps
    if loop:
        n_out = max(4, int(round(dur_sec * target_fps)))
        # Sample times strictly in [start_frame, end_frame) so frame n_out wraps to frame 0
        sample_idx = start_frame + np.arange(n_out) * (end_frame - start_frame) / n_out
    else:
        n_out = max(2, int(round(dur_sec * target_fps)) + 1)
        sample_idx = np.linspace(start_frame, end_frame - 1, n_out)

    # Determine alignment yaw in CMU world so primary forward direction maps to -Z_game
    rp_seg = sp_all["root"][start_frame:end_frame]
    if align_mode == "velocity":
        if align_range is not None:
            a0 = max(start_frame, align_range[0])
            a1 = min(end_frame - 1, align_range[1])
        else:
            a0, a1 = start_frame, end_frame - 1
        disp = sp_all["root"][a1] - sp_all["root"][a0]
        fwd_xz = np.array([disp[0], 0.0, disp[2]], dtype=np.float64)
        if np.linalg.norm(fwd_xz) < 0.05:
            align_mode = "pelvis"
    if align_mode == "pelvis":
        f_ref = start_frame if align_range is None else align_range[0]
        # In CMU, (lfemur - rfemur) x (+Y) = pelvis forward
        lr = sp_all["lfemur"][f_ref] - sp_all["rfemur"][f_ref]
        pf = np.cross(lr, np.array([0.0, 1.0, 0.0]))
        fwd_xz = np.array([pf[0], 0.0, pf[2]], dtype=np.float64)

    # We want R_align @ fwd_xz to align with (0, 0, -1):
    # R_y(theta) @ (x, 0, z) = (x cos t + z sin t, 0, -x sin t + z cos t)
    # Setting cos t = -z/r, sin t = +x/r yields (0, 0, -r) -> theta = atan2(+x, -z)
    theta = np.arctan2(fwd_xz[0], -fwd_xz[2]) + np.deg2rad(yaw_offset_deg)
    R_align = _rot_y(theta)

    # Interpolate CMU positions & rotations at sample_idx
    def interp_pos(arr):
        idx0 = np.floor(sample_idx).astype(int)
        idx1 = np.minimum(idx0 + 1, len(arr) - 1)
        t = (sample_idx - idx0)[:, None]
        p = (1.0 - t) * arr[idx0] + t * arr[idx1]
        return (p @ R_align.T) * scale

    def interp_rot(arr):
        idx0 = np.floor(sample_idx).astype(int)
        idx1 = np.minimum(idx0 + 1, len(arr) - 1)
        t = sample_idx - idx0
        out = np.empty((len(sample_idx), 3, 3), dtype=np.float64)
        for k in range(len(sample_idx)):
            if t[k] < 1e-6 or idx0[k] == idx1[k]:
                out[k] = R_align @ arr[idx0[k]]
            else:
                r0 = R_align @ arr[idx0[k]]
                r1 = R_align @ arr[idx1[k]]
                slerp = Slerp([0.0, 1.0], Rotation.from_matrix(np.stack([r0, r1])))
                out[k] = slerp([t[k]]).as_matrix()[0]
        return out

    P_s = {bn: interp_pos(sp_all[bn]) for bn in sp_all}
    P_e = {bn: interp_pos(ep_all[bn]) for bn in ep_all}
    W_r = {bn: interp_rot(wr_all[bn]) for bn in wr_all}

    bones_cmu = cmu_skel["bones"]

    # Build world rotation matrices R_w[bone] for all 17 target bones
    R_w = {}

    # 1. Torso & Head
    hip_r_vec = _norm(P_s["rfemur"] - P_s["lfemur"])
    sh_r_vec = _norm(P_s["rhumerus"] - P_s["lhumerus"])

    R_w["hips"] = _frame_from_y_x(P_e["lowerback"] - P_s["root"], hip_r_vec)
    R_w["spine"] = _frame_from_y_x(
        P_e["upperback"] - P_s["upperback"],
        _norm(0.5 * hip_r_vec + 0.5 * sh_r_vec),
    )
    R_w["chest"] = _frame_from_y_x(P_e["thorax"] - P_s["thorax"], sh_r_vec)

    # Neck and Head: use CMU's bind-aligned right vector (-X_cmu -> +X_game)
    neck_x = np.einsum("fij,j->fi", W_r["upperneck"], np.array([-1.0, 0.0, 0.0]))
    head_x = np.einsum("fij,j->fi", W_r["head"], np.array([-1.0, 0.0, 0.0]))
    R_w["neck"] = _frame_from_y_x(P_e["upperneck"] - P_s["lowerneck"], neck_x)
    R_w["head"] = _frame_from_y_x(P_e["head"] - P_s["head"], head_x)

    # 2. Legs (use exact CMU 1-DOF knee hinge axis: -C_tibia[:, 0] = +X_game)
    for side, tgt_s in [("l", "L"), ("r", "R")]:
        c_knee_right = -bones_cmu[side + "tibia"].C[:, 0]
        femur_x = np.einsum("fij,j->fi", W_r[side + "femur"], c_knee_right)
        tibia_x = np.einsum("fij,j->fi", W_r[side + "tibia"], c_knee_right)

        R_w["leg" + tgt_s] = _frame_from_neg_y_x(
            P_e[side + "femur"] - P_s[side + "femur"], femur_x
        )
        R_w["shin" + tgt_s] = _frame_from_neg_y_x(
            P_e[side + "tibia"] - P_s[side + "tibia"], tibia_x
        )

        # Foot: direction ankle -> toes_end, corrected by bind-pose foot pitch
        # so flat-standing CMU foot maps to horizontal sole in LEGEND ROAD
        foot_fwd = P_e[side + "foot"] - P_s[side + "foot"]
        foot_x = np.einsum("fij,j->fi", W_r[side + "foot"], c_knee_right)
        R_foot_raw = _frame_from_neg_z_x(foot_fwd, foot_x)
        # In rest pose, CMU foot vector pitches downward by pitch_rest (< 0).
        # Rotating by Rx(-pitch_rest) levels it back to horizontal.
        pitch_rest = _foot_rest_pitch_offset(cmu_skel, side)
        R_cal = _rot_x(-pitch_rest)
        R_w["foot" + tgt_s] = R_foot_raw @ R_cal

    # 3. Arms (use exact CMU 1-DOF elbow hinge axis: +C_radius[:, 0] = +X_game)
    for side, tgt_s in [("l", "L"), ("r", "R")]:
        c_elbow_right = bones_cmu[side + "radius"].C[:, 0]
        hum_x = np.einsum("fij,j->fi", W_r[side + "humerus"], c_elbow_right)
        rad_x = np.einsum("fij,j->fi", W_r[side + "radius"], c_elbow_right)

        R_w["arm" + tgt_s] = _frame_from_neg_y_x(
            P_e[side + "humerus"] - P_s[side + "humerus"], hum_x
        )
        R_w["fore" + tgt_s] = _frame_from_neg_y_x(
            P_e[side + "radius"] - P_s[side + "radius"], rad_x
        )
        # Hand: wrist -> hand/fingers end, with wrist twist from forearm/hand
        hand_end = P_e[side + "fingers"] if (side + "fingers") in P_e else P_e[side + "hand"]
        hand_vec = hand_end - P_s[side + "lwrist" if False else side + "wrist"]
        # Use forearm's +X as stable twist reference (avoids noisy finger markers)
        R_w["hand" + tgt_s] = _frame_from_neg_y_x(hand_vec, R_w["fore" + tgt_s][:, :, 0])

    # Compute local quaternions (parent -> child)
    local_quats = {}
    for bn in skel17.BONES_17:
        p = skel17.PARENTS[bn]
        if p is None:
            R_loc = R_w[bn]
        else:
            R_loc = np.transpose(R_w[p], (0, 2, 1)) @ R_w[bn]
        q = skel17.mat_to_quat_xyzw(R_loc)
        local_quats[bn] = skel17.ensure_quat_continuity(q)

    # Root trajectory: start at x=0, z=0 on frame 0
    root_pos = P_s["root"].copy()
    root_pos[:, 0] -= root_pos[0, 0]
    root_pos[:, 2] -= root_pos[0, 2]

    # Calibrate foot pitch fine-adjustment from actual lowest-height frames in clip
    # (some CMU subjects have slightly different foot marker tilt in AMC vs ASF)
    wp0, wr0 = skel17.fk_17(root_pos, local_quats, offsets)
    for side in ("L", "R"):
        sp = skel17.sole_positions(wp0, wr0, side)  # (F, 3, 3): heel, ball, toe
        # Use bottom 20% lowest ankle frames to measure heel-vs-ball levelness
        ay = wp0["foot" + side][:, 1]
        low = ay <= np.percentile(ay, 25)
        if np.any(low):
            # heel = sp[low, 0], ball = sp[low, 1], dist = 0.176m
            dy = np.median(sp[low, 1, 1] - sp[low, 0, 1])
            dpitch = np.clip(np.arctan2(-dy, 0.176), np.deg2rad(-15), np.deg2rad(15))
            if abs(dpitch) > np.deg2rad(1.0):
                R_fix = _rot_x(dpitch)
                fn = "foot" + side
                Rf = skel17.quat_xyzw_to_mat(local_quats[fn]) @ R_fix
                local_quats[fn] = skel17.ensure_quat_continuity(skel17.mat_to_quat_xyzw(Rf))

    # Optional gentle Gaussian smoothing on bone rotations (in rotation vector space)
    if smooth_sigma > 0:
        from scipy.ndimage import gaussian_filter1d
        mode = "wrap" if loop else "nearest"
        for bn in skel17.BONES_17:
            q = local_quats[bn]
            q_s = gaussian_filter1d(q, sigma=smooth_sigma, axis=0, mode=mode)
            q_s /= np.linalg.norm(q_s, axis=-1, keepdims=True)
            local_quats[bn] = skel17.ensure_quat_continuity(q_s)

    # Step 1: Ground root_y roughly using lowest sole point across the clip
    wp, wr = skel17.fk_17(root_pos, local_quats, offsets)
    sL = skel17.sole_positions(wp, wr, "L")  # (F, 3, 3)
    sR = skel17.sole_positions(wp, wr, "R")
    min_y_both = np.minimum(sL[:, :, 1].min(axis=1), sR[:, :, 1].min(axis=1))
    # Baseline ground offset (5th percentile of lowest foot point -> y = 0)
    floor_y = float(np.percentile(min_y_both, 5))
    root_pos[:, 1] -= floor_y

    # Step 2: Detect foot contact (L and R)
    wp, wr = skel17.fk_17(root_pos, local_quats, offsets)
    sL = skel17.sole_positions(wp, wr, "L")
    sR = skel17.sole_positions(wp, wr, "R")

    contact = {}
    for side, spts in [("L", sL), ("R", sR)]:
        y_min = spts[:, :, 1].min(axis=1)
        ball = spts[:, 1, :]
        # Horizontal velocity of ball of foot
        v_xz = np.zeros(len(ball))
        if len(ball) > 1:
            diffs = np.linalg.norm(np.diff(ball[:, [0, 2]], axis=0), axis=1) * target_fps
            v_xz[:-1] = diffs
            v_xz[-1] = diffs[-1]
            v_xz[1:-1] = 0.5 * (diffs[:-1] + diffs[1:])
        c = ((y_min <= contact_y_thresh) & (v_xz <= contact_v_thresh)).astype(int)
        # Morphological cleanup: remove 1-frame isolated spikes/gaps
        c = _clean_contact(c, loop=loop)
        contact[side] = c

    # Step 3: Exact vertical grounding (flush on y=0 during contact, >=0 always)
    root_pos = _ground_root_y(root_pos, local_quats, offsets, contact, loop=loop)

    # Step 4: Periodic root trajectory first (so foot-locking uses exact periodic root)
    if loop:
        root_pos, local_quats = _make_periodic(root_pos, local_quats, target_fps, contact=None)
        root_pos = _ground_root_y(root_pos, local_quats, offsets, contact, loop=True)

    # Step 5: Foot-slide & penetration elimination via analytical 2-bone IK
    if lock_feet:
        root_pos, local_quats = _lock_stance_feet(
            root_pos, local_quats, offsets, contact, loop=loop
        )

    # Step 6: Final periodic polish on swing/airborne frames, then exact contact-only leg re-lock
    if loop:
        _, local_quats = _make_periodic(root_pos, local_quats, target_fps, contact=contact, rot_only=True)
        if lock_feet:
            root_pos, local_quats = _lock_stance_feet(
                root_pos, local_quats, offsets, contact, loop=True, blend_margin=0
            )

    # Final safety clamp: never penetrate below y = 0.0m
    wp, wr = skel17.fk_17(root_pos, local_quats, offsets)
    sL = skel17.sole_positions(wp, wr, "L")
    sR = skel17.sole_positions(wp, wr, "R")
    min_y = np.minimum(sL[:, :, 1].min(axis=1), sR[:, :, 1].min(axis=1))
    pen = np.minimum(0.0, min_y)
    root_pos[:, 1] -= pen

    # Ensure frame 0 starts at x=0, z=0
    root_pos[:, 0] -= root_pos[0, 0]
    root_pos[:, 2] -= root_pos[0, 2]

    return {
        "root": root_pos,
        "rot": local_quats,
        "contact": {k: [int(x) for x in v] for k, v in contact.items()},
        "scale": scale,
        "src_frames": (int(start_frame), int(end_frame)),
        "fps": target_fps,
        "frames": len(root_pos),
        "loop": loop,
    }


def _clean_contact(c: np.ndarray, loop: bool = False) -> np.ndarray:
    """Remove 1-frame isolated 1s or 0s."""
    out = c.copy()
    n = len(out)
    if n < 3:
        return out
    for _ in range(2):
        nxt = out.copy()
        for i in range(n):
            im = (i - 1) % n if loop else max(0, i - 1)
            ip = (i + 1) % n if loop else min(n - 1, i + 1)
            if out[im] == out[ip] and out[i] != out[im]:
                nxt[i] = out[im]
        out = nxt
    return out


def _ground_root_y(root_pos, local_quats, offsets, contact, loop=False):
    """Adjust root_y smoothly so contacting feet touch y=0 and no foot penetrates ground."""
    F = len(root_pos)
    rp = root_pos.copy()
    wp, wr = skel17.fk_17(rp, local_quats, offsets)
    sL = skel17.sole_positions(wp, wr, "L")[:, :, 1].min(axis=1)
    sR = skel17.sole_positions(wp, wr, "R")[:, :, 1].min(axis=1)

    cL = np.array(contact["L"], dtype=bool)
    cR = np.array(contact["R"], dtype=bool)
    any_c = cL | cR

    # Compute desired delta_y on contacting frames
    dy = np.full(F, np.nan)
    for f in range(F):
        if cL[f] and cR[f]:
            dy[f] = -min(sL[f], sR[f])
        elif cL[f]:
            dy[f] = -sL[f]
        elif cR[f]:
            dy[f] = -sR[f]

    # Interpolate dy smoothly across flight frames
    valid = np.where(~np.isnan(dy))[0]
    if len(valid) > 0:
        if loop:
            # Periodic interpolation
            vx = np.concatenate([valid - F, valid, valid + F])
            vy = np.concatenate([dy[valid], dy[valid], dy[valid]])
            dy = np.interp(np.arange(F), vx, vy)
        else:
            dy = np.interp(np.arange(F), valid, dy[valid])
        rp[:, 1] += dy

    # Never let any foot penetrate below y = 0
    wp2, wr2 = skel17.fk_17(rp, local_quats, offsets)
    min_y = np.minimum(
        skel17.sole_positions(wp2, wr2, "L")[:, :, 1].min(axis=1),
        skel17.sole_positions(wp2, wr2, "R")[:, :, 1].min(axis=1),
    )
    rp[:, 1] -= np.minimum(0.0, min_y)
    return rp


def _make_periodic(root_pos, local_quats, fps, contact=None, rot_only=False):
    """Make bone rotations and root X/Y seamlessly periodic for cyclic loops.

    For an N-frame cyclic clip where frame N wraps back to frame 0:
    distributes the wrap discrepancy smoothly across frames (respecting locked stance legs
    by concentrating leg wrap corrections on swing/airborne frames when contact is given).
    """
    F = len(root_pos)
    rp = root_pos.copy()
    quats = {k: v.copy() for k, v in local_quats.items()}

    if not rot_only:
        for axis in (0, 1):
            v_avg = 0.5 * ((rp[1, axis] - rp[0, axis]) + (rp[-1, axis] - rp[-2, axis]))
            pred_wrap = rp[-1, axis] + v_avg
            gap = rp[0, axis] - pred_wrap
            t = np.arange(F, dtype=np.float64) / F
            rp[:, axis] += gap * t

        dz_total = (rp[-1, 2] - rp[0, 2]) * (F / (F - 1.0))
        t = np.arange(F, dtype=np.float64) / F
        z_lin = rp[0, 2] + dz_total * t
        z_res = rp[:, 2] - z_lin
        v_z = 0.5 * ((z_res[1] - z_res[0]) + (z_res[-1] - z_res[-2]))
        gap_z = z_res[0] - (z_res[-1] + v_z)
        rp[:, 2] = z_lin + z_res + gap_z * t

    # Rotations: distribute wrap discrepancy smoothly across [0, F)
    for bn in skel17.BONES_17:
        q = quats[bn]
        R0 = Rotation.from_quat(q[0])
        R1 = Rotation.from_quat(q[1])
        Rm1 = Rotation.from_quat(q[-1])
        Rm2 = Rotation.from_quat(q[-2])
        w_start = (R0.inv() * R1).as_rotvec()
        w_end = (Rm2.inv() * Rm1).as_rotvec()
        R_pred = Rm1 * Rotation.from_rotvec(0.5 * (w_start + w_end))
        err_rv = (R_pred.inv() * R0).as_rotvec()

        step_w = np.ones(F, dtype=np.float64)
        if contact is not None:
            if bn == "hips":
                c_any = np.maximum(contact["L"], contact["R"])
                for f in range(F):
                    if c_any[f] == 1:
                        step_w[f] = 0.0
            elif bn in ("legL", "shinL", "footL", "legR", "shinR", "footR"):
                side = "L" if bn.endswith("L") else "R"
                c = np.array(contact[side], dtype=int)
                for f in range(F):
                    if c[f] == 1:
                        step_w[f] = 0.0
        if step_w.sum() < 1e-6:
            step_w = np.ones(F, dtype=np.float64)
        u_arr = np.concatenate([[0.0], np.cumsum(step_w)[:-1]]) / step_w.sum()

        new_q = np.empty_like(q)
        for f in range(F):
            Rf = Rotation.from_quat(q[f]) * Rotation.from_rotvec(err_rv * u_arr[f])
            new_q[f] = Rf.as_quat()
        quats[bn] = skel17.ensure_quat_continuity(new_q)

    return rp, quats


def _solve_2bone_leg_ik(
    hip_pos: np.ndarray,
    target_ankle: np.ndarray,
    knee_right_hint: np.ndarray,
    L1: float,
    L2: float,
    parent_world_rot: np.ndarray,
):
    """Analytical 2-bone leg IK in world space -> (R_leg_local, R_shin_local).

    Knee bends backward (+Z in rest pose) around +X (knee_right_hint).
    """
    d_vec = target_ankle - hip_pos
    dist = float(np.linalg.norm(d_vec))
    max_reach = (L1 + L2) * 0.999
    min_reach = abs(L1 - L2) + 0.02
    dist_c = np.clip(dist, min_reach, max_reach)
    u = d_vec / max(dist, 1e-9)

    # Knee hinge axis (+X) orthogonalized to hip->ankle vector u
    x_axis = knee_right_hint - np.dot(knee_right_hint, u) * u
    xn = np.linalg.norm(x_axis)
    if xn < 1e-6:
        x_axis = np.array([1.0, 0.0, 0.0])
    else:
        x_axis = x_axis / xn

    # Knee protrudes FORWARD (-Z in rest pose):
    # At rest u = (0,-1,0), x_axis = (1,0,0):
    # u x x_axis = (0,-1,0) x (1,0,0) = (0,0,+1) (backward!)
    # So x_axis x u = (0,0,-1) (FORWARD = knee direction!).
    knee_fwd = np.cross(x_axis, u)
    knee_fwd /= max(np.linalg.norm(knee_fwd), 1e-9)

    # Law of cosines for angle alpha between u and thigh
    cos_a = np.clip((L1 * L1 + dist_c * dist_c - L2 * L2) / (2.0 * L1 * dist_c), -1.0, 1.0)
    sin_a = np.sqrt(max(0.0, 1.0 - cos_a * cos_a))

    knee_pos = hip_pos + L1 * (cos_a * u + sin_a * knee_fwd)
    actual_ankle = hip_pos + dist_c * u

    thigh_dir = knee_pos - hip_pos
    shin_dir = actual_ankle - knee_pos

    R_leg_w = _frame_from_neg_y_x(thigh_dir, x_axis)
    R_shin_w = _frame_from_neg_y_x(shin_dir, x_axis)

    R_leg_loc = parent_world_rot.T @ R_leg_w
    R_shin_loc = R_leg_w.T @ R_shin_w
    return R_leg_loc, R_shin_loc, R_shin_w


def _find_contact_runs(c: np.ndarray, loop: bool = False):
    """Return list of contiguous contact frame index lists."""
    F = len(c)
    runs = []
    i = 0
    while i < F:
        if c[i] == 1:
            j = i
            while j < F and c[j] == 1:
                j += 1
            runs.append(list(range(i, j)))
            i = j
        else:
            i += 1
    if loop and len(runs) >= 2 and runs[0][0] == 0 and runs[-1][-1] == F - 1:
        # Keep separate for world-position lock (since wrap advances root Z by 1 stride!)
        pass
    return runs


def _lock_stance_feet(root_pos, local_quats, offsets, contact, loop=False, blend_margin=2):
    """Eliminate stance-foot sliding (< 1cm/frame) and penetration (< 1cm) using 2-bone IK.

    For each contiguous contact interval of foot L or R:
    1. Lock the toe (and ball) to a fixed world XZ point on the floor (y=0) during contact,
       flattening the foot sole smoothly onto y=0 so neither heel nor toe slips or penetrates.
    2. Guard hip-to-ankle reach by lowering/nudging root minimally if needed so 2-bone IK
       hits the locked ankle exactly (0.00 mm toe slip).
    3. Blend smoothly over 2 frames before/after each contact run.
    """
    F = len(root_pos)
    rp = root_pos.copy()
    quats = {k: v.copy() for k, v in local_quats.items()}

    # Pre-compute FK
    wp, wr = skel17.fk_17(rp, quats, offsets)

    # First pass: compute locked ankle_targets and foot_rot_targets for both sides
    side_data = {}
    for side in ("L", "R"):
        c = np.array(contact[side], dtype=int)
        runs = _find_contact_runs(c, loop=loop)
        leg_bn = "leg" + side
        shin_bn = "shin" + side
        foot_bn = "foot" + side
        L1 = float(np.linalg.norm(offsets[shin_bn]))
        L2 = float(np.linalg.norm(offsets[foot_bn]))
        spts = skel17.sole_positions(wp, wr, side)

        ankle_targets = {}
        foot_rot_targets = {}
        for run in runs:
            mid = run[len(run) // 2]
            foot_fwd_h = -wr[foot_bn][mid, :, 2].copy()
            foot_fwd_h[1] = 0.0
            if np.linalg.norm(foot_fwd_h) < 1e-4:
                foot_fwd_h = np.array([0.0, 0.0, -1.0])
            foot_fwd_h /= np.linalg.norm(foot_fwd_h)
            foot_right_h = np.cross(foot_fwd_h, np.array([0.0, 1.0, 0.0]))
            foot_right_h /= np.linalg.norm(foot_right_h)
            R_flat = np.column_stack([foot_right_h, np.array([0.0, 1.0, 0.0]), -foot_fwd_h])

            # Lock toe at mean XZ of contact run, with flat-sole toe height (0.08 - 0.058 = 0.022m)
            toe_xz = np.mean(spts[run, 2][:, [0, 2]], axis=0)
            toe_anchor = np.array([toe_xz[0], 0.022, toe_xz[1]], dtype=np.float64)
            ankle_pos = toe_anchor - R_flat @ skel17.SOLE_LOCAL[2]
            for f in run:
                ankle_targets[f] = ankle_pos.copy()
                foot_rot_targets[f] = R_flat.copy()

        side_data[side] = {
            "runs": runs,
            "leg_bn": leg_bn,
            "shin_bn": shin_bn,
            "foot_bn": foot_bn,
            "L1": L1,
            "L2": L2,
            "ankle_targets": ankle_targets,
            "foot_rot_targets": foot_rot_targets,
        }

    # Reach guard: ensure every locked ankle is strictly within 99% of leg reach from its hip
    for f in range(F):
        for _ in range(3):
            moved = False
            for side in ("L", "R"):
                sd = side_data[side]
                if f not in sd["ankle_targets"]:
                    continue
                tgt_ank = sd["ankle_targets"][f]
                hip_off = wr["hips"][f] @ offsets[sd["leg_bn"]]
                hip_p = rp[f] + hip_off
                d_vec = tgt_ank - hip_p
                dist = float(np.linalg.norm(d_vec))
                max_r = (sd["L1"] + sd["L2"]) * 0.990
                if dist > max_r:
                    # Prefer lowering root_y when horizontal span fits within leg reach
                    horiz = float(np.hypot(d_vec[0], d_vec[2]))
                    if horiz < max_r * 0.97:
                        need_dy = np.sqrt(max(0.0, max_r * max_r - horiz * horiz))
                        new_hip_y = tgt_ank[1] + need_dy
                        if new_hip_y < hip_p[1]:
                            rp[f, 1] -= (hip_p[1] - new_hip_y) + 0.002
                            moved = True
                    else:
                        rp[f] += (d_vec / max(dist, 1e-9)) * (dist - max_r + 0.002)
                        moved = True
            if not moved:
                break

    # Recompute FK with reach-adjusted root_pos
    wp, wr = skel17.fk_17(rp, quats, offsets)

    # Second pass: solve exact 2-bone IK for each side with 2-frame transition blend
    for side in ("L", "R"):
        sd = side_data[side]
        runs = sd["runs"]
        if not runs:
            continue
        ankle_targets = sd["ankle_targets"]
        foot_rot_targets = sd["foot_rot_targets"]
        leg_bn, shin_bn, foot_bn = sd["leg_bn"], sd["shin_bn"], sd["foot_bn"]
        L1, L2 = sd["L1"], sd["L2"]

        blend_w = np.zeros(F, dtype=np.float64)
        for f in ankle_targets:
            blend_w[f] = 1.0

        extra_targets = {}
        if blend_margin > 0:
            for run in runs:
                r0, r1 = run[0], run[-1]
                for d, w in [(1, 0.55), (2, 0.25)][:blend_margin]:
                    f_pre = r0 - d
                    if 0 <= f_pre < F and f_pre not in ankle_targets:
                        blend_w[f_pre] = max(blend_w[f_pre], w)
                        extra_targets[f_pre] = (ankle_targets[r0], foot_rot_targets[r0])
                    f_post = r1 + d
                    if 0 <= f_post < F and f_post not in ankle_targets:
                        blend_w[f_post] = max(blend_w[f_post], w)
                        extra_targets[f_post] = (ankle_targets[r1], foot_rot_targets[r1])

        all_targets = dict(extra_targets)
        for f in ankle_targets:
            all_targets[f] = (ankle_targets[f], foot_rot_targets[f])

        q_leg = quats[leg_bn].copy()
        q_shin = quats[shin_bn].copy()
        q_foot = quats[foot_bn].copy()

        for f, (tgt_ank, tgt_rf) in all_targets.items():
            w = blend_w[f]
            hip_p = wp[leg_bn][f]
            cur_ank = wp[foot_bn][f]
            ank_f = (1.0 - w) * cur_ank + w * tgt_ank
            R_hips_w = wr["hips"][f]
            knee_hint = wr[leg_bn][f, :, 0]

            R_leg_ik, R_shin_ik, R_shin_w = _solve_2bone_leg_ik(
                hip_p, ank_f, knee_hint, L1, L2, R_hips_w
            )
            if w >= 0.999:
                R_foot_w = tgt_rf
            else:
                slerp = Slerp([0.0, 1.0], Rotation.from_matrix(np.stack([wr[foot_bn][f], tgt_rf])))
                R_foot_w = slerp([w]).as_matrix()[0]
            R_foot_ik = R_shin_w.T @ R_foot_w

            q_leg[f] = Rotation.from_matrix(R_leg_ik).as_quat()
            q_shin[f] = Rotation.from_matrix(R_shin_ik).as_quat()
            q_foot[f] = Rotation.from_matrix(R_foot_ik).as_quat()

        quats[leg_bn] = skel17.ensure_quat_continuity(q_leg)
        quats[shin_bn] = skel17.ensure_quat_continuity(q_shin)
        quats[foot_bn] = skel17.ensure_quat_continuity(q_foot)

    return rp, quats
