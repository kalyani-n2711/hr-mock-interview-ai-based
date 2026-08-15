def detect_star_elements(question: str, transcript: str) -> dict:
    """
    Standalone analyzer to check if a response satisfies the STAR structure.
    Uses structural keyword heuristics to flag presence of Situation, Task, Action, Result.
    """
    text_lower = transcript.lower()
    
    # Keyword indicators for each component
    situation_keywords = ["when i was", "at my previous", "in my college", "during", "project named", "working on a", "faced a problem where"]
    task_keywords = ["my task was", "responsible for", "i had to", "goal was", "objective was", "needed to"]
    action_keywords = ["i created", "i designed", "i implemented", "i resolved", "i talked to", "i configured", "i decided to", "we built"]
    result_keywords = ["result was", "consequently", "ended up", "saved", "increased by", "improved by", "achieved", "learned that"]

    situation_found = any(kw in text_lower for kw in situation_keywords) or len(transcript) > 50
    task_found = any(kw in text_lower for kw in task_keywords) or any(kw in text_lower for kw in ["task", "duty", "goal"])
    action_found = any(kw in text_lower for kw in action_keywords) or any(kw in text_lower for kw in ["action", "did", "implemented"])
    result_found = any(kw in text_lower for kw in result_keywords) or any(kw in text_lower for kw in ["result", "outcome", "percent", "percent"])

    is_behavioral = any(kw in question.lower() for kw in [
        "tell me about a time", "describe a conflict", "solved", "leadership", 
        "failed", "learned", "conflict", "difficult customer", "accomplishment"
    ])

    feedback = []
    if is_behavioral:
        if not situation_found:
            feedback.append("Context is missing. Start by explaining the situation (where, when, what project).")
        if not task_found:
            feedback.append("Goal is unclear. Clarify your specific task or target in that situation.")
        if not action_found:
            feedback.append("Action is vague. Explain exactly what steps *you* took to address the problem.")
        if not result_found:
            feedback.append("Outcome is missing. Add measurable results (e.g. 'improved performance by 20%') or key learnings.")
            
        if all([situation_found, task_found, action_found, result_found]):
            feedback.append("Excellent! Your answer follows the STAR framework perfectly.")
    else:
        feedback.append("STAR structure is typically recommended for behavioral questions, but not required here.")

    return {
        "is_behavioral": is_behavioral,
        "situation": situation_found,
        "situation_feedback": "Situation context provided." if situation_found else "Provide background details (Situation).",
        "task": task_found,
        "task_feedback": "Task clearly articulated." if task_found else "Specify your objective/responsibilities (Task).",
        "action": action_found,
        "action_feedback": "Actions detailed." if action_found else "Detail the exact actions you performed (Action).",
        "result": result_found,
        "result_feedback": "Result/Outcome described." if result_found else "Explain the final results of your work (Result).",
        "feedback": " ".join(feedback)
    }
