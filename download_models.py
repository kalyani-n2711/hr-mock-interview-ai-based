import os
import sys
import urllib.request
from pathlib import Path

# Paths
BASE_DIR = Path(__file__).resolve().parent
MODELS_DIR = BASE_DIR / "models"
KOKORO_MODEL = MODELS_DIR / "kokoro-v1.0.onnx"
KOKORO_VOICES = MODELS_DIR / "voices-v1.0.bin"
FACE_LANDMARKER = MODELS_DIR / "face_landmarker.task"
POSE_LANDMARKER = MODELS_DIR / "pose_landmarker.task"
HAND_LANDMARKER = MODELS_DIR / "hand_landmarker.task"

# URLs
MODEL_URL = "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.onnx"
VOICES_URL = "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin"
FACE_URL = "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task"
POSE_URL = "https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_full/float16/1/pose_landmarker_full.task"
HAND_URL = "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task"

def download_file(url, dest):
    print(f"Downloading {url} to {dest}...")
    def report(block_num, block_size, total_size):
        read_so_far = block_num * block_size
        if total_size > 0:
            percent = min(100, read_so_far * 100 / total_size)
            print(f"\rProgress: {percent:.1f}% ({read_so_far // (1024*1024)}MB / {total_size // (1024*1024)}MB)", end="")
        else:
            print(f"\rRead {read_so_far} bytes", end="")
        sys.stdout.flush()
    
    urllib.request.urlretrieve(url, dest, reporthook=report)
    print("\nDownload complete.")

def main():
    MODELS_DIR.mkdir(parents=True, exist_ok=True)
    
    # 1. Kokoro TTS
    if not KOKORO_MODEL.exists() or KOKORO_MODEL.stat().st_size < 1000000:
        print("Kokoro ONNX model file missing or invalid.")
        download_file(MODEL_URL, KOKORO_MODEL)
    else:
        print("OK: Kokoro ONNX model file found.")
        
    if not KOKORO_VOICES.exists() or KOKORO_VOICES.stat().st_size < 1000000:
        print("Kokoro voices bin file missing or invalid.")
        download_file(VOICES_URL, KOKORO_VOICES)
    else:
        print("OK: Kokoro voices file found.")

    # 2. MediaPipe Landmarks Tasks
    if not FACE_LANDMARKER.exists() or FACE_LANDMARKER.stat().st_size < 100000:
        print("MediaPipe Face Landmarker model file missing or invalid.")
        download_file(FACE_URL, FACE_LANDMARKER)
    else:
        print("OK: MediaPipe Face Landmarker model file found.")

    if not POSE_LANDMARKER.exists() or POSE_LANDMARKER.stat().st_size < 100000:
        print("MediaPipe Pose Landmarker model file missing or invalid.")
        download_file(POSE_URL, POSE_LANDMARKER)
    else:
        print("OK: MediaPipe Pose Landmarker model file found.")

    if not HAND_LANDMARKER.exists() or HAND_LANDMARKER.stat().st_size < 100000:
        print("MediaPipe Hand Landmarker model file missing or invalid.")
        download_file(HAND_URL, HAND_LANDMARKER)
    else:
        print("OK: MediaPipe Hand Landmarker model file found.")
        
    print("Verifying model usability...")
    try:
        from kokoro_onnx import Kokoro
        k = Kokoro(str(KOKORO_MODEL), str(KOKORO_VOICES))
        print("OK: Kokoro model loaded successfully!")
    except Exception as e:
        print(f"Warning: Model verification failed: {e}")
        print("Please check your package installations or re-run this downloader script.")

if __name__ == "__main__":
    main()
