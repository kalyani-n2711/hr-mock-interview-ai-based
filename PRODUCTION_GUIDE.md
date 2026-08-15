# MockMate AI — Production Deployment & Operational Manual

Welcome to the **MockMate AI** Production Manual. This document provides step-by-step instructions for deploying, managing, monitoring, and scaling MockMate AI in production environments.

---

## 1. Zero-Config Extraction & Quick Start

MockMate AI comes pre-configured with centralized default settings and hardcoded fallback API keys so that it runs out-of-the-box immediately after extracting the ZIP package.

### Prerequisites

- **Python**: 3.10 or higher.
- **FFmpeg**: System ffmpeg binary (auto-injected via `imageio-ffmpeg` if not globally installed).
- **Node.js & npm** *(Optional)*: Required only if you intend to rebuild the React frontend bundle.

### Linux / macOS Quick Start
```bash
chmod +x deploy.sh
./deploy.sh
```

### Windows Quick Start (PowerShell)
```powershell
.\deploy.ps1
```

Once started, open your web browser to **`http://localhost:7860`**.

---

## 2. Centralized Configuration (`.env`)

The project uses a single centralized configuration file (`.env` located in the root directory) managed by `backend.centralized_config`:

```env
# Server Host & Port
HOST=0.0.0.0
PORT=7860
ENV=production
LOG_LEVEL=INFO

# Centralized Multi-LLM API Keys
OPENAI_API_KEY=your_openai_key_here
GROQ_API_KEY=your_groq_key_here
GEMINI_API_KEY=your_gemini_key_here
ANTHROPIC_API_KEY=your_anthropic_key_here
OLLAMA_HOST=http://localhost:11434
```

---

## 3. Docker Container Deployment

MockMate AI features containerization with multi-stage Docker builds.

### Run with Docker Compose
```bash
docker-compose up -d --build
```

### Health & Liveness Checks
- **Liveness Probe**: `GET http://localhost:7860/api/health/liveness`
- **Readiness Probe**: `GET http://localhost:7860/api/health/readiness`
- **System Metrics & Diagnostic**: `GET http://localhost:7860/api/health`

---

## 4. Monitoring & Observability

- **Prometheus Scraper**: Metrics available via Prometheus at `http://localhost:9090`.
- **Grafana Dashboard**: Import `monitoring/grafana/dashboard.json` into Grafana to monitor system throughput, speech synthesis request latencies, and active model status.
- **Structured Logging**: Production logs are output in JSON format via `backend.logging_config`.

---

## 5. Directory Structure & Data Persistence

- `data/sessions/`: Contains JSON files for past interview sessions and STAR feedback reports.
- `data/video/`: Temporary storage for uploaded/recorded video inputs.
- `models/`: High-quality neural models (`kokoro-v1.0.onnx` and `voices-v1.0.bin`).

---

## 6. Support & Maintenance

To run automated health checks and verification test suites:
```bash
python build_production.py
```
