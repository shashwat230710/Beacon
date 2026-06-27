"""
Beacon API — Community endpoints

POST /api/community/flag  — flag a verification result for review
"""

from __future__ import annotations

from typing import Any

from fastapi import APIRouter, HTTPException, Request

from app.config import settings
from app.database import get_db
from app.models.schemas import CommunityFlagRequest, CommunityFlagResponse, ErrorResponse
from app.services.security import limiter, sanitise_text
from app.utils.helpers import generate_id, utcnow_iso

router = APIRouter(prefix="/api/community", tags=["community"])


@router.post(
    "/flag",
    response_model=CommunityFlagResponse,
    responses={400: {"model": ErrorResponse}, 429: {"model": ErrorResponse}},
)
@limiter.limit(settings.RATE_LIMIT_VERIFY)
async def flag_verification(request: Request, body: CommunityFlagRequest) -> Any:
    """Allow users to flag a verification result they disagree with."""
    clean_reason = sanitise_text(body.reason, max_length=1000)
    if len(clean_reason) < 5:
        raise HTTPException(status_code=400, detail="Reason is too short.")

    verification_id = body.verification_id.strip()[:100]

    # Check that the verification exists (in non-demo mode)
    if not settings.DEMO_MODE:
        async with get_db() as db:
            cursor = await db.execute(
                "SELECT id FROM verifications WHERE id = ?", (verification_id,)
            )
            row = await cursor.fetchone()
            if not row:
                raise HTTPException(
                    status_code=400,
                    detail="Referenced verification does not exist.",
                )

    flag_id = generate_id("flag")
    created = utcnow_iso()

    async with get_db() as db:
        # Check for existing flag on same verification to increment count
        cursor = await db.execute(
            "SELECT id, flag_count FROM community_flags WHERE verification_id = ? AND reason = ?",
            (verification_id, clean_reason),
        )
        existing = await cursor.fetchone()

        if existing:
            await db.execute(
                "UPDATE community_flags SET flag_count = flag_count + 1 WHERE id = ?",
                (existing["id"],),
            )
            await db.commit()
            return CommunityFlagResponse(
                id=existing["id"],
                verification_id=verification_id,
                reason=clean_reason,
                status="pending",
                created_at=created,
            )

        await db.execute(
            """INSERT INTO community_flags
               (id, verification_id, reason, flag_count, status, created_at)
               VALUES (?, ?, ?, 1, 'pending', ?)""",
            (flag_id, verification_id, clean_reason, created),
        )
        await db.commit()

    return CommunityFlagResponse(
        id=flag_id,
        verification_id=verification_id,
        reason=clean_reason,
        status="pending",
        created_at=created,
    )
