import { useState, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  RiSearchLine, RiMicLine, RiVideoLine, RiSendPlane2Line,
  RiLinkM, RiFileTextLine, RiCloseLine, RiUpload2Line,
  RiCheckboxCircleLine, RiExternalLinkLine
} from 'react-icons/ri'
import { VerdictBadge, ScoreRing, LoadingSpinner, GlassCard } from '../components/common/Components'
import api from '../utils/api'
import toast from 'react-hot-toast'

const tabs = [
  { id: 'text', label: '1. Text Audit', icon: RiFileTextLine },
  { id: 'url', label: '2. News URL', icon: RiLinkM },
  { id: 'voice', label: '3. Voice Clip', icon: RiMicLine },
  { id: 'video', label: '4. Video Stream', icon: RiVideoLine },
]

const sampleTexts = [
  "India's GDP grew by 15% in Q2 2026, making it the fastest-growing economy in the world, surpassing China for the first time.",
  "NASA confirmed that a massive asteroid will hit Earth in 2028, causing worldwide destruction and triggering a new ice age.",
  "The Indian government has announced free smartphones for all citizens above the age of 18 as part of their Digital India 2.0 initiative.",
]

export default function VerifyPage() {
  const [activeTab, setActiveTab] = useState('text')
  const [textInput, setTextInput] = useState('')
  const [urlInput, setUrlInput] = useState('')
  const [audioFile, setAudioFile] = useState(null)
  const [videoFile, setVideoFile] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [progress, setProgress] = useState([])
  const [selectedClaim, setSelectedClaim] = useState(null)
  const fileInputRef = useRef(null)

  const handleSubmit = useCallback(async () => {
    setIsLoading(true)
    setResult(null)
    setProgress([])
    setSelectedClaim(null)

    // Simulate pipeline progress
    const steps = [
      { agent: 'Agent 1', status: 'Parsing input & extracting claims...', delay: 800 },
      { agent: 'Agent 2', status: 'Searching 40+ sources...', delay: 1500 },
      { agent: 'Agent 3', status: 'Analysing evidence...', delay: 1200 },
      { agent: 'Agent 4', status: 'Synthesising verdict...', delay: 1000 },
    ]

    for (const step of steps) {
      setProgress(prev => [...prev, { ...step, complete: false }])
      await new Promise(r => setTimeout(r, step.delay))
      setProgress(prev =>
        prev.map(p => p.agent === step.agent ? { ...p, complete: true } : p)
      )
    }

    try {
      let response
      if (activeTab === 'text') {
        response = await api.verifyText(textInput)
      } else if (activeTab === 'url') {
        response = await api.verifyUrl(urlInput)
      } else if (activeTab === 'voice' && audioFile) {
        response = await api.verifyAudio(audioFile)
      } else if (activeTab === 'video' && videoFile) {
        response = await api.verifyVideo(videoFile)
      }
      setResult(response)
      toast.success('Verification complete!')
    } catch (err) {
      toast.error(err.message)
    } finally {
      setIsLoading(false)
    }
  }, [activeTab, textInput, urlInput, audioFile, videoFile])

  const canSubmit = () => {
    if (isLoading) return false
    switch (activeTab) {
      case 'text': return textInput.trim().length > 20
      case 'url': return urlInput.trim().startsWith('http')
      case 'voice': return audioFile !== null
      case 'video': return videoFile !== null
      default: return false
    }
  }

  const getOverallVerdict = (result) => {
    if (!result) return 'mixed'
    const score = result.overall_score || 0
    if (score >= 70) return 'verified'
    if (score >= 40) return 'exaggerated'
    if (score >= 20) return 'misleading'
    return 'fabricated'
  }

  const getVerdictForClaim = (verdict) => {
    if (!verdict) return 'mixed'
    const v = verdict.toLowerCase()
    if (v === 'verified') return 'verified'
    if (v === 'exaggerated') return 'exaggerated'
    if (v === 'misleading') return 'misleading'
    if (v === 'fabricated') return 'fabricated'
    return 'mixed'
  }

  const getSubmitInstruction = () => {
    switch (activeTab) {
      case 'text':
        return textInput.trim().length <= 20 
          ? `✍️ Please write at least ${21 - textInput.trim().length} more characters to enable verification.`
          : '✅ Content ready for audit.'
      case 'url':
        return !urlInput.trim().startsWith('http')
          ? '🔗 Paste the article link starting with http:// or https://'
          : '✅ URL ready for audit.'
      case 'voice':
        return !audioFile
          ? '🎤 Upload the speech file to continue.'
          : `✅ File selected: ${audioFile.name}`
      case 'video':
        return !videoFile
          ? '📹 Upload the video file to continue.'
          : `✅ File selected: ${videoFile.name}`
      default:
        return ''
    }
  }

  return (
    <div className="min-h-screen pt-32 pb-24 px-6 sm:px-8 lg:px-12 relative">
      <div className="ambient-glow glow-blue" />
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header */}
        <motion.div
          className="text-center mb-16 space-y-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1
            className="text-4xl sm:text-5xl lg:text-7xl font-bold gradient-text uppercase tracking-tight font-heading"
          >
            Fact Audit Console
          </h1>
          <p className="spacious-center-text text-[var(--color-text-secondary)] text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed">
            Verify statements, URLs, voice notes, or videos using our parallel AI processing nodes.
          </p>
        </motion.div>

        {/* Step-by-Step Guide banner for first-time usability */}
        <div className="grid md:grid-cols-3 gap-8 mb-16 border border-white/5 bg-white/[0.01] p-8 rounded-2xl">
          <div className="flex flex-col items-center text-center space-y-3">
            <span className="bg-[var(--color-neon-blue)] text-black font-body font-extrabold w-8 h-8 rounded-full flex items-center justify-center text-sm">1</span>
            <div>
              <h4 className="font-heading font-bold uppercase text-base tracking-wider text-white">Select Type</h4>
              <p className="text-xs text-[var(--color-text-secondary)] mt-1.5 leading-relaxed">Choose between raw text, news link, audio files, or video clips.</p>
            </div>
          </div>
          <div className="flex flex-col items-center text-center space-y-3">
            <span className="bg-[var(--color-neon-violet)] text-black font-body font-extrabold w-8 h-8 rounded-full flex items-center justify-center text-sm">2</span>
            <div>
              <h4 className="font-heading font-bold uppercase text-base tracking-wider text-white">Add Content</h4>
              <p className="text-xs text-[var(--color-text-secondary)] mt-1.5 leading-relaxed">Paste your claims, insert the URL, or drop your files.</p>
            </div>
          </div>
          <div className="flex flex-col items-center text-center space-y-3">
            <span className="bg-white text-black font-body font-extrabold w-8 h-8 rounded-full flex items-center justify-center text-sm">3</span>
            <div>
              <h4 className="font-heading font-bold uppercase text-base tracking-wider text-white">Run Audit</h4>
              <p className="text-xs text-[var(--color-text-secondary)] mt-1.5 leading-relaxed">Run parallel verification sweeps across 40+ reference indexes.</p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* ═══ INPUT PANEL ═══ */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Step 1: Select Input Type */}
            <div className="space-y-4">
              <label className="block text-center text-xs font-bold uppercase tracking-widest text-[var(--color-neon-blue)] font-mono">
                Step 1: Select Input Type
              </label>
              <motion.div
                className="tab-group"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
              >
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    className={`tab-item flex-1 flex items-center justify-center gap-2 py-4 ${
                      activeTab === tab.id ? 'active' : ''
                    }`}
                    onClick={() => {
                      setActiveTab(tab.id)
                      setResult(null)
                      setProgress([])
                    }}
                  >
                    <tab.icon size={18} />
                    <span>{tab.label}</span>
                  </button>
                ))}
              </motion.div>
            </div>

            {/* Step 2: Content Entry */}
            <div className="space-y-4">
              <label className="block text-center text-xs font-bold uppercase tracking-widest text-[var(--color-neon-violet)] font-mono">
                Step 2: Add News Content
              </label>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="bg-white/[0.01] p-8 border border-white/5 rounded-2xl"
              >
                <AnimatePresence mode="wait">
                  {/* TEXT INPUT */}
                  {activeTab === 'text' && (
                    <motion.div
                      key="text"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      className="space-y-6"
                    >
                      <div className="space-y-3 text-center">
                        <label className="block text-sm font-bold uppercase tracking-wider text-white">
                          ✍️ Paste Statement or Paragraphs
                        </label>
                        <textarea
                          className="input-field min-h-[220px] resize-y"
                          placeholder="Type or paste the news claim here. E.g., 'WhatsApp is charging ₹50/month from next week...'"
                          value={textInput}
                          onChange={(e) => setTextInput(e.target.value)}
                          maxLength={50000}
                        />
                      </div>
                      
                      <div className="flex flex-wrap items-center justify-between gap-4 mt-2">
                        <span className="text-xs text-[var(--color-text-tertiary)] font-mono">
                          {textInput.length.toLocaleString()} / 50,000 max characters
                        </span>
                        <div className="flex items-center gap-3">
                          <span className="text-xs text-[var(--color-text-tertiary)] font-bold uppercase tracking-wide">Test pre-loaded examples:</span>
                          {sampleTexts.map((_, i) => (
                            <button
                              key={i}
                              className="px-3 py-1.5 rounded-lg text-xs font-bold bg-white/5 hover:bg-white/10 text-white transition-colors"
                              onClick={() => setTextInput(sampleTexts[i])}
                            >
                              Example #{i + 1}
                            </button>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* URL INPUT */}
                  {activeTab === 'url' && (
                    <motion.div
                      key="url"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      className="space-y-4 text-center"
                    >
                      <div className="space-y-3">
                        <label className="block text-sm font-bold uppercase tracking-wider text-white">
                          🔗 News Webpage URL
                        </label>
                        <div className="relative">
                          <RiLinkM
                            className="absolute left-5 top-1/2 -translate-y-1/2 text-white/50"
                            size={22}
                          />
                          <input
                            type="url"
                            className="input-field pl-14 py-4.5"
                            placeholder="Paste link: https://example-news-site.com/breaking-article"
                            value={urlInput}
                            onChange={(e) => setUrlInput(e.target.value)}
                          />
                        </div>
                      </div>
                      <p className="spacious-center-text text-sm text-[var(--color-text-tertiary)] leading-relaxed">
                        We will pull the text context from the target webpage and extract checkable claims automatically.
                      </p>
                    </motion.div>
                  )}

                  {/* VOICE INPUT */}
                  {activeTab === 'voice' && (
                    <motion.div
                      key="voice"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      className="space-y-4 text-center"
                    >
                      <label className="block text-sm font-bold uppercase tracking-wider text-white">
                        🎙️ Upload Speech Recording
                      </label>
                      <div
                        className="p-10 text-center cursor-pointer group border-2 border-dashed border-white/10 hover:border-white/30 bg-black/20 rounded-2xl"
                        onClick={() => fileInputRef.current?.click()}
                      >
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept=".mp3,.wav,.ogg,.m4a,.webm"
                          className="hidden"
                          onChange={(e) => setAudioFile(e.target.files?.[0] || null)}
                        />
                        {audioFile ? (
                          <div className="flex items-center justify-center gap-4 py-4">
                            <RiMicLine size={28} className="text-[var(--color-verified)]" />
                            <span className="text-base font-semibold text-white truncate max-w-md">{audioFile.name}</span>
                            <button
                              className="p-1.5 bg-white/5 hover:bg-white/10 text-white rounded-lg transition-colors"
                              onClick={(e) => { e.stopPropagation(); setAudioFile(null) }}
                            >
                              <RiCloseLine size={18} />
                            </button>
                          </div>
                        ) : (
                          <div className="space-y-3">
                            <RiUpload2Line
                              size={44}
                              className="mx-auto text-[var(--color-text-tertiary)] group-hover:text-white transition-colors"
                            />
                            <p className="text-base font-bold text-white">
                              Drop your audio file here or click to browse
                            </p>
                            <p className="text-xs text-[var(--color-text-tertiary)] font-mono">
                              Supports MP3, WAV, OGG, M4A up to 25MB
                            </p>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}

                  {/* VIDEO INPUT */}
                  {activeTab === 'video' && (
                    <motion.div
                      key="video"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      className="space-y-4 text-center"
                    >
                      <label className="block text-sm font-bold uppercase tracking-wider text-white">
                        🎥 Upload Video Recording
                      </label>
                      <div
                        className="p-10 text-center cursor-pointer group border-2 border-dashed border-white/10 hover:border-white/30 bg-black/20 rounded-2xl"
                        onClick={() => fileInputRef.current?.click()}
                      >
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept=".mp4,.webm,.mov"
                          className="hidden"
                          onChange={(e) => setVideoFile(e.target.files?.[0] || null)}
                        />
                        {videoFile ? (
                          <div className="flex items-center justify-center gap-4 py-4">
                            <RiVideoLine size={28} className="text-[var(--color-verified)]" />
                            <span className="text-base font-semibold text-white truncate max-w-md">{videoFile.name}</span>
                            <button
                              className="p-1.5 bg-white/5 hover:bg-white/10 text-white rounded-lg transition-colors"
                              onClick={(e) => { e.stopPropagation(); setVideoFile(null) }}
                            >
                              <RiCloseLine size={18} />
                            </button>
                          </div>
                        ) : (
                          <div className="space-y-3">
                            <RiUpload2Line
                              size={44}
                              className="mx-auto text-[var(--color-text-tertiary)] group-hover:text-white transition-colors"
                            />
                            <p className="text-base font-bold text-white">
                              Drop your video file here or click to browse
                            </p>
                            <p className="text-xs text-[var(--color-text-tertiary)] font-mono">
                              Supports MP4, WebM, MOV up to 100MB
                            </p>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </div>

            {/* Step 3: Run Audit */}
            <div className="space-y-4 text-center">
              <label className="block text-center text-xs font-bold uppercase tracking-widest text-white font-mono">
                Step 3: Run Audit
              </label>
              
              <div className="p-4 bg-white/[0.01] border border-white/5 rounded-xl text-xs font-bold font-mono text-[var(--color-text-secondary)]">
                {getSubmitInstruction()}
              </div>

              <motion.button
                className="btn-primary w-full flex items-center justify-center gap-3 py-5"
                onClick={handleSubmit}
                disabled={!canSubmit()}
                style={{ 
                  opacity: canSubmit() ? 1 : 0.4, 
                  cursor: canSubmit() ? 'pointer' : 'not-allowed',
                }}
                whileHover={canSubmit() ? { scale: 1.01 } : {}}
                whileTap={canSubmit() ? { scale: 0.99 } : {}}
              >
                <span className="relative z-10 flex items-center gap-2 font-heading tracking-widest text-lg">
                  {isLoading ? (
                    <>
                      <LoadingSpinner size={22} />
                      AUDITING CONTENT INDICES...
                    </>
                  ) : (
                    <>
                      <RiSendPlane2Line size={20} />
                      RUN AI PIPELINE
                    </>
                  )}
                </span>
              </motion.button>
            </div>

            {/* ═══ PIPELINE PROGRESS ═══ */}
            <AnimatePresence>
              {progress.length > 0 && (
                <motion.div
                  className="mt-12 space-y-6"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  <h3 className="text-xs font-bold text-[var(--color-text-tertiary)] uppercase tracking-widest font-mono text-center">
                    Audit Progress Graph
                  </h3>
                  <div className="space-y-4">
                    {progress.map((step, i) => (
                      <motion.div
                        key={step.agent}
                        className="flex items-center gap-4 border border-white/5 bg-white/[0.01] p-5 rounded-2xl"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                      >
                        {step.complete ? (
                          <RiCheckboxCircleLine className="text-[var(--color-verified)] flex-shrink-0" size={26} />
                        ) : (
                          <LoadingSpinner size={24} />
                        )}
                        <div className="flex-1 min-w-0">
                          <span
                            className="text-xs font-bold uppercase tracking-widest font-mono text-[var(--color-neon-blue)]"
                          >
                            {step.agent}
                          </span>
                          <p className="text-sm font-bold text-white mt-1">
                            {step.status}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* ═══ RESULTS PANEL ═══ */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              {!result && !isLoading && (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="brutal-card-static p-12 text-center bg-black/40"
                >
                  <RiSearchLine
                    size={56}
                    className="mx-auto mb-6 text-[var(--color-text-tertiary)]"
                  />
                  <h3
                    className="text-2xl font-bold uppercase font-heading text-white mb-4"
                  >
                    Awaiting Input
                  </h3>
                  <p className="spacious-center-text text-sm text-[var(--color-text-secondary)] leading-relaxed">
                    Submit news files or paragraphs on the left panel. The verification engine will parse assertions, evaluate them against 40+ indexing sites, and output final integrity breakdown scores here.
                  </p>
                </motion.div>
              )}

              {result && (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-8"
                >
                  {/* Overall Verdict */}
                  <GlassCard hover={false} className="p-8">
                    <div className="flex flex-col items-center text-center space-y-6">
                      <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--color-text-tertiary)] font-mono">
                        Audited Verification Result
                      </h3>
                      
                      <ScoreRing
                        score={result.overall_score || 0}
                        size={160}
                        verdict={getOverallVerdict(result)}
                      />
                      
                      <div className="space-y-2">
                        <VerdictBadge
                          verdict={getOverallVerdict(result)}
                          size="lg"
                        />
                        <p className="spacious-center-text text-sm text-[var(--color-text-secondary)] font-medium leading-relaxed pt-2">
                          Truth Quotient scored at <span className="font-extrabold text-white font-mono">{result.overall_score || 0}%</span>.
                        </p>
                      </div>
                    </div>

                    {/* Score Breakdown */}
                    {result.breakdown && (
                      <div className="mt-8 pt-8 border-t border-white/5 space-y-4">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-tertiary)] font-mono mb-4 text-center">
                          Segment Breakdown
                        </h4>
                        {Object.entries(result.breakdown).map(([key, value]) => (
                          <div key={key} className="flex items-center gap-4">
                            <span className="text-xs font-bold text-[var(--color-text-secondary)] w-24 uppercase tracking-widest font-mono">
                              {key}
                            </span>
                            <div className="flex-1 h-3 bg-white/10 border border-white/20 rounded-none overflow-hidden">
                              <motion.div
                                className="h-full"
                                style={{
                                  background:
                                    key === 'verified'
                                      ? 'var(--color-verified)'
                                      : key === 'exaggerated'
                                      ? 'var(--color-exaggerated)'
                                      : 'var(--color-misleading)'
                                      ? 'var(--color-misleading)'
                                      : 'var(--color-fabricated)',
                                }}
                                initial={{ width: 0 }}
                                animate={{ width: `${value}%` }}
                                transition={{ duration: 1, delay: 0.5 }}
                              />
                            </div>
                            <span
                              className="text-xs font-bold w-12 text-right font-mono"
                            >
                              {value}%
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </GlassCard>

                  {/* Claims List */}
                  {result.claims && result.claims.length > 0 && (
                    <GlassCard hover={false} className="p-8">
                      <h3
                        className="text-xs font-bold text-[var(--color-text-tertiary)] mb-6 uppercase tracking-widest font-mono text-center"
                      >
                        Individual Assertions Found ({result.claims.length})
                      </h3>
                      
                      <p className="spacious-center-text text-xs text-[var(--color-text-secondary)] leading-relaxed mb-6">
                        💡 Click on any claim block below to inspect retrieved source citations and supportive quotes.
                      </p>

                      <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
                        {result.claims.map((claim, i) => (
                          <motion.div
                            key={i}
                            className={`p-5 border cursor-pointer transition-all rounded-xl ${
                              selectedClaim === i
                                ? 'border-[var(--color-neon-blue)] bg-white/5'
                                : 'border-white/5 hover:border-[var(--color-neon-violet)] bg-[#0D1221]'
                            }`}
                            onClick={() => setSelectedClaim(selectedClaim === i ? null : i)}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                          >
                            <div className="flex flex-col items-center text-center space-y-4 mb-4">
                              <p className="text-sm font-bold text-white leading-relaxed">
                                {claim.claim_text}
                              </p>
                              <VerdictBadge verdict={getVerdictForClaim(claim.verdict)} size="sm" />
                            </div>
                            <div className="flex items-center justify-center gap-2.5 text-xs text-[var(--color-text-tertiary)] font-mono">
                              <span>Confidence Rate:</span>
                              <span className="font-bold text-[var(--color-neon-blue)]">
                                {Math.round((claim.confidence || 0) * 100)}%
                              </span>
                            </div>
                            {selectedClaim === i && (claim.evidence?.length > 0 || claim.sources?.length > 0) && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                className="mt-4 pt-4 border-t border-white/5 space-y-4 text-center"
                              >
                                {claim.evidence?.length > 0 && (
                                  <div>
                                    <p className="text-xs font-bold text-[var(--color-neon-rose)] uppercase tracking-wider mb-2 font-mono">
                                      Extracted Evidence Quote:
                                    </p>
                                    {claim.evidence.map((ev, j) => (
                                      <div key={j} className="flex flex-col items-center mb-2.5 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                                        <span className="italic">
                                          "{typeof ev === 'string' ? ev : ev.quote || ev.source || JSON.stringify(ev)}"
                                        </span>
                                      </div>
                                    ))}
                                  </div>
                                )}
                                {claim.sources?.length > 0 && (
                                  <div>
                                    <p className="text-xs font-bold text-[var(--color-neon-blue)] uppercase tracking-wider mb-2 font-mono">
                                      Referenced Source Nodes:
                                    </p>
                                    {claim.sources.map((src, j) => (
                                      <div key={j} className="flex items-center justify-center gap-2 mb-2 text-xs text-[var(--color-text-tertiary)] hover:text-white transition-colors">
                                        <a href={src} target="_blank" rel="noopener noreferrer" className="truncate hover:underline max-w-xs">
                                          {src}
                                        </a>
                                      </div>
                                    ))}
                                  </div>
                                )}
                              </motion.div>
                            )}
                          </motion.div>
                        ))}
                      </div>
                    </GlassCard>
                  )}

                  {/* Annotated Text */}
                  {result.annotated_html && (
                    <GlassCard hover={false} className="p-8">
                      <h3
                        className="text-xs font-bold text-[var(--color-text-tertiary)] mb-6 uppercase tracking-widest font-mono text-center"
                      >
                        Sentence Audit Highlights
                      </h3>
                      
                      <p className="spacious-center-text text-xs text-[var(--color-text-secondary)] leading-relaxed mb-6">
                        💡 Below is your text styled by verdict confidence. Hover or read the colored segments.
                      </p>

                      <div
                        className="text-base leading-relaxed text-white tracking-wide font-medium text-center"
                        dangerouslySetInnerHTML={{ __html: result.annotated_html }}
                      />
                      
                      <div className="flex items-center justify-center gap-5 mt-6 pt-6 border-t border-white/5 flex-wrap">
                        <div className="flex items-center gap-2">
                          <div className="w-3.5 h-3.5 rounded bg-[var(--color-verified)]/20 border border-[var(--color-verified)]" />
                          <span className="text-xs text-white font-mono font-bold uppercase tracking-wider">Verified</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-3.5 h-3.5 rounded bg-[var(--color-exaggerated)]/20 border border-[var(--color-exaggerated)]" />
                          <span className="text-xs text-white font-mono font-bold uppercase tracking-wider">Exaggerated</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-3.5 h-3.5 rounded bg-[var(--color-fabricated)]/20 border border-[var(--color-fabricated)]" />
                          <span className="text-xs text-white font-mono font-bold uppercase tracking-wider">Fabricated</span>
                        </div>
                      </div>
                    </GlassCard>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  )
}
