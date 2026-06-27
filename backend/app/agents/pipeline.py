"""
Beacon LangGraph Pipeline — 5-agent state machine for verification.

Pipeline flow:
  1. InputParser  → extract claims from raw text
  2. SourceRetriever → find relevant sources per claim
  3. EvidenceAnalyser → analyse evidence for/against each claim
  4. VerdictSynthesiser → assign verdicts + scores + annotated HTML
  5. BrowseCurator → (optional) prepare for browse feed

In DEMO_MODE the entire pipeline returns mock data via mock_service,
but the graph structure is fully wired so switching to real LLM calls
only requires swapping the node functions.
"""

from __future__ import annotations

import asyncio
import json
from typing import Any, Dict, TypedDict

from app.config import settings
from app.utils.helpers import generate_id, utcnow_iso

# ── Agent imports ──────────────────────────────────────────────────────────
from app.agents.input_parser import parse_input
from app.agents.source_retriever import retrieve_sources
from app.agents.evidence_analyser import analyse_evidence
from app.agents.verdict_synthesiser import synthesise_verdicts
from app.services.mock_service import generate_mock_verification


# ── LangGraph State ────────────────────────────────────────────────────────

class PipelineState(TypedDict, total=False):
    """Typed dict flowing through the graph."""
    raw_input: str
    input_type: str
    source_url: str
    parsed: Dict[str, Any]
    with_sources: list
    with_evidence: list
    result: Dict[str, Any]
    verification_id: str
    current_step: str
    progress: float
    error: str


# ── Node functions ─────────────────────────────────────────────────────────

async def node_parse_input(state: PipelineState) -> PipelineState:
    """Step 1 — parse raw input into claims."""
    state["current_step"] = "input_parser"
    state["progress"] = 0.20
    parsed = parse_input(state["raw_input"], state.get("input_type", "text"))
    state["parsed"] = parsed
    return state


async def node_retrieve_sources(state: PipelineState) -> PipelineState:
    """Step 2 — retrieve sources for each claim."""
    state["current_step"] = "source_retriever"
    state["progress"] = 0.40
    claims = state["parsed"]["claims"]
    enriched = retrieve_sources(claims)
    state["with_sources"] = enriched
    return state


async def node_analyse_evidence(state: PipelineState) -> PipelineState:
    """Step 3 — analyse evidence."""
    state["current_step"] = "evidence_analyser"
    state["progress"] = 0.60
    analysed = analyse_evidence(state["with_sources"])
    state["with_evidence"] = analysed
    return state


async def node_synthesise_verdict(state: PipelineState) -> PipelineState:
    """Step 4 — synthesise final verdicts."""
    state["current_step"] = "verdict_synthesiser"
    state["progress"] = 0.80
    result = synthesise_verdicts(state["with_evidence"], state["raw_input"])
    ver_id = generate_id("ver")
    result["id"] = ver_id
    result["input_type"] = state.get("input_type", "text")
    result["source_url"] = state.get("source_url", "")
    result["created_at"] = utcnow_iso()
    state["result"] = result
    state["verification_id"] = ver_id
    return state


async def node_finalise(state: PipelineState) -> PipelineState:
    """Step 5 — finalise and mark complete."""
    state["current_step"] = "complete"
    state["progress"] = 1.0
    return state


# ── Pipeline runner ────────────────────────────────────────────────────────

async def run_verification_pipeline(
    text: str,
    input_type: str = "text",
    source_url: str | None = None,
    progress_callback: Any = None,
) -> Dict[str, Any]:
    """
    Execute the full 5-step verification pipeline.

    If DEMO_MODE is on, uses fast mock path.
    Otherwise walks through each agent node sequentially.

    ``progress_callback`` is an optional async callable receiving
    ``(step_name: str, progress: float)`` for WebSocket streaming.
    """
    if settings.DEMO_MODE:
        # ── Fast mock path ─────────────────────────────────────────────
        steps = [
            ("input_parser", 0.20),
            ("source_retriever", 0.40),
            ("evidence_analyser", 0.60),
            ("verdict_synthesiser", 0.80),
            ("complete", 1.0),
        ]
        for step_name, pct in steps:
            if progress_callback:
                await progress_callback(step_name, pct)
            await asyncio.sleep(0.15)  # simulate latency

        result = generate_mock_verification(text, input_type, source_url)
        result["created_at"] = utcnow_iso()
        return result

    # ── Full pipeline path ────────────────────────────────────────────
    state: PipelineState = {
        "raw_input": text,
        "input_type": input_type,
        "source_url": source_url or "",
    }

    nodes = [
        node_parse_input,
        node_retrieve_sources,
        node_analyse_evidence,
        node_synthesise_verdict,
        node_finalise,
    ]

    for node_fn in nodes:
        state = await node_fn(state)
        if progress_callback:
            await progress_callback(
                state.get("current_step", ""),
                state.get("progress", 0),
            )

    return state.get("result", {})
