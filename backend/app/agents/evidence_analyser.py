"""
Agent 3 — Evidence Analyser

Responsibilities:
  • Analyse each claim against its retrieved sources
  • Produce evidence summaries explaining agreement / contradiction
  • In production, this would call an LLM for reasoning
  • In demo mode, returns realistic mock evidence analysis
"""

from __future__ import annotations

import hashlib
from typing import Any, Dict, List


def _deterministic_choice(claim_text: str, options: list) -> Any:
    """Pick an option deterministically based on the claim text hash."""
    h = int(hashlib.md5(claim_text.encode()).hexdigest(), 16)
    return options[h % len(options)]


_EVIDENCE_TEMPLATES: Dict[str, List[str]] = {
    "supporting": [
        "Multiple credible sources corroborate this claim with consistent data points.",
        "Official government records and press releases confirm the stated facts.",
        "Peer-reviewed research supports the core assertion made in this claim.",
        "Independent fact-checking organisations have verified this claim as accurate.",
        "Cross-referencing with primary data sources confirms the statistical figures cited.",
    ],
    "contradicting": [
        "Official data contradicts the specific figures mentioned in this claim.",
        "The claim misattributes a statement to an official who did not make it.",
        "No credible source or official record supports this assertion.",
        "The original study cited has been retracted or does not contain the claimed findings.",
        "Reverse image search reveals the accompanying media is from an unrelated event.",
    ],
    "partial": [
        "The claim is directionally correct but exaggerates the magnitude significantly.",
        "While the underlying trend exists, the specific numbers cited are inflated by approximately 40%.",
        "The claim conflates two separate data points to create a misleading impression.",
        "The timeframe mentioned is inaccurate — the event occurred in a different period.",
        "The claim cherry-picks data from a specific subset, ignoring the broader context.",
    ],
}


def analyse_evidence(claims_with_sources: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
    """
    For each claim, generate evidence analysis based on its content.
    """
    analysed: List[Dict[str, Any]] = []

    for claim in claims_with_sources:
        text = claim["claim_text"]
        text_lower = text.lower()

        # Determine evidence type based on content signals
        if any(w in text_lower for w in ["fabricated", "false", "fake", "hoax", "zero side effects", "free electricity"]):
            evidence_type = "contradicting"
            agreement_score = 0.15
        elif any(w in text_lower for w in ["exaggerat", "exceed", "record", "double", "surpass us"]):
            evidence_type = "partial"
            agreement_score = 0.45
        elif any(w in text_lower for w in ["irregularit", "tamper", "number 1", "ranks"]):
            evidence_type = "partial"
            agreement_score = 0.40
        else:
            evidence_type = "supporting"
            agreement_score = 0.88

        evidence_texts = _EVIDENCE_TEMPLATES[evidence_type]
        selected_evidence = _deterministic_choice(text, evidence_texts)

        analysed.append({
            **claim,
            "evidence_type": evidence_type,
            "evidence_summary": selected_evidence,
            "source_agreement_score": agreement_score,
        })

    return analysed
