"""
Beacon Configuration — loads settings from environment variables / .env file.
"""

import os
from pathlib import Path
from dotenv import load_dotenv

# Load .env from the backend directory
_env_path = Path(__file__).resolve().parent.parent / ".env"
if _env_path.exists():
    load_dotenv(_env_path)
else:
    # Fall back to .env.example for first-run convenience
    _example = Path(__file__).resolve().parent.parent / ".env.example"
    if _example.exists():
        load_dotenv(_example)


class Settings:
    """Application-wide settings resolved once at import time."""

    # --- Core ---
    DEMO_MODE: bool = os.getenv("DEMO_MODE", "true").lower() in ("true", "1", "yes")
    SECRET_KEY: str = os.getenv("SECRET_KEY", "beacon-dev-secret-change-me")

    # --- Database ---
    DATABASE_PATH: str = os.getenv(
        "DATABASE_PATH",
        str(Path(__file__).resolve().parent.parent / "beacon.db"),
    )

    # --- API Keys (unused in demo mode) ---
    ANTHROPIC_API_KEY: str = os.getenv("ANTHROPIC_API_KEY", "")
    OPENAI_API_KEY: str = os.getenv("OPENAI_API_KEY", "")
    TAVILY_API_KEY: str = os.getenv("TAVILY_API_KEY", "")

    # --- CORS ---
    FRONTEND_ORIGIN: str = os.getenv("FRONTEND_ORIGIN", "http://localhost:3000")

    # --- Rate Limiting ---
    RATE_LIMIT_VERIFY: str = os.getenv("RATE_LIMIT_VERIFY", "30/minute")
    RATE_LIMIT_BROWSE: str = os.getenv("RATE_LIMIT_BROWSE", "100/minute")

    # --- Server ---
    HOST: str = os.getenv("HOST", "0.0.0.0")
    PORT: int = int(os.getenv("PORT", "8000"))

    # --- Upload limits ---
    MAX_TEXT_LENGTH: int = 50_000
    MAX_AUDIO_SIZE: int = 25 * 1024 * 1024   # 25 MB
    MAX_VIDEO_SIZE: int = 100 * 1024 * 1024   # 100 MB
    ALLOWED_AUDIO_EXTS: set = {".mp3", ".wav", ".ogg"}
    ALLOWED_VIDEO_EXTS: set = {".mp4", ".webm"}


settings = Settings()
