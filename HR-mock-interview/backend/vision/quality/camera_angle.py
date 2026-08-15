def analyze(face_result, frame_shape) -> dict:
    if not face_result or not face_result.get("visible"):
        return {"angle": "unknown", "score": 0.0}

    bbox = face_result["bbox"]
    h = frame_shape[0]
    face_centre_y = bbox["y"] + bbox["h"] / 2
    ratio = face_centre_y / h

    if ratio < 0.35:
        angle, score = "too_high", 0.5
    elif ratio > 0.65:
        angle, score = "too_low", 0.5
    else:
        angle, score = "good", 1.0

    return {"angle": angle, "score": round(score, 3)}
