import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { RiSearchLine, RiMicLine, RiVideoLine, RiShieldCheckLine, RiSearchEyeLine, RiBarChartBoxLine, RiCheckDoubleLine, RiRobot2Line, RiArrowRightLine, RiFlashlightLine } from 'react-icons/ri'
import { GlassCard, StatCounter } from '../components/common/Components'

const inputMethods = [
  {
    icon: RiSearchLine,
    title: 'Text Analysis',
    desc: 'Paste article text or URL for instant AI verification',
    color: 'var(--color-neon-blue)',
    bg: 'rgba(0, 242, 254, 0.05)',
  },
  {
    icon: RiMicLine,
    title: 'Voice Check',
    desc: 'Upload audio or use your mic for speech-to-text analysis',
    color: 'var(--color-neon-violet)',
    bg: 'rgba(162, 89, 255, 0.05)',
  },
  {
    icon: RiVideoLine,
    title: 'Video Verify',
    desc: 'Upload video for transcript extraction + deepfake detection',
    color: 'var(--color-neon-teal)',
    bg: 'rgba(45, 212, 191, 0.05)',
  },
]

const pipelineSteps = [
  {
    agent: 'Agent 1',
    title: 'Input Parser',
    desc: 'Transcribes audio/video, extracts individual checkable claims from the content',
    icon: RiSearchEyeLine,
    color: 'var(--color-neon-blue)',
  },
  {
    agent: 'Agent 2',
    title: 'Source Retriever',
    desc: 'Searches Reuters, AP, Snopes, and 35+ sources simultaneously for each claim',
    icon: RiSearchLine,
    color: 'var(--color-neon-violet)',
  },
  {
    agent: 'Agent 3',
    title: 'Evidence Analyser',
    desc: 'Scores each claim as Verified, Exaggerated, Misleading, or Fabricated',
    icon: RiBarChartBoxLine,
    color: 'var(--color-exaggerated)',
  },
  {
    agent: 'Agent 4',
    title: 'Verdict Synthesiser',
    desc: 'Combines scores into a final verdict with percentage breakdowns',
    icon: RiCheckDoubleLine,
    color: 'var(--color-verified)',
  },
  {
    agent: 'Agent 5',
    title: 'Browse Curator',
    desc: 'Continuously monitors news feeds and publishes only verified articles',
    icon: RiRobot2Line,
    color: 'var(--color-misleading)',
  },
]

export default function HomePage() {
  const [stats] = useState({
    articles: 12847,
    claims: 45293,
    sources: 2400000,
  })

  return (
    <div className="relative">
      {/* Luminous Glow Orbs */}
      <div className="ambient-glow glow-cyan" />
      <div className="ambient-glow glow-violet" />

      {/* ═══ HERO SECTION ═══ */}
      <section className="relative min-h-screen flex items-center justify-center pt-32 pb-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10 w-full">
          <div className="grid lg:grid-cols-12 gap-16 items-center">
            
            {/* Left Info Column */}
            <div className="lg:col-span-7 space-y-8 text-left">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="inline-flex items-center gap-3 px-4 py-2 border border-white/10 bg-white/5 rounded-full text-sm"
              >
                <RiFlashlightLine className="text-[var(--color-neon-blue)]" />
                <span className="text-[var(--color-text-secondary)] font-mono font-bold uppercase tracking-wider text-xs">
                  5-Agent AI Consensus System
                </span>
              </motion.div>

              <motion.h1
                className="hero-title text-5xl sm:text-6xl lg:text-8xl text-white"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                Illuminate the <span className="gradient-text">Truth</span>
                <br />
                Behind the News.
              </motion.h1>

              <motion.p
                className="subtitle max-w-xl text-base sm:text-lg leading-relaxed text-[var(--color-text-secondary)]"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                Beacon runs concurrent evaluations across social feeds, audio notes, and video segments. Dissect factual claims, verify sources, and discover verified reports instantly.
              </motion.p>

              <motion.div
                className="flex flex-wrap gap-4 pt-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <Link to="/verify">
                  <motion.button
                    className="btn-primary"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Launch Verify Console
                  </motion.button>
                </Link>
                <Link to="/browse">
                  <motion.button
                    className="btn-secondary"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Audited Feed
                  </motion.button>
                </Link>
              </motion.div>
            </div>

            {/* Right Graphic Column */}
            <div className="lg:col-span-5 relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="w-full relative bg-white/[0.02] border border-white/5 p-6 rounded-3xl backdrop-blur-xl shadow-2xl"
              >
                {/* TV/Monitor mock frame */}
                <div className="relative border border-white/10 bg-gradient-to-br from-[#0B0F19] to-[#05070D] aspect-[4/3] w-full rounded-2xl flex flex-col justify-between overflow-hidden p-6 shadow-inner">
                  {/* Top Bar */}
                  <div className="flex justify-between items-center z-10">
                    <span className="text-[10px] font-mono font-bold bg-white/5 border border-white/10 text-[var(--color-neon-blue)] px-2.5 py-1 rounded-md uppercase tracking-wider">
                      Audit Stream
                    </span>
                    <div className="bg-red-500/10 text-red-400 border border-red-500/20 px-2.5 py-1 text-[10px] rounded-md font-bold font-mono flex items-center gap-1.5 animate-pulse">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                      LIVE AUDITING
                    </div>
                  </div>

                  {/* Character Illustration / Graphic Layer */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-60">
                    <svg viewBox="0 0 400 300" className="w-full h-full">
                      <circle cx="200" cy="150" r="70" fill="var(--color-bg-card)" stroke="rgba(255,255,255,0.1)" strokeWidth="2" />
                      <path d="M130,130 C130,80 270,80 270,130 Z" fill="rgba(56, 189, 248, 0.05)" stroke="rgba(255,255,255,0.1)" strokeWidth="2" />
                      <rect x="150" y="115" width="40" height="30" fill="rgba(255,255,255,0.02)" stroke="var(--color-neon-blue)" strokeWidth="1.5" />
                      <circle cx="170" cy="130" r="8" fill="var(--color-neon-blue)" opacity="0.3" />
                      <rect x="210" y="115" width="40" height="30" fill="rgba(255,255,255,0.02)" stroke="var(--color-neon-blue)" strokeWidth="1.5" />
                      <circle cx="230" cy="130" r="8" fill="var(--color-neon-blue)" opacity="0.3" />
                      <rect x="160" y="155" width="80" height="35" fill="rgba(255,255,255,0.02)" stroke="var(--color-neon-violet)" strokeWidth="1.5" />
                      <path d="M180,175 C190,165 210,165 220,175" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="2" />
                    </svg>
                  </div>

                  {/* Floating Audit Status Box */}
                  <div className="z-10 bg-white/[0.02] border border-white/5 p-4 rounded-xl self-end shadow-lg max-w-[200px] backdrop-blur-md">
                    <div className="text-[10px] font-mono font-bold text-[var(--color-text-secondary)] uppercase tracking-wider">Audit Confidence</div>
                    <div className="text-base font-bold font-mono text-[var(--color-neon-blue)] mt-1">99.8% PASS RATE</div>
                  </div>
                </div>

                {/* Explainer box */}
                <div className="absolute -bottom-8 -right-4 bg-[#0D121F] border border-white/5 p-6 rounded-2xl max-w-xs shadow-xl z-20">
                  <h4 className="font-heading text-lg font-bold text-white uppercase tracking-wider mb-2">
                    Visual Factuality
                  </h4>
                  <p className="text-xs text-[var(--color-text-secondary)] leading-relaxed">
                    Manipulated media or deepfake segments are automatically cross-checked at frame-level coordinates.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-32">
            <div className="p-8 text-center bg-white/[0.01] border border-white/5 rounded-2xl">
              <div className="text-4xl mb-3">📰</div>
              <div className="text-3xl sm:text-4xl font-extrabold text-[var(--color-neon-blue)] font-heading">
                {stats.articles.toLocaleString()}+
              </div>
              <div className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-secondary)] font-mono mt-2">Articles Audited</div>
            </div>
            <div className="p-8 text-center bg-white/[0.01] border border-white/5 rounded-2xl">
              <div className="text-4xl mb-3">🔍</div>
              <div className="text-3xl sm:text-4xl font-extrabold text-[var(--color-neon-violet)] font-heading">
                {stats.claims.toLocaleString()}+
              </div>
              <div className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-secondary)] font-mono mt-2">Claims Scanned</div>
            </div>
            <div className="p-8 text-center bg-white/[0.01] border border-white/5 rounded-2xl">
              <div className="text-4xl mb-3">🌐</div>
              <div className="text-3xl sm:text-4xl font-extrabold text-[var(--color-neon-teal)] font-heading">
                {(stats.sources / 1000000).toFixed(1)}M+
              </div>
              <div className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-secondary)] font-mono mt-2">Sources Checked</div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ INPUT METHODS ═══ */}
      <section className="py-24 px-6 sm:px-8 lg:px-12 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl sm:text-5xl font-extrabold uppercase text-white font-heading tracking-wider mb-4">
            THREE WAYS TO AUDIT
          </h2>
          <p className="subtitle max-w-2xl mx-auto">
            Audit claims in real-time using text extracts, web URLs, voice notes, or media streams.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {inputMethods.map((method, i) => (
            <Link to="/verify" key={i} className="block group">
              <GlassCard className="h-full flex flex-col justify-between p-8" hover>
                <div>
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-8 bg-white/[0.02] border border-white/5 shadow-md group-hover:border-[var(--color-neon-blue)]/50 transition-all">
                    <method.icon size={26} style={{ color: method.color }} />
                  </div>
                  <h3 className="text-xl font-bold font-heading uppercase tracking-wider mb-4">
                    {method.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">
                    {method.desc}
                  </p>
                </div>
                <div className="mt-8 flex items-center gap-2 text-xs font-bold uppercase tracking-widest font-mono text-[var(--color-neon-blue)]">
                  Launch Console <RiArrowRightLine className="group-hover:translate-x-2 transition-transform" />
                </div>
              </GlassCard>
            </Link>
          ))}
        </div>
      </section>

      {/* ═══ PIPELINE ═══ */}
      <section className="py-24 px-6 sm:px-8 lg:px-12 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl sm:text-5xl font-extrabold uppercase text-white font-heading tracking-wider mb-4">
            Consensus Pipeline
          </h2>
          <p className="subtitle max-w-2xl mx-auto">
            Each file, clip, or article is evaluated inside a multi-agent LangGraph state orchestration machine.
          </p>
        </div>

        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-white/5" />

          <div className="space-y-12">
            {pipelineSteps.map((step, i) => (
              <motion.div
                key={i}
                className={`flex flex-col lg:flex-row items-center gap-8 ${
                  i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <div className={`flex-1 w-full ${i % 2 === 0 ? 'lg:text-right' : 'lg:text-left'}`}>
                  <div className="inline-block text-left max-w-lg w-full">
                    <GlassCard hover={false} className="p-8">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center shadow-sm">
                          <step.icon size={22} style={{ color: step.color }} />
                        </div>
                        <div>
                          <span className="text-xs font-mono font-bold uppercase tracking-widest" style={{ color: step.color }}>
                            {step.agent}
                          </span>
                          <h3 className="text-lg font-bold font-heading uppercase tracking-wider text-white">
                            {step.title}
                          </h3>
                        </div>
                      </div>
                      <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                        {step.desc}
                      </p>
                    </GlassCard>
                  </div>
                </div>

                {/* Center Node */}
                <div className="relative z-10 flex-shrink-0">
                  <div className="w-14 h-14 rounded-full bg-[#070913] border border-white/10 flex items-center justify-center shadow-lg">
                    <span className="text-sm font-bold font-mono text-white">
                      0{i + 1}
                    </span>
                  </div>
                </div>

                <div className="flex-1 hidden lg:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CTA SECTION ═══ */}
      <section className="py-24 px-6 sm:px-8 lg:px-12 bg-black border-t border-white/5">
        <div className="max-w-4xl mx-auto">
          <GlassCard hover={false} className="text-center p-12 bg-gradient-to-br from-[#0B0F19] to-[#05070D]">
            <RiShieldCheckLine size={64} className="mx-auto mb-6 text-[var(--color-neon-blue)]" />
            <h2 className="text-4xl sm:text-5xl font-black font-heading uppercase tracking-wider mb-4">
              LAUNCH PIPELINE AUDITS
            </h2>
            <p className="text-base sm:text-lg mb-10 max-w-xl mx-auto leading-relaxed text-[var(--color-text-secondary)]">
              Verify links, audio streams, and recordings. Get a granular, sentence-level analysis in seconds.
            </p>
            <Link to="/verify">
              <motion.button
                className="btn-primary"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Launch Console
              </motion.button>
            </Link>
          </GlassCard>
        </div>
      </section>
    </div>
  )
}
