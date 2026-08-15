#!/usr/bin/env bash
# ==============================================================================
# MockMate AI Production Deployment Script (Linux / macOS)
# ==============================================================================

set -e

echo "🚀 Initializing MockMate AI Production Deployment..."

# 1. Check Python installation
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 is not installed or not in PATH."
    exit 1
fi

PYTHON_VERSION=$(python3 -c 'import sys; print(f"{sys.version_info.major}.{sys.version_info.minor}")')
echo "✅ Python version: $PYTHON_VERSION"

# 2. Virtual Environment Setup
if [ ! -d "venv" ]; then
    echo "📦 Creating python virtual environment..."
    python3 -m venv venv
fi

echo "🔄 Activating virtual environment..."
source venv/bin/activate

# 3. Upgrade pip and install dependencies
echo "📥 Installing required packages..."
pip install --upgrade pip
pip install -r requirements.txt

# 4. Download / Verify neural speech and CV models
echo "🧠 Verifying ONNX neural models..."
python download_models.py

# 5. Build static frontend assets if node/npm available
if [ -d "frontend" ] && command -v npm &> /dev/null; then
    echo "🎨 Building frontend static bundle..."
    (cd frontend && npm install && npm run build)
else
    echo "ℹ️  Skipping frontend npm build (using existing pre-compiled static bundle if present)."
fi

# 6. Docker deployment option check
if [ "$1" == "--docker" ]; then
    echo "🐳 Launching MockMate AI via Docker Compose..."
    docker-compose -f docker-compose.yml up -d --build
    echo "✨ MockMate AI is running in Docker at http://localhost:7860"
else
    echo "🚀 Starting MockMate AI application server..."
    python app.py
fi
