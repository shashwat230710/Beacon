"""
Agent 2 — Source Retriever

Responsibilities:
  • For each claim, find relevant sources / references
  • In production, this would query Tavily / Serper / Google Search APIs
  • In demo mode, returns realistic mock sources
"""

from __future__ import annotations

from typing import Any, Dict, List


_MOCK_SOURCES_BY_CATEGORY: Dict[str, List[Dict[str, str]]] = {
    "politics": [
        {"name": "Press Information Bureau", "url": "https://pib.gov.in", "reliability": "high"},
        {"name": "Election Commission of India", "url": "https://eci.gov.in", "reliability": "high"},
        {"name": "The Hindu", "url": "https://www.thehindu.com", "reliability": "high"},
        {"name": "NDTV", "url": "https://www.ndtv.com", "reliability": "high"},
    ],
    "economy": [
        {"name": "Reserve Bank of India", "url": "https://rbi.org.in", "reliability": "high"},
        {"name": "Ministry of Statistics (MoSPI)", "url": "https://mospi.gov.in", "reliability": "high"},
        {"name": "Mint", "url": "https://www.livemint.com", "reliability": "high"},
        {"name": "Bloomberg Quint", "url": "https://www.bqprime.com", "reliability": "high"},
    ],
    "health": [
        {"name": "WHO India", "url": "https://www.who.int/india", "reliability": "high"},
        {"name": "ICMR", "url": "https://www.icmr.gov.in", "reliability": "high"},
        {"name": "The Lancet", "url": "https://www.thelancet.com", "reliability": "high"},
        {"name": "PubMed Central", "url": "https://www.ncbi.nlm.nih.gov/pmc", "reliability": "high"},
    ],
    "technology": [
        {"name": "NASSCOM", "url": "https://nasscom.in", "reliability": "high"},
        {"name": "ISRO", "url": "https://www.isro.gov.in", "reliability": "high"},
        {"name": "Inc42", "url": "https://inc42.com", "reliability": "medium"},
        {"name": "TechCrunch India", "url": "https://techcrunch.com/tag/india", "reliability": "medium"},
    ],
    "sports": [
        {"name": "ICC", "url": "https://www.icc-cricket.com", "reliability": "high"},
        {"name": "ESPNcricinfo", "url": "https://www.espncricinfo.com", "reliability": "high"},
        {"name": "BCCI", "url": "https://www.bcci.tv", "reliability": "high"},
    ],
    "defence": [
        {"name": "Ministry of Defence", "url": "https://mod.gov.in", "reliability": "high"},
        {"name": "Indian Army PRO", "url": "https://indianarmy.nic.in", "reliability": "high"},
        {"name": "SIPRI", "url": "https://www.sipri.org", "reliability": "high"},
    ],
    "entertainment": [
        {"name": "Film & Television Producers Guild", "url": "https://producersguildindia.com", "reliability": "medium"},
        {"name": "Bollywood Hungama", "url": "https://www.bollywoodhungama.com", "reliability": "medium"},
    ],
    "general": [
        {"name": "Reuters India", "url": "https://www.reuters.com/places/india", "reliability": "high"},
        {"name": "Associated Press", "url": "https://apnews.com", "reliability": "high"},
        {"name": "PIB Fact Check", "url": "https://factcheck.pib.gov.in", "reliability": "high"},
    ],
}


def retrieve_sources(claims: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
    """
    For each claim, attach relevant sources based on its category.
    """
    enriched: List[Dict[str, Any]] = []

    for claim in claims:
        category = claim.get("category", "general")
        sources = _MOCK_SOURCES_BY_CATEGORY.get(
            category,
            _MOCK_SOURCES_BY_CATEGORY["general"],
        )
        enriched.append({
            **claim,
            "sources": sources,
            "sources_found": len(sources),
        })

    return enriched
