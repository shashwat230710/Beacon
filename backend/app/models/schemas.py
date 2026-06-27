"""
Beacon Pydantic Schemas — request / response models for every endpoint.
"""

from __future__ import annotations

from datetime import datetime
from typing import Any, Dict, List, Optional

from pydantic import BaseModel, Field, field_validator


# ---------------------------------------------------------------------------
# Shared / nested
# ---------------------------------------------------------------------------

class ClaimVerdict(BaseModel):
    """Result for a single extracted claim."""
    claim_text: str
    verdict: str = Field(
        ..., description="Verified | Exaggerated | Misleading | Fabricated"
    )
    confidence: float = Field(..., ge=0.0, le=1.0)
    evidence: List[str] = Field(default_factory=list)
    sources: List[str] = Field(default_factory=list)


class VerdictBreakdown(BaseModel):
    """Percentage breakdown of verdicts across all claims."""
    verified: float = 0.0
    exaggerated: float = 0.0
    misleading: float = 0.0
    fabricated: float = 0.0


# ---------------------------------------------------------------------------
# Verify — request
# ---------------------------------------------------------------------------

class VerifyTextRequest(BaseModel):
    text: str = Field(..., min_length=10, max_length=50000)

    @field_validator("text")
    @classmethod
    def text_not_blank(cls, v: str) -> str:
        if not v.strip():
            raise ValueError("Text must not be blank")
        return v


class VerifyUrlRequest(BaseModel):
    url: str = Field(..., min_length=10, max_length=2048)

    @field_validator("url")
    @classmethod
    def url_looks_valid(cls, v: str) -> str:
        if not v.startswith(("http://", "https://")):
            raise ValueError("URL must start with http:// or https://")
        return v


# ---------------------------------------------------------------------------
# Verify — response
# ---------------------------------------------------------------------------

class VerificationResult(BaseModel):
    id: str
    input_type: str
    overall_score: float
    breakdown: VerdictBreakdown
    claims: List[ClaimVerdict]
    annotated_html: str
    created_at: str
    source_url: Optional[str] = None


class VerificationSummary(BaseModel):
    id: str
    overall_score: float
    breakdown: VerdictBreakdown
    created_at: str


# ---------------------------------------------------------------------------
# Browse
# ---------------------------------------------------------------------------

class BrowseArticle(BaseModel):
    id: str
    title: str
    source: str
    source_url: Optional[str] = None
    summary: str
    category: str
    verdict: str
    verdict_score: float
    image_url: Optional[str] = None
    published_at: Optional[str] = None
    verified_at: Optional[str] = None


class BrowseFeed(BaseModel):
    articles: List[BrowseArticle]
    total: int
    page: int
    page_size: int


# ---------------------------------------------------------------------------
# Heatmap
# ---------------------------------------------------------------------------

class StateHeatmapEntry(BaseModel):
    state: str
    fake_news_count: int
    verified_count: int
    misleading_count: int
    total: int


class HeatmapResponse(BaseModel):
    data: List[StateHeatmapEntry]
    last_updated: str


# ---------------------------------------------------------------------------
# Leaderboard
# ---------------------------------------------------------------------------

class LeaderboardEntry(BaseModel):
    rank: int
    source_name: str
    total_checks: int
    verified_count: int
    credibility_score: float


class LeaderboardResponse(BaseModel):
    entries: List[LeaderboardEntry]
    last_updated: str


# ---------------------------------------------------------------------------
# Community
# ---------------------------------------------------------------------------

class CommunityFlagRequest(BaseModel):
    verification_id: str = Field(..., min_length=1, max_length=100)
    reason: str = Field(..., min_length=5, max_length=1000)


class CommunityFlagResponse(BaseModel):
    id: str
    verification_id: str
    reason: str
    status: str
    created_at: str


# ---------------------------------------------------------------------------
# Stats
# ---------------------------------------------------------------------------

class PlatformStats(BaseModel):
    total_verifications: int
    total_articles: int
    total_sources: int
    total_flags: int
    average_credibility: float
    verdicts_breakdown: VerdictBreakdown


# ---------------------------------------------------------------------------
# Pipeline / WebSocket
# ---------------------------------------------------------------------------

class PipelineState(BaseModel):
    """Tracks progress through the 5-agent pipeline."""
    raw_input: str
    input_type: str = "text"
    source_url: Optional[str] = None
    claims: List[Dict[str, Any]] = Field(default_factory=list)
    sources: List[Dict[str, Any]] = Field(default_factory=list)
    evidence: List[Dict[str, Any]] = Field(default_factory=list)
    verdicts: List[ClaimVerdict] = Field(default_factory=list)
    breakdown: Optional[VerdictBreakdown] = None
    overall_score: float = 0.0
    annotated_html: str = ""
    current_agent: str = ""
    progress: float = 0.0
    errors: List[str] = Field(default_factory=list)


# ---------------------------------------------------------------------------
# Generic
# ---------------------------------------------------------------------------

class ErrorResponse(BaseModel):
    detail: str


class HealthResponse(BaseModel):
    status: str = "ok"
    demo_mode: bool = True
    version: str = "1.0.0"
