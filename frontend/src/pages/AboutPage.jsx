import { motion } from 'framer-motion'
import {
  RiShieldCheckLine, RiSearchEyeLine, RiSearchLine,
  RiBarChartBoxLine, RiCheckDoubleLine, RiRobot2Line,
  RiLightbulbLine, RiGlobalLine, RiArrowRightLine, RiQuestionLine
} from 'react-icons/ri'
import { GlassCard } from '../components/common/Components'
import { Link } from 'react-router-dom'

const pipelineSteps = [
  {
    agent: 'Agent 1', title: 'Input Parser', icon: RiSearchEyeLine,
    color: 'var(--color-neon-blue)',
    details: 'Accepts raw text blocks, audio logs, or video files. Auto-transcribes using OpenAI Whisper, then extracts distinct factual assertions for analysis.',
  },
  {
    agent: 'Agent 2', title: 'Source Retriever', icon: RiSearchLine,
    color: 'var(--color-neon-violet)',
    details: 'Fires concurrent queries through Tavily across Snopes, Reuters, AP, PolitiFact, and Wikipedia to pull context for target claims.',
  },
  {
    agent: 'Agent 3', title: 'Evidence Analyser', icon: RiBarChartBoxLine,
    color: 'var(--color-exaggerated)',
    details: 'Leverages Claude LLM context windows to cross-examine evidence sources, mapping supporting, conflicting, and missing data nodes.',
  },
  {
    agent: 'Agent 4', title: 'Verdict Synthesiser', icon: RiCheckDoubleLine,
    color: 'var(--color-verified)',
    details: 'Formulates a weighted confidence index, outputting verdict breakdowns and generating sentence-level color overlays.',
  },
  {
    agent: 'Agent 5', title: 'Browse Curator', icon: RiRobot2Line,
    color: 'var(--color-misleading)',
    details: 'Performs background curation, parsing news feeds and automatically indexing them inside Qdrant vector databases.',
  },
]

const faqs = [
  {
    q: 'How does Beacon audit claims?',
    a: 'Beacon cross-references incoming claims against 40+ trusted sources like Reuters, Associated Press, and PolitiFact. The final breakdown is generated claim-by-claim to guarantee complete transparency.',
  },
  {
    q: 'What makes sentence-level annotation unique?',
    a: 'Rather than outputting a single flat score, Beacon underlines every sentence inside a story, color-coding them to pinpoint the exact locations of exaggerations or fabrications.',
  },
  {
    q: 'Can I upload voice and video clips?',
    a: 'Yes, voice is transcribed using OpenAI Whisper, and video files undergo keyframe extraction alongside audio checks to detect potential deepfakes.',
  },
  {
    q: 'What is the credibility score?',
    a: 'We track verification ratios for each news source. Outlets publishing verifiable, cross-referenced news score higher, while those pushing unverified narratives trend down.',
  },
]

const features = [
  { icon: '🎯', title: 'Claim-Level Highlights', desc: 'Every sentence is color-annotated' },
  { icon: '🗺️', title: 'Regional Heatmap', desc: 'Tracks misinformation spikes in India' },
  { icon: '🤖', title: 'Deepfake & AI Audit', desc: 'Validates speech logs and image authenticity' },
  { icon: '📊', title: 'Outlet Credibility', desc: 'Rankings of news outlets by factual accuracy' },
  { icon: '👥', title: 'Community Corrections', desc: 'Allows users to flag disputed verdicts' },
  { icon: '🔍', title: 'Concurrent Search', desc: 'Queries 40+ trusted sources in parallel' },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-32 pb-24 px-6 sm:px-8 lg:px-12 relative text-center">
      <div className="ambient-glow glow-blue" />
      <div className="max-w-5xl mx-auto relative z-10">
        {/* Hero */}
        <motion.div
          className="text-center mb-24 space-y-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <motion.div
            className="w-24 h-24 rounded-3xl bg-white/[0.03] border border-white/10 flex items-center justify-center mx-auto mb-8 shadow-lg shadow-sky-500/5"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200 }}
          >
            <RiShieldCheckLine className="text-[var(--color-neon-blue)] text-5xl" />
          </motion.div>
          <h1
            className="text-4xl sm:text-5xl lg:text-7xl font-extrabold hero-title gradient-text mb-6"
          >
            About Beacon
          </h1>
          <p className="spacious-center-text text-[var(--color-text-secondary)] text-lg sm:text-xl max-w-3xl mx-auto leading-relaxed">
            Beacon is an AI-powered truth verification engine built to fight misinformation. 
            We do not just output binary labels — we dissect stories, showing you exactly which sentences are true, which are exaggerated, and what evidence supports them.
          </p>
        </motion.div>

        {/* Mission statement */}
        <motion.div
          className="mb-24"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <GlassCard hover={false} className="p-10 relative overflow-hidden text-center">
            <div className="absolute inset-0 opacity-5"
              style={{ background: 'linear-gradient(135deg, var(--color-neon-blue), var(--color-neon-violet))' }} />
            <div className="relative z-10 text-center py-6 space-y-4">
              <RiLightbulbLine className="mx-auto mb-6 text-[var(--color-exaggerated)]" size={36} />
              <h2 className="text-3xl font-bold text-[var(--color-text-primary)] mb-4"
                style={{ fontFamily: 'var(--font-heading)' }}>
                Our Mission
              </h2>
              <p className="spacious-center-text text-[var(--color-text-secondary)] text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
                In an era of rapid information diffusion, finding objective truth shouldn't be a luxury. 
                Beacon democratizes access to factuality auditing, enabling anyone to cross-examine public statements 
                against high-authority media databases in seconds.
              </p>
            </div>
          </GlassCard>
        </motion.div>

        {/* Features */}
        <motion.div className="mb-24">
          <h2 className="text-3xl sm:text-4xl font-bold gradient-text text-center mb-16"
            style={{ fontFamily: 'var(--font-heading)' }}>
            Core Platform Capabilities
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <GlassCard className="h-full p-8 flex flex-col items-center justify-between text-center">
                  <div>
                    <span className="text-4xl mb-5 block">{feat.icon}</span>
                    <h3 className="text-xl font-bold text-[var(--color-text-primary)] mb-3"
                      style={{ fontFamily: 'var(--font-heading)' }}>
                      {feat.title}
                    </h3>
                    <p className="spacious-center-text text-sm leading-relaxed text-[var(--color-text-secondary)]">{feat.desc}</p>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Pipeline Deep Dive */}
        <motion.div className="mb-24">
          <h2 className="text-3xl sm:text-4xl font-bold gradient-text text-center mb-4"
            style={{ fontFamily: 'var(--font-heading)' }}>
            The 5-Agent Pipeline
          </h2>
          <p className="spacious-center-text text-center mb-16 max-w-2xl mx-auto">
            Every file, claim, or URL passes through a multi-agent LangGraph topology to verify factuality.
          </p>

          <div className="space-y-6 text-center">
            {pipelineSteps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <GlassCard hover={false} className="p-8">
                  <div className="flex flex-col items-center gap-6">
                    <div className="flex-shrink-0">
                      <div
                        className="w-14 h-14 rounded-2xl flex items-center justify-center"
                        style={{ background: `${step.color}15` }}
                      >
                        <step.icon size={26} style={{ color: step.color }} />
                      </div>
                    </div>
                    <div className="flex-1 space-y-3">
                      <div className="flex flex-col items-center gap-2 mb-2">
                        <span className="text-xs font-bold font-mono uppercase tracking-widest"
                          style={{ color: step.color }}>
                          {step.agent}
                        </span>
                        <h3 className="text-lg font-bold text-[var(--color-text-primary)]"
                          style={{ fontFamily: 'var(--font-heading)' }}>
                          {step.title}
                        </h3>
                      </div>
                      <p className="spacious-center-text text-sm sm:text-base text-[var(--color-text-secondary)] leading-relaxed">
                        {step.details}
                      </p>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* FAQ */}
        <motion.div className="mb-24 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold gradient-text text-center mb-16"
            style={{ fontFamily: 'var(--font-heading)' }}>
            Frequently Answered Questions
          </h2>
          <div className="space-y-6 max-w-3xl mx-auto text-left">
            {faqs.map((faq, i) => (
              <motion.details
                key={i}
                className="glass-card group p-2"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
              >
                <summary className="flex items-center gap-4 cursor-pointer p-6 list-none select-none">
                  <RiQuestionLine className="text-[var(--color-neon-blue)] flex-shrink-0" size={24} />
                  <span className="text-base font-bold text-[var(--color-text-primary)] flex-1">
                    {faq.q}
                  </span>
                  <span className="text-[var(--color-text-tertiary)] transition-transform group-open:rotate-45 text-2xl font-light">+</span>
                </summary>
                <div className="px-6 pb-6 pt-0 ml-10">
                  <p className="text-sm sm:text-base text-[var(--color-text-secondary)] leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              </motion.details>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <GlassCard hover={false} className="text-center relative overflow-hidden p-12">
            <div className="absolute inset-0 opacity-10"
              style={{ background: 'linear-gradient(135deg, var(--color-neon-blue), var(--color-neon-violet))' }} />
            <div className="relative z-10 py-6 space-y-6">
              <RiGlobalLine className="mx-auto mb-6 text-[var(--color-neon-blue)]" size={48} />
              <h2 className="text-3xl font-bold text-[var(--color-text-primary)] mb-4"
                style={{ fontFamily: 'var(--font-heading)' }}>
                Start Auditing Today
              </h2>
              <p className="spacious-center-text text-sm sm:text-base max-w-md mx-auto mb-10 text-[var(--color-text-secondary)]">
                Help build an objective internet. Check claims in real-time.
              </p>
              <Link to="/verify">
                <motion.button
                  className="btn-primary text-base px-10 py-4.5"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Open Engine Console <RiArrowRightLine />
                  </span>
                </motion.button>
              </Link>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  )
}
