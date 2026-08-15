def get_face_landmarks(results):
    """Return list of NormalizedLandmark or None."""
    if results and results.face_landmarks:
        return results.face_landmarks[0]
    return None


def get_pose_landmarks(results):
    if results and results.pose_landmarks:
        return results.pose_landmarks[0]
    return None


def get_hand_landmarks(results):
    if results and results.hand_landmarks:
        return results.hand_landmarks   # list of landmark lists
    return []
