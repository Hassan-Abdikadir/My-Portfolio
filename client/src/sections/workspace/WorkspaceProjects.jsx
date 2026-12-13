import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiCheck, FiGithub, FiExternalLink, FiSliders, FiArrowUpRight, FiX, FiLayers } from 'react-icons/fi'

const FILTER_TABS = ['All', 'FullStack App', 'Data & AI', 'System', 'Web Platform']

/**
 * Cilvo "Install Projects" Pipeline Cards + Moorly Live Interactive Quote Slider
 */
export default function WorkspaceProjects({ projects = [], onNavigate, onSliderTick }) {
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)

  // Moorly-style interactive project scope & budget slider state
  const [modulesCount, setModulesCount] = useState(4)
  const [weeks, setWeeks] = useState(4)
  const [includeAI, setIncludeAI] = useState(true)

  const estimatedBudget = modulesCount * 650 + weeks * 350 + (includeAI ? 900 : 0)

  const filtered = filter === 'All' ? projects : projects.filter((p) => p.category === filter)

  return (
    <div>
      {/* Header + Filter Pills */}
      <div className="ov-header">
        <div>
          <h1 className="ov-greeting">Projects Pipeline</h1>
          <p className="ov-sub">
            {filtered.length} production systems • Click any card to inspect architecture &amp; benchmarks
          </p>
        </div>

        <div className="os-pill-tabs">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              className={`os-pill-tab ${filter === tab ? 'active' : ''}`}
              onClick={() => setFilter(tab)}
            >
              {filter === tab && <span className="os-pill-active-bg" />}
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Cilvo-Style 3-Column Project Pipeline Cards with Spring Stagger */}
      <div className="pipe-grid">
        {filtered.map((proj, idx) => (
          <motion.div
            key={proj.id}
            className="pipe-card"
            onClick={() => setSelected(proj)}
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.36, delay: idx * 0.055, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -6, scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="pipe-card-top">
              <div>
                <h3 className="pipe-title">{proj.title}</h3>
                <p className="pipe-sub">{proj.subtitle}</p>
              </div>
              <span className="pipe-badge">{proj.flagship ? '★ Flagship' : proj.category}</span>
            </div>

            <p style={{ fontSize: '0.8rem', color: 'var(--os-text-secondary)', lineHeight: 1.55, margin: 0 }}>
              {proj.description.slice(0, 128)}...
            </p>

            {/* 4-Stage Delivery Stepper (Cilvo Signature) */}
            <div className="pipe-stepper">
              {['Design', 'Build', 'Security', 'Scale'].map((stage) => (
                <div key={stage} className="pipe-step">
                  <span className="pipe-step-dot"><FiCheck /></span>
                  <span>{stage}</span>
                </div>
              ))}
            </div>

            <div className="pipe-tags">
              {proj.tech.slice(0, 4).map((t) => (
                <span key={t} className="pipe-tag">{t}</span>
              ))}
              {proj.tech.length > 4 && <span className="pipe-tag">+{proj.tech.length - 4}</span>}
            </div>

            <div className="pipe-footer">
              <span>Inspect Architecture</span>
              <div style={{ display: 'flex', gap: 10 }}>
                <a
                  href={proj.github}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  style={{ color: 'var(--os-text-secondary)', display: 'inline-flex', alignItems: 'center', gap: 4, textDecoration: 'none' }}
                >
                  <FiGithub /> Repo
                </a>
                {proj.live && proj.live !== proj.github && (
                  <a
                    href={proj.live}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    style={{ color: 'var(--os-accent)', display: 'inline-flex', alignItems: 'center', gap: 4, textDecoration: 'none' }}
                  >
                    <FiExternalLink /> Live
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Moorly-Style Live Interactive Project Quote & Scope Slider */}
      <div className="os-card">
        <div className="os-card-head">
          <div>
            <h2 className="os-card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <FiSliders style={{ color: 'var(--os-accent)' }} /> Interactive MVP &amp; System Quote Estimator
            </h2>
            <p className="os-card-sub">Adjust scope sliders in real time to estimate your custom build</p>
          </div>
          <span className="os-brand-tag">LIVE ESTIMATE</span>
        </div>

        <div className="quote-grid">
          <div>
            <div style={{ fontSize: '0.78rem', color: 'var(--os-text-secondary)', fontWeight: 600 }}>
              Estimated Engineering Investment
            </div>
            <div className="quote-amount">${estimatedBudget.toLocaleString()}</div>

            <div className="quote-slider-group">
              <div className="quote-slider-row">
                <div className="quote-slider-label">
                  <span>Core Feature Modules (Auth, Payments, Dashboards, Realtime)</span>
                  <strong>{modulesCount} Modules</strong>
                </div>
                <input
                  type="range"
                  min={1}
                  max={10}
                  value={modulesCount}
                  onChange={(e) => {
                    const val = Number(e.target.value)
                    setModulesCount(val)
                    onSliderTick?.((val - 1) / 9)
                  }}
                  className="os-range"
                />
              </div>

              <div className="quote-slider-row">
                <div className="quote-slider-label">
                  <span>Delivery Sprint Timeline</span>
                  <strong>{weeks} Weeks</strong>
                </div>
                <input
                  type="range"
                  min={2}
                  max={12}
                  value={weeks}
                  onChange={(e) => {
                    const val = Number(e.target.value)
                    setWeeks(val)
                    onSliderTick?.((val - 2) / 10)
                  }}
                  className="os-range"
                />
              </div>

              <label style={{ display: 'inline-flex', alignItems: 'center', gap: 10, fontSize: '0.84rem', fontWeight: 600, cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={includeAI}
                  onChange={(e) => setIncludeAI(e.target.checked)}
                  style={{ accentColor: 'var(--os-accent)', width: 16, height: 16 }}
                />
                Include AI / LLM Integration &amp; 3D WebGL Visuals (+$900)
              </label>
            </div>
          </div>

          <div className="quote-summary-box">
            <div style={{ fontSize: '0.74rem', fontFamily: 'var(--font-code, monospace)', color: 'var(--os-accent)', fontWeight: 700 }}>
              INDICATIVE SPECIFICATION
            </div>
            <div className="quote-summary-row">
              <span>Architecture</span>
              <strong>MERN / Next.js + Cloud</strong>
            </div>
            <div className="quote-summary-row">
              <span>Modules Included</span>
              <strong>{modulesCount} Core Systems</strong>
            </div>
            <div className="quote-summary-row">
              <span>Estimated Delivery</span>
              <strong>{weeks} Weeks</strong>
            </div>
            <div className="quote-summary-row">
              <span>AI &amp; 3D Layer</span>
              <strong>{includeAI ? 'Enabled' : 'Standard UI'}</strong>
            </div>

            <button
              type="button"
              className="os-cta-btn"
              style={{ width: '100%', justifyContent: 'center', height: 42, marginTop: 6 }}
              onClick={() => onNavigate?.('contact')}
            >
              Start This Build With Hassan <FiArrowUpRight />
            </button>
          </div>
        </div>
      </div>

      {/* Case Study Slide-Over Modal */}
      {selected && (
        <div className="lab-modal-backdrop" onClick={() => setSelected(null)}>
          <div
            className="os-card"
            style={{ width: 'min(760px, 95vw)', maxHeight: '86vh', overflowY: 'auto' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="os-card-head">
              <div>
                <h2 className="os-card-title" style={{ fontSize: '1.3rem' }}>{selected.title}</h2>
                <p className="os-card-sub">{selected.subtitle}</p>
              </div>
              <button type="button" className="os-icon-btn" onClick={() => setSelected(null)}>
                <FiX />
              </button>
            </div>

            <p style={{ fontSize: '0.9rem', lineHeight: 1.65, color: 'var(--os-text-secondary)', marginBottom: 18 }}>
              {selected.longDesc || selected.description}
            </p>

            {selected.caseStudy?.architecture && (
              <div className="case-arch-grid" style={{ marginBottom: 18 }}>
                {Object.entries(selected.caseStudy.architecture).map(([k, v]) => (
                  <div
                    key={k}
                    style={{
                      padding: 12,
                      borderRadius: 12,
                      background: 'var(--os-bg)',
                      border: '1px solid var(--os-border)',
                    }}
                  >
                    <div style={{ fontSize: '0.68rem', textTransform: 'uppercase', color: 'var(--os-accent)', fontWeight: 700, fontFamily: 'var(--font-code, monospace)' }}>
                      {k}
                    </div>
                    <div style={{ fontSize: '0.82rem', marginTop: 4, color: 'var(--os-text)' }}>{v}</div>
                  </div>
                ))}
              </div>
            )}

            {selected.caseStudy?.benchmarks && (
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 18 }}>
                {selected.caseStudy.benchmarks.map((b) => (
                  <div
                    key={b.label}
                    style={{
                      padding: '8px 14px',
                      borderRadius: 12,
                      background: 'var(--os-accent-soft)',
                      color: 'var(--os-accent)',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                    }}
                  >
                    {b.label}: {b.value}
                  </div>
                ))}
              </div>
            )}

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <a href={selected.github} target="_blank" rel="noreferrer" className="os-cta-btn" style={{ textDecoration: 'none' }}>
                <FiGithub /> View Source on GitHub
              </a>
              <button type="button" className="os-icon-btn" onClick={() => setSelected(null)}>
                <FiLayers /> Back to Pipeline
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
