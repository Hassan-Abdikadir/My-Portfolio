import { useState, lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import {
  FiCode, FiServer, FiDatabase, FiBarChart2, FiWifi, FiTool,
  FiCpu, FiTrendingUp, FiLayers, FiArrowUpRight, FiCheckCircle, FiZap
} from 'react-icons/fi'
import { hassanMasterProfile } from '../../constants/profileMasterData'
import PageHeroBanner from '../../components/common/PageHeroBanner'

const TechConstellation3D = lazy(() => import('../../components/three/TechConstellation3D'))

const CAT_ICONS = {
  'Frontend Development': <FiCode />,
  'Backend Development': <FiServer />,
  'Database Management': <FiDatabase />,
  'Data Analytics': <FiBarChart2 />,
  'Networking & IT Support': <FiWifi />,
  'Software Development Tools': <FiTool />,
}

/**
 * Page 3: Skills & 3D Tech Universe
 * - True WebGL 3D Tech Constellation
 * - Complete Technology Stack Pill Wall (Languages incl. Go, Frameworks, Databases, Tools incl. Antigravity/Cursor/Grok)
 * - All 6 Technical Skill Categories
 * - Interactive Project-to-Skill Matrix covering ALL 4 Featured + 13 Projects of 2026
 * - Other Technical Interests (6) + Currently Learning & Improving (7)
 */
export default function WorkspaceSkills({ onNavigate, lang = 'en' }) {
  const {
    skillCategories,
    techStackBadges,
    technicalInterests,
    currentlyLearning,
    currentLearningInterests,
    featuredInitiatives,
    projects2026,
  } = hassanMasterProfile

  const [activeTechFilter, setActiveTechFilter] = useState('All')

  const allProjectsCombined = [
    ...featuredInitiatives.map((f, i) => ({
      id: f.id,
      badge: `FLAGSHIP 0${i + 1}`,
      title: f.title,
      category: f.category,
      tech: f.tech,
      accent: f.accent,
    })),
    ...projects2026.map((p) => ({
      id: p.slug,
      badge: `2026 #${p.number}`,
      title: p.title,
      category: p.category,
      tech: p.tech,
      accent: p.accent,
    })),
  ]

  const quickTechFilters = ['All', 'React.js', 'Node.js', 'Python', 'PostgreSQL', 'MongoDB', 'Django', 'Go', 'SQL', 'Excel']

  const matchedProjects =
    activeTechFilter === 'All'
      ? allProjectsCombined
      : allProjectsCombined.filter((p) =>
          p.tech.some((t) => t.toLowerCase().includes(activeTechFilter.toLowerCase().replace('.js', '')))
        )

  return (
    <div>
      {/* Ultra-Premium Spatial Hero Banner */}
      <PageHeroBanner
        eyebrow={lang === 'so' ? 'XIRFADAHA & DUNIDA 3D' : '3D INTERACTIVE TECH UNIVERSE'}
        tag="FULL-STACK • DATA • NETWORKING"
        title={lang === 'so' ? 'Xirfadaha Farsamo &' : 'Technical Skills &'}
        highlight={lang === 'so' ? 'Dunida 3D Tech' : '3D Tech Universe'}
        subtitle={
          lang === 'so'
            ? 'Full-Stack Engineering (React, Node, Express, Django, Go), Databases (SQL & NoSQL), Data Analytics, Computer Networking & CCTV, AI, iyo Odoo ERP.'
            : 'Full-Stack Engineering (React, Node, Express, Django, Go), Relational & NoSQL Databases, Data Analytics, Computer Networking & CCTV, AI/Cybersecurity, and modern developer tools.'
        }
        accent="#818CF8"
        accent2="#22D3EE"
        icon={<FiCpu />}
        chips={['React & Node.js', 'Python & Django', 'Go & SQL', 'PostgreSQL & MongoDB', 'Networking & CCTV', 'Odoo ERP']}
        metrics={[
          { value: '30+', label: 'Tech Stack', accent: '#38BDF8' },
          { value: '6', label: 'Domains', accent: '#818CF8' },
          { value: '3D', label: 'WebGL Core', accent: '#2DD4BF' },
        ]}
        actions={
          <button type="button" className="os-cta-btn" onClick={() => onNavigate?.('projects')}>
            View All 17+ Projects <FiArrowUpRight />
          </button>
        }
      />

      {/* TOP BENTO: 3D WEBGL CONSTELLATION + TECHNOLOGY STACK WALL */}
      <div className="ov-bento-grid">
        {/* Left: 3D WebGL Tech Constellation */}
        <div className="os-card">
          <div className="os-card-head">
            <div>
              <h2 className="os-card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <FiCpu style={{ color: 'var(--os-accent-bright)' }} /> Interactive 3D WebGL Tech Constellation
              </h2>
              <p className="os-card-sub">Drag to orbit • Click any glowing node to inspect mastery</p>
            </div>
            <span className="os-brand-tag">THREE.JS 3D</span>
          </div>

          <Suspense fallback={<div style={{ height: 340 }} />}>
            <TechConstellation3D />
          </Suspense>
        </div>

        {/* Right: Technology Stack Pill Wall */}
        <div className="os-card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="os-card-head" style={{ marginBottom: 0 }}>
            <div>
              <h2 className="os-card-title">Core Technology Stack</h2>
              <p className="os-card-sub">Languages, Frameworks, Databases &amp; AI-Native Tools</p>
            </div>
            <span className="os-brand-tag">FULL ARSENAL</span>
          </div>

          {[
            { label: 'LANGUAGES', items: techStackBadges.languages, color: '#14B8A6' },
            { label: 'FRONTEND & BACKEND', items: techStackBadges.frameworks, color: '#38BDF8' },
            { label: 'DATABASES', items: techStackBadges.databases, color: '#34D399' },
            { label: 'DEVELOPMENT TOOLS', items: techStackBadges.tools, color: '#F59E0B' },
          ].map((group) => (
            <div
              key={group.label}
              style={{
                padding: '12px 14px',
                borderRadius: 14,
                background: 'var(--os-bg)',
                border: '1px solid var(--os-border)',
              }}
            >
              <div style={{ fontSize: '0.68rem', fontFamily: 'var(--font-code, monospace)', fontWeight: 800, color: group.color, marginBottom: 8 }}>
                {group.label}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
                {group.items.map((item) => (
                  <span key={item} className="sk-tech-chip" style={{ '--chip-accent': group.color }}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ALL 6 TECHNICAL SKILL CATEGORIES */}
      <div className="sk-categories-grid">
        {skillCategories.map((cat, idx) => (
          <motion.div
            key={cat.title}
            className="os-card sk-cat-card"
            style={{ '--cat-accent': cat.accent }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, delay: idx * 0.05 }}
            whileHover={{ y: -5 }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div className="ov-whatido-icon" style={{ '--card-accent': cat.accent }}>
                  {CAT_ICONS[cat.title] || <FiZap />}
                </div>
                <div>
                  <h3 className="os-card-title" style={{ fontSize: '0.96rem' }}>{cat.title}</h3>
                  <div style={{ fontSize: '0.7rem', color: 'var(--os-text-muted)', fontFamily: 'var(--font-code, monospace)' }}>
                    {cat.items.length} Core Competencies
                  </div>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {cat.items.map((skill) => (
                <span key={skill} className="sk-pill-item" style={{ '--cat-accent': cat.accent }}>
                  <FiCheckCircle style={{ color: cat.accent, fontSize: '0.76rem', flexShrink: 0 }} />
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* INTERACTIVE SKILLS -> ALL 17+ PROJECTS MATRIX */}
      <div className="os-card" style={{ marginBottom: 20 }}>
        <div className="os-card-head">
          <div>
            <h2 className="os-card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <FiLayers style={{ color: 'var(--os-accent-bright)' }} /> Skills Applied Across All 17+ Projects ({matchedProjects.length} Shown)
            </h2>
            <p className="os-card-sub">
              Filter by technology to see how my stack powers FullStack Academy, Data Ray &amp; all 13 Projects of 2026
            </p>
          </div>
          <button type="button" className="os-icon-btn" onClick={() => onNavigate?.('projects')}>
            Open Projects Pipeline <FiArrowUpRight />
          </button>
        </div>

        <div className="os-pill-tabs" style={{ marginBottom: 16 }}>
          {quickTechFilters.map((tech) => (
            <button
              key={tech}
              type="button"
              className={`os-pill-tab ${activeTechFilter === tech ? 'active' : ''}`}
              onClick={() => setActiveTechFilter(tech)}
            >
              {activeTechFilter === tech && <span className="os-pill-active-bg" />}
              {tech}
            </button>
          ))}
        </div>

        <div className="ov-2026-grid">
          {matchedProjects.map((proj) => (
            <motion.button
              key={proj.id}
              type="button"
              className="ov-2026-tile"
              style={{ '--tile-accent': proj.accent }}
              onClick={() => onNavigate?.('projects')}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.97 }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                <span className="ov-2026-num">{proj.badge}</span>
                <FiArrowUpRight style={{ fontSize: '0.8rem', color: 'var(--os-text-muted)' }} />
              </div>
              <div className="ov-2026-name">{proj.title}</div>
              <div className="ov-2026-cat">{proj.tech.slice(0, 3).join(' • ')}</div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* BOTTOM BENTO: OTHER TECHNICAL INTERESTS (6) + CURRENTLY LEARNING (7) */}
      <div className="ov-dual-list-grid" style={{ marginBottom: 0 }}>
        <div className="os-card">
          <div className="os-card-head">
            <div>
              <h2 className="os-card-title">Other Technical Interests</h2>
              <p className="os-card-sub">Emerging frontiers &amp; enterprise architecture focus</p>
            </div>
            <span className="os-brand-tag">6 DOMAINS</span>
          </div>

          <div className="ov-learning-pills" style={{ marginBottom: 0 }}>
            {technicalInterests.map((interest) => (
              <span key={interest} className="ov-learning-pill">
                <FiZap style={{ color: '#F59E0B', fontSize: '0.82rem' }} />
                {interest}
              </span>
            ))}
          </div>
        </div>

        <div className="os-card">
          <div className="os-card-head">
            <div>
              <h2 className="os-card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <FiTrendingUp style={{ color: 'var(--os-accent-bright)' }} /> Current Learning Interests
              </h2>
              <p className="os-card-sub">Driven by Cybersecurity &amp; Deep Learning research</p>
            </div>
            <span className="os-brand-tag">6 RESEARCH TRACKS</span>
          </div>

          <p style={{ fontSize: '0.84rem', lineHeight: 1.6, color: 'var(--os-text-secondary)', margin: '0 0 12px' }}>
            {currentLearningInterests.intro}
          </p>

          <div className="ov-learning-pills" style={{ marginBottom: 14 }}>
            {currentLearningInterests.areas.map((item) => (
              <span key={item} className="ov-learning-pill">
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--os-accent-bright)' }} />
                {item}
              </span>
            ))}
            {currentlyLearning
              .filter((c) => !currentLearningInterests.areas.some((a) => a.toLowerCase().includes(c.toLowerCase().split(' ')[0])))
              .map((item) => (
                <span key={item} className="ov-learning-pill">
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#38BDF8' }} />
                  {item}
                </span>
              ))}
          </div>

          <div
            style={{
              padding: '12px 14px',
              borderRadius: 12,
              background: 'rgba(20, 184, 166, 0.08)',
              border: '1px solid rgba(45, 212, 191, 0.25)',
              fontSize: '0.81rem',
              lineHeight: 1.55,
              color: 'var(--os-text)',
            }}
          >
            <strong style={{ color: 'var(--os-accent-bright)' }}>Long-Term Goal:</strong>{' '}
            {currentLearningInterests.longTermGoal}
          </div>
        </div>
      </div>
    </div>
  )
}
