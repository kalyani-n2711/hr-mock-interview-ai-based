# Use Python 3.10 slim image
FROM python:3.10-slim

# Prevent Python from writing .pyc files and enable unbuffered logging
ENV PYTHONUNBUFFERED=1
ENV PYTHONDONTWRITEBYTECODE=1

# Install system dependencies (ffmpeg is required for audio extraction, libgl1/libglib2.0-0 for OpenCV)
RUN apt-get update && apt-get install -y --no-install-recommends \
    ffmpeg \
    libgl1 \
    libglib2.0-0 \
    build-essential \
    && rm -rf /lib/apt/lists/*

# Set working directory inside the container
WORKDIR /app

# Copy python requirements and install them
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy all application code
COPY . .

# Run model downloader during build time to pre-cache Kokoro ONNX and MediaPipe models
# This avoids downloading large files (~370MB) at runtime and speeds up container startup
RUN python download_models.py

# Expose port 7860 (Hugging Face Space default port)
EXPOSE 7860

# Run uvicorn server on port 7860
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "7860"]
