import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import {
  FiCheck, FiGithub, FiExternalLink, FiSliders, FiArrowUpRight,
  FiX, FiLayers, FiSearch, FiStar, FiAward, FiCpu
} from 'react-icons/fi'
import { hassanMasterProfile } from '../../constants/profileMasterData'
import PageHeroBanner from '../../components/common/PageHeroBanner'

const COLLECTION_FILTERS = [
  'All',
  'Enterprise / ERP',
  'Management System',
  'SaaS / Commerce',
  'AI & Security',
  'Networking',
  'Education & Data',
]

const FLAGSHIP_PREVIEWS = {
  'fullstack-academy': '/projects/fullstack-academy.png',
  'data-ray': '/projects/data-analytics-dashboard.png',
  'personal-portfolio': '/projects/headless-portfolio-cms.png',
  'edu-mgmt-systems': '/projects/ecommerce-platform.png',
}

function ProjectMicroMockup({ proj }) {
  return (
    <div
      className="proj-micro-mockup"
      style={{ '--mock-accent': proj.accent }}
      aria-hidden="true"
    >
      <div className="proj-micro-bar">
        <div className="proj-micro-dots">
          <span /><span /><span />
        </div>
        <span className="proj-micro-slug">{proj.slug}.app</span>
        <span className="proj-micro-live">LIVE</span>
      </div>
      <div className="proj-micro-canvas">
        <div className="proj-micro-sidebar">
          <span className="active" />
          <span />
          <span />
        </div>
        <div className="proj-micro-main">
          <div className="proj-micro-kpis">
            <div />
            <div />
            <div />
          </div>
          <svg className="proj-micro-wave" viewBox="0 0 180 34" fill="none">
            <path
              d="M2 26 C 28 24, 38 10, 62 14 C 86 18, 96 6, 122 10 C 146 14, 158 4, 178 6"
              stroke={proj.accent}
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <circle cx="178" cy="6" r="3" fill={proj.accent} />
          </svg>
        </div>
      </div>
    </div>
  )
}

/**
 * Page 2: Projects Hub
 * - 4 Featured Flagship Initiatives (FullStack Academy, Data Ray, Portfolio, Edu/Mgmt Systems)
 * - Complete 2026 Collection (All 13 Projects with search, category filter, micro-UI mockups & inspection modal)
 * - Live Interactive Quote & Scope Estimator Slider
 */
export default function WorkspaceProjects({ projects = [], onNavigate, onSliderTick, lang = 'en' }) {
  const [filter, setFilter] = useState('All')
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState(null)

  // Moorly-style interactive project scope & budget slider state
  const [modulesCount, setModulesCount] = useState(4)
  const [weeks, setWeeks] = useState(4)
  const [includeAI, setIncludeAI] = useState(true)

  const estimatedBudget = modulesCount * 650 + weeks * 350 + (includeAI ? 900 : 0)

  const { featuredInitiatives, projects2026, identity } = hassanMasterProfile

  const filtered2026 = useMemo(() => {
    const q = search.trim().toLowerCase()
    return projects2026.filter((p) => {
      const matchCat = filter === 'All' || p.category === filter
      const matchSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q) ||
        p.tech.some((t) => t.toLowerCase().includes(q))
      return matchCat && matchSearch
    })
  }, [projects2026, filter, search])

  // Look up matching deep case study from portfolioData if available
  const openModalWithDetails = (item) => {
    const matched = projects.find(
      (p) => p.id === item.id || p.id === item.slug || p.title.toLowerCase() === item.title.toLowerCase()
    )
    setSelected({
      title: item.title,
      subtitle: item.role || item.tagline || item.subtitle,
      category: item.category,
      description: item.summary || item.desc || item.description,
      longDesc: matched?.longDesc || item.desc || item.summary,
      highlights: item.highlights || [],
      tech: item.tech || matched?.tech || [],
      github: matched?.github || identity.githubUrl,
      live: matched?.live || null,
      caseStudy: matched?.caseStudy || null,
      accent: item.accent || '#14B8A6',
    })
  }

  return (
    <div>
      {/* Ultra-Premium Spatial Hero Banner */}
      <PageHeroBanner
        eyebrow={lang === 'so' ? 'KAYDKA MASHAARIICDA 2026' : 'PRODUCTION SYSTEMS ARCHIVE'}
        tag="2026 ENGINEERING PORTFOLIO"
        title={lang === 'so' ? 'Mashaariicda Waaweyn &' : 'Featured Projects &'}
        highlight={lang === 'so' ? 'Ururinta 2026' : '2026 Collection'}
        subtitle={
          lang === 'so'
            ? '4 Mashruuc oo waaweyn (FullStack Academy, Data Ray, Portfolio, Edu/Mgmt) + 13 Mashruuc oo 2026 ah — taabo kaadh kasta si aad u aragto naqshadda iyo tignoolajiyada.'
            : '4 Flagship Initiatives (FullStack Academy, Data Ray, Portfolio, Management Systems) + 13 Software Development Projects for 2026 — click any card to inspect architecture, stack & live specs.'
        }
        accent="#14B8A6"
        accent2="#38BDF8"
        icon={<FiLayers />}
        chips={['SomBill POS', 'FullStack Academy', 'Data Ray', 'SomaliAI', 'SmartQueue', 'KaydPro']}
        metrics={[
          { value: '17+', label: 'Systems', accent: '#2DD4BF' },
          { value: '4', label: 'Flagships', accent: '#F59E0B' },
          { value: '13', label: '2026 Apps', accent: '#38BDF8' },
        ]}
        actions={
          <>
            <a
              href={identity.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="os-icon-btn"
              style={{ textDecoration: 'none' }}
            >
              <FiGithub /> Explore GitHub Repositories
            </a>
            <button type="button" className="os-cta-btn" onClick={() => onNavigate?.('contact')}>
              Build a System With Me <FiArrowUpRight />
            </button>
          </>
        }
      />

      {/* SECTION A: 4 FEATURED FLAGSHIP INITIATIVES */}
      <div style={{ marginBottom: 12, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <FiAward style={{ color: '#F59E0B', fontSize: '1.1rem' }} />
          <h2 className="os-card-title" style={{ fontSize: '1.12rem' }}>Featured Flagship Platforms (4 Core Initiatives)</h2>
        </div>
        <span className="os-brand-tag">FOUNDER &amp; ARCHITECT</span>
      </div>

      <div className="proj-featured-grid">
        {featuredInitiatives.map((feat, idx) => {
          const previewImg = FLAGSHIP_PREVIEWS[feat.id]
          return (
          <motion.div
            key={feat.id}
            className="proj-featured-card"
            style={{ '--feat-accent': feat.accent }}
            onClick={() => openModalWithDetails({ ...feat, image: previewImg })}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -6 }}
            whileTap={{ scale: 0.985 }}
          >
            {previewImg && (
              <div
                style={{
                  borderRadius: 12,
                  overflow: 'hidden',
                  height: 132,
                  marginBottom: 12,
                  border: '1px solid var(--os-border)',
                  background: 'rgba(0,0,0,0.2)',
                }}
              >
                <img
                  src={previewImg}
                  alt={feat.title}
                  loading="lazy"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </div>
            )}
            <div className="pipe-card-top">
              <div>
                <div className="proj-feat-role">{feat.role}</div>
                <h3 className="pipe-title" style={{ fontSize: '1.08rem', marginTop: 4 }}>{feat.title}</h3>
              </div>
              <span className="pipe-badge">
                <FiStar style={{ marginRight: 4, verticalAlign: '-1px' }} />
                {feat.category}
              </span>
            </div>

            <p style={{ fontSize: '0.84rem', color: 'var(--os-text-secondary)', lineHeight: 1.6, margin: 0 }}>
              {feat.summary}
            </p>

            <ul className="proj-feat-list">
              {feat.highlights.map((h) => (
                <li key={h}>
                  <FiCheck style={{ color: feat.accent, flexShrink: 0, marginTop: 3 }} />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="pipe-tags" style={{ marginTop: 'auto' }}>
              {feat.tech.map((t) => (
                <span key={t} className="pipe-tag">{t}</span>
              ))}
            </div>

            <div className="pipe-footer" style={{ paddingTop: 8, borderTop: '1px solid var(--os-border)' }}>
              <span>Inspect Deep Architecture</span>
              <FiArrowUpRight />
            </div>
          </motion.div>
          )
        })}
      </div>

      {/* SECTION B: COMPLETE 2026 SOFTWARE DEVELOPMENT COLLECTION (ALL 13 PROJECTS) */}
      <div className="os-card" style={{ marginBottom: 24 }}>
        <div className="os-card-head" style={{ marginBottom: 14 }}>
          <div>
            <h2 className="os-card-title" style={{ fontSize: '1.15rem', display: 'flex', alignItems: 'center', gap: 8 }}>
              <FiCpu style={{ color: 'var(--os-accent-bright)' }} /> 2026 Software Development Projects ({filtered2026.length} / {projects2026.length})
            </h2>
            <p className="os-card-sub">
              A collection of my software development projects for 2026 — spanning ERP, POS, HR, AI, Cybersecurity, Networking &amp; Data
            </p>
          </div>
          <span className="os-brand-tag">2026 ROADMAP &amp; BUILDS</span>
        </div>

        {/* Search + Category Filter Pills */}
        <div className="proj-search-bar">
          <div className="proj-search-wrap">
            <FiSearch className="proj-search-icon" />
            <input
              type="text"
              className="proj-search-input"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search 2026 projects by name, domain, or tech (e.g. POS, AI, Go, ERP)..."
            />
          </div>

          <div className="os-pill-tabs">
            {COLLECTION_FILTERS.map((tab) => (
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

        {/* 13 Project Pipeline Cards */}
        <div className="pipe-grid" style={{ marginBottom: 0 }}>
          {filtered2026.map((proj, idx) => (
            <motion.div
              key={proj.slug}
              className="pipe-card"
              onClick={() => openModalWithDetails(proj)}
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.34, delay: idx * 0.035, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
            >
              <ProjectMicroMockup proj={proj} />
              <div className="pipe-card-top">
                <div>
                  <span style={{ fontSize: '0.68rem', fontFamily: 'var(--font-code, monospace)', fontWeight: 800, color: proj.accent }}>
                    PROJECT #{proj.number}
                  </span>
                  <h3 className="pipe-title" style={{ marginTop: 2 }}>{proj.title}</h3>
                  <p className="pipe-sub">{proj.tagline}</p>
                </div>
                <span className="pipe-badge">{proj.category}</span>
              </div>

              <p style={{ fontSize: '0.8rem', color: 'var(--os-text-secondary)', lineHeight: 1.55, margin: 0 }}>
                {proj.desc}
              </p>

              {/* 4-Stage Delivery Stepper */}
              <div className="pipe-stepper">
                {['Design', 'Build', 'Security', 'Scale'].map((stage) => (
                  <div key={stage} className="pipe-step">
                    <span className="pipe-step-dot"><FiCheck /></span>
                    <span>{stage}</span>
                  </div>
                ))}
              </div>

              <div className="pipe-tags">
                {proj.tech.map((t) => (
                  <span key={t} className="pipe-tag">{t}</span>
                ))}
              </div>

              <div className="pipe-footer">
                <span>View Specifications</span>
                <a
                  href={identity.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  style={{ color: 'var(--os-text-secondary)', display: 'inline-flex', alignItems: 'center', gap: 4, textDecoration: 'none' }}
                >
                  <FiGithub /> GitHub
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* SECTION C: MOORLY LIVE INTERACTIVE QUOTE & SCOPE SLIDER */}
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
              <strong>React / Node / Django + SQL/NoSQL</strong>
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

      {/* Case Study / System Inspection Modal */}
      {selected && (
        <div className="lab-modal-backdrop" onClick={() => setSelected(null)}>
          <div
            className="os-card"
            style={{ width: 'min(780px, 95vw)', maxHeight: '86vh', overflowY: 'auto' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="os-card-head">
              <div>
                <span className="os-brand-tag" style={{ marginBottom: 6, display: 'inline-block' }}>{selected.category}</span>
                <h2 className="os-card-title" style={{ fontSize: '1.3rem' }}>{selected.title}</h2>
                <p className="os-card-sub">{selected.subtitle}</p>
              </div>
              <button type="button" className="os-icon-btn" onClick={() => setSelected(null)}>
                <FiX />
              </button>
            </div>

            <p style={{ fontSize: '0.9rem', lineHeight: 1.65, color: 'var(--os-text-secondary)', marginBottom: 16 }}>
              {selected.longDesc || selected.description}
            </p>

            {selected.highlights?.length > 0 && (
              <div style={{ marginBottom: 18 }}>
                <div style={{ fontSize: '0.72rem', fontFamily: 'var(--font-code, monospace)', color: 'var(--os-accent)', fontWeight: 700, marginBottom: 8 }}>
                  KEY FEATURES &amp; OBJECTIVES
                </div>
                <ul className="proj-feat-list">
                  {selected.highlights.map((h) => (
                    <li key={h}>
                      <FiCheck style={{ color: selected.accent, flexShrink: 0, marginTop: 3 }} />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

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

            <div className="pipe-tags" style={{ marginBottom: 18 }}>
              {selected.tech.map((t) => (
                <span key={t} className="pipe-tag">{t}</span>
              ))}
            </div>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <a href={selected.github} target="_blank" rel="noreferrer" className="os-cta-btn" style={{ textDecoration: 'none' }}>
                <FiGithub /> View Source on GitHub
              </a>
              {selected.live && selected.live !== selected.github && (
                <a href={selected.live} target="_blank" rel="noreferrer" className="os-icon-btn" style={{ textDecoration: 'none' }}>
                  <FiExternalLink /> Live Preview
                </a>
              )}
              <button type="button" className="os-icon-btn" onClick={() => setSelected(null)}>
                <FiLayers /> Back to Projects
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
