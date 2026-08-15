def analyze(face_results, frame_shape) -> dict:
    if not face_results or not face_results.face_landmarks:
        return {"visible": False, "confidence": 0.0, "bbox": None}

    lm = face_results.face_landmarks[0]
    xs = [p.x for p in lm]
    ys = [p.y for p in lm]
    h, w = frame_shape[:2]
    bbox = {
        "x": int(min(xs) * w),
        "y": int(min(ys) * h),
        "w": int((max(xs) - min(xs)) * w),
        "h": int((max(ys) - min(ys)) * h),
    }
    return {"visible": True, "confidence": 1.0, "bbox": bbox}
