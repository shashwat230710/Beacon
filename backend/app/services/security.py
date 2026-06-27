"""
Beacon Security Service — rate limiting, input sanitisation, header hardening.
"""

from __future__ import annotations

import re
from typing import Optional

import bleach
from fastapi import Request, Response
from slowapi import Limiter
from slowapi.util import get_remote_address

from app.config import settings

# ---------------------------------------------------------------------------
# Rate Limiter (keyed by client IP)
# ---------------------------------------------------------------------------

limiter = Limiter(key_func=get_remote_address)


# ---------------------------------------------------------------------------
# Input Sanitisation
# ---------------------------------------------------------------------------

# Allowed tags: none — we strip everything
_ALLOWED_TAGS: list[str] = []
_ALLOWED_ATTRS: dict[str, list[str]] = {}


def sanitise_text(text: str, max_length: int | None = None) -> str:
    """
    Strip HTML tags, collapse whitespace, and enforce length limits.
    """
    max_length = max_length or settings.MAX_TEXT_LENGTH
    cleaned = bleach.clean(text, tags=_ALLOWED_TAGS, attributes=_ALLOWED_ATTRS, strip=True)
    cleaned = re.sub(r"\s+", " ", cleaned).strip()
    return cleaned[:max_length]


def sanitise_url(url: str) -> Optional[str]:
    """
    Basic URL sanitisation: allow only http(s) schemes, cap length.
    Returns ``None`` for invalid URLs.
    """
    url = url.strip()[:2048]
    if not re.match(r"^https?://[^\s<>\"']+$", url):
        return None
    return url


def validate_file_extension(filename: str, allowed_exts: set[str]) -> bool:
    """Check that the file extension is in the allowed set."""
    ext = "." + filename.rsplit(".", 1)[-1].lower() if "." in filename else ""
    return ext in allowed_exts


def validate_file_size(size: int, max_size: int) -> bool:
    """Return True if file size is within limit."""
    return 0 < size <= max_size


# ---------------------------------------------------------------------------
# Security Headers Middleware Helper
# ---------------------------------------------------------------------------

async def add_security_headers(_request: Request, response: Response) -> None:
    """Attach hardened security headers to every response."""
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["X-Frame-Options"] = "DENY"
    response.headers["X-XSS-Protection"] = "1; mode=block"
    response.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"
    response.headers["Permissions-Policy"] = "camera=(), microphone=(), geolocation=()"
    response.headers["Content-Security-Policy"] = (
        "default-src 'self'; "
        "script-src 'self'; "
        "style-src 'self' 'unsafe-inline'; "
        "img-src 'self' https: data:; "
        "connect-src 'self'"
    )


# ---------------------------------------------------------------------------
# Error Masking
# ---------------------------------------------------------------------------

def safe_error(detail: str = "An internal error occurred.") -> dict:
    """Return a generic error dict that never leaks internals."""
    return {"detail": detail}
