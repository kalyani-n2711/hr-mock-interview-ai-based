"""
Local TTS using kokoro-onnx (high quality neural voice, runs fully offline).
Returns raw WAV bytes at 24kHz.
"""
import io
from pathlib import Path

_MODEL_DIR = Path(__file__).resolve().parent.parent.parent / "models"
_ONNX      = _MODEL_DIR / "kokoro-v1.0.onnx"
_VOICES    = _MODEL_DIR / "voices-v1.0.bin"

_kokoro = None

def _get_kokoro():
    global _kokoro
    if _kokoro is None:
        from kokoro_onnx import Kokoro
        _kokoro = Kokoro(str(_ONNX), str(_VOICES))
    return _kokoro


def speak(text: str, voice: str = "af_heart", speed: float = 1.0) -> bytes:
    """Return WAV bytes for the given text."""
    import soundfile as sf
    kokoro = _get_kokoro()
    samples, sr = kokoro.create(text, voice=voice, speed=speed)
    buf = io.BytesIO()
    sf.write(buf, samples, sr, format="WAV")
    return buf.getvalue()


VOICES = [
    {"id": "af_heart",   "name": "Heart (Female, US)",  "lang": "en-us"},
    {"id": "af_bella",   "name": "Bella (Female, US)",  "lang": "en-us"},
    {"id": "af_sarah",   "name": "Sarah (Female, US)",  "lang": "en-us"},
    {"id": "am_adam",    "name": "Adam (Male, US)",     "lang": "en-us"},
    {"id": "am_michael", "name": "Michael (Male, US)",  "lang": "en-us"},
    {"id": "bf_emma",    "name": "Emma (Female, UK)",   "lang": "en-gb"},
    {"id": "bm_george",  "name": "George (Male, UK)",   "lang": "en-gb"},
]
