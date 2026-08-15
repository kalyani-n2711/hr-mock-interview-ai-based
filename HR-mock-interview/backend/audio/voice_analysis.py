import numpy as np
import librosa
import os

def analyze_voice(file_path: str) -> dict:
    """
    Extracts voice features (pitch, volume/energy, speaking intensity) from audio.
    Provides tone feedback (e.g., whether the speaker is monotone, too quiet, etc.)
    """
    if not os.path.exists(file_path):
        raise FileNotFoundError(f"Audio file not found at {file_path}")
        
    try:
        # Load audio with librosa
        # sr=None preserves native sampling rate
        y, sr = librosa.load(file_path, sr=None)
    except Exception as e:
        print(f"Error loading file in voice analysis: {e}")
        # Default safe response
        return {
            "pitch_variation": "Medium",
            "volume": "Medium",
            "energy": "Moderate",
            "intensity": "Normal",
            "confidence_estimate": 75.0,
            "feedback": "Unable to parse voice features. Speak clearly and ensure your mic is working.",
            "raw_metrics": {"avg_pitch": 150.0, "pitch_std": 20.0, "avg_rms": 0.05}
        }
        
    # Safeguard against empty or silent audio
    if len(y) == 0 or np.max(np.abs(y)) < 1e-4:
        return {
            "pitch_variation": "None",
            "volume": "Low (Silent)",
            "energy": "Low",
            "intensity": "Quiet",
            "confidence_estimate": 0.0,
            "feedback": "Audio file is silent. Please check your recording device.",
            "raw_metrics": {"avg_pitch": 0.0, "pitch_std": 0.0, "avg_rms": 0.0}
        }
        
    # Calculate Root Mean Square (RMS) energy (Volume)
    try:
        rms = librosa.feature.rms(y=y)[0]
        avg_rms = float(np.mean(rms))
        max_rms = float(np.max(rms))
    except Exception as e:
        avg_rms = float(np.sqrt(np.mean(y**2)))
        max_rms = float(np.max(np.abs(y)))
        
    # Calculate Pitch using YIN or fallback autocorrelation
    try:
        # Limit pitch search range to human voice (50Hz - 400Hz)
        pitches = librosa.yin(y, fmin=50, fmax=400, sr=sr)
        # Filter out invalid or zero pitch values
        valid_pitches = pitches[~np.isnan(pitches)]
        valid_pitches = valid_pitches[valid_pitches > 0]
        
        if len(valid_pitches) > 0:
            avg_pitch = float(np.mean(valid_pitches))
            pitch_std = float(np.std(valid_pitches))
        else:
            avg_pitch = 120.0  # default baseline
            pitch_std = 10.0
    except Exception as e:
        print(f"Pitch estimation error: {e}")
        avg_pitch = 120.0
        pitch_std = 10.0
        
    # Volume categorization (rms scale: typically 0.0 to 0.2 for voice recordings)
    if avg_rms < 0.015:
        volume_level = "Low"
        volume_feedback = "Your voice volume is quite low. Try to speak closer to the microphone or speak up."
    elif avg_rms < 0.06:
        volume_level = "Medium"
        volume_feedback = "Your speaking volume is appropriate."
    else:
        volume_level = "High"
        volume_feedback = "Your volume is quite high. Ensure your microphone level isn't clipping."
        
    # Pitch variation (Expressiveness / Monotone detection)
    # Pitch standard deviation measures vocal variation
    if pitch_std < 15.0:
        pitch_variation = "Low"
        pitch_feedback = "Your pitch is flat (monotone). Try adding more inflection and enthusiasm to keep the interviewer engaged."
    elif pitch_std < 40.0:
        pitch_variation = "Medium"
        pitch_feedback = "Good pitch variation and natural vocal expressiveness."
    else:
        pitch_variation = "High"
        pitch_feedback = "Highly expressive voice. Make sure it stays natural and professional."
        
    # Energy / Intensity estimation
    # High energy is a mix of moderate-to-high volume and speaking consistency
    energy_val = avg_rms * 100
    if energy_val < 1.5:
        energy_level = "Low"
    elif energy_val < 5.0:
        energy_level = "Moderate"
    else:
        energy_level = "High"
        
    # Confidence estimation from voice
    # Confident speakers have steady energy, clear intensity, and avoid monotone or highly erratic pitch.
    # We formulate a voice confidence score out of 100 based on standard deviation of RMS and pitch variation.
    # Steady volume (moderate RMS std) and moderate pitch variation indicate confidence.
    rms_std = float(np.std(rms)) if 'rms' in locals() else 0.01
    
    # Base confidence score on volume stability and pitch presence
    confidence_score = 80.0
    if volume_level == "Low":
        confidence_score -= 20.0
    if pitch_variation == "Low":
        confidence_score -= 15.0
    if rms_std > 0.1:  # extremely shaky voice
        confidence_score -= 10.0
        
    confidence_score = max(30.0, min(100.0, confidence_score))
    
    # Combined voice feedback
    feedbacks = [volume_feedback, pitch_feedback]
    if confidence_score >= 75:
        feedbacks.append("You sound confident, clear, and assertive.")
    else:
        feedbacks.append("Work on breathing and speaking with more breath support to sound more confident.")
        
    return {
        "pitch_variation": pitch_variation,
        "volume": volume_level,
        "energy": energy_level,
        "intensity": "Dynamic" if pitch_variation != "Low" else "Flat",
        "confidence_estimate": round(confidence_score, 1),
        "feedback": " ".join(feedbacks),
        "raw_metrics": {
            "avg_pitch": round(avg_pitch, 2),
            "pitch_std": round(pitch_std, 2),
            "avg_rms": round(avg_rms, 4)
        }
    }
