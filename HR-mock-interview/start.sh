#!/bin/bash
set -e

ROOT="$(cd "$(dirname "$0")" && pwd)"

echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  MockMate AI — Unified Interview Analyzer"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

# 1. Detect or create Virtual Environment
if [ -d "$ROOT/venv" ]; then
    VENV="$ROOT/venv"
elif [ -d "$ROOT/../venv" ]; then
    VENV="$ROOT/../venv"
else
    echo "Creating Python virtual environment in $ROOT/venv..."
    python3 -m venv "$ROOT/venv"
    VENV="$ROOT/venv"
fi

# 2. Check & Install dependencies
echo "[1/3] Checking dependencies..."
"$VENV/bin/pip" install -r "$ROOT/requirements.txt" -q

# 3. Download & verify Kokoro models
echo "[2/3] Verifying Kokoro TTS models..."
"$VENV/bin/python" "$ROOT/download_models.py"

# 4. Start backend server
echo "[3/3] Starting server on http://localhost:8000"
cd "$ROOT"
"$VENV/bin/uvicorn" main:app --host 0.0.0.0 --port 8000 --reload