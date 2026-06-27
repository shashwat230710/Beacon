"""
Agent 1 — Input Parser

Responsibilities:
  • Accept raw text or URL content
  • Split text into individual factual claims
  • Tag each claim with a topic category
"""

from __future__ import annotations

import re
from typing import Any, Dict, List


def _split_into_sentences(text: str) -> List[str]:
    """Naively split text on sentence-ending punctuation."""
    raw = re.split(r"(?<=[.!?])\s+", text.strip())
    return [s.strip() for s in raw if len(s.strip()) > 15]


def parse_input(text: str, input_type: str = "text") -> Dict[str, Any]:
    """
    Parse raw input into structured claims.

    In demo mode this is a deterministic extraction.
    In production this would call an LLM for claim decomposition.
    """
    sentences = _split_into_sentences(text)

    claims: List[Dict[str, Any]] = []
    topic_keywords = {
        "politics": ["government", "minister", "election", "parliament", "bjp", "congress", "modi", "policy"],
        "economy": ["gdp", "rbi", "inflation", "rupee", "tax", "fiscal", "growth", "economy", "market"],
        "health": ["vaccine", "hospital", "aiims", "disease", "covid", "health", "doctor", "medicine", "cancer"],
        "technology": ["ai", "startup", "digital", "software", "tech", "isro", "semiconductor", "upi", "app"],
        "sports": ["cricket", "ipl", "match", "player", "team", "rohit", "virat", "olympics"],
        "defence": ["army", "military", "border", "troops", "lac", "china", "pakistan", "navy"],
        "entertainment": ["bollywood", "film", "actor", "actress", "movie", "celebrity"],
    }

    for sentence in sentences:
        lower = sentence.lower()
        category = "general"
        for topic, keywords in topic_keywords.items():
            if any(kw in lower for kw in keywords):
                category = topic
                break
        claims.append({
            "claim_text": sentence,
            "category": category,
            "word_count": len(sentence.split()),
        })

    return {
        "input_type": input_type,
        "original_text": text,
        "claims": claims,
        "total_claims": len(claims),
    }
