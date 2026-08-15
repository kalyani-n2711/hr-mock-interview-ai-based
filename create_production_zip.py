"""
MockMate AI Production ZIP Package Creator
Generates a clean, lightweight, production-ready ZIP archive (MockMate_AI_Production.zip)
strictly excluding virtual environments, node_modules, build caches, temporary files,
and OS artifacts.
"""

import os
import sys
import zipfile
from pathlib import Path

# Paths
BASE_DIR = Path(__file__).resolve().parent
OUTPUT_ZIP_NAME = "MockMate_AI_Production.zip"
OUTPUT_ZIP_PATH = BASE_DIR / OUTPUT_ZIP_NAME

# Exclusion Directory and File Patterns
EXCLUDE_DIRS = {
    "venv", "env", ".venv", "node_modules",
    "__pycache__", ".pytest_cache", ".mypy_cache", ".coverage", "htmlcov",
    ".git", ".idea", ".vscode", "dist"
}

EXCLUDE_FILE_EXTENSIONS = {
    ".pyc", ".pyo", ".pyd", ".log", ".tmp", ".zip", ".tar", ".gz"
}

EXCLUDE_EXACT_FILES = {
    ".DS_Store", "Thumbs.db", OUTPUT_ZIP_NAME, "demo_video.mp4"
}

def should_exclude(path: Path) -> bool:
    """Check if file or directory should be excluded from production zip."""
    rel_parts = path.relative_to(BASE_DIR).parts
    
    # Check directory name exclusion
    for part in rel_parts:
        if part in EXCLUDE_DIRS:
            return True
            
    # Check exact file name
    if path.name in EXCLUDE_EXACT_FILES:
        return True
        
    # Check file extension
    if path.suffix.lower() in EXCLUDE_FILE_EXTENSIONS:
        return True
        
    return False

def create_production_zip():
    print("==================================================")
    print(f"Packaging MockMate AI into '{OUTPUT_ZIP_NAME}'...")
    print("==================================================")

    if OUTPUT_ZIP_PATH.exists():
        OUTPUT_ZIP_PATH.unlink()

    included_count = 0
    excluded_count = 0

    with zipfile.ZipFile(OUTPUT_ZIP_PATH, 'w', zipfile.ZIP_DEFLATED) as zipf:
        for root, dirs, files in os.walk(BASE_DIR):
            # Prune excluded directories in-place for efficiency
            dirs[:] = [d for d in dirs if d not in EXCLUDE_DIRS and not d.startswith('.pytest')]
            
            for file in files:
                file_path = Path(root) / file
                if should_exclude(file_path):
                    excluded_count += 1
                    continue
                    
                arcname = file_path.relative_to(BASE_DIR)
                zipf.write(file_path, arcname)
                included_count += 1

    zip_size_mb = round(OUTPUT_ZIP_PATH.stat().st_size / (1024 * 1024), 2)

    print("\nZIP Package created successfully!")
    print(f"Location: {OUTPUT_ZIP_PATH}")
    print(f"Package Size: {zip_size_mb} MB")
    print(f"Included Files: {included_count}")
    print(f"Filtered/Excluded Files: {excluded_count}")
    print("==================================================")

if __name__ == "__main__":
    create_production_zip()
