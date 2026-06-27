import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  RiCheckboxCircleLine, RiAlarmWarningLine, RiRobot2Line,
  RiFilterLine, RiTimeLine, RiNewspaperLine, RiShieldCheckLine
} from 'react-icons/ri'
import { VerdictBadge, GlassCard } from '../components/common/Components'
import api from '../utils/api'

const feedTabs = [
  { id: 'verified', label: 'Verified News Feed', icon: RiCheckboxCircleLine, color: 'var(--color-verified)' },
  { id: 'fake', label: 'Viral Misinformation', icon: RiAlarmWarningLine, color: 'var(--color-fabricated)' },
  { id: 'ai-fake', label: 'Synthetic / AI Tracker', icon: RiRobot2Line, color: 'var(--color-beacon-violet)' },
]

const categories = ['All', 'Politics', 'Technology', 'Health', 'Sports', 'Entertainment', 'Business', 'Science']

const mockArticles = {
  verified: [
    {
      id: '1', title: 'ISRO Successfully Launches Chandrayaan-4 Mission',
      source: 'NDTV', category: 'Science', verdict: 'verified', verdict_score: 96,
      summary: 'The Indian Space Research Organisation successfully launched the Chandrayaan-4 lunar mission from Sriharikota, marking India\'s most ambitious space exploration yet.',
      published_at: '2026-06-25T10:30:00Z', source_url: '#',
    },
    {
      id: '2', title: 'India\'s Digital Rupee Adoption Crosses 50 Million Users',
      source: 'The Hindu', category: 'Technology', verdict: 'verified', verdict_score: 91,
      summary: 'The Reserve Bank of India\'s Central Bank Digital Currency (CBDC) has reached a significant milestone with over 50 million active users across the country.',
      published_at: '2026-06-24T08:15:00Z', source_url: '#',
    },
    {
      id: '3', title: 'Indian Railways Completes First Hydrogen-Powered Train Run',
      source: 'Times of India', category: 'Technology', verdict: 'verified', verdict_score: 94,
      summary: 'Indian Railways successfully completed the maiden journey of a hydrogen fuel cell-powered train on the Delhi-Jaipur route, marking a step toward green transportation.',
      published_at: '2026-06-23T14:45:00Z', source_url: '#',
    },
    {
      id: '4', title: 'India Surpasses Germany as 4th Largest Economy',
      source: 'Reuters', category: 'Business', verdict: 'verified', verdict_score: 98,
      summary: 'India has officially overtaken Germany to become the world\'s fourth-largest economy by nominal GDP, according to the latest IMF quarterly update.',
      published_at: '2026-06-22T09:00:00Z', source_url: '#',
    },
  ],
  fake: [
    {
      id: '10', title: 'WhatsApp to Start Charging ₹50/Month for Messages',
      source: 'Unknown Blog', category: 'Technology', verdict: 'fabricated', verdict_score: 8,
      summary: 'DEBUNKED: Viral message claims WhatsApp will charge monthly fees. Meta has officially denied this. The message is a recurring hoax that resurfaces periodically.',
      published_at: '2026-06-26T06:00:00Z', source_url: '#',
    },
    {
      id: '11', title: '5G Towers Causing Bird Deaths Across India',
      source: 'Social Media', category: 'Health', verdict: 'fabricated', verdict_score: 5,
      summary: 'DEBUNKED: No scientific evidence links 5G radiation to bird deaths. The images shared are from an unrelated chemical spill incident in Rajasthan from 2024.',
      published_at: '2026-06-25T18:30:00Z', source_url: '#',
    },
  ],
  'ai-fake': [
    {
      id: '20', title: 'AI-Generated Video Shows PM Making Controversial Statement',
      source: 'Deepfake Alert', category: 'Politics', verdict: 'fabricated', verdict_score: 4,
      summary: 'AI GENERATED: Deepfake analysis shows 97% manipulation probability. Lip sync artifacts and inconsistent lighting detected. Original speech never occurred.',
      published_at: '2026-06-26T02:00:00Z', source_url: '#',
    },
  ],
}

export default function BrowsePage() {
  const [activeTab, setActiveTab] = useState('verified')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [articles, setArticles] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    loadArticles()
  }, [activeTab, selectedCategory])

  const loadArticles = async () => {
    setIsLoading(true)
    try {
      let response
      if (activeTab === 'verified') {
        response = await api.getBrowseVerified(1, selectedCategory === 'All' ? null : selectedCategory)
      } else if (activeTab === 'fake') {
        response = await api.getBrowseFake(1, selectedCategory === 'All' ? null : selectedCategory)
      } else {
        response = await api.getBrowseAiFake(1)
      }
      setArticles(response.articles || [])
    } catch {
      let data = mockArticles[activeTab] || []
      if (selectedCategory !== 'All') {
        data = data.filter(a => a.category === selectedCategory)
      }
      setArticles(data)
    } finally {
      setIsLoading(false)
    }
  }

  const formatDate = (dateStr) => {
    if (!dateStr) return 'Recently'
    const date = new Date(dateStr)
    const now = new Date()
    const diff = now - date
    const hours = Math.floor(diff / 3600000)
    if (hours < 1) return 'Just now'
    if (hours < 24) return `${hours}h ago`
    const days = Math.floor(hours / 24)
    if (days < 7) return `${days}d ago`
    return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
  }

  const getVerdictMapping = (verdict) => {
    const map = {
      verified: 'verified',
      fake: 'fabricated',
      exaggerated: 'exaggerated',
      misleading: 'misleading',
      ai_fake: 'fabricated',
      fabricated: 'fabricated',
    }
    return map[verdict?.toLowerCase()] || 'mixed'
  }

  return (
    <div className="min-h-screen pt-32 pb-24 px-6 sm:px-8 lg:px-12 relative">
      <div className="ambient-glow glow-violet" />
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-bold gradient-text mb-6"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Audit Newsroom
          </h1>
          <p className="text-[var(--color-text-secondary)] text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed">
            Trace validated articles, active misinformation campaigns, and synthetic deepfakes catalogued by our network.
          </p>
        </motion.div>

        {/* Feed Tabs */}
        <motion.div
          className="flex flex-wrap gap-4 mb-12 justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          {feedTabs.map((tab) => (
            <motion.button
              key={tab.id}
              className={`flex items-center gap-3 px-6 py-3.5 rounded-2xl text-sm font-semibold transition-all ${
                activeTab === tab.id
                  ? 'glass-strong text-[var(--color-text-primary)] shadow-lg'
                  : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-white/5'
              }`}
              style={activeTab === tab.id ? { borderColor: tab.color, borderWidth: 1 } : {}}
              onClick={() => setActiveTab(tab.id)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <tab.icon size={20} style={activeTab === tab.id ? { color: tab.color } : {}} />
              <span>{tab.label}</span>
            </motion.button>
          ))}
        </motion.div>

        {/* Category Filters */}
        <motion.div
          className="flex items-center gap-3 mb-12 overflow-x-auto pb-3 border-b border-white/5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15 }}
        >
          <RiFilterLine className="text-[var(--color-text-tertiary)] flex-shrink-0" size={18} />
          <div className="flex gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`px-4.5 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-[var(--color-beacon-blue)]/20 text-[var(--color-beacon-blue)] border border-[var(--color-beacon-blue)]/30'
                    : 'text-[var(--color-text-tertiary)] hover:text-[var(--color-text-secondary)] hover:bg-white/5'
                }`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Description Banner */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="mb-12"
          >
            {activeTab === 'verified' && (
              <div className="glass-card p-6 flex items-start gap-4 border-l-4" style={{ borderLeftColor: 'var(--color-verified)' }}>
                <RiShieldCheckLine className="text-[var(--color-verified)] flex-shrink-0 mt-0.5" size={26} />
                <div>
                  <h3 className="text-base font-bold text-[var(--color-text-primary)] mb-1">Verified News Archives</h3>
                  <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                    These news articles have successfully passed factuality metrics cross-referenced over 40 databases.
                  </p>
                </div>
              </div>
            )}
            {activeTab === 'fake' && (
              <div className="glass-card p-6 flex items-start gap-4 border-l-4" style={{ borderLeftColor: 'var(--color-fabricated)' }}>
                <RiAlarmWarningLine className="text-[var(--color-fabricated)] flex-shrink-0 mt-0.5" size={26} />
                <div>
                  <h3 className="text-base font-bold text-[var(--color-text-primary)] mb-1">Misinformation Registry</h3>
                  <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                    Detected hoaxes, fabricated reports, and rumors currently circulating on social streams. Debunk notes included.
                  </p>
                </div>
              </div>
            )}
            {activeTab === 'ai-fake' && (
              <div className="glass-card p-6 flex items-start gap-4 border-l-4" style={{ borderLeftColor: 'var(--color-beacon-violet)' }}>
                <RiRobot2Line className="text-[var(--color-beacon-violet)] flex-shrink-0 mt-0.5" size={26} />
                <div>
                  <h3 className="text-base font-bold text-[var(--color-text-primary)] mb-1">Synthetic Media Database</h3>
                  <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                    Tracks deepfake videos, generated voice recordings, and synthetic text propagation across media nodes.
                  </p>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Articles Grid */}
        {isLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="glass-card p-6 space-y-4">
                <div className="skeleton h-5 w-3/4" />
                <div className="skeleton h-4 w-1/4" />
                <div className="skeleton h-4 w-full" />
                <div className="skeleton h-4 w-5/6" />
              </div>
            ))}
          </div>
        ) : articles.length === 0 ? (
          <div className="text-center py-20">
            <RiNewspaperLine className="mx-auto mb-6 text-[var(--color-text-tertiary)]" size={56} />
            <p className="text-lg text-[var(--color-text-secondary)] font-medium">No audited reports match your filter criteria.</p>
          </div>
        ) : (
          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.08 },
              },
            }}
          >
            {articles.map((article) => (
              <motion.div
                key={article.id}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
              >
                <GlassCard className="h-full flex flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-5">
                      <span className="text-xs font-bold uppercase tracking-widest text-[var(--color-beacon-blue)] px-2.5 py-1 rounded-md bg-[var(--color-beacon-blue)]/10 font-mono">
                        {article.category}
                      </span>
                      <VerdictBadge
                        verdict={getVerdictMapping(article.verdict)}
                        size="sm"
                      />
                    </div>

                    <h3
                      className="text-lg font-bold text-[var(--color-text-primary)] mb-4 leading-snug line-clamp-2"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      {article.title}
                    </h3>

                    <p className="text-sm text-[var(--color-text-secondary)] mb-6 line-clamp-3 leading-relaxed">
                      {article.summary}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-5 border-t border-white/5">
                    <div className="flex items-center gap-2.5 text-xs text-[var(--color-text-tertiary)] font-mono">
                      <span className="font-bold text-[var(--color-text-secondary)]">{article.source}</span>
                      <span>·</span>
                      <RiTimeLine size={13} />
                      <span>{formatDate(article.published_at)}</span>
                    </div>

                    {article.verdict_score !== undefined && (
                      <span
                        className="text-sm font-bold font-mono"
                        style={{
                          color: article.verdict_score > 70
                            ? 'var(--color-verified)'
                            : article.verdict_score > 30
                            ? 'var(--color-exaggerated)'
                            : 'var(--color-fabricated)',
                        }}
                      >
                        {Math.round(article.verdict_score * (article.verdict_score <= 1 ? 100 : 1))}%
                      </span>
                    )}
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  )
}
