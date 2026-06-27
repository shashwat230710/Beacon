"""
Beacon Database — async SQLite via aiosqlite.

Provides:
    get_db()          → async context-manager yielding a connection
    init_db()         → creates tables & seeds demo data on first run
"""

from __future__ import annotations

import aiosqlite
from contextlib import asynccontextmanager
from typing import AsyncGenerator

from app.config import settings

# ---------------------------------------------------------------------------
# DDL
# ---------------------------------------------------------------------------

_TABLES_SQL = """
CREATE TABLE IF NOT EXISTS verifications (
    id TEXT PRIMARY KEY,
    input_type TEXT NOT NULL,
    raw_input TEXT NOT NULL,
    claims_json TEXT,
    verdict_json TEXT,
    overall_score REAL,
    annotated_html TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    source_url TEXT
);

CREATE TABLE IF NOT EXISTS browse_articles (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    source TEXT NOT NULL,
    source_url TEXT,
    summary TEXT,
    category TEXT,
    verdict TEXT,
    verdict_score REAL,
    image_url TEXT,
    published_at TIMESTAMP,
    verified_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS source_credibility (
    source_name TEXT PRIMARY KEY,
    total_checks INTEGER DEFAULT 0,
    verified_count INTEGER DEFAULT 0,
    credibility_score REAL DEFAULT 0.5,
    last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS community_flags (
    id TEXT PRIMARY KEY,
    verification_id TEXT NOT NULL,
    reason TEXT NOT NULL,
    flag_count INTEGER DEFAULT 1,
    status TEXT DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
"""


# ---------------------------------------------------------------------------
# Connection helper
# ---------------------------------------------------------------------------

@asynccontextmanager
async def get_db() -> AsyncGenerator[aiosqlite.Connection, None]:
    """Yield an aiosqlite connection with row_factory set to Row."""
    db = await aiosqlite.connect(settings.DATABASE_PATH)
    db.row_factory = aiosqlite.Row
    try:
        yield db
    finally:
        await db.close()


# ---------------------------------------------------------------------------
# Initialisation
# ---------------------------------------------------------------------------

async def init_db() -> None:
    """Create tables and seed demo data if in demo mode."""
    async with get_db() as db:
        await db.executescript(_TABLES_SQL)
        await db.commit()

        if settings.DEMO_MODE:
            await _seed_demo_data(db)


async def _seed_demo_data(db: aiosqlite.Connection) -> None:
    """Insert mock rows only when the tables are empty."""
    from app.services.mock_service import (
        get_mock_browse_articles,
        get_mock_leaderboard,
    )

    # ----- browse_articles -----
    cursor = await db.execute("SELECT COUNT(*) FROM browse_articles")
    row = await cursor.fetchone()
    if row[0] == 0:
        articles = get_mock_browse_articles()
        for a in articles:
            await db.execute(
                """INSERT INTO browse_articles
                   (id, title, source, source_url, summary, category,
                    verdict, verdict_score, image_url, published_at)
                   VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)""",
                (
                    a["id"],
                    a["title"],
                    a["source"],
                    a.get("source_url", ""),
                    a["summary"],
                    a["category"],
                    a["verdict"],
                    a["verdict_score"],
                    a.get("image_url", ""),
                    a.get("published_at", ""),
                ),
            )
        await db.commit()

    # ----- source_credibility -----
    cursor = await db.execute("SELECT COUNT(*) FROM source_credibility")
    row = await cursor.fetchone()
    if row[0] == 0:
        sources = get_mock_leaderboard()
        for s in sources:
            await db.execute(
                """INSERT INTO source_credibility
                   (source_name, total_checks, verified_count,
                    credibility_score)
                   VALUES (?, ?, ?, ?)""",
                (
                    s["source_name"],
                    s["total_checks"],
                    s["verified_count"],
                    s["credibility_score"],
                ),
            )
        await db.commit()
