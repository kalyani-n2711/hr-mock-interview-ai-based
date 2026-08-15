# MockMate AI — System Architecture & Technical Specifications

This document outlines the core architecture, data pipelines, and design components of **MockMate AI**.

---

## High-Level Architecture Diagram

```
                 +-----------------------------------+
                 |        React Single Page App      |
                 |  (Video/Audio Capture UI & Views) |
                 +-----------------+-----------------+
                                   | HTTP/REST
                                   v
                 +-----------------------------------+
                 |         FastAPI Gateway           |
                 |      (main.py & Routers)          |
                 +--------+--------+--------+--------+
                          |        |        |
        +-----------------+        |        +------------------+
        |                          |                           |
        v                          v                           v
+---------------+        +-------------------+       +-------------------+
|  CV Pipeline  |        |  Audio & Speech   |       |  Multi-LLM Router |
| (MediaPipe)   |        |  (Whisper & Pitch)|       |  (Evaluator)      |
+---------------+        +-------------------+       +---------+---------+
        |                          |                           |
        +-----------------+--------+---------------------------+
                          |
                          v
               +-----------------------+
               | Combined Session      |
               | Analyzer & Persistence|
               +-----------------------+
```

---

## Component Deep-Dive

### 1. Visual Computer Vision Analysis (`backend/vision`)
- **Posture & Stability**: Uses MediaPipe Pose Landmark Detection to compute shoulder tilt, torso alignment, and body movement stability.
- **Eye Contact & Head Pose**: Tracks facial mesh geometry, calculating eye gaze vectors and head pitch/yaw/roll rotations.
- **Expression Analysis**: Evaluates facial landmark changes to estimate confidence, smile metrics, and emotional state.

### 2. Audio Processing & Speech Transcription (`backend/audio`)
- **Local Whisper STT**: Transcribes recorded responses locally with confidence scoring, word-per-minute (WPM) speed estimation, and filler word detection.
- **Audio Pitch & Clarity**: Analyzes spectral centroid, pitch variation, and vocal volume stability using `librosa` and `soundfile`.

### 3. Local Neural Text-to-Speech (`backend/tts`)
- **Kokoro ONNX Engine**: Generates natural speech offline without external voice APIs. Models (`kokoro-v1.0.onnx` and `voices-v1.0.bin`) are automatically downloaded and cached locally.

### 4. Multi-LLM Evaluation Engine (`backend/llm`)
- Supports dynamically routing answer evaluations across **OpenAI**, **Groq**, **Gemini**, **Anthropic**, and **Ollama**.
- Performs detailed STAR (Situation, Task, Action, Result) methodology analysis, generating targeted feedback and actionable recommendations.

### 5. Centralized Configuration & Persistence
- Configured via `.env` and `backend.centralized_config`.
- Session data is saved as structured JSON files under `data/sessions/`, enabling full session reload, review, and deletion.
