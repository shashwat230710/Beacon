"""
Agent 5 — Browse Curator

Responsibilities:
  • Curate and categorise articles for the browse feed
  • Apply quality filters and sorting
  • Prepare articles for display with proper metadata
"""

from __future__ import annotations

from typing import Any, Dict, List


def curate_feed(
    articles: List[Dict[str, Any]],
    sort_by: str = "published_at",
    limit: int = 20,
    offset: int = 0,
) -> Dict[str, Any]:
    """
    Sort and paginate a list of articles for the browse feed.
    """
    # Sort options
    if sort_by == "verdict_score":
        sorted_articles = sorted(articles, key=lambda a: a.get("verdict_score", 0), reverse=True)
    elif sort_by == "verdict_score_asc":
        sorted_articles = sorted(articles, key=lambda a: a.get("verdict_score", 0))
    else:
        sorted_articles = sorted(articles, key=lambda a: a.get("published_at", ""), reverse=True)

    total = len(sorted_articles)
    page_articles = sorted_articles[offset: offset + limit]

    return {
        "articles": page_articles,
        "total": total,
        "offset": offset,
        "limit": limit,
        "has_more": (offset + limit) < total,
    }


def enrich_article(article: Dict[str, Any]) -> Dict[str, Any]:
    """
    Add computed fields to an article for display.
    """
    score = article.get("verdict_score", 0.5)

    if score >= 0.80:
        trust_label = "Highly Trustworthy"
        badge_colour = "#22c55e"
    elif score >= 0.60:
        trust_label = "Generally Reliable"
        badge_colour = "#84cc16"
    elif score >= 0.40:
        trust_label = "Use Caution"
        badge_colour = "#f59e0b"
    elif score >= 0.20:
        trust_label = "Likely Unreliable"
        badge_colour = "#f97316"
    else:
        trust_label = "Likely False"
        badge_colour = "#ef4444"

    return {
        **article,
        "trust_label": trust_label,
        "badge_colour": badge_colour,
        "score_percentage": round(score * 100, 1),
    }


def curate_and_enrich(
    articles: List[Dict[str, Any]],
    sort_by: str = "published_at",
    limit: int = 20,
    offset: int = 0,
) -> Dict[str, Any]:
    """Full curation pipeline: enrich → sort → paginate."""
    enriched = [enrich_article(a) for a in articles]
    return curate_feed(enriched, sort_by=sort_by, limit=limit, offset=offset)
