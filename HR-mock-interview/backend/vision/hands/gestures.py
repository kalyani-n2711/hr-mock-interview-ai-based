"""
Gesture analysis: counts hand detections and classifies gesture level.
"""


def analyze(hand_landmarks_list) -> dict:
    hand_count = len(hand_landmarks_list)
    if hand_count == 0:
        return {"hands_visible": False, "hand_count": 0, "gesture": "none"}

    gesture = "natural" if hand_count == 1 else "excessive"
    return {"hands_visible": True, "hand_count": hand_count, "gesture": gesture}
