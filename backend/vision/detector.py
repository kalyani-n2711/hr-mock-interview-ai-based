from pathlib import Path
import mediapipe as mp
from mediapipe.tasks.python import BaseOptions
from mediapipe.tasks.python.vision import (
    FaceLandmarker, FaceLandmarkerOptions,
    PoseLandmarker, PoseLandmarkerOptions,
    HandLandmarker, HandLandmarkerOptions,
    RunningMode,
)

_MODELS = Path(__file__).resolve().parent.parent.parent / "models"


class Detector:
    def __init__(self):
        self.face = FaceLandmarker.create_from_options(
            FaceLandmarkerOptions(
                base_options=BaseOptions(model_asset_path=str(_MODELS / "face_landmarker.task")),
                running_mode=RunningMode.IMAGE,
                num_faces=1,
                output_facial_transformation_matrixes=True,
            )
        )
        self.pose = PoseLandmarker.create_from_options(
            PoseLandmarkerOptions(
                base_options=BaseOptions(model_asset_path=str(_MODELS / "pose_landmarker.task")),
                running_mode=RunningMode.IMAGE,
            )
        )
        self.hands = HandLandmarker.create_from_options(
            HandLandmarkerOptions(
                base_options=BaseOptions(model_asset_path=str(_MODELS / "hand_landmarker.task")),
                running_mode=RunningMode.IMAGE,
                num_hands=2,
            )
        )

    def process(self, rgb_frame):
        mp_image = mp.Image(image_format=mp.ImageFormat.SRGB, data=rgb_frame)
        return {
            "face":  self.face.detect(mp_image),
            "pose":  self.pose.detect(mp_image),
            "hands": self.hands.detect(mp_image),
        }

    def close(self):
        self.face.close()
        self.pose.close()
        self.hands.close()
