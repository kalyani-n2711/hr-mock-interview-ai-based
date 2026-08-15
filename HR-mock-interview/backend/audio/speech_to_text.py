import os
import whisper

_model = None

def get_model(model_name="tiny"):
    global _model
    if _model is None:
        # Load whisper model lazily to speed up startup
        _model = whisper.load_model(model_name)
    return _model

def transcribe_audio(file_path: str, model_name: str = "tiny") -> dict:
    """
    Transcribes audio file to text using local Whisper.
    Returns a dict with transcript, segments, and words (with timestamps and confidence).
    """
    if not os.path.exists(file_path):
        raise FileNotFoundError(f"Audio file not found at {file_path}")
        
    model = get_model(model_name)
    
    # Run transcription
    # Note: word_timestamps=True is useful for clarity and alignment analysis
    try:
        result = model.transcribe(file_path, word_timestamps=True)
    except Exception as e:
        # Fallback without word timestamps if it fails
        result = model.transcribe(file_path, word_timestamps=False)
        
    transcript = result.get("text", "").strip()
    segments = []
    for seg in result.get("segments", []):
        segments.append({
            "start": seg.get("start", 0.0),
            "end": seg.get("end", 0.0),
            "text": seg.get("text", "").strip(),
            "avg_logprob": seg.get("avg_logprob", 0.0),
            "no_speech_prob": seg.get("no_speech_prob", 0.0)
        })
        
    # Extract word-level details if available
    words = []
    for seg in result.get("segments", []):
        for w in seg.get("words", []):
            words.append({
                "word": w.get("word", "").strip(),
                "start": w.get("start", 0.0),
                "end": w.get("end", 0.0),
                "probability": w.get("probability", 0.0)
            })
            
    return {
        "text": transcript,
        "segments": segments,
        "words": words
    }
