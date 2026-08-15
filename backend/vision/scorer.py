from backend.core.settings import SCORE_WEIGHTS


def compute_scores(frame_results: list[dict]) -> dict:
    """Aggregate per-frame metrics into overall scores (0-100)."""
    n = len(frame_results)
    if n == 0:
        return {}

    eye_contact_frames   = sum(1 for f in frame_results if f.get("eye_contact", {}).get("looking_at_camera"))
    stable_head_frames   = sum(1 for f in frame_results if f.get("head_pose", {}).get("stable"))
    stable_body_frames   = sum(1 for f in frame_results if f.get("stability", {}).get("stable"))
    upright_frames       = sum(1 for f in frame_results if f.get("posture", {}).get("posture") == "upright")
    natural_gesture_frames = sum(
        1 for f in frame_results
        if f.get("gesture", {}).get("gesture") in ("natural", "none")
    )
    good_quality_frames  = sum(
        1 for f in frame_results
        if not f.get("blur", {}).get("blurry")
        and f.get("lighting", {}).get("condition") == "good"
    )

    expressions = [f.get("expression", {}).get("expression", "neutral") for f in frame_results]
    positive = sum(1 for e in expressions if e in ("happy", "neutral", "smile"))

    scores = {
        "eye_contact":    round(eye_contact_frames / n * 100, 1),
        "head_stability": round(stable_head_frames / n * 100, 1),
        "posture":        round(upright_frames / n * 100, 1),
        "expression":     round(positive / n * 100, 1),
        "hand_gesture":   round(natural_gesture_frames / n * 100, 1),
        "body_stability": round(stable_body_frames / n * 100, 1),
        "video_quality":  round(good_quality_frames / n * 100, 1),
    }

    overall = sum(
        scores[k] * SCORE_WEIGHTS[k]
        for k in SCORE_WEIGHTS
    )
    scores["overall"] = round(overall, 1)
    return scores
