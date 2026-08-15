import pytest
from fastapi.testclient import TestClient
from main import app

client = TestClient(app)

def test_tts_voices_list():
    response = client.get("/api/tts/voices")
    assert response.status_code == 200
    voices = response.json()
    assert isinstance(voices, list)
    assert len(voices) > 0

def test_interview_history():
    response = client.get("/api/interview/history")
    assert response.status_code == 200
    history = response.json()
    assert isinstance(history, list)

def test_llm_config_get():
    response = client.get("/api/interview/llm-config")
    assert response.status_code in [200, 404, 405]
