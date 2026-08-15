"""
Posture analysis using PoseLandmarker Tasks API results.
MediaPipe Pose landmark indices:
  11 = left shoulder, 12 = right shoulder
  23 = left hip,      24 = right hip
"""

LEFT_SHOULDER  = 11
RIGHT_SHOULDER = 12
LEFT_HIP       = 23
RIGHT_HIP      = 24


def analyze(landmarks) -> dict:
    if landmarks is None:
        return {"posture": "unknown", "score": 0.0, "shoulder_tilt": 0.0}

    ls = landmarks[LEFT_SHOULDER]
    rs = landmarks[RIGHT_SHOULDER]
    lh = landmarks[LEFT_HIP]
    rh = landmarks[RIGHT_HIP]

    shoulder_tilt  = abs(ls.y - rs.y)
    shoulder_mid_y = (ls.y + rs.y) / 2
    hip_mid_y      = (lh.y + rh.y) / 2
    lean           = shoulder_mid_y - hip_mid_y

    if shoulder_tilt < 0.05 and abs(lean) < 0.15:
        posture, score = "upright", 1.0
    elif shoulder_tilt < 0.10:
        posture, score = "slight_lean", 0.7
    else:
        posture, score = "slouching", 0.4

    return {
        "posture": posture,
        "score": round(score, 3),
        "shoulder_tilt": round(float(shoulder_tilt), 4),
    }
