---
title: MockMate AI
emoji: 🎓
colorFrom: blue
colorTo: indigo
sdk: gradio
sdk_version: 4.19.2
app_file: app.py
pinned: false
---

# MockMate AI — Unified Interview Analyzer

MockMate AI is an advanced interview prep helper that leverages computer vision and local speech processing to analyze your mock interviews. It records audio-video answers, processes facial expressions/body language, transcribes speech locally using OpenAI Whisper, synthesizes questions locally via high-quality Kokoro neural TTS, and evaluates content using your choice of LLM.

---

## Features

- **Local Neural TTS (Kokoro ONNX)**: High-quality offline voice synthesis for reading interview questions.
- **Local Speech-to-Text (Whisper)**: Fully local speech transcription with confidence levels and clarity scores.
- **Visual Analysis**: Tracking of posture, body gestures, eye contact, and head position using MediaPipe.
- **Multi-LLM Support**: Unified evaluators for OpenAI, Groq, Gemini, Anthropic, and Ollama.
- **Session History Persistence**: List, review, reopen, or delete past interview reports saved on disk.
- **Custom & AI-Generated Questions**: Upload a plain text list of questions, enter them manually, or use an LLM to generate targeted questions for any topic.

---

## Installation & Setup

### Prerequisites

- **Python**: version 3.10 or higher.
- **FFmpeg**: Required for audio extracting and conversion. (The project will attempt to auto-inject from `imageio-ffmpeg` if available, but having it installed globally on your path is recommended).

### Automated Startup

The project comes with automated startup scripts that detect/create the virtual environment, install requirements, download models, and start the FastAPI server:

#### Windows (PowerShell)
```powershell
./start.ps1
```

#### Linux / macOS (Shell)
```bash
chmod +x start.sh
./start.sh
```

---

## Configuration (`.env`)

API keys and provider settings are loaded from the `.env` file at the root. Copy the template or write these lines into your `.env` file:

```env
# OpenAI API Key
OPENAI_API_KEY=your_openai_api_key_here

# Groq API Key
GROQ_API_KEY=your_groq_api_key_here

# Gemini API Key
GEMINI_API_KEY=your_gemini_api_key_here

# Anthropic API Key
ANTHROPIC_API_KEY=your_anthropic_api_key_here

# Ollama Endpoint Host (if using Ollama locally)
OLLAMA_HOST=http://localhost:11434
```

### LLM Config Panel in UI
When launching an interview, you can configure the active LLM provider directly in the UI. If the API key is left blank in the UI, the backend will automatically load it from the corresponding variable in the `.env` file. Selecting `Auto` will check for key presence in the priority of `OpenAI -> Groq -> Gemini -> Anthropic`.

---

## Kokoro TTS Model Downloads

The neural TTS models are automatically downloaded on startup by the `start` script if they are missing or corrupt. Alternatively, you can run the download/verification script manually:

```bash
python download_models.py
```

This will download:
- `models/kokoro-v1.0.onnx` (model weights)
- `models/voices-v1.0.bin` (speaker voice definitions)

And verify their usability.

---

## Custom & Uploaded Questions

You can set up custom questions in two ways:
1. **Manual Entry**: Type or paste questions into the text field in the setup dashboard (one question per line).
2. **Text File Upload (.txt)**: Click **📂 Upload .txt** to upload a plain text file containing questions separated by line breaks.

---

## History & Persistence

All completed and partially evaluated interview sessions are saved locally on the backend in the `data/sessions/` directory in JSON format.
- Click the **History** tab in the top navigation bar to view your past reports.
- Select a session to reopen the full combined dashboard displaying overall score, visual trends timeline, audio analysis metrics, and detailed STAR analysis.
- Delete any session from history directly from the UI.
