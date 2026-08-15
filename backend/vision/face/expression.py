"""
Rule-based expression estimation from face mesh landmarks.
"""

# Mouth openness: upper lip (13) to lower lip (14)
# Smile: mouth corners (61, 291) vs centre (0)
# Eyebrow raise: eyebrow (70) vs eye (159) distance


def _dist(a, b):
    return ((a.x - b.x) ** 2 + (a.y - b.y) ** 2) ** 0.5


def analyze(landmarks) -> dict:
    if landmarks is None:
        return {"expression": "unknown", "confidence": 0.0}

    lm = landmarks
    mouth_open = _dist(lm[13], lm[14])
    smile_l    = lm[61].y - lm[0].y
    smile_r    = lm[291].y - lm[0].y
    brow_raise = _dist(lm[70], lm[159])

    if mouth_open > 0.06:
        expr, conf = "surprise", min(mouth_open / 0.12, 1.0)
    elif smile_l < -0.01 and smile_r < -0.01:
        expr, conf = "happy", 0.75
    elif brow_raise < 0.025:
        expr, conf = "nervous", 0.6
    else:
        expr, conf = "neutral", 0.8

    return {"expression": expr, "confidence": round(float(conf), 3)}
