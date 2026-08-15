import uuid
import json
import shutil
from pathlib import Path
from fastapi import APIRouter, UploadFile, File, HTTPException, BackgroundTasks, Request
from fastapi.responses import FileResponse, StreamingResponse

from backend.core.config import UPLOAD_DIR, REPORT_DIR, TEMP_DIR, ALLOWED_EXTENSIONS, MAX_FILE_SIZE_MB

router = APIRouter()
_jobs: dict[str, dict] = {}


@router.post("/api/video/upload")
async def upload_video(file: UploadFile = File(...)):
    ext = Path(file.filename).suffix.lower()
    if ext not in ALLOWED_EXTENSIONS:
        raise HTTPException(400, f"Unsupported format. Allowed: {ALLOWED_EXTENSIONS}")
    dest = UPLOAD_DIR / f"{uuid.uuid4().hex}{ext}"
    with dest.open("wb") as f:
        shutil.copyfileobj(file.file, f)
    if dest.stat().st_size / (1024 ** 2) > MAX_FILE_SIZE_MB:
        dest.unlink()
        raise HTTPException(413, "File too large.")
    return {"file_id": dest.stem, "filename": dest.name}


def _run(file_id: str, video_path: str):
    try:
        _jobs[file_id] = {"status": "processing"}
        from backend.cv_utils.pipeline import run_pipeline
        _jobs[file_id] = {"status": "done", "report": run_pipeline(video_path)}
    except Exception as e:
        import traceback; traceback.print_exc()
        _jobs[file_id] = {"status": "error", "detail": str(e)}


@router.post("/api/video/analyze")
async def analyze_video(body: dict, bg: BackgroundTasks):
    file_id = body.get("file_id")
    if not file_id:
        raise HTTPException(400, "file_id required.")
    matches = list(UPLOAD_DIR.glob(f"{file_id}.*"))
    if not matches:
        raise HTTPException(404, "File not found.")
    bg.add_task(_run, file_id, str(matches[0]))
    _jobs[file_id] = {"status": "queued"}
    return {"file_id": file_id, "status": "queued"}


@router.get("/api/video/status/{file_id}")
async def video_status(file_id: str):
    job = _jobs.get(file_id)
    if not job:
        raise HTTPException(404, "Job not found.")
    return job


@router.get("/api/video/preview/{report_id}")
async def get_preview(report_id: str, request: Request):
    path = REPORT_DIR / f"{report_id}.json"
    if not path.exists():
        raise HTTPException(404, "Report not found.")
    p = Path(json.loads(path.read_text()).get("preview", ""))
    if not p.exists():
        raise HTTPException(404, "Preview video not found.")

    file_size    = p.stat().st_size
    range_header = request.headers.get("range")
    if range_header:
        start, end = range_header.replace("bytes=", "").split("-")
        start = int(start)
        end   = int(end) if end else file_size - 1
        chunk = end - start + 1

        def _iter():
            with open(p, "rb") as f:
                f.seek(start)
                rem = chunk
                while rem > 0:
                    data = f.read(min(65536, rem))
                    if not data: break
                    rem -= len(data)
                    yield data

        return StreamingResponse(_iter(), status_code=206, media_type="video/mp4",
            headers={"Content-Range": f"bytes {start}-{end}/{file_size}",
                     "Accept-Ranges": "bytes", "Content-Length": str(chunk)})

    return FileResponse(str(p), media_type="video/mp4", headers={"Accept-Ranges": "bytes"})
