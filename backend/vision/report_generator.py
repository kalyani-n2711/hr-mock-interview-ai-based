import json
from datetime import datetime
from pathlib import Path

RECOMMENDATIONS = {
    "eye_contact":    (70, "Maintain more eye contact with the camera."),
    "posture":        (70, "Sit upright and avoid slouching."),
    "expression":     (60, "Try to appear more confident and positive."),
    "hand_gesture":   (60, "Use natural hand gestures; avoid excessive movement."),
    "body_stability": (70, "Minimise unnecessary body movement."),
    "video_quality":  (70, "Improve lighting and ensure camera is stable."),
    "head_stability": (70, "Keep your head steady and face the camera."),
}


def generate(scores: dict, timeline: list, events: list, video_path: str, preview_path: str, report_dir: Path) -> dict:
    timestamp  = datetime.now().strftime("%Y%m%d_%H%M%S")
    stem       = Path(video_path).stem
    report_id  = f"{stem}_{timestamp}"

    tips = [
        msg for key, (threshold, msg) in RECOMMENDATIONS.items()
        if scores.get(key, 100) < threshold
    ]

    report = {
        "report_id":       report_id,
        "video":           str(video_path),
        "preview":         str(preview_path),
        "generated_at":    datetime.now().isoformat(),
        "scores":          scores,
        "recommendations": tips or ["Great job! Keep it up."],
        "timeline":        timeline,
        "events":          events,
    }

    (report_dir / f"{report_id}.json").write_text(json.dumps(report, indent=2))
    return report
