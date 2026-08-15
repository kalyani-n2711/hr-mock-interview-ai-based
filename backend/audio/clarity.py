def analyze_clarity(words: list[dict]) -> dict:
    """
    Analyzes speech clarity using word confidence scores from Whisper.
    Returns clarity confidence percentage, count of mispronounced/unclear words, and feedback.
    """
    if not words:
        return {
            "confidence_percentage": 0,
            "mispronounced_count": 0,
            "unclear_words": [],
            "feedback": "No clear speech detected. Ensure your microphone is positioned correctly."
        }
        
    probabilities = [w["probability"] for w in words]
    avg_confidence = sum(probabilities) / len(probabilities)
    confidence_percentage = int(avg_confidence * 100)
    
    # Identify unclear/mispronounced words (confidence threshold < 75%)
    unclear_words_list = []
    for w in words:
        # Ignore punctuation/short sounds or empty strings
        word_clean = w["word"].strip(".,?!:;- ")
        if len(word_clean) > 2 and w["probability"] < 0.70:
            unclear_words_list.append({
                "word": word_clean,
                "confidence": round(w["probability"] * 100, 1)
            })
            
    # Remove duplicate words to keep reports clean
    seen = set()
    unique_unclear = []
    for w in unclear_words_list:
        if w["word"].lower() not in seen:
            seen.add(w["word"].lower())
            unique_unclear.append(w)
            
    mispronounced_count = len(unique_unclear)
    
    # Generate clarity coaching feedback
    feedback = []
    if confidence_percentage >= 90:
        feedback.append(f"Excellent clarity ({confidence_percentage}% confidence). Your pronunciation is crisp and easy to understand.")
    elif confidence_percentage >= 75:
        feedback.append(f"Good clarity ({confidence_percentage}% confidence). Most of your words are well articulated.")
    else:
        feedback.append(f"Moderate clarity ({confidence_percentage}% confidence). Some technical terms or phrases were slightly unclear.")
        
    if mispronounced_count > 0:
        feedback.append(f"Slow down slightly and focus on enunciating. Check the list of words that sounded unclear.")
    else:
        feedback.append("No major pronunciation issues detected.")
        
    return {
        "confidence_percentage": confidence_percentage,
        "mispronounced_count": mispronounced_count,
        "unclear_words": unique_unclear[:10],  # Return top 10 unclear words
        "feedback": " ".join(feedback)
    }
