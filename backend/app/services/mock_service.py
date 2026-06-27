"""
Beacon Mock Service — high-quality, realistic demo data for every feature.

All mock data uses real Indian news topics, source names, Indian states,
and plausible statistics so the frontend feels production-ready in demo mode.
"""

from __future__ import annotations

import random
from typing import Any, Dict, List

from app.utils.helpers import generate_id


# ══════════════════════════════════════════════════════════════════════════════
#  BROWSE ARTICLES  (~25 diverse articles)
# ══════════════════════════════════════════════════════════════════════════════

_BROWSE_ARTICLES: List[Dict[str, Any]] = [
    # --- Verified ---
    {
        "id": "art_v001",
        "title": "India's GDP Growth Reaches 8.2% in Q1 FY2026, Exceeding RBI Forecast",
        "source": "The Hindu",
        "source_url": "https://www.thehindu.com/business/Economy/gdp-growth-q1",
        "summary": "India's gross domestic product grew at 8.2 per cent in the April-June quarter of FY2026, surpassing the Reserve Bank of India's projection of 7.8%. Manufacturing and services sectors led the expansion, with private consumption spending rising 7.4% year-on-year.",
        "category": "economy",
        "verdict": "Verified",
        "verdict_score": 0.94,
        "image_url": "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800",
        "published_at": "2026-06-20T08:30:00Z",
    },
    {
        "id": "art_v002",
        "title": "ISRO Successfully Launches Chandrayaan-4 Mission from Sriharikota",
        "source": "NDTV",
        "source_url": "https://www.ndtv.com/science/chandrayaan-4-launch",
        "summary": "The Indian Space Research Organisation successfully launched the Chandrayaan-4 lunar sample return mission aboard the LVM3-M5 rocket from the Satish Dhawan Space Centre. The mission aims to collect and return 500 grams of lunar regolith from the Moon's south pole region.",
        "category": "science",
        "verdict": "Verified",
        "verdict_score": 0.97,
        "image_url": "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=800",
        "published_at": "2026-06-18T14:15:00Z",
    },
    {
        "id": "art_v003",
        "title": "Supreme Court Upholds Validity of Electoral Bond Transparency Ruling",
        "source": "India Today",
        "source_url": "https://www.indiatoday.in/law/supreme-court-electoral-bonds",
        "summary": "The Supreme Court of India dismissed review petitions challenging its February 2024 verdict that struck down the electoral bonds scheme. The five-judge bench reiterated that voters' right to information about political funding is a fundamental right under Article 19(1)(a).",
        "category": "politics",
        "verdict": "Verified",
        "verdict_score": 0.96,
        "image_url": "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800",
        "published_at": "2026-06-15T11:00:00Z",
    },
    {
        "id": "art_v004",
        "title": "Indian Railways Achieves 100% Electrification of Broad-Gauge Network",
        "source": "Press Trust of India",
        "source_url": "https://www.ptinews.com/railways-electrification-complete",
        "summary": "Indian Railways announced the completion of 100% electrification of its 44,816-km broad-gauge network, a target that had been set for December 2025. The milestone is expected to save ₹18,000 crore annually in fuel costs and reduce carbon emissions by 30 million tonnes per year.",
        "category": "infrastructure",
        "verdict": "Verified",
        "verdict_score": 0.91,
        "image_url": "https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=800",
        "published_at": "2026-06-12T09:45:00Z",
    },
    {
        "id": "art_v005",
        "title": "Rohit Sharma Announces Retirement from International Cricket After 18-Year Career",
        "source": "ESPNcricinfo",
        "source_url": "https://www.espncricinfo.com/story/rohit-sharma-retirement",
        "summary": "Indian cricket captain Rohit Sharma officially announced his retirement from all formats of international cricket at a press conference in Mumbai. The 39-year-old retires with 18,357 runs across formats, including three double centuries in ODIs, a record that remains unmatched.",
        "category": "sports",
        "verdict": "Verified",
        "verdict_score": 0.98,
        "image_url": "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=800",
        "published_at": "2026-06-22T16:00:00Z",
    },
    {
        "id": "art_v006",
        "title": "Tata Group Signs ₹1.2 Lakh Crore Semiconductor Fab Deal with Taiwan's TSMC",
        "source": "Mint",
        "source_url": "https://www.livemint.com/companies/tata-tsmc-semiconductor-deal",
        "summary": "Tata Electronics and TSMC announced a joint venture to build India's first advanced semiconductor fabrication plant in Dholera, Gujarat. The facility will produce chips at the 7nm and 5nm nodes, with commercial production expected by late 2028.",
        "category": "technology",
        "verdict": "Verified",
        "verdict_score": 0.89,
        "image_url": "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800",
        "published_at": "2026-06-10T07:30:00Z",
    },
    {
        "id": "art_v007",
        "title": "India's UPI Transactions Cross 20 Billion Mark in May 2026",
        "source": "The Economic Times",
        "source_url": "https://economictimes.indiatimes.com/tech/upi-20-billion",
        "summary": "Unified Payments Interface transactions in India crossed the 20-billion mark in May 2026, processing ₹24.8 lakh crore in value. NPCI data shows PhonePe led with 48% market share, followed by Google Pay at 36% and Paytm at 11%.",
        "category": "technology",
        "verdict": "Verified",
        "verdict_score": 0.93,
        "image_url": "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800",
        "published_at": "2026-06-05T10:00:00Z",
    },
    # --- Fake ---
    {
        "id": "art_f001",
        "title": "Government to Impose ₹500 Monthly Tax on WhatsApp and Social Media Users",
        "source": "ViralNewsIndia.com",
        "source_url": "https://viralnewsindia.com/whatsapp-tax",
        "summary": "A viral message claims the Indian government will impose a monthly tax of ₹500 on all WhatsApp and social media users starting August 2026. The message, circulated widely on WhatsApp groups, includes a fabricated gazette notification number. The Ministry of Finance has issued no such order, and the PIB Fact Check unit has debunked this claim.",
        "category": "politics",
        "verdict": "Fabricated",
        "verdict_score": 0.05,
        "image_url": "https://images.unsplash.com/photo-1611605698335-8b1569810432?w=800",
        "published_at": "2026-06-21T12:00:00Z",
    },
    {
        "id": "art_f002",
        "title": "Drinking Warm Lemon Water with Turmeric Cures Stage-4 Cancer, Says AIIMS Study",
        "source": "HealthTruthsIndia.blog",
        "source_url": "https://healthtruthsindia.blog/lemon-turmeric-cancer",
        "summary": "A blog post claims that a study conducted by AIIMS Delhi found that drinking warm lemon water mixed with turmeric can cure stage-4 cancer within three months. No such study has been published by AIIMS or any credible medical journal. Oncologists have categorically rejected the claim as dangerous misinformation that could lead patients to abandon evidence-based treatments.",
        "category": "health",
        "verdict": "Fabricated",
        "verdict_score": 0.02,
        "image_url": "https://images.unsplash.com/photo-1505576399279-565b52d4ac71?w=800",
        "published_at": "2026-06-19T15:30:00Z",
    },
    {
        "id": "art_f003",
        "title": "RBI to Discontinue ₹2000 and ₹500 Notes from September 2026",
        "source": "IndiaExpress24x7.in",
        "source_url": "https://indiaexpress24x7.in/rbi-notes-discontinued",
        "summary": "A viral forward claims the Reserve Bank of India will withdraw ₹2000 and ₹500 denomination notes from circulation starting September 1, 2026, as part of a new demonetisation drive. RBI has issued an official statement denying any such plan and urging citizens not to panic. The ₹2000 note withdrawal in 2023 was a separate exercise and all ₹500 notes remain legal tender.",
        "category": "economy",
        "verdict": "Fabricated",
        "verdict_score": 0.03,
        "image_url": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=800",
        "published_at": "2026-06-17T09:00:00Z",
    },
    {
        "id": "art_f004",
        "title": "China Deploys 50,000 Troops Along Arunachal Pradesh Border, War Imminent",
        "source": "DefenceAlertIndia.com",
        "source_url": "https://defencealertindia.com/china-troops-arunachal",
        "summary": "A sensationalist website claims China has deployed 50,000 troops along the LAC near Arunachal Pradesh, citing unnamed 'senior defence officials'. The Indian Army's official spokesperson denied any unusual troop movement, and satellite imagery analysis by independent researchers shows no evidence of such deployment. The article uses old photographs from 2020 Galwan standoff.",
        "category": "defence",
        "verdict": "Fabricated",
        "verdict_score": 0.04,
        "image_url": "https://images.unsplash.com/photo-1580752300992-559f8e0734e0?w=800",
        "published_at": "2026-06-14T18:45:00Z",
    },
    {
        "id": "art_f005",
        "title": "IIT Bombay Student Creates Device That Generates Free Electricity from Air",
        "source": "TechBharatNews.com",
        "source_url": "https://techbharatnews.com/iit-free-electricity",
        "summary": "An article claims an IIT Bombay student invented a small device that can generate unlimited free electricity from air molecules, allegedly violating thermodynamic principles. IIT Bombay's official communications office confirmed no such research exists. The article uses a stock photograph of an unrelated electronics project.",
        "category": "technology",
        "verdict": "Fabricated",
        "verdict_score": 0.01,
        "image_url": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800",
        "published_at": "2026-06-13T14:00:00Z",
    },
    {
        "id": "art_f006",
        "title": "Kerala Government Bans Hindu Festivals in Public Spaces, Allows Only Eid Celebrations",
        "source": "TruthSeekerBharat.net",
        "source_url": "https://truthseekerbharat.net/kerala-festival-ban",
        "summary": "A communally charged article falsely claims the Kerala government has banned all Hindu festivals in public spaces while permitting only Eid celebrations. The Kerala government has issued no such order. All religious festivals continue to be celebrated across the state. The article selectively crops and misattributes a noise-pollution advisory as a 'festival ban'.",
        "category": "politics",
        "verdict": "Fabricated",
        "verdict_score": 0.02,
        "image_url": "https://images.unsplash.com/photo-1532375810709-75b1da00537c?w=800",
        "published_at": "2026-06-11T20:00:00Z",
    },
    # --- Exaggerated / Misleading ---
    {
        "id": "art_e001",
        "title": "India Will Surpass United States Economy by 2028, Claims Think Tank Report",
        "source": "Business Standard",
        "source_url": "https://www.business-standard.com/economy/india-us-gdp-2028",
        "summary": "A headline claims India's GDP will surpass the US by 2028, but the actual think tank report states India may become the third-largest economy by 2028 in nominal terms (after the US and China), and could surpass the US only in PPP terms by 2030. The headline significantly exaggerates the timeline and misrepresents PPP vs nominal GDP comparisons.",
        "category": "economy",
        "verdict": "Exaggerated",
        "verdict_score": 0.35,
        "image_url": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800",
        "published_at": "2026-06-23T06:00:00Z",
    },
    {
        "id": "art_e002",
        "title": "Delhi Air Pollution Kills 30,000 People Every Year, New Study Reveals",
        "source": "Hindustan Times",
        "source_url": "https://www.hindustantimes.com/cities/delhi-news/air-pollution-deaths",
        "summary": "The article claims air pollution directly kills 30,000 people in Delhi annually. The cited Lancet study actually states that air pollution 'contributes to' approximately 12,000-15,000 premature deaths per year across the entire NCR region, not Delhi alone. The actual figure, while alarming, is substantially lower than the headline claim.",
        "category": "health",
        "verdict": "Exaggerated",
        "verdict_score": 0.30,
        "image_url": "https://images.unsplash.com/photo-1530587191325-3db32d826c18?w=800",
        "published_at": "2026-06-16T08:15:00Z",
    },
    {
        "id": "art_e003",
        "title": "Bengaluru Traffic Congestion Costs City ₹2 Lakh Crore Annually",
        "source": "Deccan Herald",
        "source_url": "https://www.deccanherald.com/city/bengaluru-traffic-cost",
        "summary": "The article's headline claims Bengaluru loses ₹2 lakh crore annually to traffic congestion. The study by IISc that was cited actually estimates the economic impact at ₹38,000-45,000 crore, accounting for lost productivity, fuel waste, and health impacts. The ₹2 lakh crore figure appears to conflate projected losses over a 5-year period with annual losses.",
        "category": "infrastructure",
        "verdict": "Exaggerated",
        "verdict_score": 0.28,
        "image_url": "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800",
        "published_at": "2026-06-08T07:00:00Z",
    },
    {
        "id": "art_m001",
        "title": "Unemployment Rate in India Drops to Record Low 3.1%, Government Data Shows",
        "source": "Republic TV",
        "source_url": "https://www.republicworld.com/economy/unemployment-record-low",
        "summary": "The article claims India's unemployment rate hit a record low of 3.1% based on Periodic Labour Force Survey data. While the PLFS does show improvement, the 3.1% figure uses the 'usual status' methodology which counts anyone who worked for even 30 days in a year as employed. The more commonly used 'current weekly status' shows unemployment at 6.8%, and youth unemployment (15-29) remains at 17.3%.",
        "category": "economy",
        "verdict": "Misleading",
        "verdict_score": 0.25,
        "image_url": "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800",
        "published_at": "2026-06-24T10:30:00Z",
    },
    {
        "id": "art_m002",
        "title": "India Ranks Number 1 Globally in Renewable Energy Generation Capacity",
        "source": "News18",
        "source_url": "https://www.news18.com/india/renewable-energy-number-one",
        "summary": "The headline claims India is the global leader in renewable energy. India has indeed made significant progress and ranks 4th globally in installed renewable energy capacity (behind China, US, and EU collectively). The article conflates 'growth rate' (where India does lead at 18% YoY) with 'total capacity', creating a misleading impression.",
        "category": "environment",
        "verdict": "Misleading",
        "verdict_score": 0.32,
        "image_url": "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800",
        "published_at": "2026-06-09T12:00:00Z",
    },
    # --- AI-Generated Fake ---
    {
        "id": "art_ai001",
        "title": "PM Modi Announces Universal Basic Income of ₹10,000/Month for All Citizens",
        "source": "AI-Generated (Deepfake Video)",
        "source_url": "",
        "summary": "A deepfake video showing PM Narendra Modi announcing a universal basic income scheme of ₹10,000 per month for all Indian citizens went viral on social media. Audio-visual forensic analysis confirmed the video was generated using AI, with inconsistencies in lip synchronisation, unnatural blinking patterns, and audio artefacts. The PMO has categorically denied any such announcement.",
        "category": "politics",
        "verdict": "AI-Generated Fake",
        "verdict_score": 0.01,
        "image_url": "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800",
        "published_at": "2026-06-25T09:00:00Z",
    },
    {
        "id": "art_ai002",
        "title": "Amitabh Bachchan Endorses Cryptocurrency Investment Scheme Promising 500% Returns",
        "source": "AI-Generated (Deepfake Ad)",
        "source_url": "",
        "summary": "An AI-generated video advertisement featuring a convincing deepfake of actor Amitabh Bachchan endorsing a cryptocurrency called 'IndCoin' with promised 500% returns in 30 days has been circulating on YouTube and Instagram. Bachchan's legal team confirmed the video is entirely fabricated. SEBI and RBI have jointly warned investors about the scam.",
        "category": "entertainment",
        "verdict": "AI-Generated Fake",
        "verdict_score": 0.01,
        "image_url": "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800",
        "published_at": "2026-06-20T17:00:00Z",
    },
    {
        "id": "art_ai003",
        "title": "Viral AI-Generated Image Shows Flooded Mumbai Airport Runway During Monsoon",
        "source": "AI-Generated (Synthetic Image)",
        "source_url": "",
        "summary": "A hyper-realistic AI-generated image showing planes submerged in water at Mumbai's Chhatrapati Shivaji Maharaj International Airport went viral on X (Twitter) during early monsoon season. Reverse image search found no original source, and metadata analysis revealed DALL-E generation signatures. The airport authority confirmed normal operations and no flooding on the date the image purported to show.",
        "category": "weather",
        "verdict": "AI-Generated Fake",
        "verdict_score": 0.02,
        "image_url": "https://images.unsplash.com/photo-1534088568595-a066f410bcda?w=800",
        "published_at": "2026-06-18T13:30:00Z",
    },
    {
        "id": "art_ai004",
        "title": "AI-Generated Audio of RBI Governor Announcing Emergency Interest Rate Cut Goes Viral",
        "source": "AI-Generated (Synthetic Audio)",
        "source_url": "",
        "summary": "A synthetic audio clip mimicking the voice of RBI Governor was shared widely on financial trading WhatsApp groups, claiming an emergency 200-basis-point repo rate cut. Spectral analysis of the audio revealed machine-generated patterns inconsistent with natural speech. The RBI issued an immediate clarification, and SEBI launched an investigation into potential market manipulation.",
        "category": "economy",
        "verdict": "AI-Generated Fake",
        "verdict_score": 0.01,
        "image_url": "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800",
        "published_at": "2026-06-15T08:00:00Z",
    },
    {
        "id": "art_v008",
        "title": "Infosys Reports Record Q1 Revenue of $5.2 Billion, Upgrades FY27 Guidance",
        "source": "Moneycontrol",
        "source_url": "https://www.moneycontrol.com/news/business/infosys-q1-results",
        "summary": "Infosys Ltd reported record quarterly revenue of $5.2 billion for Q1 FY2027, a 6.8% year-on-year growth driven by strong demand in financial services and cloud migration projects. The company upgraded its full-year revenue guidance to 7-9% growth from the earlier 5.5-7.5% range.",
        "category": "business",
        "verdict": "Verified",
        "verdict_score": 0.95,
        "image_url": "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800",
        "published_at": "2026-06-07T11:30:00Z",
    },
]


def get_mock_browse_articles() -> List[Dict[str, Any]]:
    """Return all mock browse articles."""
    return _BROWSE_ARTICLES


def get_mock_articles_by_verdict(verdict_filter: str) -> List[Dict[str, Any]]:
    """Filter articles by verdict type."""
    mapping = {
        "verified": ["Verified"],
        "fake": ["Fabricated"],
        "ai-fake": ["AI-Generated Fake"],
        "exaggerated": ["Exaggerated"],
        "misleading": ["Misleading"],
    }
    allowed = mapping.get(verdict_filter, [])
    return [a for a in _BROWSE_ARTICLES if a["verdict"] in allowed]


# ══════════════════════════════════════════════════════════════════════════════
#  LEADERBOARD — 18 sources with realistic credibility scores
# ══════════════════════════════════════════════════════════════════════════════

_LEADERBOARD: List[Dict[str, Any]] = [
    {"source_name": "Reuters India",           "total_checks": 1245, "verified_count": 1207, "credibility_score": 0.97},
    {"source_name": "Associated Press",        "total_checks": 1102, "verified_count": 1064, "credibility_score": 0.96},
    {"source_name": "The Hindu",               "total_checks": 987,  "verified_count": 938,  "credibility_score": 0.95},
    {"source_name": "NDTV",                    "total_checks": 1340, "verified_count": 1259, "credibility_score": 0.94},
    {"source_name": "Press Trust of India",    "total_checks": 1560, "verified_count": 1451, "credibility_score": 0.93},
    {"source_name": "The Indian Express",      "total_checks": 876,  "verified_count": 806,  "credibility_score": 0.92},
    {"source_name": "Mint",                    "total_checks": 654,  "verified_count": 596,  "credibility_score": 0.91},
    {"source_name": "Moneycontrol",            "total_checks": 789,  "verified_count": 710,  "credibility_score": 0.90},
    {"source_name": "India Today",             "total_checks": 1123, "verified_count": 989,  "credibility_score": 0.88},
    {"source_name": "Hindustan Times",         "total_checks": 1056, "verified_count": 918,  "credibility_score": 0.87},
    {"source_name": "Deccan Herald",           "total_checks": 432,  "verified_count": 372,  "credibility_score": 0.86},
    {"source_name": "The Times of India",      "total_checks": 1678, "verified_count": 1393, "credibility_score": 0.83},
    {"source_name": "Business Standard",       "total_checks": 523,  "verified_count": 428,  "credibility_score": 0.82},
    {"source_name": "News18",                  "total_checks": 945,  "verified_count": 718,  "credibility_score": 0.76},
    {"source_name": "Republic TV",             "total_checks": 1234, "verified_count": 864,  "credibility_score": 0.70},
    {"source_name": "Zee News",                "total_checks": 1087, "verified_count": 739,  "credibility_score": 0.68},
    {"source_name": "OpIndia",                 "total_checks": 678,  "verified_count": 373,  "credibility_score": 0.55},
    {"source_name": "The Wire",                "total_checks": 567,  "verified_count": 459,  "credibility_score": 0.81},
]


def get_mock_leaderboard() -> List[Dict[str, Any]]:
    """Return mock source credibility data."""
    return _LEADERBOARD


# ══════════════════════════════════════════════════════════════════════════════
#  HEATMAP — All 28 states + 8 UTs with fake-news counts
# ══════════════════════════════════════════════════════════════════════════════

_HEATMAP_DATA: List[Dict[str, Any]] = [
    {"state": "Andhra Pradesh",         "fake_news_count": 342,  "verified_count": 1120, "misleading_count": 187, "total": 1649},
    {"state": "Arunachal Pradesh",      "fake_news_count": 23,   "verified_count": 89,   "misleading_count": 12,  "total": 124},
    {"state": "Assam",                  "fake_news_count": 189,  "verified_count": 456,  "misleading_count": 98,  "total": 743},
    {"state": "Bihar",                  "fake_news_count": 567,  "verified_count": 890,  "misleading_count": 312, "total": 1769},
    {"state": "Chhattisgarh",           "fake_news_count": 134,  "verified_count": 345,  "misleading_count": 76,  "total": 555},
    {"state": "Goa",                    "fake_news_count": 45,   "verified_count": 210,  "misleading_count": 23,  "total": 278},
    {"state": "Gujarat",               "fake_news_count": 423,  "verified_count": 1340, "misleading_count": 234, "total": 1997},
    {"state": "Haryana",               "fake_news_count": 298,  "verified_count": 678,  "misleading_count": 156, "total": 1132},
    {"state": "Himachal Pradesh",       "fake_news_count": 67,   "verified_count": 234,  "misleading_count": 34,  "total": 335},
    {"state": "Jharkhand",             "fake_news_count": 178,  "verified_count": 345,  "misleading_count": 89,  "total": 612},
    {"state": "Karnataka",             "fake_news_count": 389,  "verified_count": 1234, "misleading_count": 201, "total": 1824},
    {"state": "Kerala",                "fake_news_count": 234,  "verified_count": 987,  "misleading_count": 145, "total": 1366},
    {"state": "Madhya Pradesh",        "fake_news_count": 456,  "verified_count": 876,  "misleading_count": 267, "total": 1599},
    {"state": "Maharashtra",           "fake_news_count": 678,  "verified_count": 2340, "misleading_count": 412, "total": 3430},
    {"state": "Manipur",               "fake_news_count": 156,  "verified_count": 234,  "misleading_count": 89,  "total": 479},
    {"state": "Meghalaya",             "fake_news_count": 34,   "verified_count": 123,  "misleading_count": 19,  "total": 176},
    {"state": "Mizoram",               "fake_news_count": 18,   "verified_count": 78,   "misleading_count": 9,   "total": 105},
    {"state": "Nagaland",              "fake_news_count": 29,   "verified_count": 98,   "misleading_count": 14,  "total": 141},
    {"state": "Odisha",                "fake_news_count": 213,  "verified_count": 567,  "misleading_count": 112, "total": 892},
    {"state": "Punjab",                "fake_news_count": 312,  "verified_count": 678,  "misleading_count": 178, "total": 1168},
    {"state": "Rajasthan",             "fake_news_count": 489,  "verified_count": 1023, "misleading_count": 278, "total": 1790},
    {"state": "Sikkim",                "fake_news_count": 12,   "verified_count": 56,   "misleading_count": 7,   "total": 75},
    {"state": "Tamil Nadu",            "fake_news_count": 356,  "verified_count": 1345, "misleading_count": 189, "total": 1890},
    {"state": "Telangana",             "fake_news_count": 289,  "verified_count": 890,  "misleading_count": 156, "total": 1335},
    {"state": "Tripura",               "fake_news_count": 45,   "verified_count": 134,  "misleading_count": 23,  "total": 202},
    {"state": "Uttar Pradesh",         "fake_news_count": 890,  "verified_count": 2100, "misleading_count": 534, "total": 3524},
    {"state": "Uttarakhand",           "fake_news_count": 98,   "verified_count": 267,  "misleading_count": 54,  "total": 419},
    {"state": "West Bengal",           "fake_news_count": 456,  "verified_count": 1120, "misleading_count": 267, "total": 1843},
    # Union Territories
    {"state": "Andaman and Nicobar Islands", "fake_news_count": 8,  "verified_count": 34, "misleading_count": 4, "total": 46},
    {"state": "Chandigarh",            "fake_news_count": 56,   "verified_count": 189,  "misleading_count": 29,  "total": 274},
    {"state": "Dadra and Nagar Haveli and Daman and Diu", "fake_news_count": 12, "verified_count": 45, "misleading_count": 6, "total": 63},
    {"state": "Delhi",                 "fake_news_count": 723,  "verified_count": 1890, "misleading_count": 412, "total": 3025},
    {"state": "Jammu and Kashmir",     "fake_news_count": 345,  "verified_count": 567,  "misleading_count": 198, "total": 1110},
    {"state": "Ladakh",                "fake_news_count": 23,   "verified_count": 67,   "misleading_count": 12,  "total": 102},
    {"state": "Lakshadweep",           "fake_news_count": 5,    "verified_count": 23,   "misleading_count": 2,   "total": 30},
    {"state": "Puducherry",            "fake_news_count": 34,   "verified_count": 145,  "misleading_count": 18,  "total": 197},
]


def get_mock_heatmap_data() -> List[Dict[str, Any]]:
    """Return heatmap data for all Indian states and UTs."""
    return _HEATMAP_DATA


# ══════════════════════════════════════════════════════════════════════════════
#  VERIFICATION MOCK RESULTS
# ══════════════════════════════════════════════════════════════════════════════

# Pre-defined claim extraction templates keyed by topic hints
_CLAIM_TEMPLATES: List[Dict[str, Any]] = [
    {
        "trigger_words": ["gdp", "economy", "growth", "percent"],
        "claims": [
            {
                "claim_text": "India's GDP growth rate has exceeded expectations set by major financial institutions.",
                "verdict": "Verified",
                "confidence": 0.91,
                "evidence": [
                    "IMF World Economic Outlook April 2026 projected 7.5% growth for India.",
                    "RBI's MPC minutes confirm revised upward projection.",
                    "Ministry of Statistics data corroborates the growth trend.",
                ],
                "sources": [
                    "https://www.imf.org/en/Publications/WEO",
                    "https://rbi.org.in/Scripts/PublicationsView.aspx",
                    "https://mospi.gov.in",
                ],
            },
            {
                "claim_text": "Manufacturing sector has shown double-digit growth contributing to GDP expansion.",
                "verdict": "Exaggerated",
                "confidence": 0.78,
                "evidence": [
                    "Manufacturing grew at 8.4%, not double-digit growth.",
                    "PMI data shows expansion but below 10% threshold.",
                ],
                "sources": [
                    "https://www.livemint.com/economy/macro-economy",
                    "https://economictimes.indiatimes.com",
                ],
            },
        ],
    },
    {
        "trigger_words": ["vaccine", "health", "covid", "disease", "cure", "medicine"],
        "claims": [
            {
                "claim_text": "A new indigenous vaccine has been approved for widespread distribution.",
                "verdict": "Verified",
                "confidence": 0.88,
                "evidence": [
                    "DCGI approval letter dated May 2026 confirms emergency use authorisation.",
                    "Phase III trial data published in The Lancet shows 89% efficacy.",
                ],
                "sources": [
                    "https://cdsco.gov.in/opencms/opencms/en/Approval/",
                    "https://www.thelancet.com",
                ],
            },
            {
                "claim_text": "The vaccine has zero side effects according to clinical trial data.",
                "verdict": "Fabricated",
                "confidence": 0.95,
                "evidence": [
                    "All vaccines have documented side effect profiles.",
                    "Phase III data reported mild adverse events in 12% of participants.",
                    "No vaccine in history has had 'zero side effects'.",
                ],
                "sources": [
                    "https://www.who.int/vaccine_safety",
                    "https://www.ncbi.nlm.nih.gov/pmc",
                ],
            },
        ],
    },
    {
        "trigger_words": ["election", "vote", "politician", "party", "bjp", "congress", "modi"],
        "claims": [
            {
                "claim_text": "Voter turnout in recent elections reached a historic high.",
                "verdict": "Verified",
                "confidence": 0.85,
                "evidence": [
                    "Election Commission of India data shows 71.3% turnout.",
                    "Previous record was 67.4% in the 2019 general elections.",
                ],
                "sources": [
                    "https://eci.gov.in",
                    "https://www.ndtv.com/elections",
                ],
            },
            {
                "claim_text": "Electoral irregularities were reported in multiple constituencies with evidence of EVM tampering.",
                "verdict": "Misleading",
                "confidence": 0.82,
                "evidence": [
                    "Election Commission addressed complaints and found no evidence of systemic tampering.",
                    "Independent observers from 14 countries confirmed elections were free and fair.",
                    "Some procedural irregularities were noted but did not affect outcomes.",
                ],
                "sources": [
                    "https://eci.gov.in/press-releases",
                    "https://www.thehindu.com/elections",
                ],
            },
        ],
    },
    {
        "trigger_words": ["cricket", "sports", "ipl", "match", "player", "rohit", "virat"],
        "claims": [
            {
                "claim_text": "The Indian cricket team achieved a record-breaking performance in the recent series.",
                "verdict": "Verified",
                "confidence": 0.93,
                "evidence": [
                    "ICC match records confirm the performance statistics.",
                    "Cricbuzz and ESPNcricinfo databases corroborate the records.",
                ],
                "sources": [
                    "https://www.icc-cricket.com",
                    "https://www.espncricinfo.com",
                ],
            },
        ],
    },
    {
        "trigger_words": ["ai", "technology", "startup", "digital", "software", "app"],
        "claims": [
            {
                "claim_text": "Indian tech startups received record venture capital funding in Q1 2026.",
                "verdict": "Exaggerated",
                "confidence": 0.76,
                "evidence": [
                    "VC funding was $8.2 billion, high but not a record — Q3 2021 saw $10.1 billion.",
                    "Year-on-year growth of 34% is impressive but headline overstates it.",
                ],
                "sources": [
                    "https://inc42.com/datalab",
                    "https://tracxn.com/d/investor-rankings",
                ],
            },
            {
                "claim_text": "AI adoption in Indian enterprises has reached 78%, highest in Asia.",
                "verdict": "Misleading",
                "confidence": 0.80,
                "evidence": [
                    "The 78% figure includes 'any form of automation' not just AI/ML.",
                    "When restricted to genuine AI/ML, adoption is approximately 31%.",
                    "Singapore and South Korea lead Asia in AI adoption rates.",
                ],
                "sources": [
                    "https://nasscom.in/knowledge-center",
                    "https://www.mckinsey.com/featured-insights/artificial-intelligence",
                ],
            },
        ],
    },
]

# Fallback claims for text that doesn't match any trigger
_DEFAULT_CLAIMS: List[Dict[str, Any]] = [
    {
        "claim_text": "The primary factual assertion in the submitted text appears to be based on credible sources.",
        "verdict": "Verified",
        "confidence": 0.82,
        "evidence": [
            "Cross-referenced with multiple reputable news databases.",
            "Core facts align with official records and press releases.",
        ],
        "sources": [
            "https://www.reuters.com",
            "https://www.pib.gov.in",
        ],
    },
    {
        "claim_text": "Statistical figures cited in the text show some discrepancies compared to official data.",
        "verdict": "Exaggerated",
        "confidence": 0.74,
        "evidence": [
            "Official statistics differ by approximately 15-20% from the claimed figures.",
            "The trend direction is correct but magnitude is overstated.",
        ],
        "sources": [
            "https://data.gov.in",
            "https://mospi.gov.in",
        ],
    },
    {
        "claim_text": "Attribution of quotes to specific officials could not be independently verified.",
        "verdict": "Misleading",
        "confidence": 0.68,
        "evidence": [
            "No press conference or official statement matching the quote was found.",
            "Similar sentiment was expressed but with significant differences in wording.",
        ],
        "sources": [
            "https://www.pib.gov.in",
            "https://mea.gov.in",
        ],
    },
]


def _extract_mock_claims(text: str) -> List[Dict[str, Any]]:
    """Pick claims based on keyword matching against the input text."""
    text_lower = text.lower()
    matched_claims: List[Dict[str, Any]] = []

    for template in _CLAIM_TEMPLATES:
        if any(word in text_lower for word in template["trigger_words"]):
            matched_claims.extend(template["claims"])

    if not matched_claims:
        matched_claims = list(_DEFAULT_CLAIMS)

    return matched_claims


def _build_annotated_html(text: str, claims: List[Dict[str, Any]]) -> str:
    """
    Build annotated HTML by wrapping sentences with colour-coded spans.
    """
    colour_map = {
        "Verified": "#22c55e",      # green-500
        "Exaggerated": "#f59e0b",   # amber-500
        "Misleading": "#f97316",    # orange-500
        "Fabricated": "#ef4444",    # red-500
    }

    sentences = [s.strip() for s in text.replace("\n", " ").split(".") if s.strip()]
    html_parts: List[str] = []

    for idx, sentence in enumerate(sentences):
        if idx < len(claims):
            verdict = claims[idx]["verdict"]
        else:
            verdict = random.choice(["Verified", "Verified", "Exaggerated", "Misleading"])
        colour = colour_map.get(verdict, "#6b7280")
        html_parts.append(
            f'<span style="background-color: {colour}22; '
            f'border-bottom: 2px solid {colour}; padding: 2px 4px;" '
            f'title="{verdict}">{sentence}.</span>'
        )

    return " ".join(html_parts)


def _compute_breakdown(claims: List[Dict[str, Any]]) -> Dict[str, float]:
    """Compute percentage breakdown from a list of claim verdicts."""
    total = len(claims) or 1
    counts = {"Verified": 0, "Exaggerated": 0, "Misleading": 0, "Fabricated": 0}
    for c in claims:
        v = c["verdict"]
        if v in counts:
            counts[v] += 1
    return {
        "verified": round(counts["Verified"] / total * 100, 1),
        "exaggerated": round(counts["Exaggerated"] / total * 100, 1),
        "misleading": round(counts["Misleading"] / total * 100, 1),
        "fabricated": round(counts["Fabricated"] / total * 100, 1),
    }


def generate_mock_verification(
    text: str,
    input_type: str = "text",
    source_url: str | None = None,
) -> Dict[str, Any]:
    """
    Produce a complete mock verification result for the given input.
    Returns a dict ready to be stored in the DB and returned to the client.
    """
    claims = _extract_mock_claims(text)
    breakdown = _compute_breakdown(claims)
    overall = round(breakdown["verified"] / 100, 2)
    annotated = _build_annotated_html(text, claims)
    ver_id = generate_id("ver")

    return {
        "id": ver_id,
        "input_type": input_type,
        "raw_input": text,
        "claims": claims,
        "breakdown": breakdown,
        "overall_score": overall,
        "annotated_html": annotated,
        "source_url": source_url or "",
    }


# ══════════════════════════════════════════════════════════════════════════════
#  PLATFORM STATISTICS
# ══════════════════════════════════════════════════════════════════════════════

def get_mock_stats() -> Dict[str, Any]:
    """Return platform-wide statistics."""
    return {
        "total_verifications": 14_832,
        "total_articles": len(_BROWSE_ARTICLES),
        "total_sources": len(_LEADERBOARD),
        "total_flags": 247,
        "average_credibility": 0.84,
        "verdicts_breakdown": {
            "verified": 58.3,
            "exaggerated": 18.7,
            "misleading": 12.4,
            "fabricated": 10.6,
        },
    }
