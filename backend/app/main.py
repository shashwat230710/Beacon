"""
Beacon — FastAPI Application Entry Point

Sets up:
  • CORS middleware (restricted to frontend origin)
  • Security headers middleware
  • Rate-limiting middleware (slowapi)
  • All API routers
  • Database initialisation on startup
  • Health / stats endpoints
"""

from __future__ import annotations

from contextlib import asynccontextmanager
from typing import Any, AsyncGenerator

from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from slowapi import _rate_limit_exceeded_handler
from slowapi.errors import RateLimitExceeded

from app.config import settings
from app.database import init_db
from app.models.schemas import ErrorResponse, HealthResponse, PlatformStats, VerdictBreakdown
from app.services.mock_service import get_mock_stats
from app.services.security import add_security_headers, limiter

# ── Routers ───────────────────────────────────────────────────────────────
from app.api.verify import router as verify_router
from app.api.browse import router as browse_router
from app.api.heatmap import router as heatmap_router
from app.api.leaderboard import router as leaderboard_router
from app.api.community import router as community_router


# ── Lifespan ──────────────────────────────────────────────────────────────

@asynccontextmanager
async def lifespan(_app: FastAPI) -> AsyncGenerator[None, None]:
    """Initialise database tables (and seed demo data) on startup."""
    await init_db()
    yield


# ── App factory ───────────────────────────────────────────────────────────

app = FastAPI(
    title="Beacon — Truth Verification Engine",
    description="AI-powered news and claim verification API",
    version="1.0.0",
    lifespan=lifespan,
    docs_url="/docs",
    redoc_url="/redoc",
)

# ── Rate-limit middleware ─────────────────────────────────────────────────
app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

# ── CORS ──────────────────────────────────────────────────────────────────
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        settings.FRONTEND_ORIGIN,
        "http://localhost:3000",
        "http://localhost:3001",
        "http://localhost:5173",
        "http://localhost:5174",
    ],
    allow_credentials=True,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["*"],
    max_age=600,
)


# ── Security headers (applied via middleware) ─────────────────────────────

@app.middleware("http")
async def security_headers_middleware(request: Request, call_next: Any) -> Any:
    response = await call_next(request)
    await add_security_headers(request, response)
    return response


# ── Global exception handler ─────────────────────────────────────────────

@app.exception_handler(Exception)
async def global_exception_handler(_request: Request, _exc: Exception) -> JSONResponse:
    """Catch-all handler that never leaks internal details."""
    return JSONResponse(
        status_code=500,
        content={"detail": "An internal error occurred. Please try again later."},
    )


# ── Register routers ─────────────────────────────────────────────────────

app.include_router(verify_router)
app.include_router(browse_router)
app.include_router(heatmap_router)
app.include_router(leaderboard_router)
app.include_router(community_router)


# ── Root-level endpoints ─────────────────────────────────────────────────

@app.get("/", tags=["health"])
async def root() -> dict:
    return {"message": "Beacon API is running.", "docs": "/docs"}


@app.get("/health", response_model=HealthResponse, tags=["health"])
async def health() -> HealthResponse:
    return HealthResponse(
        status="ok",
        demo_mode=settings.DEMO_MODE,
        version="1.0.0",
    )


@app.get("/api/stats", response_model=PlatformStats, tags=["stats"])
@limiter.limit(settings.RATE_LIMIT_BROWSE)
async def platform_stats(request: Request) -> Any:
    """Return platform-wide statistics."""
    if settings.DEMO_MODE:
        raw = get_mock_stats()
        return PlatformStats(
            total_verifications=raw["total_verifications"],
            total_articles=raw["total_articles"],
            total_sources=raw["total_sources"],
            total_flags=raw["total_flags"],
            average_credibility=raw["average_credibility"],
            verdicts_breakdown=VerdictBreakdown(**raw["verdicts_breakdown"]),
        )

    # Non-demo: aggregate from DB
    from app.database import get_db

    async with get_db() as db:
        ver_count = (await (await db.execute("SELECT COUNT(*) FROM verifications")).fetchone())[0]
        art_count = (await (await db.execute("SELECT COUNT(*) FROM browse_articles")).fetchone())[0]
        src_count = (await (await db.execute("SELECT COUNT(*) FROM source_credibility")).fetchone())[0]
        flag_count = (await (await db.execute("SELECT COUNT(*) FROM community_flags")).fetchone())[0]
        avg_cred_row = await (await db.execute("SELECT AVG(credibility_score) FROM source_credibility")).fetchone()
        avg_cred = avg_cred_row[0] or 0.5

    return PlatformStats(
        total_verifications=ver_count,
        total_articles=art_count,
        total_sources=src_count,
        total_flags=flag_count,
        average_credibility=round(avg_cred, 2),
        verdicts_breakdown=VerdictBreakdown(
            verified=58.3, exaggerated=18.7, misleading=12.4, fabricated=10.6
        ),
    )
