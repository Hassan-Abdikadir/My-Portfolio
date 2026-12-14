import { useState, useEffect, lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import {
  FiAward, FiLayers, FiClock, FiZap, FiArrowUpRight, FiFileText,
  FiCpu, FiCalendar, FiPlay, FiCheckCircle, FiGithub, FiLinkedin,
  FiMail, FiGlobe, FiMapPin, FiCode, FiDatabase, FiBarChart2,
  FiWifi, FiTool, FiShield, FiCompass, FiStar, FiTrendingUp, FiUsers
} from 'react-icons/fi'
import { hassanMasterProfile } from '../../constants/profileMasterData'
import { SO_PROFILE } from '../../constants/somaliTranslations'

const HeroNeuralCore3D = lazy(() => import('../../components/three/HeroNeuralCore3D'))

const WHAT_I_DO_ICONS = {
  fullstack: <FiCode />,
  databases: <FiDatabase />,
  systems: <FiLayers />,
  data: <FiBarChart2 />,
  networking: <FiWifi />,
  ict: <FiTool />,
  'ai-cyber': <FiShield />,
}

const VOYAGE_STOPS = [
  {
    year: '2022–23',
    title: 'ISB & Foundations',
    sub: 'Network Tech • Admas Univ.',
    detail: 'Started B.Sc. Computer Science (Software Engineering) at Admas University & gained field experience at ISB installing networks, infrastructure, and CCTV systems.',
    progress: 0.16,
    cx: 90,
    cy: 86,
  },
  {
    year: '2024',
    title: 'SomDev & Odoo ERP',
    sub: 'Team Collab • ERP & Data',
    detail: 'Collaborated with frontend/backend teams at SomDev Solutions, completed practical Odoo ERP learning, and launched Data Ray for Somali data literacy.',
    progress: 0.45,
    cx: 260,
    cy: 42,
  },
  {
    year: '2025',
    title: 'FullStack Academy',
    sub: 'Founder • Somaliland Tech Expo',
    detail: 'Founded FullStack Academy (Somali digital education platform) and earned recognition for strong performance at Somaliland Tech Expo.',
    progress: 0.74,
    cx: 440,
    cy: 74,
  },
  {
    year: '2026',
    title: '3.92 GPA • 13 Systems',
    sub: 'B.Sc. Graduate • Ready',
    detail: 'Graduated from Admas University with 3.92 / 4.00 GPA (3.96 Major) while building a 13-project 2026 software suite including SomBill POS, MaamulHR, and SomaliAI.',
    progress: 0.96,
    cx: 610,
    cy: 26,
  },
]

function getTimeGreeting(lang) {
  const h = new Date().getHours()
  if (lang === 'so') {
    if (h < 12) return 'Subax wanaagsan — Waxaan ahay Hassan Abdikadir'
    if (h < 18) return 'Galab wanaagsan — Waxaan ahay Hassan Abdikadir'
    return 'Fiid wanaagsan — Waxaan ahay Hassan Abdikadir'
  }
  return hassanMasterProfile.identity.greeting
}

export default function WorkspaceOverview({
  developer,
  onNavigate,
  onOpenResume,
  onOpenLab,
  lang,
}) {
  const [activeStop, setActiveStop] = useState(3)
  const [hargeisaTime, setHargeisaTime] = useState('')
  const currentStop = VOYAGE_STOPS[activeStop]
  const {
    identity,
    aboutParagraphs,
    whatIDo,
    education,
    projects2026,
    achievements,
    currentlyLearning,
    currentLearningInterests,
    researchExperience,
    collaborateOpenTo,
    languagesSpoken,
  } = hassanMasterProfile

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-US', {
          timeZone: 'Africa/Mogadishu',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }).format(new Date())
        setHargeisaTime(formatted)
      } catch {
        setHargeisaTime('GMT+3')
      }
    }
    updateClock()
    const timer = setInterval(updateClock, 30000)
    return () => clearInterval(timer)
  }, [])

  const dashLength = 580
  const dashOffset = dashLength * (1 - currentStop.progress)

  return (
    <div className="ov-wrap">
      {/* 1. EXECUTIVE HERO COMMAND BANNER */}
      <motion.div
        className="ov-hero-banner"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="ov-hero-aura" aria-hidden="true" />

        <div className="ov-hero-top-row">
          <div className="ov-hero-chips">
            <span className="ov-status-badge">
              <span className="ov-live-dot" />
              {lang === 'so' ? SO_PROFILE.availableBadge : 'Available for Hire & Collaboration'}
            </span>
            <span className="ov-meta-chip">
              <FiMapPin /> {identity.location} {hargeisaTime ? `• ${hargeisaTime}` : '• GMT+3'}
            </span>
            <span className="ov-meta-chip">
              <FiAward /> {lang === 'so' ? `Qalin-jabinta 2026 • ${identity.gpaCumulative} GPA` : `B.Sc. 2026 • ${identity.gpaCumulative} GPA`}
            </span>
          </div>

          <div className="ov-header-pills">
            <button type="button" className="os-icon-btn" onClick={onOpenResume}>
              <FiFileText /> {lang === 'so' ? 'CV-ga Tooska ah' : 'Interactive CV'}
            </button>
            <button type="button" className="os-cta-btn" onClick={() => onNavigate('contact')}>
              <FiCalendar /> {lang === 'so' ? 'Aan Wada Shaqayno' : "Let's Collaborate"}
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 18, flexWrap: 'wrap', marginBottom: 8 }}>
          <div
            style={{
              width: 78,
              height: 78,
              borderRadius: '50%',
              padding: 3,
              background: 'linear-gradient(135deg, #14B8A6, #38BDF8, #F59E0B)',
              boxShadow: '0 0 28px rgba(20, 184, 166, 0.4)',
              flexShrink: 0,
            }}
          >
            <img
              src="/hassan-profile.jpg"
              alt="Hassan Abdikadir"
              style={{
                width: '100%',
                height: '100%',
                borderRadius: '50%',
                objectFit: 'cover',
                objectPosition: 'center 18%',
                display: 'block',
              }}
            />
          </div>
          <div>
            <h1 className="ov-greeting">{getTimeGreeting(lang)}</h1>
            <div className="ov-hero-roles" style={{ marginBottom: 0 }}>{lang === 'so' ? SO_PROFILE.roles : identity.roles}</div>
          </div>
        </div>
        <p className="ov-hero-tagline">{lang === 'so' ? 'Dhisidda Xalal Dijitaal ah • Xallinta Dhibaatooyinka Dhabta ah • Abuurista Saamayn' : identity.tagline}</p>

        <div className="ov-hero-links-row">
          <div className="ov-social-strip">
            <a href={identity.portfolioUrl} target="_blank" rel="noreferrer" className="ov-social-pill">
              <FiGlobe /> Portfolio
            </a>
            <a href={developer?.linkedin || identity.linkedinUrl} target="_blank" rel="noreferrer" className="ov-social-pill">
              <FiLinkedin /> LinkedIn
            </a>
            <a href={identity.githubUrl} target="_blank" rel="noreferrer" className="ov-social-pill">
              <FiGithub /> GitHub
            </a>
            <a href={`mailto:${developer?.email || identity.email}`} className="ov-social-pill">
              <FiMail /> Email
            </a>
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button type="button" className="os-icon-btn" onClick={() => onNavigate('projects')}>
              <FiLayers /> {lang === 'so' ? 'Eeg 17+ Mashaariic' : 'Explore All 17+ Projects'} <FiArrowUpRight />
            </button>
            <button type="button" className="os-icon-btn" onClick={() => onOpenLab('nexus')}>
              <FiCpu /> {lang === 'so' ? 'Fur Shaybaadhka AI & Code' : 'Open AI & Code Lab'}
            </button>
          </div>
        </div>
      </motion.div>

      {/* 2. 4 BOLD KPI CARDS (STAGGERED SPRING + MOORLY/CILVO PALETTE) */}
      <div className="ov-kpi-grid">
        {[
          { cls: 'kpi-1', label: lang === 'so' ? 'Darajada Jaamacadda (GPA)' : 'Academic GPA (2026)', icon: <FiAward />, val: '3.92 / 4.00', foot: lang === 'so' ? 'Jaamacadda Admas • Major 3.96 GPA' : 'Admas University • Major 3.96 GPA' },
          { cls: 'kpi-2', label: lang === 'so' ? 'Nidaamyada La Dhisay' : '2026 & Flagship Suite', icon: <FiLayers />, val: lang === 'so' ? '17+ Nidaam' : '17+ Systems', foot: lang === 'so' ? '4 Waaweyn + 13 Mashaariic 2026' : '4 Flagships + 13 Projects of 2026' },
          { cls: 'kpi-3', label: lang === 'so' ? 'Takhasusyada Farsamo' : 'Multi-Domain Stack', icon: <FiClock />, val: lang === 'so' ? '7 Qaybood' : '7 Domains', foot: 'Full-Stack • Data • AI • Cyber • DB • Net • ERP' },
          { cls: 'kpi-4', label: lang === 'so' ? 'Aqoonsi & Saamayn' : 'Recognition & Impact', icon: <FiZap />, val: 'Tech Expo', foot: 'Somaliland Tech Expo • SomBill POS & ISB' },
        ].map((kpi, idx) => (
          <motion.div
            key={kpi.label}
            className={`ov-kpi-card ${kpi.cls}`}
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.42, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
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

      {/* 3. ABOUT ME + MISSION + EDUCATION + PHILOSOPHY */}
      <div className="ov-about-mission-grid">
        <motion.div
          className="os-card"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1 }}
        >
          <div className="os-card-head">
            <div>
              <h2 className="os-card-title">{lang === 'so' ? SO_PROFILE.aboutTitle : 'About Me & Long-Term Vision'}</h2>
              <p className="os-card-sub">{lang === 'so' ? 'Software Engineer ku sugan Hargeisa, Somaliland' : 'Software Engineer & Technologist from Hargeisa, Somaliland'}</p>
            </div>
            <span className="os-brand-tag">{lang === 'so' ? 'TAARIIKH KOOBAN' : 'EXECUTIVE BIO'}</span>
          </div>

          {(lang === 'so' ? SO_PROFILE.aboutParagraphs : aboutParagraphs).map((para, i) => (
            <p key={i} className="ov-bio-para">{para}</p>
          ))}
          <p className="ov-bio-para" style={{ color: 'var(--os-accent-bright)', fontWeight: 600 }}>
            {identity.vision}
          </p>
        </motion.div>

        <motion.div
          className="os-card"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.16 }}
          style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
        >
          <div>
            <div className="os-card-head">
              <div>
                <h2 className="os-card-title">{lang === 'so' ? 'Ujeeddada, Waxbarashada & Falsafadda' : 'Mission, Education & Philosophy'}</h2>
                <p className="os-card-sub">{lang === 'so' ? 'Injineernimo ku dhisan ujeeddo & tayo' : 'Purpose-driven software engineering'}</p>
              </div>
              <span className="os-brand-tag">{lang === 'so' ? 'Dufcadda 2026' : 'CLASS OF 2026'}</span>
            </div>

            <div className="ov-mission-box">
              <div style={{ fontSize: '0.68rem', fontFamily: 'var(--font-code, monospace)', color: 'var(--os-accent-bright)', fontWeight: 800, marginBottom: 4 }}>
                {lang === 'so' ? SO_PROFILE.missionLabel.toUpperCase() : 'MY MISSION'}
              </div>
              <div style={{ fontSize: '0.86rem', lineHeight: 1.6, color: 'var(--os-text)' }}>
                {lang === 'so' ? SO_PROFILE.mission : identity.mission}
              </div>
            </div>

            <div
              style={{
                padding: '14px 16px',
                borderRadius: 14,
                background: 'var(--os-bg)',
                border: '1px solid var(--os-border)',
                marginBottom: 14,
              }}
            >
              <div style={{ fontSize: '0.7rem', fontFamily: 'var(--font-code, monospace)', color: 'var(--os-accent)', fontWeight: 700 }}>
                EDUCATION • {education.location.toUpperCase()}
              </div>
              <div style={{ fontSize: '0.92rem', fontWeight: 800, color: 'var(--os-text)', marginTop: 4 }}>
                {education.institution} — {education.degree}
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--os-text-secondary)', marginTop: 4 }}>
                Graduation Year: <strong>{education.graduationYear}</strong> • {education.achievement}
              </div>
            </div>
          </div>

          <div className="ov-philosophy-quote">
            <FiStar style={{ color: '#F59E0B', fontSize: '1.3rem', flexShrink: 0 }} />
            <span>&ldquo;{identity.philosophy}&rdquo;</span>
          </div>
        </motion.div>
      </div>

      {/* 4. WHAT I DO — ALL 7 CORE CAPABILITIES */}
      <div className="os-card" style={{ marginBottom: 20 }}>
        <div className="os-card-head">
          <div>
            <h2 className="os-card-title">{lang === 'so' ? 'Waxa Aan Qabto — 7 Awoodood oo Muhiim ah' : 'What I Do — 7 Core Engineering Capabilities'}</h2>
            <p className="os-card-sub">{lang === 'so' ? SO_PROFILE.whatIDoSub : 'End-to-end delivery from full-stack apps and databases to networking, CCTV, AI & analytics'}</p>
          </div>
          <button type="button" className="os-icon-btn" onClick={() => onNavigate('services')}>
            {lang === 'so' ? 'Adeegyada & Wada-shaqaynta' : 'Services & Collaboration'} <FiArrowUpRight />
          </button>
        </div>

        <div className="ov-whatido-grid" style={{ marginBottom: 0 }}>
          {whatIDo.map((item, idx) => {
            const soItem = lang === 'so' ? SO_PROFILE.whatIDo.find((s) => s.id === item.id) : null
            return (
              <motion.div
                key={item.id}
                className="ov-whatido-card"
                style={{ '--card-accent': item.accent }}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.36, delay: idx * 0.04 }}
                whileHover={{ y: -5 }}
              >
                <div className="ov-whatido-icon">{WHAT_I_DO_ICONS[item.id] || <FiCompass />}</div>
                <h3 className="ov-whatido-title">{soItem?.title || item.title}</h3>
                <p className="ov-whatido-desc">{soItem?.desc || item.desc}</p>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* 5. ANIMATED SVG CAREER VOYAGE + 3D WEBGL NEURAL CORE */}
      <div className="ov-bento-grid">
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

              <path
                d="M 40 94 C 130 94, 180 42, 260 42 C 340 42, 370 78, 440 74 C 520 70, 550 26, 640 26"
                fill="none"
                stroke="rgba(148, 163, 184, 0.25)"
                strokeWidth="3"
                strokeDasharray="6 6"
              />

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

        {/* Embedded True WebGL 3D Neural Core */}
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

      {/* 6. 2026 SOFTWARE DEVELOPMENT PROJECTS COLLECTION (ALL 13 SYSTEMS) */}
      <div className="os-card" style={{ marginBottom: 20 }}>
        <div className="os-card-head">
          <div>
            <h2 className="os-card-title">{lang === 'so' ? 'Ururinta Mashaariicda 2026 (13 Nidaam)' : '2026 Software Development Collection (13 Systems)'}</h2>
            <p className="os-card-sub">{lang === 'so' ? 'Nidaamyo dhab ah oo loo dhisay 2026 — taabo mid kasta si aad u aragto faahfaahinta' : 'A comprehensive collection of practical systems engineered for 2026 — click any to explore in Projects'}</p>
          </div>
          <button type="button" className="os-cta-btn" onClick={() => onNavigate('projects')}>
            {lang === 'so' ? 'Eeg Mashaariicda oo Dhan' : 'View Full Projects Hub'} <FiArrowUpRight />
          </button>
        </div>

        <div className="ov-2026-grid">
          {projects2026.map((proj, idx) => (
            <motion.button
              key={proj.slug}
              type="button"
              className="ov-2026-tile"
              style={{ '--tile-accent': proj.accent }}
              onClick={() => onNavigate('projects')}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.025 }}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.97 }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                <span className="ov-2026-num">#{proj.number}</span>
                <FiArrowUpRight style={{ fontSize: '0.8rem', color: 'var(--os-text-muted)' }} />
              </div>
              <div className="ov-2026-name">{proj.title}</div>
              <div className="ov-2026-cat">{proj.category}</div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* 7. ACHIEVEMENTS (7) + CURRENTLY LEARNING (7) + LANGUAGES + COLLABORATE */}
      <div className="ov-dual-list-grid">
        <div className="os-card">
          <div className="os-card-head">
            <div>
              <h2 className="os-card-title">{lang === 'so' ? 'Guulaha & Aqoonsiyada Muhiimka ah' : 'Key Achievements & Recognition'}</h2>
              <p className="os-card-sub">{lang === 'so' ? 'Darajada Jaamacadda, Somaliland Tech Expo, ISB, Odoo ERP & SomDev' : 'Academic honors, Somaliland Tech Expo, ISB, Odoo ERP & SomDev'}</p>
            </div>
            <span className="os-brand-tag">{lang === 'so' ? '7 GUULOD' : '7 MILESTONES'}</span>
          </div>

          <ul className="ov-ach-list">
            {(lang === 'so' ? SO_PROFILE.achievements : achievements).map((item, i) => (
              <li key={i} className="ov-ach-item">
                <FiAward style={{ color: i === 3 ? '#F59E0B' : 'var(--os-accent-bright)', flexShrink: 0, marginTop: 2 }} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="os-card" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div>
            <div className="os-card-head" style={{ marginBottom: 12 }}>
              <div>
                <h2 className="os-card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <FiTrendingUp style={{ color: 'var(--os-accent-bright)' }} /> {lang === 'so' ? 'Waxa Aan Hadda Baranayo' : 'Currently Learning & Improving'}
                </h2>
                <p className="os-card-sub">{lang === 'so' ? 'Kobcinta joogtada ah ee xirfadaha casriga ah' : 'Continuous engineering & enterprise growth'}</p>
              </div>
            </div>
            <div className="ov-learning-pills">
              {currentlyLearning.map((topic) => (
                <span key={topic} className="ov-learning-pill">
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--os-accent-bright)' }} />
                  {topic}
                </span>
              ))}
            </div>
          </div>

          <div>
            <div style={{ fontSize: '0.72rem', fontFamily: 'var(--font-code, monospace)', color: 'var(--os-accent)', fontWeight: 700, marginBottom: 8 }}>
              LANGUAGES SPOKEN
            </div>
            <div className="ov-lang-bars">
              {languagesSpoken.map((l) => (
                <div
                  key={l.name}
                  style={{
                    padding: '10px 12px',
                    borderRadius: 12,
                    background: 'var(--os-bg)',
                    border: '1px solid var(--os-border)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 700, marginBottom: 6 }}>
                    <span>{l.name}</span>
                    <span style={{ color: 'var(--os-accent-bright)' }}>{l.level}</span>
                  </div>
                  <div style={{ height: 5, borderRadius: 999, background: 'rgba(148,163,184,0.16)', overflow: 'hidden' }}>
                    <div style={{ width: `${l.pct}%`, height: '100%', background: 'var(--os-accent-bright)', borderRadius: 999 }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div style={{ fontSize: '0.72rem', fontFamily: 'var(--font-code, monospace)', color: 'var(--os-accent)', fontWeight: 700, marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
              <FiUsers /> OPEN TO COLLABORATE ON
            </div>
            <div className="ov-learning-pills" style={{ marginBottom: 0 }}>
              {collaborateOpenTo.map((item) => (
                <button
                  key={item}
                  type="button"
                  className="ov-learning-pill"
                  style={{ cursor: 'pointer' }}
                  onClick={() => onNavigate('contact')}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 7.5 RESEARCH EXPERIENCE & AI / DATA SCIENCE LONG-TERM VISION */}
      <div className="os-card" style={{ marginBottom: 20 }}>
        <div className="os-card-head">
          <div>
            <h2 className="os-card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <FiCpu style={{ color: '#2DD4BF' }} /> {lang === 'so' ? 'Khibradda Cilmi-Baadhista & Hiigsiga AI / Data' : 'Research Experience & AI/Data Learning Focus'}
            </h2>
            <p className="os-card-sub">
              {lang === 'so'
                ? 'Cilmi-baadhista IoT Deep Learning Cybersecurity (2025) • Thesis-ka Jaamacadda • R&D Madax-bannaan'
                : '2025 IoT Deep Learning Cybersecurity Research • Undergraduate Thesis • Independent Software R&D'}
            </p>
          </div>
          <button type="button" className="os-icon-btn" onClick={() => onNavigate('experience')}>
            {lang === 'so' ? 'Faahfaahinta Cilmi-baadhista' : 'Full Research Details'} <FiArrowUpRight />
          </button>
        </div>

        <div className="ov-whatido-grid" style={{ marginBottom: 14 }}>
          {researchExperience.map((res) => (
            <div
              key={res.id}
              className="ov-whatido-card"
              style={{ '--card-accent': res.accent, cursor: 'pointer' }}
              onClick={() => onNavigate('experience')}
            >
              <div style={{ fontSize: '0.68rem', fontFamily: 'var(--font-code, monospace)', fontWeight: 700, color: res.accent, marginBottom: 6 }}>
                {res.badge}
              </div>
              <h3 className="ov-whatido-title" style={{ fontSize: '0.94rem' }}>{lang === 'so' ? (SO_PROFILE.researchTitles[res.id] || res.title) : res.title}</h3>
              <p className="ov-whatido-desc">{lang === 'so' ? (SO_PROFILE.researchSummaries[res.id] || res.summary) : res.summary}</p>
            </div>
          ))}
        </div>

        <div
          style={{
            padding: '13px 16px',
            borderRadius: 14,
            background: 'rgba(20, 184, 166, 0.08)',
            border: '1px solid rgba(45, 212, 191, 0.24)',
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
          }}
        >
          <div style={{ fontSize: '0.82rem', color: 'var(--os-text)', lineHeight: 1.55 }}>
            <strong style={{ color: 'var(--os-accent-bright)' }}>{lang === 'so' ? 'Hadafka Fog ee AI & Data Science:' : 'AI & Data Science Long-Term Goal:'}</strong>{' '}
            {lang === 'so' ? SO_PROFILE.longTermGoal : currentLearningInterests.longTermGoal}
          </div>
          <div className="ov-learning-pills" style={{ marginBottom: 0 }}>
            {(lang === 'so' ? SO_PROFILE.learningAreas : currentLearningInterests.areas).map((area) => (
              <span key={area} className="ov-learning-pill">
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--os-accent-bright)' }} />
                {area}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 8. BOTTOM ROW: VELOCITY WAVE CHART + QUICK ACTIONS */}
      <div className="ov-bottom-grid">
        <div className="os-card">
          <div className="os-card-head">
            <div>
              <h2 className="os-card-title">{lang === 'so' ? 'Xirfadaha Aasaasiga ah & Xawaaraha' : 'Core Engineering Stack & Velocity'}</h2>
              <p className="os-card-sub">Full-Stack (React/Node/Django), Databases (SQL/NoSQL), Data Analytics &amp; Networking</p>
            </div>
            <button type="button" className="os-icon-btn" onClick={() => onNavigate('skills')}>
              {lang === 'so' ? 'Eeg Xirfadaha 3D' : 'Inspect 3D Constellation'} <FiArrowUpRight />
            </button>
          </div>

          <div style={{ marginBottom: 14, borderRadius: 14, background: 'var(--os-bg)', border: '1px solid var(--os-border)', padding: '12px 14px 4px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
              <span style={{ fontSize: '0.72rem', fontFamily: 'var(--font-code, monospace)', color: 'var(--os-accent)' }}>
                DELIVERY VELOCITY • 2022–2026
              </span>
              <span style={{ fontSize: '0.74rem', fontWeight: 700, color: '#2DD4BF' }}>17+ Production Systems</span>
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
              { name: 'React / Node / Express / Django', pct: 94, color: '#14B8A6' },
              { name: 'MongoDB / PostgreSQL / MySQL / SQL Server', pct: 91, color: '#38BDF8' },
              { name: 'Python / SQL / Excel / Data Analytics', pct: 89, color: '#F59E0B' },
              { name: 'Networking / CCTV / Odoo ERP / Security', pct: 87, color: '#34D399' },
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
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', fontWeight: 700, marginBottom: 8 }}>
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
        </div>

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
                  <div className="ov-check-title">Explore 4 Flagships + 13 Projects of 2026</div>
                  <div className="ov-check-desc">FullStack Academy, Data Ray, SomBill POS, MaamulHR &amp; more</div>
                </div>
              </div>
              <FiArrowUpRight />
            </button>

            <button type="button" className="ov-check-item" onClick={() => onNavigate('credentials')}>
              <div className="ov-check-left">
                <div className="ov-check-icon"><FiPlay /></div>
                <div>
                  <div className="ov-check-title">View 3.92 GPA Degree, Odoo ERP &amp; Video</div>
                  <div className="ov-check-desc">Admas University 2026 + Training &amp; Enterprise Software</div>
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
                  <div className="ov-check-title">Hire Hassan or Start a Collaboration</div>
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
