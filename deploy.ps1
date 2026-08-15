# ==============================================================================
# MockMate AI Production Deployment Script (Windows PowerShell)
# ==============================================================================

$ErrorActionPreference = "Stop"

Write-Host "🚀 Initializing MockMate AI Production Deployment..." -ForegroundColor Green

# 1. Check Python
try {
    $pyVersion = python --version
    Write-Host "✅ Python detected: $pyVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Python 3 is not installed or not in PATH." -ForegroundColor Red
    exit 1
}

# 2. Virtual Environment Setup
if (-not (Test-Path "venv")) {
    Write-Host "📦 Creating Python virtual environment..." -ForegroundColor Yellow
    python -m venv venv
}

Write-Host "🔄 Activating virtual environment..." -ForegroundColor Yellow
& ".\venv\Scripts\Activate.ps1"

# 3. Dependency Installation
Write-Host "📥 Installing required dependencies..." -ForegroundColor Yellow
python -m pip install --upgrade pip
python -m pip install -r requirements.txt

# 4. Model Downloads & Verification
Write-Host "🧠 Verifying neural models (Kokoro ONNX & Whisper)..." -ForegroundColor Yellow
python download_models.py

# 5. Build static frontend bundle if npm available
if ((Test-Path "frontend") -and (Get-Command npm -ErrorAction SilentlyContinue)) {
    Write-Host "🎨 Building frontend production bundle..." -ForegroundColor Yellow
    Push-Location frontend
    npm install
    npm run build
    Pop-Location
} else {
    Write-Host "ℹ️  Skipping frontend npm build (using pre-compiled bundle)." -ForegroundColor Cyan
}

# 6. Launch Application
Write-Host "🚀 Starting MockMate AI application server on port 7860..." -ForegroundColor Green
python app.py
