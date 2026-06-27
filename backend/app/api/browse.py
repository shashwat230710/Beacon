"""
Beacon API — Browse endpoints

GET /api/browse/verified  — verified news feed
GET /api/browse/fake      — fake news feed
GET /api/browse/ai-fake   — AI-generated fake news feed
GET /api/browse/all       — all articles
"""

from __future__ import annotations

from typing import Any

from fastapi import APIRouter, Query, Request

from app.agents.browse_curator import curate_and_enrich
from app.config import settings
from app.database import get_db
from app.models.schemas import BrowseArticle, BrowseFeed
from app.services.mock_service import get_mock_articles_by_verdict, get_mock_browse_articles
from app.services.security import limiter

router = APIRouter(prefix="/api/browse", tags=["browse"])


async def _browse_from_db(
    verdict_filter: list[str] | None = None,
    page: int = 1,
    page_size: int = 20,
) -> BrowseFeed:
    """Read articles from the database, optionally filtered by verdict."""
    async with get_db() as db:
        if verdict_filter:
            placeholders = ",".join("?" for _ in verdict_filter)
            cursor = await db.execute(
                f"SELECT * FROM browse_articles WHERE verdict IN ({placeholders}) "
                "ORDER BY published_at DESC",
                verdict_filter,
            )
        else:
            cursor = await db.execute(
                "SELECT * FROM browse_articles ORDER BY published_at DESC"
            )
        rows = await cursor.fetchall()

    articles = [
        BrowseArticle(
            id=r["id"],
            title=r["title"],
            source=r["source"],
            source_url=r["source_url"],
            summary=r["summary"],
            category=r["category"],
            verdict=r["verdict"],
            verdict_score=r["verdict_score"],
            image_url=r["image_url"],
            published_at=str(r["published_at"]) if r["published_at"] else None,
            verified_at=str(r["verified_at"]) if r["verified_at"] else None,
        )
        for r in rows
    ]

    total = len(articles)
    start = (page - 1) * page_size
    end = start + page_size
    paged = articles[start:end]

    return BrowseFeed(articles=paged, total=total, page=page, page_size=page_size)


async def _browse_mock(
    verdict_key: str | None = None,
    page: int = 1,
    page_size: int = 20,
) -> BrowseFeed:
    """Fast mock path — no DB required."""
    if verdict_key:
        raw = get_mock_articles_by_verdict(verdict_key)
    else:
        raw = get_mock_browse_articles()

    curated = curate_and_enrich(raw, limit=page_size, offset=(page - 1) * page_size)
    articles = [BrowseArticle(**a) for a in curated["articles"]]
    return BrowseFeed(
        articles=articles,
        total=curated["total"],
        page=page,
        page_size=page_size,
    )


# ── Routes ─────────────────────────────────────────────────────────────────

@router.get("/verified", response_model=BrowseFeed)
@limiter.limit(settings.RATE_LIMIT_BROWSE)
async def browse_verified(
    request: Request,
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100),
) -> Any:
    if settings.DEMO_MODE:
        return await _browse_mock("verified", page, page_size)
    return await _browse_from_db(["Verified"], page, page_size)


@router.get("/fake", response_model=BrowseFeed)
@limiter.limit(settings.RATE_LIMIT_BROWSE)
async def browse_fake(
    request: Request,
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100),
) -> Any:
    if settings.DEMO_MODE:
        return await _browse_mock("fake", page, page_size)
    return await _browse_from_db(["Fabricated"], page, page_size)


@router.get("/ai-fake", response_model=BrowseFeed)
@limiter.limit(settings.RATE_LIMIT_BROWSE)
async def browse_ai_fake(
    request: Request,
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100),
) -> Any:
    if settings.DEMO_MODE:
        return await _browse_mock("ai-fake", page, page_size)
    return await _browse_from_db(["AI-Generated Fake"], page, page_size)


@router.get("/all", response_model=BrowseFeed)
@limiter.limit(settings.RATE_LIMIT_BROWSE)
async def browse_all(
    request: Request,
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100),
) -> Any:
    if settings.DEMO_MODE:
        return await _browse_mock(None, page, page_size)
    return await _browse_from_db(None, page, page_size)
