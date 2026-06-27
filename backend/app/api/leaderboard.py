"""
Beacon API — Leaderboard endpoint

GET /api/leaderboard  — source credibility rankings
"""

from __future__ import annotations

from typing import Any

from fastapi import APIRouter, Request

from app.config import settings
from app.database import get_db
from app.models.schemas import LeaderboardEntry, LeaderboardResponse
from app.services.mock_service import get_mock_leaderboard
from app.services.security import limiter
from app.utils.helpers import utcnow_iso

router = APIRouter(prefix="/api", tags=["leaderboard"])


@router.get("/leaderboard", response_model=LeaderboardResponse)
@limiter.limit(settings.RATE_LIMIT_BROWSE)
async def leaderboard(request: Request) -> Any:
    """Return ranked source credibility data."""
    if settings.DEMO_MODE:
        raw = get_mock_leaderboard()
    else:
        async with get_db() as db:
            cursor = await db.execute(
                "SELECT * FROM source_credibility ORDER BY credibility_score DESC"
            )
            rows = await cursor.fetchall()
            raw = [
                {
                    "source_name": r["source_name"],
                    "total_checks": r["total_checks"],
                    "verified_count": r["verified_count"],
                    "credibility_score": r["credibility_score"],
                }
                for r in rows
            ]

    # Sort and assign ranks
    sorted_data = sorted(raw, key=lambda x: x["credibility_score"], reverse=True)
    entries = [
        LeaderboardEntry(rank=idx + 1, **item)
        for idx, item in enumerate(sorted_data)
    ]

    return LeaderboardResponse(entries=entries, last_updated=utcnow_iso())
