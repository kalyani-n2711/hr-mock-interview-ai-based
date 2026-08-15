def calculate_wpm(word_count: int, duration_seconds: float) -> tuple[float, str]:
    """
    Calculates Words Per Minute (WPM) and returns (wpm, feedback_message).
    """
    if duration_seconds <= 0:
        return 0.0, "Audio duration too short to calculate speed."
        
    duration_minutes = duration_seconds / 60.0
    wpm = word_count / duration_minutes
    
    # Feedback bands
    if wpm < 100:
        feedback = f"Speaking speed: {int(wpm)} WPM, which is too slow. Try to express your ideas a bit more dynamically."
    elif 100 <= wpm < 120:
        feedback = f"Speaking speed: {int(wpm)} WPM, which is slightly slow. Ideal range is 120–150 WPM."
    elif 120 <= wpm <= 150:
        feedback = f"Speaking speed: {int(wpm)} WPM. Ideal speaking speed. Perfect pace!"
    elif 150 < wpm <= 170:
        feedback = f"Speaking speed: {int(wpm)} WPM, which is slightly fast. Try to slow down a little."
    else:
        feedback = f"Speaking speed: {int(wpm)} WPM, which is too fast. Slow down and articulate your words so the interviewer can follow you."
        
    return wpm, feedback
