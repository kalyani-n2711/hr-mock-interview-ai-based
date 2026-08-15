import pytest
from fastapi import FastAPI
from fastapi.testclient import TestClient
from backend.health import router as health_router

app = FastAPI()
app.include_router(health_router)
client = TestClient(app)

def test_health_endpoint():
    response = client.get("/api/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "healthy"
    assert data["service"] == "MockMate AI"
    assert "system" in data
    assert "storage" in data
    assert "models" in data
    assert "llm_providers" in data

def test_liveness_probe():
    response = client.get("/api/health/liveness")
    assert response.status_code == 200
    assert response.json() == {"status": "alive"}

def test_readiness_probe():
    response = client.get("/api/health/readiness")
    assert response.status_code == 200
    assert response.json()["status"] in ["ready", "not_ready"]
