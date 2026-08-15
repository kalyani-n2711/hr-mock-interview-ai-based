"""
Runs both the video CV pipeline and audio analysis on a single recorded video.
Extracts audio via ffmpeg, then merges both reports into one combined result.
"""
import subprocess
import uuid
from pathlib import Path

from backend.core.config import TEMP_DIR
from backend.cv_utils.pipeline import run_pipeline
from backend.audio.speech_to_text import transcribe_audio
from backend.reports.report_generator import generate_report


def analyze_combined(video_path: str, question: str, llm_config: dict | None = None) -> dict:
    video_path = str(video_path)
    wav_path = TEMP_DIR / f"{uuid.uuid4().hex}.wav"

    import shutil
    ffmpeg_cmd = shutil.which("ffmpeg")
    if not ffmpeg_cmd:
        try:
            import imageio_ffmpeg
            ffmpeg_cmd = imageio_ffmpeg.get_ffmpeg_exe()
        except ImportError:
            ffmpeg_cmd = "ffmpeg"

    subprocess.run(
        [ffmpeg_cmd, "-y", "-i", video_path, "-vn", "-ac", "1", "-ar", "16000", str(wav_path)],
        stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )

    video_report = run_pipeline(video_path)

    audio_report: dict = {}
    try:
        if wav_path.exists() and wav_path.stat().st_size > 1000:
            transcript_data = transcribe_audio(str(wav_path), model_name="tiny")
            audio_report = generate_report(str(wav_path), question, transcript_data, llm_config=llm_config)
    except Exception as e:
        audio_report = {"error": str(e), "scores": {"overall_score": 0}}
    finally:
        wav_path.unlink(missing_ok=True)

    v_score = video_report.get("scores", {}).get("overall", 0)
    a_score = audio_report.get("scores", {}).get("overall_score", 0) if audio_report else 0
    combined_score = round(v_score * 0.4 + a_score * 0.6)

    return {
        "question":       question,
        "video":          video_report,
        "audio":          audio_report,
        "combined_score": combined_score,
        "video_score":    round(v_score),
        "audio_score":    round(a_score),
    }
