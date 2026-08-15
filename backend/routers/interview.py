"""
Mock Interview Session Router
POST /api/interview/start            → create session
POST /api/interview/submit           → submit video answer (background job)
GET  /api/interview/status/{job_id}  → poll job
GET  /api/interview/session/{id}     → full session + summary
GET  /api/interview/history          → list all past sessions
GET  /api/interview/history/{id}     → load a specific past session
POST /api/interview/generate         → LLM-generate custom questions
GET  /api/interview/questions        → built-in question bank
"""
import uuid
import json
import shutil
from datetime import datetime
from pathlib import Path
from fastapi import APIRouter, UploadFile, File, Form, BackgroundTasks, HTTPException
from pydantic import BaseModel

from backend.core.config import UPLOAD_DIR, ALLOWED_EXTENSIONS, MAX_FILE_SIZE_MB, BASE_DIR

router = APIRouter(prefix="/api/interview")

HISTORY_DIR = BASE_DIR / "data" / "sessions"
HISTORY_DIR.mkdir(parents=True, exist_ok=True)

_sessions: dict[str, dict] = {}
_jobs:     dict[str, dict] = {}

QUESTION_BANK = {
    "HR": [
        "Tell me about yourself.",
        "What are your strengths and weaknesses?",
        "Why should we hire you?",
        "Where do you see yourself in 5 years?",
        "Tell me about a time you failed.",
        "How do you handle pressure?",
        "Why do you want this role?",
        "Describe a team project you worked on.",
    ],
    "Behavioral": [
        "Tell me about a time you solved a difficult problem. Use STAR format.",
        "Tell me about a conflict in a team. Use STAR format.",
        "Tell me about a time you showed leadership. Use STAR format.",
        "Tell me about a time you learned something quickly. Use STAR format.",
        "Describe a situation where you had to meet a tight deadline. Use STAR format.",
    ],
    "Technical": [
        "Explain your most significant project.",
        "Explain machine learning to a non-technical person.",
        "What is a database index and why is it useful?",
        "Explain the difference between supervised and unsupervised learning.",
        "Walk me through how you would debug a production issue.",
    ],
    "HR Freshers": [
        "Tell me about yourself.",
        "Walk me through your resume.",
        "Why do you want to work for our company?",
        "Why should we hire you?",
        "What are your strengths?",
        "What are your weaknesses?",
        "Where do you see yourself in 5 years?",
        "Why did you choose your degree?",
        "Tell me about a challenging situation and how you handled it.",
        "Describe a time you worked in a team.",
        "Have you ever had a conflict with a teammate?",
        "How do you handle pressure and deadlines?",
        "What motivates you?",
        "What are your career goals?",
        "What do you know about our company?",
        "Are you willing to relocate?",
        "How do you prioritize your work?",
        "Tell me about a failure and what you learned.",
        "Describe a leadership experience.",
        "What are your hobbies and interests?",
        "How do you handle criticism?",
        "What is your biggest achievement so far?",
        "Do you have any internship or project experience?",
        "Do you have any questions for us?",
        "Why are you looking for this opportunity?"
    ]
}


@router.get("/questions")
async def get_questions():
    return QUESTION_BANK


class StartRequest(BaseModel):
    category: str = "HR"
    count: int = 5
    custom_questions: list[str] = []
    llm_config: dict | None = None


@router.post("/start")
async def start_session(body: StartRequest):
    if body.custom_questions:
        questions = body.custom_questions[:10]
    else:
        bank = QUESTION_BANK.get(body.category, QUESTION_BANK["HR"])
        questions = bank[:min(body.count, 25)]

    session_id = uuid.uuid4().hex
    _sessions[session_id] = {
        "session_id":  session_id,
        "category":    body.category,
        "questions":   questions,
        "answers":     {},
        "job_ids":     {},
        "status":      "active",
        "llm_config":  body.llm_config,
        "started_at":  datetime.now().isoformat(),
    }
    return {"session_id": session_id, "questions": questions}


def _run_analysis(job_id: str, video_path: str, question: str, llm_config: dict | None):
    try:
        _jobs[job_id] = {"status": "processing"}
        from backend.cv_utils.combined_analyzer import analyze_combined
        result = analyze_combined(video_path, question, llm_config=llm_config)
        _jobs[job_id] = {"status": "done", "result": result}
    except Exception as e:
        import traceback; traceback.print_exc()
        _jobs[job_id] = {"status": "error", "detail": str(e)}


@router.post("/submit")
async def submit_answer(
    bg: BackgroundTasks,
    file: UploadFile = File(...),
    session_id: str  = Form(...),
    q_index: int     = Form(...),
):
    session = _sessions.get(session_id)
    if not session:
        raise HTTPException(404, "Session not found.")

    ext = Path(file.filename).suffix.lower() or ".webm"
    if ext not in ALLOWED_EXTENSIONS:
        raise HTTPException(400, f"Unsupported format: {ext}")

    dest = UPLOAD_DIR / f"{uuid.uuid4().hex}{ext}"
    with dest.open("wb") as f:
        shutil.copyfileobj(file.file, f)

    if dest.stat().st_size / (1024 ** 2) > MAX_FILE_SIZE_MB:
        dest.unlink()
        raise HTTPException(413, "File too large.")

    question   = session["questions"][q_index]
    llm_config = session.get("llm_config")
    job_id     = uuid.uuid4().hex
    session["job_ids"][q_index] = job_id
    _jobs[job_id] = {"status": "queued"}

    bg.add_task(_run_analysis, job_id, str(dest), question, llm_config)
    return {"job_id": job_id, "q_index": q_index}


@router.get("/status/{job_id}")
async def job_status(job_id: str):
    job = _jobs.get(job_id)
    if not job:
        raise HTTPException(404, "Job not found.")

    if job["status"] == "done":
        result = job["result"]
        for sess in _sessions.values():
            for qi, jid in sess["job_ids"].items():
                if jid == job_id:
                    sess["answers"][qi] = result
                    break

    return job


def _build_summary(session: dict) -> dict | None:
    answers = session["answers"]
    if not answers:
        return None
    scores   = [v["combined_score"] for v in answers.values()]
    v_scores = [v["video_score"]    for v in answers.values()]
    a_scores = [v["audio_score"]    for v in answers.values()]
    return {
        "overall_avg":      round(sum(scores)   / len(scores)),
        "video_avg":        round(sum(v_scores) / len(v_scores)),
        "audio_avg":        round(sum(a_scores) / len(a_scores)),
        "questions_done":   len(answers),
        "questions_total":  len(session["questions"]),
        "per_question": [
            {
                "index":          qi,
                "question":       session["questions"][qi],
                "combined_score": answers[qi]["combined_score"],
                "video_score":    answers[qi]["video_score"],
                "audio_score":    answers[qi]["audio_score"],
            }
            for qi in sorted(answers.keys())
        ],
    }


@router.get("/session/{session_id}")
async def get_session(session_id: str):
    session = _sessions.get(session_id)
    if not session:
        # Try loading from disk
        path = HISTORY_DIR / f"{session_id}.json"
        if path.exists():
            session = json.loads(path.read_text())
        else:
            raise HTTPException(404, "Session not found.")

    summary = _build_summary(session)

    # Persist to disk when session has at least one answer
    if summary and summary["questions_done"] > 0:
        session_data = {**session, "summary": summary, "completed_at": datetime.now().isoformat()}
        (HISTORY_DIR / f"{session_id}.json").write_text(json.dumps(session_data, indent=2))

    return {**session, "summary": summary}


@router.post("/finish/{session_id}")
async def finish_session(session_id: str):
    """Explicitly save and close a session."""
    session = _sessions.get(session_id)
    if not session:
        raise HTTPException(404, "Session not found.")
    summary = _build_summary(session)
    session_data = {**session, "summary": summary, "completed_at": datetime.now().isoformat(), "status": "completed"}
    (HISTORY_DIR / f"{session_id}.json").write_text(json.dumps(session_data, indent=2))
    session["status"] = "completed"
    return {"saved": True, "summary": summary}


@router.get("/history")
async def list_history():
    """Return metadata for all saved sessions, newest first."""
    sessions = []
    for f in sorted(HISTORY_DIR.glob("*.json"), key=lambda x: x.stat().st_mtime, reverse=True):
        try:
            data = json.loads(f.read_text())
            sessions.append({
                "session_id":   data.get("session_id", f.stem),
                "category":     data.get("category", "—"),
                "started_at":   data.get("started_at", ""),
                "completed_at": data.get("completed_at", ""),
                "status":       data.get("status", "completed"),
                "summary":      data.get("summary"),
            })
        except Exception:
            continue
    return sessions


@router.get("/history/{session_id}")
async def get_history_session(session_id: str):
    path = HISTORY_DIR / f"{session_id}.json"
    if not path.exists():
        raise HTTPException(404, "Session not found in history.")
    return json.loads(path.read_text())


class GenerateRequest(BaseModel):
    topic: str
    count: int = 5
    difficulty: str = "medium"
    llm_config: dict


@router.post("/generate")
async def generate_questions(body: GenerateRequest):
    """Use an LLM to generate custom interview questions for a given topic."""
    prompt = (
        f"Generate {body.count} {body.difficulty}-difficulty interview questions about: {body.topic}.\n"
        "Return ONLY a JSON array of strings, no explanation. Example: [\"Q1?\", \"Q2?\"]"
    )
    try:
        from backend.llm.answer_evaluator import _call_llm
        cfg = body.llm_config
        raw = _call_llm(
            cfg.get("provider", "openai"),
            cfg.get("api_key", ""),
            cfg.get("model", ""),
            cfg.get("base_url", ""),
            "generate questions",
            prompt,
        )
        # Strip markdown fences
        raw = raw.strip()
        if raw.startswith("```"):
            raw = raw.split("```")[1]
            if raw.startswith("json"): raw = raw[4:]
        questions = json.loads(raw.strip())
        if isinstance(questions, list):
            return {"questions": [str(q) for q in questions[:10]]}
    except Exception as e:
        raise HTTPException(500, f"Question generation failed: {e}")
    raise HTTPException(500, "Could not parse generated questions.")


@router.delete("/history/{session_id}")
async def delete_history_session(session_id: str):
    """Delete a past session file from disk and clear it from memory cache."""
    path = HISTORY_DIR / f"{session_id}.json"
    if not path.exists():
        raise HTTPException(404, "Session not found in history.")
    try:
        path.unlink()
        if session_id in _sessions:
            del _sessions[session_id]
        return {"deleted": True}
    except Exception as e:
        raise HTTPException(500, f"Failed to delete session: {e}")

