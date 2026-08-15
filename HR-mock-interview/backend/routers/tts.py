from fastapi import APIRouter
from fastapi.responses import Response
from pydantic import BaseModel

router = APIRouter(prefix="/api/tts")


class SpeakRequest(BaseModel):
    text: str
    voice: str = "af_heart"
    speed: float = 1.0


@router.get("/voices")
async def list_voices():
    from backend.tts.speaker import VOICES
    return VOICES


@router.post("/speak")
async def speak(req: SpeakRequest):
    from backend.tts.speaker import speak as _speak
    wav_bytes = _speak(req.text[:500], voice=req.voice, speed=req.speed)
    return Response(content=wav_bytes, media_type="audio/wav")
