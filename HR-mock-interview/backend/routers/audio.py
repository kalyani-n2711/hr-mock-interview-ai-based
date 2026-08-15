import os
import shutil
import uuid
from fastapi import APIRouter, UploadFile, File, Form, HTTPException
from backend.audio.speech_to_text import transcribe_audio
from backend.reports.report_generator import generate_report

router = APIRouter()

UPLOAD_DIR = os.path.join(os.path.dirname(__file__), "..", "..", "data", "audio")
os.makedirs(UPLOAD_DIR, exist_ok=True)

QUESTION_BANK = {
    "HR": [
        "Tell me about yourself.",
        "What are your strengths and weaknesses?",
        "Why should we hire you?",
        "Where do you see yourself in 5 years?",
        "Tell me about a time you failed.",
        "Describe a team project you worked on.",
        "How do you handle pressure?",
        "Why do you want this role?",
    ],
    "Behavioral": [
        "Tell me about a time you solved a difficult problem. (Use STAR format)",
        "Tell me about a conflict in a team. (Use STAR format)",
        "Tell me about a time you showed leadership. (Use STAR format)",
        "Tell me about a time you learned something quickly. (Use STAR format)",
    ],
    "Technical": [
        "Explain your final-year project.",
        "Explain machine learning to a non-technical person.",
        "Explain a database index.",
        "Explain the difference between supervised and unsupervised learning.",
    ],
}


@router.get("/api/questions")
async def get_questions():
    return QUESTION_BANK


@router.post("/api/audio/upload")
async def upload_audio(file: UploadFile = File(...), question: str = Form(...)):
    ext = os.path.splitext(file.filename)[1].lower() or ".wav"
    temp_path = os.path.join(UPLOAD_DIR, f"{uuid.uuid4()}{ext}")
    with open(temp_path, "wb") as f:
        shutil.copyfileobj(file.file, f)

    wav_path = os.path.join(UPLOAD_DIR, f"{uuid.uuid4()}.wav")
    converted = False
    try:
        import subprocess
        subprocess.run(
            ["ffmpeg", "-y", "-i", temp_path, "-ac", "1", "-ar", "16000", wav_path],
            check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
        )
        analysis_path = wav_path
        converted = True
    except Exception:
        analysis_path = temp_path

    try:
        transcript_data = transcribe_audio(analysis_path, model_name="tiny")
        report = generate_report(analysis_path, question, transcript_data)
        return report
    except Exception as e:
        import traceback; traceback.print_exc()
        raise HTTPException(500, f"Analysis failed: {e}")
    finally:
        if converted and os.path.exists(wav_path):
            os.remove(wav_path)
