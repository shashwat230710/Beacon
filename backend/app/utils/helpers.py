"""
Beacon Utility Helpers — shared pure-functions used across the codebase.
"""

from __future__ import annotations

import hashlib
import re
import uuid
from datetime import datetime, timezone


def generate_id(prefix: str = "ver") -> str:
    """Return a short, URL-safe unique id like ``ver_a3f9c1``."""
    raw = uuid.uuid4().hex[:10]
    return f"{prefix}_{raw}"


def utcnow() -> datetime:
    """Timezone-aware UTC timestamp."""
    return datetime.now(timezone.utc)


def utcnow_iso() -> str:
    """ISO-8601 string of current UTC time."""
    return utcnow().isoformat()


def sha256_hex(text: str) -> str:
    """SHA-256 hex digest of *text*."""
    return hashlib.sha256(text.encode()).hexdigest()


def truncate(text: str, max_len: int = 200) -> str:
    """Truncate text with an ellipsis if it exceeds *max_len*."""
    if len(text) <= max_len:
        return text
    return text[: max_len - 1] + "…"


def strip_html(text: str) -> str:
    """Remove HTML tags from *text* (simple regex fallback)."""
    return re.sub(r"<[^>]+>", "", text)


def clamp(value: float, lo: float = 0.0, hi: float = 1.0) -> float:
    """Clamp *value* between *lo* and *hi*."""
    return max(lo, min(hi, value))


def percentage(part: float, whole: float) -> float:
    """Return percentage rounded to 1 decimal, safe against division by zero."""
    if whole == 0:
        return 0.0
    return round((part / whole) * 100, 1)
