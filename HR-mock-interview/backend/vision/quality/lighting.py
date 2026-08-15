import cv2


def analyze(frame) -> dict:
    hsv = cv2.cvtColor(frame, cv2.COLOR_BGR2HSV)
    brightness = float(hsv[:, :, 2].mean())
    if brightness < 60:
        condition = "too_dark"
    elif brightness > 200:
        condition = "too_bright"
    else:
        condition = "good"
    return {"brightness": round(brightness, 2), "condition": condition}
