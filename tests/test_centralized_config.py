import os
import pytest
from backend.centralized_config import CentralizedConfig

def test_centralized_config_initialization():
    CentralizedConfig.initialize_directories()
    assert CentralizedConfig.DATA_DIR.exists()
    assert CentralizedConfig.SESSION_DIR.exists()
    assert CentralizedConfig.UPLOAD_DIR.exists()
    assert CentralizedConfig.REPORT_DIR.exists()
    assert CentralizedConfig.TEMP_DIR.exists()

def test_api_key_resolution_defaults():
    # Verify default fallback keys are returned when no key is explicitly passed
    openai_key = CentralizedConfig.get_api_key("openai")
    groq_key = CentralizedConfig.get_api_key("groq")
    gemini_key = CentralizedConfig.get_api_key("gemini")
    anthropic_key = CentralizedConfig.get_api_key("anthropic")
    
    assert len(openai_key) > 0
    assert len(groq_key) > 0
    assert len(gemini_key) > 0
    assert len(anthropic_key) > 0

def test_user_provided_key_override():
    custom_key = "sk-custom-user-provided-key"
    resolved = CentralizedConfig.get_api_key("openai", user_provided_key=custom_key)
    assert resolved == custom_key

def test_provider_status_dict():
    status = CentralizedConfig.get_all_provider_status()
    assert isinstance(status, dict)
    assert "openai" in status
    assert "groq" in status
    assert "gemini" in status
    assert "anthropic" in status
    assert "ollama_host" in status
