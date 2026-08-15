from backend.audio.speed_analyzer import calculate_wpm
from backend.audio.pause_detector import analyze_pauses
from backend.audio.filler_detector import analyze_filler_words
from backend.audio.voice_analysis import analyze_voice
from backend.audio.clarity import analyze_clarity
from backend.llm.answer_evaluator import evaluate_answer

def generate_report(file_path: str, question: str, transcript_data: dict, llm_config: dict | None = None) -> dict:
    """
    Coordinates all analyzers to produce a comprehensive interview speech report.
    - file_path: path to user's recorded audio file.
    - question: the question prompt asked.
    - transcript_data: the dict output from transcribe_audio.
    """
    transcript = transcript_data.get("text", "")
    words = transcript_data.get("words", [])
    
    # 1. Speaking Speed
    # Estimate audio duration from words timestamps or default to voice analyzer/file duration
    duration = 0.0
    if words:
        duration = words[-1]["end"] - words[0]["start"]
    # Fallback to voice analyzer duration if words are missing or have 0 duration
    if duration <= 0:
        import soundfile as sf
        try:
            info = sf.info(file_path)
            duration = info.duration
        except Exception:
            duration = 10.0  # safe default
            
    word_count = len(transcript.split())
    wpm, speed_feedback = calculate_wpm(word_count, duration)
    
    # 2. Pause Analysis
    pause_res = analyze_pauses(file_path)
    
    # 3. Filler Word Analysis
    filler_res = analyze_filler_words(transcript)
    
    # 4. Voice Analysis (pitch, energy, volume)
    voice_res = analyze_voice(file_path)
    
    # 5. Clarity Analysis (Whisper word probabilities)
    clarity_res = analyze_clarity(words)
    
    # 6. LLM Answer Content Analysis
    llm_res = evaluate_answer(question, transcript, llm_config=llm_config)
    
    import re
    
    # 7. Scoring Calculations
    # LLM scores out of 10
    relevance = int(llm_res.get("relevance", 7))
    structure = int(llm_res.get("structure", 7))
    clarity = int(llm_res.get("clarity", 7))
    confidence = int(llm_res.get("confidence", 7))
    professionalism = int(llm_res.get("professionalism", 7))
    examples = int(llm_res.get("examples", 7))
    conciseness = int(llm_res.get("conciseness", 7))
    grammar = int(llm_res.get("grammar", 8))
    vocabulary = int(llm_res.get("vocabulary", 7))

    # Calculate Answer Quality (out of 40)
    answer_quality = round(((relevance + structure + clarity + confidence + professionalism + examples + conciseness) / 70.0) * 40.0)

    # Speech Delivery Score (out of 100 base)
    delivery_score = 100.0
    if wpm < 100 or wpm > 170:
        delivery_score -= 15
    elif 100 <= wpm < 120 or 150 < wpm <= 170:
        delivery_score -= 5
        
    if pause_res["long_pauses"] > 2:
        delivery_score -= 10
    if pause_res["total_pauses"] > 8:
        delivery_score -= 5
        
    filler_pct = filler_res["filler_percentage"]
    if filler_pct > 8.0:
        delivery_score -= 15
    elif filler_pct > 4.0:
        delivery_score -= 8
        
    clarity_conf = clarity_res["confidence_percentage"]
    if clarity_conf < 75:
        delivery_score -= (75 - clarity_conf) * 0.8
        
    voice_conf = voice_res["confidence_estimate"]
    if voice_conf < 70:
        delivery_score -= (70 - voice_conf) * 0.5
        
    delivery_score = int(max(40.0, min(100.0, delivery_score)))

    # Calculate Speech Delivery Score (out of 30)
    speech_delivery = round((delivery_score / 100.0) * 30.0)

    # Calculate Language Quality (out of 20)
    language_quality = grammar + vocabulary

    # Calculate Communication Effectiveness (out of 10)
    # 5 points from speech characteristics (clarity, voice confidence, pace)
    # 5 points from body language (using default simulated score of 75)
    clarity_sub = (clarity_conf / 100.0) * 1.5
    voice_sub = (voice_conf / 100.0) * 2.0
    speed_sub = 1.5 if 120 <= wpm <= 150 else (1.0 if 100 <= wpm < 120 or 150 < wpm <= 170 else 0.5)
    vocal_score = clarity_sub + voice_sub + speed_sub
    
    body_language_score = 75
    body_score = (body_language_score / 100.0) * 5.0
    
    communication_effectiveness = round(vocal_score + body_score)
    communication_effectiveness = max(2, min(10, communication_effectiveness))

    # Overall Score (out of 100)
    overall_score = answer_quality + speech_delivery + language_quality + communication_effectiveness
    overall_score = max(10, min(100, overall_score))

    # Calculate Total Pause Time
    total_pause_time = sum(p["duration"] for p in pause_res.get("pauses_list", []))

    # Find Most Frequent Filler Word
    filler_counts = filler_res.get("counts", {})
    most_frequent_filler = "None"
    if filler_counts:
        max_key = max(filler_counts, key=filler_counts.get)
        if filler_counts[max_key] > 0:
            most_frequent_filler = max_key

    # Compile suggestions without emojis
    suggestions = []
    if wpm < 100:
        suggestions.append("Speak faster: Your speaking speed is below the ideal range. Aim for 120-150 words per minute.")
    elif wpm > 170:
        suggestions.append("Slow down: You are speaking slightly fast. Try to slow down and articulate clearly.")
        
    if pause_res["long_pauses"] > 2:
        suggestions.append("Reduce pauses: Outline your key points beforehand to minimize long silent gaps.")
        
    if filler_res["total_fillers"] > 4:
        suggestions.append("Minimize fillers: Swap filler words like actually or like with silent pauses.")
        
    if clarity_res["confidence_percentage"] < 80:
        suggestions.append("Enunciate: Slow down to improve the pronunciation of technical words.")
        
    if voice_res["volume"] == "Low":
        suggestions.append("Speak louder: Project your voice to sound more assertive and confident.")
    elif voice_res["pitch_variation"] == "Low":
        suggestions.append("Vocal variety: Vary your pitch and emphasize key words to sound more dynamic.")
        
    # Add LLM feedback suggestions (cleaned of emojis)
    for item in llm_res.get("feedback", []):
        clean_item = re.sub(r'[^\w\s.,?!;:\-\']', '', item).strip()
        suggestions.append(f"Answer structure: {clean_item}")
        
    # Score band details
    if overall_score >= 91:
        readiness = "Excellent"
        meaning = "Very strong interview performance. Ready to shine!"
    elif overall_score >= 76:
        readiness = "Strong"
        meaning = "Confident and structured. Minor refinements needed."
    elif overall_score >= 61:
        readiness = "Good"
        meaning = "Interview-ready with some practice."
    elif overall_score >= 41:
        readiness = "Developing"
        meaning = "Basic answers are okay, delivery needs work."
    else:
        readiness = "Needs Practice"
        meaning = "Needs major improvement across content and delivery."
        
    return {
        "question": question,
        "transcript": transcript,
        "metrics": {
            "duration_sec": round(duration, 1),
            "word_count": word_count,
            "wpm": int(wpm),
            "pauses_count": pause_res["total_pauses"],
            "long_pauses": pause_res["long_pauses"],
            "average_pause_sec": pause_res["average_pause_duration"],
            "total_pause_time": round(total_pause_time, 2),
            "fillers_count": filler_res["total_fillers"],
            "filler_percentage": filler_res["filler_percentage"],
            "most_frequent_filler": most_frequent_filler,
            "clarity_percentage": clarity_res["confidence_percentage"],
            "voice_pitch": voice_res["pitch_variation"],
            "voice_volume": voice_res["volume"],
            "voice_energy": voice_res["energy"],
            "voice_confidence": voice_res["confidence_estimate"]
        },
        "scores": {
            "overall_score": overall_score,
            "interview_readiness": readiness,
            "answer_quality": answer_quality,
            "speech_delivery": speech_delivery,
            "language_quality": language_quality,
            "communication_effectiveness": communication_effectiveness,
            "relevance": relevance,
            "structure": structure,
            "clarity": clarity,
            "professionalism": professionalism,
            "examples": examples,
            "confidence": confidence,
            "conciseness": conciseness,
            "grammar": grammar,
            "vocabulary": vocabulary
        },
        "level_info": {
            "level": readiness,
            "meaning": meaning
        },
        "strengths": [re.sub(r'[^\w\s.,?!;:\-\']', '', s).strip() for s in llm_res.get("strengths", ["Clear language structure"])],
        "suggestions": [re.sub(r'[^\w\s.,?!;:\-\']', '', s).strip() for s in suggestions[:8]],
        "recommendations": [re.sub(r'[^\w\s.,?!;:\-\']', '', r).strip() for r in llm_res.get("recommendations", [
            "Maintain a steady speaking pace.",
            "Answer the question directly.",
            "Use professional language."
        ])],
        "next_practice_steps": [re.sub(r'[^\w\s.,?!;:\-\']', '', n).strip() for n in llm_res.get("next_practice_steps", [
            "Practice this question 3 more times.",
            "Target speaking speed between 120-150 WPM.",
            "Keep filler words below 3."
        ])],
        "star_analysis": llm_res.get("star_analysis", {
            "is_behavioral": False,
            "situation": False,
            "task": False,
            "action": False,
            "result": False
        }),
        "unclear_words": clarity_res.get("unclear_words", []),
        "filler_counts": filler_res.get("counts", {})
    }
