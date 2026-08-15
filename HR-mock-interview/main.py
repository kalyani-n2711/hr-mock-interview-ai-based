import os
import sys

# Ensure project root is on path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

# Inject ffmpeg from imageio-ffmpeg if available
try:
    import imageio_ffmpeg
    import shutil
    ffmpeg_exe = imageio_ffmpeg.get_ffmpeg_exe()
    ffmpeg_dir = os.path.dirname(ffmpeg_exe)
    target_name = "ffmpeg.exe" if sys.platform.startswith("win") else "ffmpeg"
    target_path = os.path.join(ffmpeg_dir, target_name)
    if not os.path.exists(target_path):
        try:
            shutil.copy2(ffmpeg_exe, target_path)
        except Exception:
            pass
    os.environ["PATH"] += os.pathsep + ffmpeg_dir
except Exception:
    pass

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse

from backend.routers.audio import router as audio_router
from backend.routers.video import router as video_router
from backend.routers.interview import router as interview_router
from backend.routers.tts import router as tts_router

app = FastAPI(title="MockMate AI", version="2.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(audio_router)
app.include_router(video_router)
app.include_router(interview_router)
app.include_router(tts_router)

# Serve React production build
_build = os.path.join(os.path.dirname(__file__), "frontend", "build")
if os.path.isdir(_build):
    app.mount("/static", StaticFiles(directory=os.path.join(_build, "static")), name="static")

    @app.get("/", include_in_schema=False)
    @app.get("/{full_path:path}", include_in_schema=False)
    async def serve_react(full_path: str = ""):
        return FileResponse(os.path.join(_build, "index.html"))
