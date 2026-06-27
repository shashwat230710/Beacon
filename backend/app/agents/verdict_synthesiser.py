"""
Agent 4 — Verdict Synthesiser

Responsibilities:
  • Take evidence-analysed claims and assign final verdicts
  • Compute confidence scores
  • Generate annotated HTML with colour-coded highlights
  • Compute overall score and breakdown percentages
"""

from __future__ import annotations

import random
from typing import Any, Dict, List

from app.services.mock_service import _build_annotated_html, _compute_breakdown


def _assign_verdict(claim: Dict[str, Any]) -> Dict[str, Any]:
    """
    Assign a verdict based on the evidence analysis scores.
    """
    score = claim.get("source_agreement_score", 0.5)
    evidence_type = claim.get("evidence_type", "partial")

    if evidence_type == "supporting" and score >= 0.75:
        verdict = "Verified"
        confidence = min(0.98, score + random.uniform(0.02, 0.08))
    elif evidence_type == "contradicting" and score <= 0.25:
        verdict = "Fabricated"
        confidence = min(0.98, 1.0 - score + random.uniform(0.0, 0.05))
    elif evidence_type == "partial" and score <= 0.50:
        verdict = "Exaggerated" if score > 0.35 else "Misleading"
        confidence = min(0.95, 0.65 + random.uniform(0.05, 0.15))
    elif score >= 0.60:
        verdict = "Verified"
        confidence = min(0.95, score + random.uniform(0.0, 0.05))
    else:
        verdict = "Misleading"
        confidence = min(0.90, 0.60 + random.uniform(0.05, 0.10))

    sources_list = claim.get("sources", [])
    source_urls = [s["url"] for s in sources_list if isinstance(s, dict) and "url" in s]

    return {
        "claim_text": claim["claim_text"],
        "verdict": verdict,
        "confidence": round(confidence, 2),
        "evidence": [claim.get("evidence_summary", "Evidence analysis performed.")],
        "sources": source_urls[:4],
    }


def synthesise_verdicts(
    analysed_claims: List[Dict[str, Any]],
    original_text: str,
) -> Dict[str, Any]:
    """
    Produce the final verdict package:
      - Per-claim verdicts
      - Overall score
      - Percentage breakdown
      - Annotated HTML
    """
    verdicts: List[Dict[str, Any]] = []
    for claim in analysed_claims:
        verdicts.append(_assign_verdict(claim))

    breakdown = _compute_breakdown(verdicts)
    overall_score = round(breakdown["verified"] / 100, 2)
    annotated_html = _build_annotated_html(original_text, verdicts)

    return {
        "claims": verdicts,
        "breakdown": breakdown,
        "overall_score": overall_score,
        "annotated_html": annotated_html,
    }
