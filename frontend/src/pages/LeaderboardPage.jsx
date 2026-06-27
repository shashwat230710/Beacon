import { useState, useEffect, useMemo } from 'react'
import { motion } from 'framer-motion'
import {
  RiTrophyLine, RiArrowUpSLine, RiArrowDownSLine,
  RiFilterLine, RiShieldCheckLine, RiStarFill, RiStarLine
} from 'react-icons/ri'
import { GlassCard } from '../components/common/Components'
import api from '../utils/api'

const mockLeaderboard = [
  { source_name: 'Reuters', total_checks: 1847, verified_count: 1791, credibility_score: 0.97, category: 'International', country: 'UK', trend: [0.95, 0.96, 0.97, 0.96, 0.97] },
  { source_name: 'Associated Press', total_checks: 1623, verified_count: 1558, credibility_score: 0.96, category: 'International', country: 'USA', trend: [0.94, 0.95, 0.96, 0.96, 0.96] },
  { source_name: 'BBC News', total_checks: 1456, verified_count: 1383, credibility_score: 0.95, category: 'International', country: 'UK', trend: [0.93, 0.94, 0.95, 0.94, 0.95] },
  { source_name: 'The Hindu', total_checks: 1234, verified_count: 1160, credibility_score: 0.94, category: 'National', country: 'India', trend: [0.92, 0.93, 0.93, 0.94, 0.94] },
  { source_name: 'NDTV', total_checks: 1567, verified_count: 1457, credibility_score: 0.93, category: 'National', country: 'India', trend: [0.91, 0.92, 0.93, 0.93, 0.93] },
  { source_name: 'India Today', total_checks: 1345, verified_count: 1237, credibility_score: 0.92, category: 'National', country: 'India', trend: [0.90, 0.91, 0.91, 0.92, 0.92] },
  { source_name: 'The Indian Express', total_checks: 1123, verified_count: 1022, credibility_score: 0.91, category: 'National', country: 'India', trend: [0.89, 0.90, 0.90, 0.91, 0.91] },
]

const categoryFilters = ['All', 'National', 'International']

function MiniSparkline({ data, color, width = 70, height = 24 }) {
  const min = Math.min(...data)
  const max = Math.max(...data)
  const range = max - min || 0.01

  const points = data.map((val, i) => {
    const x = (i / (data.length - 1)) * width
    const y = height - ((val - min) / range) * (height - 6) - 3
    return `${x},${y}`
  }).join(' ')

  return (
    <svg width={width} height={height} className="inline-block">
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function StarRating({ score }) {
  const stars = Math.round(score * 5)
  return (
    <div className="flex gap-0.5 justify-center">
      {[1, 2, 3, 4, 5].map((i) => (
        i <= stars
          ? <RiStarFill key={i} size={13} className="text-[var(--color-exaggerated)]" />
          : <RiStarLine key={i} size={13} className="text-[var(--color-text-tertiary)] opacity-35" />
      ))}
    </div>
  )
}

export default function LeaderboardPage() {
  const [sources, setSources] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [sortBy, setSortBy] = useState('credibility_score')
  const [sortDir, setSortDir] = useState('desc')
  const [categoryFilter, setCategoryFilter] = useState('All')

  useEffect(() => {
    loadLeaderboard()
  }, [])

  const loadLeaderboard = async () => {
    setIsLoading(true)
    try {
      const response = await api.getLeaderboard(sortBy)
      setSources(response.sources || [])
    } catch {
      setSources(mockLeaderboard)
    } finally {
      setIsLoading(false)
    }
  }

  const getScoreColor = (score) => {
    if (score >= 0.9) return 'var(--color-verified)'
    if (score >= 0.8) return 'var(--color-beacon-blue)'
    if (score >= 0.7) return 'var(--color-exaggerated)'
    if (score >= 0.6) return 'var(--color-misleading)'
    return 'var(--color-fabricated)'
  }

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortDir(sortDir === 'desc' ? 'asc' : 'desc')
    } else {
      setSortBy(field)
      setSortDir('desc')
    }
  }

  const filteredSorted = useMemo(() => {
    let data = [...sources]
    if (categoryFilter !== 'All') {
      data = data.filter(s => s.category === categoryFilter)
    }
    data.sort((a, b) => {
      const aVal = a[sortBy] || 0
      const bVal = b[sortBy] || 0
      return sortDir === 'desc' ? bVal - aVal : aVal - bVal
    })
    return data
  }, [sources, sortBy, sortDir, categoryFilter])

  const SortIcon = ({ field }) => {
    if (sortBy !== field) return null
    return sortDir === 'desc'
      ? <RiArrowDownSLine size={15} className="inline ml-1" />
      : <RiArrowUpSLine size={15} className="inline ml-1" />
  }

  return (
    <div className="min-h-screen pt-32 pb-24 px-6 sm:px-8 lg:px-12 relative">
      <div className="ambient-glow glow-blue" />
      <div className="max-w-6xl mx-auto relative z-10">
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
            Source Credibility Index
          </h1>
          <p className="text-[var(--color-text-secondary)] text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed">
            Real-time rankings tracking the validation accuracy of major news nodes globally.
          </p>
        </motion.div>

        {/* Podium */}
        <motion.div
          className="grid grid-cols-3 gap-6 mb-16 max-w-3xl mx-auto items-end"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          {filteredSorted.slice(0, 3).map((source, i) => {
            const medals = ['🥇', '🥈', '🥉']
            const heights = ['h-48', 'h-36', 'h-32']
            return (
              <div
                key={source.source_name}
                className={`flex flex-col items-center justify-end ${i === 0 ? 'order-2' : i === 1 ? 'order-1' : 'order-3'}`}
              >
                <span className="text-4xl mb-3">{medals[i]}</span>
                <GlassCard className={`w-full text-center ${heights[i]} flex flex-col items-center justify-center p-6`} hover={false}>
                  <h3 className="text-sm sm:text-base font-bold text-[var(--color-text-primary)] mb-1 truncate w-full" style={{ fontFamily: 'var(--font-heading)' }}>
                    {source.source_name}
                  </h3>
                  <div className="text-3xl font-extrabold mb-2 font-mono"
                    style={{ color: getScoreColor(source.credibility_score) }}>
                    {(source.credibility_score * 100).toFixed(0)}%
                  </div>
                  <StarRating score={source.credibility_score} />
                </GlassCard>
              </div>
            )
          })}
        </motion.div>

        {/* Filters */}
        <motion.div
          className="flex items-center justify-between mb-8 flex-wrap gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center gap-2">
            <RiFilterLine className="text-[var(--color-text-tertiary)]" size={18} />
            {categoryFilters.map((cat) => (
              <button
                key={cat}
                className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all ${
                  categoryFilter === cat
                    ? 'bg-[var(--color-beacon-blue)]/20 text-[var(--color-beacon-blue)] border border-[var(--color-beacon-blue)]/30'
                    : 'text-[var(--color-text-tertiary)] hover:text-[var(--color-text-secondary)] hover:bg-white/5'
                }`}
                onClick={() => setCategoryFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
          <span className="text-xs font-bold font-mono text-[var(--color-text-tertiary)] uppercase tracking-wider">
            {filteredSorted.length} audited nodes
          </span>
        </motion.div>

        {/* Table list */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25 }}
        >
          <GlassCard hover={false} className="p-0 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-white/5 bg-white/2">
                    <th className="text-left px-6 py-5 text-xs font-bold text-[var(--color-text-tertiary)] uppercase tracking-widest font-mono w-16">
                      Rank
                    </th>
                    <th className="text-left px-6 py-5 text-xs font-bold text-[var(--color-text-tertiary)] uppercase tracking-widest font-mono">
                      Source Node
                    </th>
                    <th
                      className="text-center px-6 py-5 text-xs font-bold text-[var(--color-text-tertiary)] uppercase tracking-widest font-mono cursor-pointer hover:text-white transition-colors"
                      onClick={() => handleSort('credibility_score')}
                    >
                      Credibility <SortIcon field="credibility_score" />
                    </th>
                    <th
                      className="text-center px-6 py-5 text-xs font-bold text-[var(--color-text-tertiary)] uppercase tracking-widest font-mono cursor-pointer hover:text-white transition-colors hidden sm:table-cell"
                      onClick={() => handleSort('total_checks')}
                    >
                      Checks <SortIcon field="total_checks" />
                    </th>
                    <th
                      className="text-center px-6 py-5 text-xs font-bold text-[var(--color-text-tertiary)] uppercase tracking-widest font-mono cursor-pointer hover:text-white transition-colors hidden md:table-cell"
                      onClick={() => handleSort('verified_count')}
                    >
                      Verified <SortIcon field="verified_count" />
                    </th>
                    <th className="text-center px-6 py-5 text-xs font-bold text-[var(--color-text-tertiary)] uppercase tracking-widest font-mono hidden lg:table-cell">
                      Trend
                    </th>
                    <th className="text-center px-6 py-5 text-xs font-bold text-[var(--color-text-tertiary)] uppercase tracking-widest font-mono hidden md:table-cell">
                      Rating
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {isLoading ? (
                    [...Array(6)].map((_, i) => (
                      <tr key={i} className="border-b border-white/3">
                        <td className="px-6 py-5"><div className="skeleton h-5 w-6" /></td>
                        <td className="px-6 py-5"><div className="skeleton h-5 w-40" /></td>
                        <td className="px-6 py-5"><div className="skeleton h-5 w-16 mx-auto" /></td>
                        <td className="px-6 py-5 hidden sm:table-cell"><div className="skeleton h-5 w-12 mx-auto" /></td>
                        <td className="px-6 py-5 hidden md:table-cell"><div className="skeleton h-5 w-12 mx-auto" /></td>
                        <td className="px-6 py-5 hidden lg:table-cell"><div className="skeleton h-5 w-16 mx-auto" /></td>
                        <td className="px-6 py-5 hidden md:table-cell"><div className="skeleton h-5 w-20 mx-auto" /></td>
                      </tr>
                    ))
                  ) : (
                    filteredSorted.map((source, i) => (
                      <tr
                        key={source.source_name}
                        className="border-b border-white/3 hover:bg-white/2 transition-colors"
                      >
                        <td className="px-6 py-5">
                          <span className="text-sm font-bold text-[var(--color-text-tertiary)] font-mono">
                            {(i + 1).toString().padStart(2, '0')}
                          </span>
                        </td>
                        <td className="px-6 py-5">
                          <div>
                            <span className="text-sm font-bold text-[var(--color-text-primary)]">
                              {source.source_name}
                            </span>
                            <div className="flex items-center gap-2 mt-1">
                              <span className="text-[10px] font-bold uppercase tracking-wide text-[var(--color-text-tertiary)] font-mono">
                                {source.category}
                              </span>
                              {source.country && (
                                <>
                                  <span className="text-[var(--color-text-tertiary)]">·</span>
                                  <span className="text-[10px] font-bold uppercase tracking-wide text-[var(--color-text-tertiary)] font-mono">
                                    {source.country}
                                  </span>
                                </>
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-5 text-center">
                          <span className="text-base font-bold font-mono" style={{
                            color: getScoreColor(source.credibility_score),
                          }}>
                            {(source.credibility_score * 100).toFixed(0)}%
                          </span>
                        </td>
                        <td className="px-6 py-5 text-center hidden sm:table-cell">
                          <span className="text-sm font-medium text-[var(--color-text-secondary)] font-mono">
                            {source.total_checks.toLocaleString()}
                          </span>
                        </td>
                        <td className="px-6 py-5 text-center hidden md:table-cell">
                          <span className="text-sm font-medium text-[var(--color-verified)] font-mono">
                            {source.verified_count.toLocaleString()}
                          </span>
                        </td>
                        <td className="px-6 py-5 text-center hidden lg:table-cell">
                          {source.trend && (
                            <MiniSparkline
                              data={source.trend}
                              color={getScoreColor(source.credibility_score)}
                            />
                          )}
                        </td>
                        <td className="px-6 py-5 text-center hidden md:table-cell">
                          <StarRating score={source.credibility_score} />
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </GlassCard>
        </motion.div>

        {/* Table Legend */}
        <motion.div
          className="mt-8 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <p className="text-xs text-[var(--color-text-tertiary)] leading-relaxed">
            <RiShieldCheckLine className="inline mr-1" />
            Scores are compiled dynamically based on verified/unverified publication ratios.
          </p>
        </motion.div>
      </div>
    </div>
  )
}
