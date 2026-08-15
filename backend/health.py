"""
MockMate AI Extended Health & Production Monitoring Endpoints
"""

import sys
import shutil
import platform
from datetime import datetime
from fastapi import APIRouter
from backend.centralized_config import CentralizedConfig

router = APIRouter(prefix="/api/health", tags=["Health & Monitoring"])

START_TIME = datetime.utcnow()

@router.get("")
@router.get("/")
async def health_check():
    """Returns application status, uptime, system resources, and model state."""
    uptime_seconds = (datetime.utcnow() - START_TIME).total_seconds()
    
    # Disk Usage
    disk_total, disk_used, disk_free = shutil.disk_usage(CentralizedConfig.BASE_DIR)
    
    # Model Presence Checks
    kokoro_onnx_exists = CentralizedConfig.KOKORO_MODEL_PATH.exists()
    kokoro_voices_exists = CentralizedConfig.KOKORO_VOICES_PATH.exists()
    
    # Provider key status
    provider_status = CentralizedConfig.get_all_provider_status()

    return {
        "status": "healthy",
        "service": "MockMate AI",
        "version": "2.0.0",
        "environment": CentralizedConfig.ENV,
        "uptime_seconds": round(uptime_seconds, 2),
        "system": {
            "python_version": sys.version.split()[0],
            "platform": platform.platform(),
            "architecture": platform.architecture()[0],
        },
        "storage": {
            "total_gb": round(disk_total / (1024**3), 2),
            "free_gb": round(disk_free / (1024**3), 2),
            "used_gb": round(disk_used / (1024**3), 2),
        },
        "models": {
            "kokoro_onnx_present": kokoro_onnx_exists,
            "kokoro_voices_present": kokoro_voices_exists,
            "whisper_size": CentralizedConfig.WHISPER_MODEL_SIZE
        },
        "llm_providers": provider_status
    }

@router.get("/liveness")
async def liveness_probe():
    """Simple K8s/Docker liveness probe endpoint."""
    return {"status": "alive"}

@router.get("/readiness")
async def readiness_probe():
    """Simple K8s/Docker readiness probe endpoint."""
    ready = CentralizedConfig.SESSION_DIR.exists()
    return {"status": "ready" if ready else "not_ready"}
