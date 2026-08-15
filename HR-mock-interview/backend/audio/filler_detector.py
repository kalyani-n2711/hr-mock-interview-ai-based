import re

# Standard filler words to track
FILLER_WORDS = [
    "um",
    "uh",
    "actually",
    "basically",
    "like",
    "you know",
    "sort of"
]

def analyze_filler_words(transcript: str) -> dict:
    """
    Analyzes the transcript for filler words.
    Returns individual counts, total fillers, percentage of fillers, and feedback.
    """
    if not transcript:
        return {
            "total_fillers": 0,
            "filler_percentage": 0.0,
            "counts": {w: 0 for w in FILLER_WORDS},
            "feedback": "No speech detected to analyze."
        }
        
    # Lowercase transcript for analysis
    text_lower = transcript.lower()
    
    # Calculate total words in transcript
    words = text_lower.split()
    total_words = len(words)
    
    counts = {}
    total_fillers = 0
    
    for filler in FILLER_WORDS:
        # Match word boundaries for the filler words
        # Handing multi-word fillers like 'you know' or 'sort of'
        pattern = rf"\b{re.escape(filler)}\b"
        matches = re.findall(pattern, text_lower)
        count = len(matches)
        counts[filler] = count
        total_fillers += count
        
    filler_percentage = (total_fillers / total_words * 100.0) if total_words > 0 else 0.0
    
    # Formulate feedback
    feedback = []
    if total_fillers == 0:
        feedback.append("Excellent! You didn't use any filler words. Your speech sounds clear and direct.")
    else:
        # Identify top filler words used
        frequent_fillers = [word for word, cnt in counts.items() if cnt > 1]
        
        if filler_percentage > 5.0:
            feedback.append(f"High usage of filler words ({round(filler_percentage, 1)}% of your speech).")
            if frequent_fillers:
                words_list = ", ".join([f'"{w}"' for w in frequent_fillers])
                feedback.append(f"Try to consciously reduce your use of {words_list}.")
            feedback.append("When you need a moment to think, try pausing silently instead of using a filler word.")
        else:
            feedback.append(f"Moderate filler word usage ({round(filler_percentage, 1)}%). Good job keeping it under control.")
            if frequent_fillers:
                feedback.append(f"Just be mindful of using '{frequent_fillers[0]}' too often.")
                
    return {
        "total_fillers": total_fillers,
        "filler_percentage": round(filler_percentage, 2),
        "counts": counts,
        "feedback": " ".join(feedback)
    }
