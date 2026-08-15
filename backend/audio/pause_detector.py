import numpy as np
import soundfile as sf
import os
from pydub import AudioSegment
from pydub.silence import detect_silence

def detect_pauses_pydub(file_path: str, min_silence_len=500, silence_thresh=-45) -> list[tuple[float, float]]:
    """
    Detect pauses using pydub. Returns list of (start_seconds, end_seconds) for silences.
    """
    try:
        # Pydub might fail if ffmpeg is not installed and the file is not WAV
        audio = AudioSegment.from_file(file_path)
        silences = detect_silence(audio, min_silence_len=min_silence_len, silence_thresh=silence_thresh)
        return [(start / 1000.0, end / 1000.0) for start, end in silences]
    except Exception as e:
        # Fall back to Numpy if pydub fails
        return detect_pauses_numpy(file_path, min_silence_len_ms=min_silence_len, threshold_db=silence_thresh)

def detect_pauses_numpy(file_path: str, min_silence_len_ms=500, threshold_db=-45) -> list[tuple[float, float]]:
    """
    Fallback pause detector using NumPy and Soundfile.
    Computes RMS of audio frames and identifies quiet periods.
    """
    try:
        data, samplerate = sf.read(file_path)
    except Exception as e:
        print(f"Error reading audio file in pause detector: {e}")
        return []

    # Convert to mono if stereo
    if len(data.shape) > 1:
        data = np.mean(data, axis=1)

    # Frame size of 50ms
    frame_size = int(samplerate * 0.05)
    if frame_size == 0:
        return []
        
    num_frames = len(data) // frame_size
    
    # Calculate energy in dB for each frame
    frame_energies = []
    for i in range(num_frames):
        frame = data[i * frame_size : (i + 1) * frame_size]
        rms = np.sqrt(np.mean(frame**2)) if len(frame) > 0 else 0
        # Avoid log(0)
        db = 20 * np.log10(rms + 1e-10)
        frame_energies.append(db)

    # Threshold for silence
    is_silent = [db < threshold_db for db in frame_energies]
    
    # Identify contiguous blocks of silence
    silences = []
    in_silence = False
    silence_start_idx = 0
    
    for idx, silent in enumerate(is_silent):
        if silent and not in_silence:
            in_silence = True
            silence_start_idx = idx
        elif not silent and in_silence:
            in_silence = False
            duration_ms = (idx - silence_start_idx) * 50
            if duration_ms >= min_silence_len_ms:
                silences.append((silence_start_idx * 0.05, idx * 0.05))
    
    # Handle silence at the end of the file
    if in_silence:
        duration_ms = (len(is_silent) - silence_start_idx) * 50
        if duration_ms >= min_silence_len_ms:
            silences.append((silence_start_idx * 0.05, len(is_silent) * 0.05))
            
    return silences

def analyze_pauses(file_path: str) -> dict:
    """
    Analyzes pauses and silences in the audio recording.
    Returns counts, average pause, and coaching feedback.
    """
    # Detect silent ranges
    silences = detect_pauses_pydub(file_path)
    
    total_pauses = len(silences)
    long_pauses = 0
    total_pause_duration = 0.0
    
    for start, end in silences:
        duration = end - start
        total_pause_duration += duration
        if duration > 2.0:
            long_pauses += 1
            
    avg_pause = (total_pause_duration / total_pauses) if total_pauses > 0 else 0.0
    
    # Feedback generation
    feedback = []
    if total_pauses == 0:
        feedback.append("You spoke continuously without pausing. Remember to take short pauses for natural speech pacing.")
    elif long_pauses > 2:
        feedback.append("Too many long pauses (> 2 sec). Try to organize your thoughts before speaking or practice structured answering.")
    elif avg_pause > 1.5:
        feedback.append("Your average pause is slightly long. Try to maintain momentum between sentences.")
    else:
        feedback.append("Good pause control. Your pauses are brief and natural.")
        
    return {
        "total_pauses": total_pauses,
        "long_pauses": long_pauses,
        "average_pause_duration": round(avg_pause, 2),
        "feedback": " ".join(feedback),
        "pauses_list": [{"start": round(start, 2), "end": round(end, 2), "duration": round(end - start, 2)} for start, end in silences]
    }
