import os
import json
import re
from dotenv import load_dotenv

load_dotenv()

from backend.llm.prompt import SYSTEM_PROMPT, USER_PROMPT_TEMPLATE


def _extract_json(text: str) -> str:
    text = text.strip()
    match = re.search(r'(\{.*\}|\[.*\])', text, re.DOTALL)
    if match:
        return match.group(1)
    return text


def evaluate_answer(question: str, transcript: str, llm_config: dict | None = None) -> dict:
    """
    Evaluate transcript against question using configured LLM.
    llm_config: {"provider": "openai"|"groq"|"gemini"|"anthropic"|"ollama"|"auto",
                 "api_key": "...", "model": "...", "base_url": "..."}
    Falls back to rules-based if no config or API call fails.
    """
    if not transcript or len(transcript.strip()) < 5:
        return _fallback(transcript, question)

    cfg = llm_config or {}
    provider = cfg.get("provider", "auto")
    api_key  = cfg.get("api_key", "").strip()
    model    = cfg.get("model", "")
    base_url = cfg.get("base_url", "")

    try:
        result_text = _call_llm(provider, api_key, model, base_url, question, transcript)
        cleaned = _extract_json(result_text)
        return json.loads(cleaned)
    except Exception as e:
        print(f"LLM evaluation failed ({provider}): {e}. Using fallback.")
        return _fallback(transcript, question)


def _call_llm(provider: str, api_key: str, model: str, base_url: str, question: str, transcript: str) -> str:
    # Resolve provider and API key from environment if needed
    api_key = api_key.strip() if api_key else ""
    provider = provider.strip().lower() if provider else "auto"

    if provider == "auto":
        # Check env keys in order of priority
        if os.environ.get("OPENAI_API_KEY", "").strip():
            provider = "openai"
            api_key = os.environ.get("OPENAI_API_KEY", "").strip()
        elif os.environ.get("GROQ_API_KEY", "").strip():
            provider = "groq"
            api_key = os.environ.get("GROQ_API_KEY", "").strip()
        elif os.environ.get("GEMINI_API_KEY", "").strip():
            provider = "gemini"
            api_key = os.environ.get("GEMINI_API_KEY", "").strip()
        elif os.environ.get("ANTHROPIC_API_KEY", "").strip():
            provider = "anthropic"
            api_key = os.environ.get("ANTHROPIC_API_KEY", "").strip()
        else:
            raise ValueError("No API keys found in environment for auto provider.")
    elif not api_key and provider != "ollama":
        if provider == "openai":
            api_key = os.environ.get("OPENAI_API_KEY", "").strip()
        elif provider == "groq":
            api_key = os.environ.get("GROQ_API_KEY", "").strip()
        elif provider == "gemini":
            api_key = os.environ.get("GEMINI_API_KEY", "").strip()
        elif provider == "anthropic":
            api_key = os.environ.get("ANTHROPIC_API_KEY", "").strip()
        
        if not api_key:
            raise ValueError(f"API key for provider '{provider}' is missing and not found in environment.")

    messages = [
        {"role": "system", "content": SYSTEM_PROMPT},
        {"role": "user",   "content": USER_PROMPT_TEMPLATE.format(question=question, transcript=transcript)},
    ]

    if provider == "openai":
        from openai import OpenAI
        client = OpenAI(api_key=api_key, base_url=base_url or None)
        resp = client.chat.completions.create(
            model=model or "gpt-4o-mini",
            messages=messages,
            response_format={"type": "json_object"},
            temperature=0.2, max_tokens=1000,
        )
        return resp.choices[0].message.content

    elif provider == "groq":
        from groq import Groq
        client = Groq(api_key=api_key)
        resp = client.chat.completions.create(
            model=model or "llama-3.3-70b-versatile",
            messages=messages,
            response_format={"type": "json_object"},
            temperature=0.2, max_tokens=1000,
        )
        return resp.choices[0].message.content

    elif provider == "gemini":
        import google.generativeai as genai
        genai.configure(api_key=api_key)
        m = genai.GenerativeModel(model or "gemini-1.5-flash")
        prompt = f"{SYSTEM_PROMPT}\n\n{USER_PROMPT_TEMPLATE.format(question=question, transcript=transcript)}"
        resp = m.generate_content(prompt)
        return resp.text

    elif provider == "anthropic":
        import anthropic
        client = anthropic.Anthropic(api_key=api_key)
        resp = client.messages.create(
            model=model or "claude-3-haiku-20240307",
            max_tokens=1000,
            system=SYSTEM_PROMPT,
            messages=[{"role": "user", "content": USER_PROMPT_TEMPLATE.format(question=question, transcript=transcript)}],
        )
        return resp.content[0].text

    elif provider == "ollama":
        from openai import OpenAI
        ollama_url = base_url or os.environ.get("OLLAMA_HOST", "").strip() or "http://localhost:11434/v1"
        if ollama_url:
            if not ollama_url.startswith(("http://", "https://")):
                ollama_url = "http://" + ollama_url
            if not ollama_url.endswith("/v1"):
                if ollama_url.endswith("/"):
                    ollama_url += "v1"
                else:
                    ollama_url += "/v1"
        client = OpenAI(api_key="ollama", base_url=ollama_url)
        resp = client.chat.completions.create(
            model=model or "llama3",
            messages=messages,
            temperature=0.2,
        )
        return resp.choices[0].message.content

    else:
        raise ValueError(f"Unknown provider: {provider}")


def _fallback(transcript: str, question: str = "") -> dict:
    word_count = len(transcript.split())
    relevance      = 8 if word_count > 15 else 4
    clarity        = 7 if word_count > 10 else 3
    structure      = 6 if word_count > 30 else 4
    professionalism = 7
    examples       = 6 if any(x in transcript.lower() for x in ["project", "worked", "example", "built", "solved"]) else 4
    confidence     = 8
    conciseness    = 9 if word_count < 100 else 6
    grammar        = 8 if word_count > 10 else 5
    vocabulary     = 7 if word_count > 15 else 5

    feedback = []
    if word_count < 20:
        feedback.append("Your answer is too short. Elaborate on your experiences.")
    if word_count > 150:
        feedback.append("Keep it concise — target around 100-150 words.")
    if not feedback:
        feedback.append("Add a strong conclusion summarizing your learning.")

    is_behavioral = any(kw in question.lower() for kw in ["tell me about a time", "describe", "solved", "leadership", "failed", "learned"])
    situation = any(x in transcript.lower() for x in ["situation", "when i was", "at my"])
    task      = any(x in transcript.lower() for x in ["task", "responsible", "goal", "needed to"])
    action    = any(x in transcript.lower() for x in ["action", "i did", "implemented", "created", "decided"])
    result    = any(x in transcript.lower() for x in ["result", "outcome", "solved", "achieved", "improved"])

    return {
        "overall_score": round(sum([relevance, clarity, structure, professionalism, examples, confidence, conciseness, grammar, vocabulary]) / 9, 1),
        "relevance": relevance, "structure": structure, "clarity": clarity,
        "professionalism": professionalism, "examples": examples, "confidence": confidence,
        "conciseness": conciseness, "grammar": grammar, "vocabulary": vocabulary,
        "strengths": ["Clear language structure"] + (["Provided complete thought process"] if word_count >= 30 else []),
        "feedback": feedback,
        "recommendations": ["Maintain a steady speaking pace.", "Answer the question directly.", "Use professional language."],
        "next_practice_steps": ["Practice this question 3 more times.", "Target 120-150 WPM.", "Keep filler words below 3."],
        "star_analysis": {
            "is_behavioral": is_behavioral,
            "situation": situation, "situation_feedback": "Context provided." if situation else "Add background context.",
            "task": task,          "task_feedback": "Objective stated." if task else "Clarify your specific responsibility.",
            "action": action,      "action_feedback": "Actions detailed." if action else "Explain the exact steps you took.",
            "result": result,      "result_feedback": "Outcome shared." if result else "Add measurable results.",
        },
    }
