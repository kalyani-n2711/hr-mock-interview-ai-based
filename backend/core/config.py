from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent.parent  # HR MOCK INTERVIEW/

UPLOAD_DIR = BASE_DIR / "data" / "video"
REPORT_DIR = BASE_DIR / "data" / "reports"
TEMP_DIR   = BASE_DIR / "data" / "temp"

for d in (UPLOAD_DIR, REPORT_DIR, TEMP_DIR):
    d.mkdir(parents=True, exist_ok=True)

ALLOWED_EXTENSIONS = {".mp4", ".avi", ".mov", ".mkv", ".webm"}
MAX_FILE_SIZE_MB   = 500
FRAME_SKIP         = 3
