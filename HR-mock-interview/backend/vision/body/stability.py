import numpy as np

TRACKED = [11, 12, 23, 24]  # shoulders + hips


def _keypoints(landmarks):
    return np.array([[landmarks[i].x, landmarks[i].y] for i in TRACKED])


class StabilityTracker:
    def __init__(self, threshold=0.03):
        self.threshold = threshold
        self._prev = None

    def update(self, landmarks) -> dict:
        if landmarks is None:
            self._prev = None
            return {"stable": True, "movement": 0.0}

        curr = _keypoints(landmarks)
        if self._prev is None:
            self._prev = curr
            return {"stable": True, "movement": 0.0}

        movement = float(np.mean(np.linalg.norm(curr - self._prev, axis=1)))
        self._prev = curr
        return {"stable": movement < self.threshold, "movement": round(movement, 4)}
