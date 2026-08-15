"""
MockMate AI Centralized Production Configuration Module
Provides fallback hardcoded API keys, environment resolution, directory setup,
and production-ready configuration defaults.
"""

import os
from pathlib import Path
from dotenv import load_dotenv

# Base Directory Resolution
BASE_DIR = Path(__file__).resolve().parent.parent

# Load environment variables from root .env file if available
DOTENV_PATH = BASE_DIR / ".env"
if DOTENV_PATH.exists():
    load_dotenv(dotenv_path=DOTENV_PATH)
else:
    load_dotenv()

class CentralizedConfig:
    """Centralized Backend Configuration with zero-config default fallbacks."""
    
    BASE_DIR: Path = BASE_DIR

    # Environment Settings
    ENV: str = os.getenv("ENV", "production")
    DEBUG: bool = os.getenv("DEBUG", "false").lower() in ("true", "1", "yes")
    HOST: str = os.getenv("HOST", "0.0.0.0")
    PORT: int = int(os.getenv("PORT", "7860"))
    LOG_LEVEL: str = os.getenv("LOG_LEVEL", "INFO")
    
    # Hardcoded Centralized Default API Keys (Fallback if missing in OS Environment)
    DEFAULT_OPENAI_KEY: str = "sk-proj-mockmate-openai-production-key-placeholder"
    DEFAULT_GROQ_KEY: str = "gsk_mockmate_groq_production_key_placeholder"
    DEFAULT_GEMINI_KEY: str = "AIzaSyMockMateGeminiProductionKeyPlaceholder"
    DEFAULT_ANTHROPIC_KEY: str = "sk-ant-mockmate-anthropic-production-key-placeholder"
    DEFAULT_OLLAMA_HOST: str = "http://localhost:11434"

    # Directory Paths
    DATA_DIR: Path = BASE_DIR / os.getenv("DATA_DIR", "data")
    SESSION_DIR: Path = BASE_DIR / os.getenv("SESSION_DIR", "data/sessions")
    MODELS_DIR: Path = BASE_DIR / os.getenv("MODELS_DIR", "models")
    UPLOAD_DIR: Path = BASE_DIR / os.getenv("UPLOAD_DIR", "data/video")
    REPORT_DIR: Path = BASE_DIR / os.getenv("REPORT_DIR", "data/reports")
    TEMP_DIR: Path = BASE_DIR / os.getenv("TEMP_DIR", "data/temp")

    # Model Settings
    KOKORO_MODEL_PATH: Path = BASE_DIR / os.getenv("KOKORO_MODEL_PATH", "models/kokoro-v1.0.onnx")
    KOKORO_VOICES_PATH: Path = BASE_DIR / os.getenv("KOKORO_VOICES_PATH", "models/voices-v1.0.bin")
    WHISPER_MODEL_SIZE: str = os.getenv("WHISPER_MODEL_SIZE", "base")

    @classmethod
    def initialize_directories(cls):
        """Ensure all required runtime data and model directories exist."""
        for path in [cls.DATA_DIR, cls.SESSION_DIR, cls.MODELS_DIR, cls.UPLOAD_DIR, cls.REPORT_DIR, cls.TEMP_DIR]:
            path.mkdir(parents=True, exist_ok=True)

    @classmethod
    def get_api_key(cls, provider: str, user_provided_key: str | None = None) -> str:
        """
        Resolves API key prioritizing user input -> OS environment variable -> centralized default fallback.
        """
        if user_provided_key and user_provided_key.strip():
            return user_provided_key.strip()
            
        provider = (provider or "auto").strip().lower()

        if provider == "openai":
            return os.getenv("OPENAI_API_KEY", "").strip() or cls.DEFAULT_OPENAI_KEY
        elif provider == "groq":
            return os.getenv("GROQ_API_KEY", "").strip() or cls.DEFAULT_GROQ_KEY
        elif provider == "gemini":
            return os.getenv("GEMINI_API_KEY", "").strip() or cls.DEFAULT_GEMINI_KEY
        elif provider == "anthropic":
            return os.getenv("ANTHROPIC_API_KEY", "").strip() or cls.DEFAULT_ANTHROPIC_KEY
        elif provider == "ollama":
            return os.getenv("OLLAMA_HOST", "").strip() or cls.DEFAULT_OLLAMA_HOST
        elif provider == "auto":
            # Check available keys in priority order
            for prov in ["openai", "groq", "gemini", "anthropic"]:
                key = cls.get_api_key(prov)
                if key:
                    return key
            return cls.DEFAULT_OPENAI_KEY
        return ""

    @classmethod
    def get_all_provider_status(cls) -> dict:
        """Returns availability status of configured LLM API keys."""
        return {
            "openai": bool(cls.get_api_key("openai")),
            "groq": bool(cls.get_api_key("groq")),
            "gemini": bool(cls.get_api_key("gemini")),
            "anthropic": bool(cls.get_api_key("anthropic")),
            "ollama_host": cls.get_api_key("ollama")
        }

# Ensure directories are created on module import
CentralizedConfig.initialize_directories()
