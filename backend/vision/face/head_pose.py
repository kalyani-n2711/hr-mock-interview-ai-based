import numpy as np
import cv2

# 3-D model points (generic face)
MODEL_POINTS = np.array([
    (0.0,    0.0,    0.0),    # nose tip          - 1
    (0.0,   -330.0, -65.0),   # chin              - 152
    (-225.0, 170.0, -135.0),  # left eye corner   - 33
    (225.0,  170.0, -135.0),  # right eye corner  - 263
    (-150.0,-150.0, -125.0),  # left mouth corner - 61
    (150.0, -150.0, -125.0),  # right mouth corner- 291
], dtype=np.float64)

LM_IDX = [1, 152, 33, 263, 61, 291]


def analyze(landmarks, frame_shape) -> dict:
    if landmarks is None:
        return {"pitch": 0.0, "yaw": 0.0, "roll": 0.0, "stable": False}

    h, w = frame_shape[:2]
    image_points = np.array(
        [(landmarks[i].x * w, landmarks[i].y * h) for i in LM_IDX],
        dtype=np.float64,
    )

    focal = w
    cam_matrix = np.array([
        [focal, 0,     w / 2],
        [0,     focal, h / 2],
        [0,     0,     1    ],
    ], dtype=np.float64)
    dist = np.zeros((4, 1))

    ok, rvec, _ = cv2.solvePnP(MODEL_POINTS, image_points, cam_matrix, dist)
    if not ok:
        return {"pitch": 0.0, "yaw": 0.0, "roll": 0.0, "stable": False}

    rmat, _ = cv2.Rodrigues(rvec)
    angles, *_ = cv2.RQDecomp3x3(rmat)
    pitch, yaw, roll = [round(float(a), 2) for a in angles]

    stable = abs(yaw) < 15 and abs(pitch) < 15
    return {"pitch": pitch, "yaw": yaw, "roll": roll, "stable": stable}
