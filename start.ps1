Write-Host "========================================"
Write-Host "  MockMate AI - Unified Interview Analyzer"
Write-Host "========================================"

$ROOT = Split-Path -Parent $MyInvocation.MyCommand.Path

# 1. Detect or create Virtual Environment
$VENV = ""
$LocalVenv = Join-Path $ROOT "venv"
$ParentVenv = Join-Path $ROOT "..\venv"

if (Test-Path $LocalVenv) {
    $VENV = $LocalVenv
} elseif (Test-Path $ParentVenv) {
    $VENV = $ParentVenv
} else {
    Write-Host "Virtual environment not found. Creating in $LocalVenv..." -ForegroundColor Yellow
    python -m venv $LocalVenv
    $VENV = $LocalVenv
}

# 2. Check & Install dependencies
Write-Host "[1/3] Checking dependencies..." -ForegroundColor Cyan
$PIP = Join-Path $VENV "Scripts\pip.exe"
$ReqPath = Join-Path $ROOT "requirements.txt"
& $PIP install -r $ReqPath -q

# 3. Download & verify Kokoro models
Write-Host "[2/3] Verifying Kokoro TTS models..." -ForegroundColor Cyan
$PYTHON = Join-Path $VENV "Scripts\python.exe"
$Downloader = Join-Path $ROOT "download_models.py"
& $PYTHON $Downloader

# 4. Start backend server
Write-Host "[3/3] Starting server on http://localhost:8000" -ForegroundColor Green
$UVICORN = Join-Path $VENV "Scripts\uvicorn.exe"
Set-Location $ROOT
& $UVICORN main:app --host 0.0.0.0 --port 8000 --reload
