import { useState, lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import {
  FiAward, FiLayers, FiClock, FiZap, FiArrowUpRight,
  FiFileText, FiCpu, FiCalendar, FiPlay, FiCheckCircle, FiGithub, FiLinkedin
} from 'react-icons/fi'

const HeroNeuralCore3D = lazy(() => import('../../components/three/HeroNeuralCore3D'))

const VOYAGE_STOPS = [
  {
    year: '2022',
    title: 'Foundation',
    sub: 'Admas University • B.Sc. SWE',
    detail: 'Started B.Sc. in Software Engineering & delivered first MERN freelance apps.',
    progress: 0.14,
    cx: 90,
    cy: 86,
  },
  {
    year: '2023',
    title: 'Data & Analytics',
    sub: 'Python ETL & BI Dashboards',
    detail: 'Built automated Python Pandas pipelines & real-time telemetry dashboards (97.4% accuracy).',
    progress: 0.42,
    cx: 260,
    cy: 42,
  },
  {
    year: '2024',
    title: 'FullStack Academy',
    sub: 'Flagship MERN + AI System',
    detail: 'Architected 1,200+ user digital education platform with Socket.io, Redis & GPT-4 interviewer.',
    progress: 0.72,
    cx: 440,
    cy: 74,
  },
  {
    year: '2026',
    title: '3.96 GPA • Ready',
    sub: 'Very Great Distinction',
    detail: 'Graduated with Presidential Merit Award. Available for remote Full-Stack, Data & AI roles.',
    progress: 0.96,
    cx: 610,
    cy: 26,
  },
]

function getGreeting(lang) {
  const h = new Date().getHours()
  if (lang === 'so') {
    if (h < 12) return 'Subax wanaagsan, ku soo dhowow Hassan OS'
    if (h < 18) return 'Galab wanaagsan, ku soo dhowow Hassan OS'
    return 'Fiid wanaagsan, ku soo dhowow Hassan OS'
  }
  if (h < 12) return 'Good morning, welcome to Hassan OS'
  if (h < 18) return 'Good afternoon, welcome to Hassan OS'
  return 'Good evening, welcome to Hassan OS'
}

export default function WorkspaceOverview({
  developer,
  onNavigate,
  onOpenResume,
  onOpenLab,
  lang,
}) {
  const [activeStop, setActiveStop] = useState(3)
  const currentStop = VOYAGE_STOPS[activeStop]

  // SVG path total length ~ 560
  const dashLength = 580
  const dashOffset = dashLength * (1 - currentStop.progress)

  return (
    <div className="ov-wrap">
      {/* Top Greeting Header (Cilvo + Moorly style) */}
      <div className="ov-header">
        <div>
          <h1 className="ov-greeting">{getGreeting(lang)}</h1>
          <p className="ov-sub">
            {developer?.name || 'Hassan Abdikadir'} — Software Engineer, FullStack MERN Architect &amp; Data Analyst (Hargeisa • GMT+3)
          </p>
        </div>

        <div className="ov-header-pills">
          <span className="ov-status-badge">
            <span className="ov-live-dot" />
            Available for Hire • EU/UK/MENA Overlap
          </span>
          <button type="button" className="os-icon-btn" onClick={onOpenResume}>
            <FiFileText /> Interactive CV
          </button>
          <button type="button" className="os-cta-btn" onClick={() => onNavigate('services')}>
            <FiCalendar /> Book 15-Min Call
          </button>
        </div>
      </div>

      {/* 4 Bold KPI Cards (Staggered Spring Animation + Moorly Oceanic Gradients) */}
      <div className="ov-kpi-grid">
        {[
          { cls: 'kpi-1', label: 'Academic Distinction', icon: <FiAward />, val: '3.96 / 4.0', foot: 'Very Great Distinction • Presidential Merit' },
          { cls: 'kpi-2', label: 'Systems Shipped', icon: <FiLayers />, val: '20+ Apps', foot: '5 Flagship Full-Stack & Data Platforms' },
          { cls: 'kpi-3', label: 'Engineering Experience', icon: <FiClock />, val: '3+ Years', foot: 'MERN • Next.js • Python • WebGL 3D' },
          { cls: 'kpi-4', label: 'Performance Target', icon: <FiZap />, val: '99.9%', foot: '< 42ms API Latency • Production Ready' },
        ].map((kpi, idx) => (
          <motion.div
            key={kpi.label}
            className={`ov-kpi-card ${kpi.cls}`}
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.42, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -5, scale: 1.015 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="ov-kpi-top">
              <span>{kpi.label}</span>
              {kpi.icon}
            </div>
            <div className="ov-kpi-value">{kpi.val}</div>
            <div className="ov-kpi-foot">{kpi.foot}</div>
          </motion.div>
        ))}
      </div>

      {/* Main Bento Row: Moorly SVG Career Voyage + Live 3D WebGL Neural Core */}
      <div className="ov-bento-grid">
        {/* Left: Animated SVG Career Voyage Path */}
        <div className="os-card">
          <div className="os-card-head">
            <div>
              <h2 className="os-card-title">Engineering Voyage &amp; Career Trajectory</h2>
              <p className="os-card-sub">Click any milestone along the route to inspect progress</p>
            </div>
            <span className="os-brand-tag">{currentStop.year} MILESTONE</span>
          </div>

          <div className="voyage-stage">
            <svg viewBox="0 0 680 120" className="voyage-svg" aria-label="Career Voyage Path">
              <defs>
                <linearGradient id="voyageGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#14B8A6" />
                  <stop offset="55%" stopColor="#3B82F6" />
                  <stop offset="100%" stopColor="#F59E0B" />
                </linearGradient>
              </defs>

              {/* Dashed Base Route */}
              <path
                d="M 40 94 C 130 94, 180 42, 260 42 C 340 42, 370 78, 440 74 C 520 70, 550 26, 640 26"
                fill="none"
                stroke="rgba(148, 163, 184, 0.25)"
                strokeWidth="3"
                strokeDasharray="6 6"
              />

              {/* Animated Glowing Active Path */}
              <motion.path
                d="M 40 94 C 130 94, 180 42, 260 42 C 340 42, 370 78, 440 74 C 520 70, 550 26, 640 26"
                fill="none"
                stroke="url(#voyageGrad)"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray={dashLength}
                animate={{ strokeDashoffset: dashOffset }}
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              />

              {/* Milestone Nodes */}
              {VOYAGE_STOPS.map((stop, idx) => {
                const reached = idx <= activeStop
                const isCurrent = idx === activeStop
                return (
                  <g
                    key={stop.year}
                    onClick={() => setActiveStop(idx)}
                    style={{ cursor: 'pointer' }}
                  >
                    {isCurrent && (
                      <motion.circle
                        cx={stop.cx}
                        cy={stop.cy}
                        r="16"
                        fill="rgba(20, 184, 166, 0.2)"
                        animate={{ scale: [1, 1.35, 1], opacity: [0.7, 0.25, 0.7] }}
                        transition={{ duration: 2.2, repeat: Infinity }}
                      />
                    )}
                    <circle
                      cx={stop.cx}
                      cy={stop.cy}
                      r={isCurrent ? 8 : 6}
                      fill={reached ? '#14B8A6' : '#334155'}
                      stroke="#ffffff"
                      strokeWidth="2"
                    />
                  </g>
                )
              })}
            </svg>

            <div className="voyage-milestones">
              {VOYAGE_STOPS.map((stop, idx) => (
                <button
                  key={stop.year}
                  type="button"
                  className={`voyage-stop ${idx === activeStop ? 'active' : ''}`}
                  onClick={() => setActiveStop(idx)}
                >
                  <div className="vs-year">{stop.year}</div>
                  <div className="vs-title">{stop.title}</div>
                  <div className="vs-sub">{stop.sub}</div>
                </button>
              ))}
            </div>

            <div
              style={{
                marginTop: 14,
                padding: '12px 14px',
                borderRadius: 12,
                background: 'var(--os-bg)',
                border: '1px solid var(--os-border)',
                fontSize: '0.82rem',
                color: 'var(--os-text-secondary)',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <FiCheckCircle style={{ color: 'var(--os-accent)', flexShrink: 0 }} />
              <span>{currentStop.detail}</span>
            </div>
          </div>
        </div>

        {/* Right: Embedded True WebGL 3D Neural Core */}
        <div className="os-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div className="os-card-head" style={{ marginBottom: 4 }}>
            <div>
              <h2 className="os-card-title">3D Neural Core Engine</h2>
              <p className="os-card-sub">Interactive Three.js GLSL shader • Click to pulse</p>
            </div>
            <span className="os-brand-tag">WEBGL 60FPS</span>
          </div>

          <div style={{ maxWidth: 320, width: '100%', margin: '0 auto' }}>
            <Suspense fallback={<div style={{ height: 280 }} />}>
              <HeroNeuralCore3D />
            </Suspense>
          </div>
        </div>
      </div>

      {/* Bottom Bento Row: Architecture Capability Curve + Quick Executive Actions */}
      <div className="ov-bottom-grid">
        {/* Left: Core Stack Strength Area Visual */}
        <div className="os-card">
          <div className="os-card-head">
            <div>
              <h2 className="os-card-title">Core Engineering Stack &amp; Velocity</h2>
              <p className="os-card-sub">Production proficiency across Full-Stack, Data &amp; Cloud Systems</p>
            </div>
            <button type="button" className="os-icon-btn" onClick={() => onNavigate('skills')}>
              Inspect 3D Constellation <FiArrowUpRight />
            </button>
          </div>

          {/* Moorly-Style Glowing Oceanic Wave Area Chart */}
          <div style={{ marginBottom: 14, borderRadius: 14, background: 'var(--os-bg)', border: '1px solid var(--os-border)', padding: '12px 14px 4px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
              <span style={{ fontSize: '0.72rem', fontFamily: 'var(--font-code, monospace)', color: 'var(--os-accent)' }}>
                DELIVERY VELOCITY • 2022–2026
              </span>
              <span style={{ fontSize: '0.74rem', fontWeight: 700, color: '#2DD4BF' }}>+148% Output</span>
            </div>
            <svg viewBox="0 0 520 84" style={{ width: '100%', height: 74, overflow: 'visible' }}>
              <defs>
                <linearGradient id="moorlyAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#14B8A6" stopOpacity="0.42" />
                  <stop offset="100%" stopColor="#14B8A6" stopOpacity="0.0" />
                </linearGradient>
              </defs>
              <motion.path
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.9 }}
                d="M 0 68 C 70 62, 110 46, 175 50 C 240 54, 285 26, 355 30 C 420 34, 460 12, 520 8 L 520 84 L 0 84 Z"
                fill="url(#moorlyAreaGrad)"
              />
              <motion.path
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                d="M 0 68 C 70 62, 110 46, 175 50 C 240 54, 285 26, 355 30 C 420 34, 460 12, 520 8"
                fill="none"
                stroke="#2DD4BF"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
              <circle cx="520" cy="8" r="4.5" fill="#2DD4BF" stroke="#ffffff" strokeWidth="1.5" />
            </svg>
          </div>

          <div className="ov-stack-grid">
            {[
              { name: 'React / Next.js / Three.js', pct: 94, color: '#14B8A6' },
              { name: 'Node.js / Express / Socket.io', pct: 92, color: '#3B82F6' },
              { name: 'MongoDB / PostgreSQL / Redis', pct: 89, color: '#8B5CF6' },
              { name: 'Python / Pandas / AI & BI', pct: 88, color: '#F59E0B' },
            ].map((bar) => (
              <div
                key={bar.name}
                style={{
                  padding: '14px 16px',
                  borderRadius: 14,
                  background: 'var(--os-bg)',
                  border: '1px solid var(--os-border)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', fontWeight: 700, marginBottom: 8 }}>
                  <span>{bar.name}</span>
                  <span style={{ color: bar.color, fontFamily: 'var(--font-code, monospace)' }}>{bar.pct}%</span>
                </div>
                <div style={{ height: 6, borderRadius: 999, background: 'rgba(148,163,184,0.15)', overflow: 'hidden' }}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${bar.pct}%` }}
                    transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                    style={{ height: '100%', background: bar.color, borderRadius: 999 }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 10, marginTop: 16, flexWrap: 'wrap' }}>
            <a href={developer?.github || 'https://github.com/HassanAbdikadir'} target="_blank" rel="noreferrer" className="os-icon-btn" style={{ textDecoration: 'none' }}>
              <FiGithub /> GitHub Profile
            </a>
            <a href={developer?.linkedin || 'https://linkedin.com/in/hassanabdikadir'} target="_blank" rel="noreferrer" className="os-icon-btn" style={{ textDecoration: 'none' }}>
              <FiLinkedin /> LinkedIn Profile
            </a>
          </div>
        </div>

        {/* Right: Quick Executive Actions (Cilvo "Today" Panel) */}
        <div className="os-card">
          <div className="os-card-head">
            <div>
              <h2 className="os-card-title">Quick Actions</h2>
              <p className="os-card-sub">Direct recruiter &amp; client shortcuts</p>
            </div>
          </div>

          <div className="ov-checklist">
            <button type="button" className="ov-check-item" onClick={() => onNavigate('projects')}>
              <div className="ov-check-left">
                <div className="ov-check-icon"><FiLayers /></div>
                <div>
                  <div className="ov-check-title">Explore Project Pipeline &amp; Quote Slider</div>
                  <div className="ov-check-desc">6 production systems + live interactive estimator</div>
                </div>
              </div>
              <FiArrowUpRight />
            </button>

            <button type="button" className="ov-check-item" onClick={() => onNavigate('credentials')}>
              <div className="ov-check-left">
                <div className="ov-check-icon"><FiPlay /></div>
                <div>
                  <div className="ov-check-title">View 3.96 GPA Degree &amp; Graduation Video</div>
                  <div className="ov-check-desc">Admas University Presidential Merit Award 2026</div>
                </div>
              </div>
              <FiArrowUpRight />
            </button>

            <button type="button" className="ov-check-item" onClick={() => onOpenLab('nexus')}>
              <div className="ov-check-left">
                <div className="ov-check-icon"><FiCpu /></div>
                <div>
                  <div className="ov-check-title">Launch Interactive Engineering Lab</div>
                  <div className="ov-check-desc">AI Twin, Code Runner, API Sandbox &amp; Job Match</div>
                </div>
              </div>
              <FiArrowUpRight />
            </button>

            <button type="button" className="ov-check-item" onClick={() => onNavigate('contact')}>
              <div className="ov-check-left">
                <div className="ov-check-icon"><FiCalendar /></div>
                <div>
                  <div className="ov-check-title">Hire Hassan or Start a Project</div>
                  <div className="ov-check-desc">Direct email, WhatsApp &amp; instant scope call</div>
                </div>
              </div>
              <FiArrowUpRight />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
