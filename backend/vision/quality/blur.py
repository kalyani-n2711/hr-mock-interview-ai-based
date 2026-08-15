import cv2


def analyze(frame) -> dict:
    gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
    score = float(cv2.Laplacian(gray, cv2.CV_64F).var())
    blurry = score < 100.0
    return {"blur_score": round(score, 2), "blurry": blurry}
