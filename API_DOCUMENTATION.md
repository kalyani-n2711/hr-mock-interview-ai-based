# MockMate AI — API Specification Reference

MockMate AI exposes a RESTful FastAPI backend server operating on default port `7860`.

---

## Health & System Endpoints

### `GET /api/health`
Returns system status, disk usage, model availability, and LLM key configurations.
- **Response `200 OK`**:
```json
{
  "status": "healthy",
  "service": "MockMate AI",
  "version": "2.0.0",
  "environment": "production",
  "uptime_seconds": 142.5,
  "storage": { "total_gb": 476.2, "free_gb": 120.4 },
  "models": { "kokoro_onnx_present": true, "kokoro_voices_present": true }
}
```

### `GET /api/health/liveness`
Simple liveness check returning `{"status": "alive"}`.

### `GET /api/health/readiness`
Simple readiness check returning `{"status": "ready"}`.

---

## Text-To-Speech (TTS) Endpoints

### `GET /api/tts/voices`
Returns available Kokoro ONNX neural speech synthesis voices.
- **Response `200 OK`**: Array of voice objects `[{"id": "af_heart", "name": "Heart (Female)"}, ...]`.

### `POST /api/tts/speak`
Synthesizes WAV audio from input text.
- **Payload**: `{"text": "Tell me about yourself.", "voice": "af_heart", "speed": 1.0}`
- **Response `200 OK`**: Audio WAV stream (`audio/wav`).

---

## Interview Session Endpoints

### `GET /api/interview/history`
Returns list of all saved interview session reports.

### `POST /api/interview/evaluate-session`
Submits session responses for STAR methodology evaluation and report generation.

### `POST /api/interview/generate-questions`
Generates targeted interview question lists based on topic/role using configured LLM.
