import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  RiMapPinLine, RiFireLine, RiArrowUpLine, RiArrowDownLine,
  RiInformationLine, RiTimeLine
} from 'react-icons/ri'
import { GlassCard } from '../components/common/Components'

const indiaStatesData = [
  { name: 'Maharashtra', code: 'MH', x: 28, y: 58, fakeCount: 847, trend: 'up', topFake: 'WhatsApp charging monthly fees' },
  { name: 'Uttar Pradesh', code: 'UP', x: 46, y: 32, fakeCount: 1234, trend: 'up', topFake: 'Free laptops for all students scheme' },
  { name: 'Delhi', code: 'DL', x: 42, y: 27, fakeCount: 956, trend: 'up', topFake: 'Delhi earthquake prediction hoax' },
  { name: 'Karnataka', code: 'KA', x: 32, y: 72, fakeCount: 623, trend: 'down', topFake: 'Bangalore water crisis conspiracy' },
  { name: 'Tamil Nadu', code: 'TN', x: 38, y: 82, fakeCount: 531, trend: 'down', topFake: 'AI-generated political deepfakes' },
  { name: 'West Bengal', code: 'WB', x: 62, y: 40, fakeCount: 712, trend: 'up', topFake: 'Fake cyclone warning messages' },
  { name: 'Rajasthan', code: 'RJ', x: 30, y: 32, fakeCount: 445, trend: 'down', topFake: 'Miracle cure for diabetes claim' },
  { name: 'Gujarat', code: 'GJ', x: 22, y: 42, fakeCount: 389, trend: 'down', topFake: 'Industrial pollution cover-up' },
  { name: 'Madhya Pradesh', code: 'MP', x: 38, y: 42, fakeCount: 567, trend: 'up', topFake: 'Fake government job notification' },
  { name: 'Kerala', code: 'KL', x: 30, y: 88, fakeCount: 298, trend: 'down', topFake: 'Nipah virus panic messages' },
  { name: 'Punjab', code: 'PB', x: 35, y: 18, fakeCount: 421, trend: 'up', topFake: 'Fake agricultural subsidy scheme' },
  { name: 'Bihar', code: 'BR', x: 58, y: 36, fakeCount: 689, trend: 'up', topFake: 'Free ration distribution hoax' },
  { name: 'Andhra Pradesh', code: 'AP', x: 40, y: 70, fakeCount: 376, trend: 'down', topFake: 'Fake education board results' },
  { name: 'Telangana', code: 'TS', x: 38, y: 62, fakeCount: 512, trend: 'up', topFake: 'Hyderabad IT layoffs exaggeration' },
  { name: 'Odisha', code: 'OD', x: 56, y: 50, fakeCount: 334, trend: 'down', topFake: 'Mining corruption conspiracy' },
  { name: 'Assam', code: 'AS', x: 76, y: 30, fakeCount: 267, trend: 'up', topFake: 'Flood relief fund scam' },
  { name: 'Jharkhand', code: 'JH', x: 56, y: 42, fakeCount: 289, trend: 'down', topFake: 'Tribal rights misinformation' },
  { name: 'Chhattisgarh', code: 'CG', x: 48, y: 50, fakeCount: 245, trend: 'down', topFake: 'Naxal activity exaggeration' },
  { name: 'Haryana', code: 'HR', x: 40, y: 23, fakeCount: 378, trend: 'up', topFake: 'Fake water contamination alert' },
  { name: 'Uttarakhand', code: 'UK', x: 44, y: 18, fakeCount: 198, trend: 'down', topFake: 'Landslide prediction hoax' },
]

export default function HeatmapPage() {
  const [selectedState, setSelectedState] = useState(null)
  const [timeRange, setTimeRange] = useState('week')

  const maxCount = useMemo(() =>
    Math.max(...indiaStatesData.map(s => s.fakeCount)), [])

  const getHeatColor = (count) => {
    const ratio = count / maxCount
    if (ratio > 0.7) return { bg: 'rgba(248, 113, 113, 0.7)', border: '#f87171', glow: 'rgba(248, 113, 113, 0.4)' }
    if (ratio > 0.4) return { bg: 'rgba(251, 146, 60, 0.6)', border: '#fb923c', glow: 'rgba(251, 146, 60, 0.3)' }
    if (ratio > 0.2) return { bg: 'rgba(251, 191, 36, 0.5)', border: '#fbbf24', glow: 'rgba(251, 191, 36, 0.2)' }
    return { bg: 'rgba(52, 211, 153, 0.4)', border: '#34d399', glow: 'rgba(52, 211, 153, 0.15)' }
  }

  const getDotSize = (count) => {
    const ratio = count / maxCount
    return 14 + ratio * 32
  }

  const totalFakeNews = useMemo(() =>
    indiaStatesData.reduce((sum, s) => sum + s.fakeCount, 0), [])

  const topStates = useMemo(() =>
    [...indiaStatesData].sort((a, b) => b.fakeCount - a.fakeCount).slice(0, 5), [])

  return (
    <div className="min-h-screen pt-32 pb-24 px-6 sm:px-8 lg:px-12 relative">
      <div className="ambient-glow glow-blue" />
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
            Misinformation Heatmap
          </h1>
          <p className="text-[var(--color-text-secondary)] text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed">
            Geographic density metrics outlining the propagation of viral misinformation claims across India.
          </p>
        </motion.div>

        {/* Stats Row */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          <GlassCard className="p-6 text-center" hover={false}>
            <div className="text-3xl font-extrabold gradient-text font-mono">
              {totalFakeNews.toLocaleString()}
            </div>
            <div className="text-xs font-bold text-[var(--color-text-tertiary)] uppercase tracking-wider mt-2">Total Fake Reports</div>
          </GlassCard>
          <GlassCard className="p-6 text-center" hover={false}>
            <div className="text-3xl font-extrabold text-[var(--color-fabricated)] font-mono">
              {indiaStatesData.filter(s => s.trend === 'up').length}
            </div>
            <div className="text-xs font-bold text-[var(--color-text-tertiary)] uppercase tracking-wider mt-2">States Trending Up</div>
          </GlassCard>
          <GlassCard className="p-6 text-center" hover={false}>
            <div className="text-3xl font-extrabold text-[var(--color-verified)] font-mono">
              {indiaStatesData.filter(s => s.trend === 'down').length}
            </div>
            <div className="text-xs font-bold text-[var(--color-text-tertiary)] uppercase tracking-wider mt-2">States Trending Down</div>
          </GlassCard>
          <GlassCard className="p-6 text-center" hover={false}>
            <div className="text-3xl font-extrabold text-[var(--color-exaggerated)] font-mono">
              {topStates[0]?.name}
            </div>
            <div className="text-xs font-bold text-[var(--color-text-tertiary)] uppercase tracking-wider mt-2">Highest Activity</div>
          </GlassCard>
        </motion.div>

        {/* Time Range Filter */}
        <motion.div
          className="flex items-center justify-center gap-3 mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15 }}
        >
          <RiTimeLine className="text-[var(--color-text-tertiary)]" />
          {['day', 'week', 'month'].map((range) => (
            <button
              key={range}
              className={`px-5 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all ${
                timeRange === range
                  ? 'bg-[var(--color-beacon-blue)]/20 text-[var(--color-beacon-blue)] border border-[var(--color-beacon-blue)]/30'
                  : 'text-[var(--color-text-tertiary)] hover:text-[var(--color-text-secondary)] hover:bg-white/5'
              }`}
              onClick={() => setTimeRange(range)}
            >
              Past {range}
            </button>
          ))}
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* ═══ MAP ═══ */}
          <div className="lg:col-span-8">
            <GlassCard className="p-8 relative" hover={false}>
              <h3 className="text-xs font-bold text-[var(--color-text-tertiary)] mb-6 uppercase tracking-widest font-mono">
                Misinformation Density Matrix
              </h3>

              <div className="relative w-full" style={{ aspectRatio: '1 / 1.15', maxHeight: '650px' }}>
                <svg viewBox="0 0 100 100" className="w-full h-full" style={{ filter: 'drop-shadow(0 0 30px rgba(56,189,248,0.08))' }}>
                  {/* Background grid lines for spacious tech vibe */}
                  {Array.from({ length: 10 }).map((_, i) => (
                    <g key={i} opacity="0.03">
                      <line x1={i * 10} y1="0" x2={i * 10} y2="100" stroke="white" strokeWidth="0.15" />
                      <line x1="0" y1={i * 10} x2="100" y2={i * 10} stroke="white" strokeWidth="0.15" />
                    </g>
                  ))}

                  {/* India outline (simplified) */}
                  <path
                    d="M36,5 L42,4 L48,8 L44,14 L48,18 L40,22 L44,28 L38,30 L42,34 
                       L58,30 L64,32 L60,36 L66,38 L62,42 L56,44 L60,48 L52,52 L48,56 
                       L42,58 L44,64 L40,68 L36,72 L38,78 L34,82 L30,86 L34,90 L38,92 
                       L36,88 L40,84 L42,78 L38,74 L36,68 L32,64 L28,60 L26,54 L22,48 
                       L20,42 L22,36 L28,30 L30,24 L32,18 L34,12 Z"
                    fill="rgba(56, 189, 248, 0.04)"
                    stroke="rgba(56, 189, 248, 0.2)"
                    strokeWidth="0.4"
                  />

                  {/* State dots */}
                  {indiaStatesData.map((state) => {
                    const colors = getHeatColor(state.fakeCount)
                    const dotSize = getDotSize(state.fakeCount)
                    const isSelected = selectedState?.code === state.code

                    return (
                      <g
                        key={state.code}
                        className="cursor-pointer"
                        onClick={() => setSelectedState(isSelected ? null : state)}
                      >
                        {/* Glow animation */}
                        <circle
                          cx={state.x}
                          cy={state.y}
                          r={dotSize / 5 + 1}
                          fill={colors.glow}
                        >
                          <animate
                            attributeName="r"
                            values={`${dotSize / 5};${dotSize / 5 + 3};${dotSize / 5}`}
                            dur="3.5s"
                            repeatCount="indefinite"
                          />
                          <animate
                            attributeName="opacity"
                            values="0.6;0.2;0.6"
                            dur="3.5s"
                            repeatCount="indefinite"
                          />
                        </circle>

                        {/* Dot */}
                        <circle
                          cx={state.x}
                          cy={state.y}
                          r={dotSize / 7}
                          fill={colors.bg}
                          stroke={isSelected ? '#ffffff' : colors.border}
                          strokeWidth={isSelected ? '0.7' : '0.25'}
                        />

                        {/* Text marker label */}
                        <text
                          x={state.x}
                          y={state.y + 0.4}
                          textAnchor="middle"
                          dominantBaseline="central"
                          fill="white"
                          fontSize="1.8"
                          fontWeight="bold"
                          fontFamily="var(--font-mono)"
                          style={{ pointerEvents: 'none' }}
                        >
                          {state.code}
                        </text>
                      </g>
                    )
                  })}
                </svg>
              </div>

              {/* Legend keys */}
              <div className="flex flex-wrap items-center justify-center gap-6 mt-6 border-t border-white/5 pt-6">
                <div className="flex items-center gap-2">
                  <div className="w-3.5 h-3.5 rounded-full" style={{ background: 'rgba(52, 211, 153, 0.5)' }} />
                  <span className="text-xs font-semibold text-[var(--color-text-tertiary)] uppercase tracking-wider font-mono">Low Density</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3.5 h-3.5 rounded-full" style={{ background: 'rgba(251, 191, 36, 0.5)' }} />
                  <span className="text-xs font-semibold text-[var(--color-text-tertiary)] uppercase tracking-wider font-mono">Medium</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3.5 h-3.5 rounded-full" style={{ background: 'rgba(251, 146, 60, 0.5)' }} />
                  <span className="text-xs font-semibold text-[var(--color-text-tertiary)] uppercase tracking-wider font-mono">High</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3.5 h-3.5 rounded-full" style={{ background: 'rgba(248, 113, 113, 0.6)' }} />
                  <span className="text-xs font-semibold text-[var(--color-text-tertiary)] uppercase tracking-wider font-mono">Critical</span>
                </div>
              </div>
            </GlassCard>
          </div>

          {/* ═══ SIDEBAR ═══ */}
          <div className="lg:col-span-4 space-y-8">
            {/* Selected State Detail */}
            <AnimatePresence mode="wait">
              {selectedState ? (
                <motion.div
                  key={selectedState.code}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <GlassCard hover={false} className="p-8">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-2xl font-bold text-[var(--color-text-primary)]"
                        style={{ fontFamily: 'var(--font-heading)' }}>
                        {selectedState.name}
                      </h3>
                      <span className={`flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider font-mono ${
                        selectedState.trend === 'up' ? 'text-[var(--color-fabricated)]' : 'text-[var(--color-verified)]'
                      }`}>
                        {selectedState.trend === 'up' ? <RiArrowUpLine /> : <RiArrowDownLine />}
                        {selectedState.trend === 'up' ? 'Rising' : 'Falling'}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="bg-white/3 rounded-xl p-4 text-center border border-white/5">
                        <div className="text-2xl font-extrabold font-mono" style={{
                          color: getHeatColor(selectedState.fakeCount).border
                        }}>
                          {selectedState.fakeCount}
                        </div>
                        <div className="text-[10px] font-bold text-[var(--color-text-tertiary)] uppercase tracking-wider mt-1">Reports</div>
                      </div>
                      <div className="bg-white/3 rounded-xl p-4 text-center border border-white/5">
                        <div className="text-2xl font-extrabold text-[var(--color-beacon-blue)] font-mono">
                          #{[...indiaStatesData].sort((a, b) => b.fakeCount - a.fakeCount).findIndex(s => s.code === selectedState.code) + 1}
                        </div>
                        <div className="text-[10px] font-bold text-[var(--color-text-tertiary)] uppercase tracking-wider mt-1">National Rank</div>
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-white/3 border border-white/5">
                      <div className="text-[10px] font-bold text-[var(--color-text-tertiary)] uppercase tracking-wider mb-2 font-mono">Dominant Hoax Claim</div>
                      <p className="text-sm font-semibold text-[var(--color-text-primary)] leading-relaxed">
                        {selectedState.topFake}
                      </p>
                    </div>
                  </GlassCard>
                </motion.div>
              ) : (
                <motion.div
                  key="placeholder"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <GlassCard hover={false} className="text-center p-12 border-dashed border-2 border-white/5">
                    <RiMapPinLine className="mx-auto mb-4 text-[var(--color-text-tertiary)]" size={36} />
                    <p className="text-sm font-semibold text-[var(--color-text-secondary)] leading-relaxed">
                      Select any node markers on the India map to pull localized auditing insights.
                    </p>
                  </GlassCard>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Top Hotspots */}
            <GlassCard hover={false} className="p-8">
              <h3 className="text-xs font-bold text-[var(--color-text-tertiary)] mb-6 uppercase tracking-widest font-mono flex items-center gap-2">
                <RiFireLine style={{ color: 'var(--color-fabricated)' }} size={16} />
                Critical Hotspots
              </h3>
              <div className="space-y-4">
                {topStates.map((state, i) => {
                  const colors = getHeatColor(state.fakeCount)
                  return (
                    <motion.div
                      key={state.code}
                      className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/3 cursor-pointer transition-colors"
                      onClick={() => setSelectedState(state)}
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08 }}
                    >
                      <span className="text-sm font-bold text-[var(--color-text-tertiary)] font-mono w-6">
                        0{i + 1}
                      </span>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-bold text-[var(--color-text-primary)] truncate">
                          {state.name}
                        </div>
                        <div className="w-full h-1 bg-white/5 rounded-full mt-2 overflow-hidden">
                          <motion.div
                            className="h-full rounded-full"
                            style={{ background: colors.border }}
                            initial={{ width: 0 }}
                            animate={{ width: `${(state.fakeCount / maxCount) * 100}%` }}
                            transition={{ duration: 0.8, delay: i * 0.1 }}
                          />
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 flex-shrink-0">
                        <span className="text-xs font-bold font-mono" style={{ color: colors.border }}>
                          {state.fakeCount}
                        </span>
                        {state.trend === 'up' ? (
                          <RiArrowUpLine className="text-[var(--color-fabricated)]" size={13} />
                        ) : (
                          <RiArrowDownLine className="text-[var(--color-verified)]" size={13} />
                        )}
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </GlassCard>

            {/* Info Notice */}
            <GlassCard hover={false} className="p-5">
              <div className="flex gap-3">
                <RiInformationLine className="text-[var(--color-beacon-blue)] flex-shrink-0 mt-0.5" size={18} />
                <p className="text-xs text-[var(--color-text-tertiary)] leading-relaxed">
                  Metrics are parsed continuously from local news, digital threads, and fact-checker archives, updated hourly.
                </p>
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </div>
  )
}
