"""
Beacon API — Verify endpoints

POST /api/verify/text    — verify raw text
POST /api/verify/url     — verify content from a URL
GET  /api/verify/{id}    — retrieve a stored verification result
"""

from __future__ import annotations

import json
from typing import Any

from fastapi import APIRouter, HTTPException, Request

from app.agents.pipeline import run_verification_pipeline
from app.config import settings
from app.database import get_db
from app.models.schemas import (
    ClaimVerdict,
    ErrorResponse,
    VerdictBreakdown,
    VerificationResult,
    VerifyTextRequest,
    VerifyUrlRequest,
)
from app.services.security import limiter, sanitise_text, sanitise_url
from app.utils.helpers import utcnow_iso

router = APIRouter(prefix="/api/verify", tags=["verify"])


# ── POST /api/verify/text ──────────────────────────────────────────────────

@router.post(
    "/text",
    response_model=VerificationResult,
    responses={400: {"model": ErrorResponse}, 429: {"model": ErrorResponse}},
)
@limiter.limit(settings.RATE_LIMIT_VERIFY)
async def verify_text(request: Request, body: VerifyTextRequest) -> Any:
    """Verify a block of text for factual accuracy."""
    clean_text = sanitise_text(body.text)
    if len(clean_text) < 10:
        raise HTTPException(status_code=400, detail="Text too short after sanitisation.")

    result = await run_verification_pipeline(clean_text, input_type="text")

    # Persist to DB
    async with get_db() as db:
        await db.execute(
            """INSERT OR REPLACE INTO verifications
               (id, input_type, raw_input, claims_json, verdict_json,
                overall_score, annotated_html, created_at, source_url)
               VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)""",
            (
                result["id"],
                "text",
                clean_text,
                json.dumps(result["claims"]),
                json.dumps(result["breakdown"]),
                result["overall_score"],
                result["annotated_html"],
                result.get("created_at", utcnow_iso()),
                "",
            ),
        )
        await db.commit()

    return VerificationResult(
        id=result["id"],
        input_type="text",
        overall_score=result["overall_score"],
        breakdown=VerdictBreakdown(**result["breakdown"]),
        claims=[ClaimVerdict(**c) for c in result["claims"]],
        annotated_html=result["annotated_html"],
        created_at=result.get("created_at", utcnow_iso()),
    )


# ── POST /api/verify/url ──────────────────────────────────────────────────

@router.post(
    "/url",
    response_model=VerificationResult,
    responses={400: {"model": ErrorResponse}, 429: {"model": ErrorResponse}},
)
@limiter.limit(settings.RATE_LIMIT_VERIFY)
async def verify_url(request: Request, body: VerifyUrlRequest) -> Any:
    """Verify content fetched from a URL."""
    clean_url = sanitise_url(body.url)
    if not clean_url:
        raise HTTPException(status_code=400, detail="Invalid URL provided.")

    # In demo mode we simulate fetching content from the URL
    simulated_text = (
        f"Article content fetched from {clean_url}. "
        "The Indian government announced new economic reforms aimed at boosting GDP growth. "
        "According to official sources, the policy changes will affect taxation, digital payments, "
        "and technology sector investments. Experts say the GDP growth rate could exceed 9% "
        "in the next quarter, making India the fastest-growing major economy in the world."
    )

    result = await run_verification_pipeline(
        simulated_text, input_type="url", source_url=clean_url
    )

    async with get_db() as db:
        await db.execute(
            """INSERT OR REPLACE INTO verifications
               (id, input_type, raw_input, claims_json, verdict_json,
                overall_score, annotated_html, created_at, source_url)
               VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)""",
            (
                result["id"],
                "url",
                simulated_text,
                json.dumps(result["claims"]),
                json.dumps(result["breakdown"]),
                result["overall_score"],
                result["annotated_html"],
                result.get("created_at", utcnow_iso()),
                clean_url,
            ),
        )
        await db.commit()

    return VerificationResult(
        id=result["id"],
        input_type="url",
        overall_score=result["overall_score"],
        breakdown=VerdictBreakdown(**result["breakdown"]),
        claims=[ClaimVerdict(**c) for c in result["claims"]],
        annotated_html=result["annotated_html"],
        created_at=result.get("created_at", utcnow_iso()),
        source_url=clean_url,
    )


# ── GET /api/verify/{id} ──────────────────────────────────────────────────

@router.get(
    "/{verification_id}",
    response_model=VerificationResult,
    responses={404: {"model": ErrorResponse}},
)
@limiter.limit(settings.RATE_LIMIT_BROWSE)
async def get_verification(request: Request, verification_id: str) -> Any:
    """Retrieve a previously stored verification result by ID."""
    async with get_db() as db:
        cursor = await db.execute(
            "SELECT * FROM verifications WHERE id = ?",
            (verification_id,),
        )
        row = await cursor.fetchone()

    if not row:
        raise HTTPException(status_code=404, detail="Verification not found.")

    claims_data = json.loads(row["claims_json"]) if row["claims_json"] else []
    verdict_data = json.loads(row["verdict_json"]) if row["verdict_json"] else {}

    return VerificationResult(
        id=row["id"],
        input_type=row["input_type"],
        overall_score=row["overall_score"] or 0.0,
        breakdown=VerdictBreakdown(**verdict_data) if verdict_data else VerdictBreakdown(),
        claims=[ClaimVerdict(**c) for c in claims_data],
        annotated_html=row["annotated_html"] or "",
        created_at=str(row["created_at"]),
        source_url=row["source_url"],
    )
