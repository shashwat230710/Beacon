"""
Beacon API — Heatmap endpoint

GET /api/heatmap/data  — returns fake-news counts for all Indian states/UTs
"""

from __future__ import annotations

from typing import Any

from fastapi import APIRouter, Request

from app.config import settings
from app.models.schemas import HeatmapResponse, StateHeatmapEntry
from app.services.mock_service import get_mock_heatmap_data
from app.services.security import limiter
from app.utils.helpers import utcnow_iso

router = APIRouter(prefix="/api/heatmap", tags=["heatmap"])


@router.get("/data", response_model=HeatmapResponse)
@limiter.limit(settings.RATE_LIMIT_BROWSE)
async def heatmap_data(request: Request) -> Any:
    """Return heatmap data for all Indian states and union territories."""
    raw = get_mock_heatmap_data()
    entries = [StateHeatmapEntry(**item) for item in raw]
    return HeatmapResponse(data=entries, last_updated=utcnow_iso())
