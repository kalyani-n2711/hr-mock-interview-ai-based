"""
MockMate AI Centralized Production Logging Configuration
Provides JSON formatted structured logging for production and human-readable logging for local dev.
"""

import sys
import logging
import json
from datetime import datetime
from backend.centralized_config import CentralizedConfig

class JSONFormatter(logging.Formatter):
    """Custom JSON log formatter for production monitoring and log ingestion."""
    def format(self, record):
        log_obj = {
            "timestamp": datetime.utcnow().isoformat() + "Z",
            "level": record.levelname,
            "name": record.name,
            "message": record.getMessage(),
            "module": record.module,
            "funcName": record.funcName,
            "lineNo": record.lineno
        }
        if record.exc_info:
            log_obj["exception"] = self.formatException(record.exc_info)
        return json.dumps(log_obj)

def setup_production_logging():
    """Initializes root logger with appropriate handlers based on environment."""
    log_level = getattr(logging, CentralizedConfig.LOG_LEVEL.upper(), logging.INFO)
    root_logger = logging.getLogger()
    root_logger.setLevel(log_level)

    # Clear existing handlers
    root_logger.handlers = []

    console_handler = logging.StreamHandler(sys.stdout)
    console_handler.setLevel(log_level)

    if CentralizedConfig.ENV.lower() == "production":
        console_handler.setFormatter(JSONFormatter())
    else:
        fmt = logging.Formatter("[%(asctime)s] [%(levelname)s] [%(name)s]: %(message)s")
        console_handler.setFormatter(fmt)

    root_logger.addHandler(console_handler)

    # Disable overly verbose third-party loggers
    logging.getLogger("urllib3").setLevel(logging.WARNING)
    logging.getLogger("httpx").setLevel(logging.WARNING)
    logging.getLogger("multipart").setLevel(logging.WARNING)

    return root_logger

# Initialize logging on import
logger = setup_production_logging()
