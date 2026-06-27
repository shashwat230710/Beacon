import { motion } from 'framer-motion'

const verdictConfig = {
  verified: {
    label: 'Verified',
    className: 'verdict-verified',
    icon: '✓',
  },
  exaggerated: {
    label: 'Exaggerated',
    className: 'verdict-exaggerated',
    icon: '⚡',
  },
  misleading: {
    label: 'Misleading',
    className: 'verdict-misleading',
    icon: '⚠',
  },
  fabricated: {
    label: 'Fabricated',
    className: 'verdict-fabricated',
    icon: '✗',
  },
  mixed: {
    label: 'Mixed',
    className: 'verdict-mixed',
    icon: '◐',
  },
}

export function VerdictBadge({ verdict, size = 'md', showIcon = true }) {
  const config = verdictConfig[verdict] || verdictConfig.mixed
  const sizeClasses = {
    sm: 'px-2.5 py-0.5 text-xs',
    md: 'px-3.5 py-1 text-sm',
    lg: 'px-5.5 py-2 text-base',
  }

  return (
    <motion.span
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className={`inline-flex items-center gap-1.5 font-bold uppercase tracking-wider verdict-badge-brutal ${config.className} ${sizeClasses[size]}`}
    >
      {showIcon && <span className="font-mono">{config.icon}</span>}
      <span>{config.label}</span>
    </motion.span>
  )
}

export function ScoreRing({ score, size = 120, strokeWidth = 8, verdict }) {
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (score / 100) * circumference

  const colorMap = {
    verified: 'var(--color-verified)',
    exaggerated: 'var(--color-exaggerated)',
    misleading: 'var(--color-misleading)',
    fabricated: 'var(--color-fabricated)',
    mixed: 'var(--color-mixed)',
  }
  const color = colorMap[verdict] || 'var(--color-neon-blue)'

  return (
    <div className="relative inline-flex items-center justify-center p-4 bg-white/[0.02] rounded-full border border-white/[0.05]">
      <svg width={size} height={size} className="progress-ring">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.04)"
          strokeWidth={strokeWidth}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          className="progress-ring-circle"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span
          className="text-2xl font-black font-mono"
          style={{ color }}
        >
          {score}%
        </span>
        <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-secondary)] font-mono">Truth Index</span>
      </div>
    </div>
  )
}

export function LoadingSpinner({ size = 24 }) {
  return (
    <motion.div
      className="rounded-full border-4 border-white/5"
      style={{
        width: size,
        height: size,
        borderTopColor: 'var(--color-neon-blue)',
      }}
      animate={{ rotate: 360 }}
      transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
    />
  )
}

export function GlassCard({ children, className = '', hover = true, ...props }) {
  return (
    <motion.div
      className={`brutal-card ${hover ? '' : 'hover:transform-none hover:shadow-none'} ${className}`}
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export function SectionTitle({ title, subtitle }) {
  return (
    <div className="text-center mb-16 space-y-4">
      <motion.h2
        className="text-4xl sm:text-5xl font-extrabold mb-6 font-heading tracking-tight"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          className="text-[var(--color-text-secondary)] text-lg max-w-2xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  )
}

export function StatCounter({ value, label, icon }) {
  return (
    <motion.div
      className="text-center p-8 bg-white/[0.02] border border-white/[0.05] rounded-2xl"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <div className="text-4xl mb-4">{icon}</div>
      <div
        className="text-3xl sm:text-5xl font-black text-[var(--color-neon-blue)] mb-2 font-heading"
      >
        {value}
      </div>
      <div className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-secondary)] font-mono">{label}</div>
    </motion.div>
  )
}
