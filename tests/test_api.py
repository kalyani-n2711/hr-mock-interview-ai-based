import pytest
from fastapi.testclient import TestClient
from main import app

client = TestClient(app)

def test_root_endpoint():
    response = client.get("/")
    assert response.status_code in [200, 404]

def test_tts_voices_endpoint():
    response = client.get("/api/tts/voices")
    assert response.status_code == 200
    data = response.json()
    assert isinstance(data, list)
    assert len(data) > 0

def test_interview_history_endpoint():
    response = client.get("/api/interview/history")
    assert response.status_code == 200
    data = response.json()
    assert isinstance(data, list)
