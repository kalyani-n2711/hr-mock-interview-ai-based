import cv2
import numpy as np

# Face mesh contour indices (subset for clean overlay)
FACE_OVAL = [10,338,297,332,284,251,389,356,454,323,361,288,397,365,379,378,400,377,152,148,176,149,150,136,172,58,132,93,234,127,162,21,54,103,67,109]
LEFT_EYE  = [33,7,163,144,145,153,154,155,133,173,157,158,159,160,161,246]
RIGHT_EYE = [362,382,381,380,374,373,390,249,263,466,388,387,386,385,384,398]
LIPS      = [61,185,40,39,37,0,267,269,270,409,291,375,321,405,314,17,84,181,91,146]

POSE_CONNECTIONS = [
    (11,12),(11,13),(13,15),(12,14),(14,16),  # arms
    (11,23),(12,24),(23,24),                   # torso
    (23,25),(25,27),(24,26),(26,28),           # legs
]


def _lm_px(lm, w, h):
    return int(lm.x * w), int(lm.y * h)


def draw_face_mesh(frame, face_landmarks):
    if face_landmarks is None:
        return
    h, w = frame.shape[:2]
    lm = face_landmarks

    for group, color in [(FACE_OVAL, (0,255,180)), (LEFT_EYE, (0,200,255)), (RIGHT_EYE, (0,200,255)), (LIPS, (255,100,100))]:
        pts = [_lm_px(lm[i], w, h) for i in group]
        for j in range(len(pts)):
            cv2.line(frame, pts[j], pts[(j+1) % len(pts)], color, 1, cv2.LINE_AA)


def draw_face_bbox(frame, face_vis):
    if not face_vis.get("visible"):
        return
    b = face_vis["bbox"]
    cv2.rectangle(frame, (b["x"], b["y"]), (b["x"]+b["w"], b["y"]+b["h"]), (0, 255, 0), 2)


def draw_pose(frame, pose_landmarks):
    if pose_landmarks is None:
        return
    h, w = frame.shape[:2]
    for a, b in POSE_CONNECTIONS:
        pa = _lm_px(pose_landmarks[a], w, h)
        pb = _lm_px(pose_landmarks[b], w, h)
        cv2.line(frame, pa, pb, (255, 165, 0), 2, cv2.LINE_AA)
    for i in set(sum([list(c) for c in POSE_CONNECTIONS], [])):
        cv2.circle(frame, _lm_px(pose_landmarks[i], w, h), 4, (255, 255, 0), -1)


def draw_hands(frame, hand_landmarks_list):
    if not hand_landmarks_list:
        return
    h, w = frame.shape[:2]
    HAND_CONNECTIONS = [(0,1),(1,2),(2,3),(3,4),(0,5),(5,6),(6,7),(7,8),
                        (0,9),(9,10),(10,11),(11,12),(0,13),(13,14),(14,15),(15,16),
                        (0,17),(17,18),(18,19),(19,20),(5,9),(9,13),(13,17)]
    for hand in hand_landmarks_list:
        for a, b in HAND_CONNECTIONS:
            pa = _lm_px(hand[a], w, h)
            pb = _lm_px(hand[b], w, h)
            cv2.line(frame, pa, pb, (200, 100, 255), 1, cv2.LINE_AA)
        for lm in hand:
            cv2.circle(frame, _lm_px(lm, w, h), 3, (255, 50, 255), -1)


def draw_hud(frame, metrics: dict, timestamp: float):
    h, w = frame.shape[:2]
    eye   = metrics.get("eye_contact", {})
    hp    = metrics.get("head_pose", {})
    post  = metrics.get("posture", {})
    gest  = metrics.get("gesture", {})

    direction = eye.get("direction", "unknown")
    at_cam    = eye.get("looking_at_camera", False)
    eye_color = (0, 255, 0) if at_cam else (0, 60, 255)

    lines = [
        (f"t={timestamp:.1f}s",          (200, 200, 200)),
        (f"Eye: {direction}",             eye_color),
        (f"Yaw:{hp.get('yaw',0):+.1f} Pitch:{hp.get('pitch',0):+.1f}", (200,200,200)),
        (f"Posture: {post.get('posture','?')}",  (0,200,255)),
        (f"Hands: {gest.get('gesture','none')}", (200,200,200)),
    ]

    overlay = frame.copy()
    cv2.rectangle(overlay, (8, 8), (280, 18 + len(lines)*22), (0,0,0), -1)
    cv2.addWeighted(overlay, 0.5, frame, 0.5, 0, frame)

    for i, (text, color) in enumerate(lines):
        cv2.putText(frame, text, (12, 26 + i*22), cv2.FONT_HERSHEY_SIMPLEX, 0.55, color, 1, cv2.LINE_AA)
