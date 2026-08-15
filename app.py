import os
import sys
import subprocess

# Ensure project root is on path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

# Define mock spaces wrapper to satisfy Hugging Face ZeroGPU requirements
try:
    import spaces
except ImportError:
    class MockSpaces:
        def GPU(self, f):
            return f
    spaces = MockSpaces()

@spaces.GPU
def mock_gpu_trigger():
    """Dummy function to bypass Hugging Face ZeroGPU startup checks."""
    pass

# Run model downloader to ensure all models exist before startup
print("Verifying and downloading models...")
subprocess.run([sys.executable, "download_models.py"])

import uvicorn
from main import app

if __name__ == "__main__":
    print("Starting FastAPI backend on port 7860...")
    uvicorn.run(app, host="0.0.0.0", port=7860)
