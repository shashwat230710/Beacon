# Beacon — Truth Verification Engine

AI-powered fake news detection platform with a 5-agent LangGraph pipeline, React frontend, and FastAPI backend.

## 🚀 Quick Start

### Prerequisites
- **Node.js** 18+ (for frontend)
- **Python** 3.10+ (for backend)

### Backend Setup
```bash
cd backend
pip install -r requirements.txt
python run.py
```
The API starts at `http://localhost:8000` in **demo mode** (no API keys required).

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
Opens at `http://localhost:3000` with auto-proxy to the backend.

## 🏗️ Architecture

```
Frontend (React + Tailwind + Framer Motion)
    ↕ REST API + WebSocket
Backend (FastAPI)
    ↕ LangGraph State Machine
5-Agent Pipeline:
  1. Input Parser → Extract claims
  2. Source Retriever → Search 40+ sources
  3. Evidence Analyser → Score each claim
  4. Verdict Synthesiser → Final verdict
  5. Browse Curator → Background feed curation
```

## 📄 Pages
- **Home** — Hero, pipeline visualization, stats
- **Verify** — Text/URL/Voice/Video input with real-time results
- **Browse** — Verified news, fake news tracker, AI-generated fakes
- **Heatmap** — India misinformation density map
- **Leaderboard** — Source credibility rankings
- **About** — Pipeline explanation, FAQ

## 🔐 Security
- Rate limiting (30/min verify, 100/min browse)
- Input sanitization (HTML stripping, length limits)
- CORS restrictions
- Content Security Policy headers
- File upload validation
- SQL injection prevention

## 🛠️ Tech Stack
| Layer | Technology |
|-------|-----------|
| Frontend | React + Tailwind CSS v4 + Framer Motion |
| Backend | FastAPI (Python) |
| AI Pipeline | LangGraph (multi-agent) |
| LLM | Anthropic Claude (demo mode available) |
| Search | Tavily API (40+ sources) |
| Database | SQLite (async via aiosqlite) |

## 📝 Environment Variables
Copy `.env.example` to `.env` in the `backend/` directory:
```
DEMO_MODE=true          # Set to false for production
ANTHROPIC_API_KEY=      # Required when DEMO_MODE=false
TAVILY_API_KEY=         # Required when DEMO_MODE=false
OPENAI_API_KEY=         # Required when DEMO_MODE=false
```
