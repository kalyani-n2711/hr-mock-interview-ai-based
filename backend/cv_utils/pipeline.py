import cv2
import subprocess
from pathlib import Path

from backend.vision.extractor import VideoExtractor
from backend.vision.detector import Detector
from backend.vision.landmarks import get_face_landmarks, get_pose_landmarks, get_hand_landmarks
from backend.vision.face import visibility, eye_contact, expression, head_pose
from backend.vision.body.posture import analyze as analyze_posture
from backend.vision.body.stability import StabilityTracker
from backend.vision.hands.gestures import analyze as analyze_gesture
from backend.vision.quality import blur, lighting, camera_angle
from backend.vision.overlay import draw_face_mesh, draw_face_bbox, draw_pose, draw_hands, draw_hud
from backend.vision.scorer import compute_scores
from backend.vision.report_generator import generate
from backend.core.config import FRAME_SKIP, REPORT_DIR, TEMP_DIR


def run_pipeline(video_path: str) -> dict:
    extractor = VideoExtractor(video_path)
    detector  = Detector()
    stability = StabilityTracker()

    fps = extractor.fps or 30
    w, h = extractor.resolution

    stem         = Path(video_path).stem
    raw_path     = TEMP_DIR / f"{stem}_raw.avi"
    preview_path = TEMP_DIR / f"{stem}_preview.mp4"

    fourcc = cv2.VideoWriter_fourcc(*"XVID")
    writer = cv2.VideoWriter(str(raw_path), fourcc, fps / FRAME_SKIP, (w, h))

    frame_results, timeline = [], []
    frame_idx = 0

    for frame in extractor.frames():
        frame_idx += 1
        if frame_idx % FRAME_SKIP != 0:
            continue

        timestamp = round(frame_idx / fps, 2)
        rgb       = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
        
        # Downscale for faster MediaPipe processing on CPU (max dimension 480)
        h_orig, w_orig = frame.shape[:2]
        if max(h_orig, w_orig) > 480:
            scale = 480 / max(h_orig, w_orig)
            w_new, h_new = int(w_orig * scale), int(h_orig * scale)
            rgb_small = cv2.resize(rgb, (w_new, h_new))
        else:
            rgb_small = rgb

        results   = detector.process(rgb_small)

        face_lm  = get_face_landmarks(results["face"])
        pose_lm  = get_pose_landmarks(results["pose"])
        hand_lms = get_hand_landmarks(results["hands"])

        face_vis  = visibility.analyze(results["face"], frame.shape)
        eye_res   = eye_contact.analyze(face_lm)
        expr_res  = expression.analyze(face_lm)
        hp_res    = head_pose.analyze(face_lm, frame.shape)
        post_res  = analyze_posture(pose_lm)
        stab_res  = stability.update(pose_lm)
        gest_res  = analyze_gesture(hand_lms)
        blur_res  = blur.analyze(frame)
        light_res = lighting.analyze(frame)
        cam_res   = camera_angle.analyze(face_vis, frame.shape)

        metrics = {
            "face_visibility": face_vis, "eye_contact": eye_res,
            "expression": expr_res,      "head_pose": hp_res,
            "posture": post_res,         "stability": stab_res,
            "gesture": gest_res,         "blur": blur_res,
            "lighting": light_res,       "camera_angle": cam_res,
        }
        frame_results.append(metrics)
        timeline.append({
            "t": timestamp,              "eye": eye_res["direction"],
            "at_camera": eye_res["looking_at_camera"],
            "yaw": hp_res["yaw"],        "pitch": hp_res["pitch"],
            "posture": post_res["posture"], "movement": stab_res["movement"],
            "gesture": gest_res["gesture"], "expression": expr_res["expression"],
            "brightness": light_res["brightness"], "blur_score": blur_res["blur_score"],
        })

        draw_face_bbox(frame, face_vis)
        draw_face_mesh(frame, face_lm)
        draw_pose(frame, pose_lm)
        draw_hands(frame, hand_lms)
        draw_hud(frame, metrics, timestamp)
        writer.write(frame)

    writer.release()
    extractor.release()
    detector.close()

    import shutil
    ffmpeg_cmd = shutil.which("ffmpeg")
    if not ffmpeg_cmd:
        try:
            import imageio_ffmpeg
            ffmpeg_cmd = imageio_ffmpeg.get_ffmpeg_exe()
        except ImportError:
            ffmpeg_cmd = "ffmpeg"

    subprocess.run(
        [ffmpeg_cmd, "-y", "-i", str(raw_path),
         "-vcodec", "libx264", "-preset", "fast", "-crf", "23",
         "-movflags", "+faststart", str(preview_path)],
        stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )
    raw_path.unlink(missing_ok=True)

    scores = compute_scores(frame_results)
    events = _extract_events(timeline)
    return generate(scores, timeline, events, video_path, str(preview_path), REPORT_DIR)


def _extract_events(timeline: list) -> list:
    events, prev_posture = [], timeline[0]["posture"] if timeline else "unknown"
    eye_off_start, hand_burst = None, 0

    for e in timeline:
        t = e["t"]
        if not e["at_camera"]:
            if eye_off_start is None: eye_off_start = t
        else:
            if eye_off_start is not None:
                dur = round(t - eye_off_start, 1)
                if dur >= 1.0:
                    events.append({"type": "eye_off", "start": eye_off_start, "end": t,
                                   "duration": dur, "label": f"Eye contact lost for {dur}s",
                                   "direction": e["eye"]})
                eye_off_start = None

        if e["posture"] != prev_posture:
            events.append({"type": "posture_change", "start": t, "end": t, "duration": 0,
                           "label": f"Posture changed: {prev_posture} → {e['posture']}"})
            prev_posture = e["posture"]

        if e["gesture"] == "excessive":
            hand_burst += 1
            if hand_burst == 3:
                events.append({"type": "hand_burst", "start": t, "end": t, "duration": 0,
                               "label": "Excessive hand movement detected"})
                hand_burst = 0
        else:
            hand_burst = 0

        if e["movement"] > 0.06:
            events.append({"type": "body_movement", "start": t, "end": t, "duration": 0,
                           "label": f"Large body movement (Δ={e['movement']:.3f})"})

    if eye_off_start is not None:
        last_t = timeline[-1]["t"]
        dur = round(last_t - eye_off_start, 1)
        if dur >= 1.0:
            events.append({"type": "eye_off", "start": eye_off_start, "end": last_t,
                           "duration": dur, "label": f"Eye contact lost for {dur}s",
                           "direction": timeline[-1]["eye"]})
    return events
