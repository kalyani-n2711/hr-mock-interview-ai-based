"""
Eye contact estimation using MediaPipe Face Mesh iris landmarks.
Landmark indices:
  Left iris centre  : 468
  Right iris centre : 473
  Left eye corners  : 33 (outer), 133 (inner)
  Right eye corners : 362 (inner), 263 (outer)
"""

LEFT_IRIS   = 468
RIGHT_IRIS  = 473
LEFT_OUTER  = 33
LEFT_INNER  = 133
RIGHT_INNER = 362
RIGHT_OUTER = 263


def _iris_ratio(iris, inner, outer):
    """Horizontal position of iris within eye (0=left, 1=right)."""
    eye_width = abs(outer.x - inner.x)
    if eye_width < 1e-6:
        return 0.5
    return (iris.x - inner.x) / eye_width


def analyze(landmarks) -> dict:
    if landmarks is None:
        return {"looking_at_camera": False, "direction": "unknown", "score": 0.0}

    lm = landmarks
    left_ratio  = _iris_ratio(lm[LEFT_IRIS],  lm[LEFT_OUTER],  lm[LEFT_INNER])
    right_ratio = _iris_ratio(lm[RIGHT_IRIS], lm[RIGHT_INNER], lm[RIGHT_OUTER])
    avg = (left_ratio + right_ratio) / 2.0

    if avg < 0.35:
        direction = "looking_left"
    elif avg > 0.65:
        direction = "looking_right"
    else:
        # vertical check via y offset of iris vs eye centre
        eye_y = (lm[LEFT_IRIS].y + lm[RIGHT_IRIS].y) / 2
        nose_y = lm[1].y
        if eye_y < nose_y - 0.05:
            direction = "looking_up"
        elif eye_y > nose_y + 0.05:
            direction = "looking_down"
        else:
            direction = "looking_at_camera"

    at_camera = direction == "looking_at_camera"
    score = round(1.0 - abs(avg - 0.5) * 2, 3) if at_camera else 0.0
    return {"looking_at_camera": at_camera, "direction": direction, "score": score}
