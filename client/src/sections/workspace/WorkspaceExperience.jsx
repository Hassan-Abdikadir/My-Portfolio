import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  FiBriefcase, FiAward, FiCheckCircle, FiMapPin, FiChevronDown,
  FiChevronUp, FiStar, FiLayers, FiArrowUpRight, FiCpu, FiShield, FiX
} from 'react-icons/fi'
import { hassanMasterProfile } from '../../constants/profileMasterData'
import PageHeroBanner from '../../components/common/PageHeroBanner'

const EXP_FILTERS = ['All', 'Leadership & SaaS', 'Networking & ICT', 'Teamwork & Delivery', 'Full-Stack Engineering']

/**
 * Page 4: Experience, Leadership & Achievements
 * - Flagship Hero Spotlight: IT Manager & Lead Software Architect at SomBill POS
 * - Interactive Filterable Timeline: SomBill POS, ISB Network Technician, SomDev Solutions, Software Projects & Admas University Education
 * - Achievements & Recognition Wall (All 7 incl. Somaliland Tech Expo)
 * - Testimonials / Endorsements
 */
export default function WorkspaceExperience({ testimonials = [], onNavigate, lang = 'en' }) {
  const { professionalExperience, education, achievements, projects2026, researchExperience } = hassanMasterProfile
  const [filter, setFilter] = useState('All')
  const [expandedId, setExpandedId] = useState('sombill-pos-it-manager')
  const [selectedResearch, setSelectedResearch] = useState(null)

  const sombillRole = professionalExperience[0]
  const filteredRoles =
    filter === 'All'
      ? professionalExperience
      : professionalExperience.filter((r) => r.category === filter)

  return (
    <div>
      {/* Ultra-Premium Spatial Hero Banner */}
      <PageHeroBanner
        eyebrow={lang === 'so' ? 'KHIBRADA SHAQO & CILMI-BAADHISTA' : 'CAREER & LEADERSHIP TRACK'}
        tag="IT MANAGER • ENGINEER • MENTOR"
        title={lang === 'so' ? 'Khibradda, Hoggaaminta &' : 'Experience, Leadership &'}
        highlight={lang === 'so' ? 'Guulaha La Gaaray' : 'Achievements'}
        subtitle={
          lang === 'so'
            ? 'IT Manager & Lead Software Architect ee SomBill POS • Network Technician ee ISB • SomDev Solutions • Cilmi-baadhista IoT Deep Learning (2025) • Admas University (3.92 GPA).'
            : 'IT Manager & Lead Software Architect at SomBill POS • Network Technician at ISB • Team Collaboration at SomDev Solutions • B.Sc. Computer Science (3.92/4.00 GPA, Admas University).'
        }
        accent="#F59E0B"
        accent2="#14B8A6"
        icon={<FiBriefcase />}
        chips={['SomBill POS (IT Manager)', 'ISB Networking', 'SomDev Solutions', 'Somaliland Tech Expo']}
        metrics={[
          { value: 'IT Mgr', label: 'SomBill POS', accent: '#F59E0B' },
          { value: '3.92', label: 'GPA / 4.00', accent: '#2DD4BF' },
          { value: '7+', label: 'Honors', accent: '#38BDF8' },
        ]}
        actions={
          <button type="button" className="os-cta-btn" onClick={() => onNavigate?.('contact')}>
            Discuss a Role or Project <FiArrowUpRight />
          </button>
        }
      />

      {/* 1. FLAGSHIP CURRENT ROLE SPOTLIGHT — SOMBILL POS (IT MANAGER) */}
      <motion.div
        className="exp-flagship-banner"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="ov-hero-aura" aria-hidden="true" />

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <span className="ov-status-badge">
              <span className="ov-live-dot" />
              CURRENT LEADERSHIP ROLE
            </span>
            <span className="ov-meta-chip">
              <FiCpu /> FLAGSHIP SYSTEM • SOMBILL POS
            </span>
          </div>
          <button type="button" className="os-icon-btn" onClick={() => onNavigate?.('projects')}>
            View SomBill POS in Projects <FiArrowUpRight />
          </button>
        </div>

        <h2 className="exp-flagship-title">
          {sombillRole.role} — <span className="gradient-text">{sombillRole.org}</span>
        </h2>
        <p style={{ fontSize: '0.9rem', lineHeight: 1.65, color: 'var(--os-text-secondary)', maxWidth: 820, margin: '8px 0 16px' }}>
          {sombillRole.summary}
        </p>

        <div className="exp-flagship-highlights">
          {sombillRole.highlights?.map((h) => (
            <span key={h} className="sk-tech-chip" style={{ '--chip-accent': '#14B8A6' }}>
              <FiShield style={{ marginRight: 6 }} /> {h}
            </span>
          ))}
        </div>

        <div className="exp-flagship-resp-grid">
          {sombillRole.responsibilities.map((item, i) => (
            <div key={i} className="exp-flagship-resp">
              <FiCheckCircle style={{ color: '#2DD4BF', flexShrink: 0, marginTop: 3 }} />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* 2. INTERACTIVE CAREER & EDUCATION TIMELINE */}
      <div className="os-card" style={{ marginBottom: 20 }}>
        <div className="os-card-head" style={{ flexWrap: 'wrap' }}>
          <div>
            <h2 className="os-card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <FiBriefcase style={{ color: 'var(--os-accent-bright)' }} /> Professional Experience &amp; Education Timeline
            </h2>
            <p className="os-card-sub">Click any role card to expand responsibilities and engineering impact</p>
          </div>

          <div className="os-pill-tabs">
            {EXP_FILTERS.map((tab) => (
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

        <div className="wx-timeline">
          {filteredRoles.map((role, idx) => {
            const isOpen = expandedId === role.id
            return (
              <motion.div
                key={role.id}
                className={`wx-timeline-card ${isOpen ? 'open' : ''}`}
                style={{ '--role-accent': role.accent }}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
              >
                <div className="wx-timeline-dot" />

                <button
                  type="button"
                  className="wx-timeline-head"
                  onClick={() => setExpandedId(isOpen ? null : role.id)}
                >
                  <div style={{ textAlign: 'left' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                      <span className="wx-role-cat">{role.category}</span>
                      <span className="wx-role-period">{role.period}</span>
                    </div>
                    <h3 className="wx-role-title">
                      {role.role} <span style={{ color: role.accent }}>— {role.org}</span>
                    </h3>
                  </div>
                  <span className="wx-expand-icon">{isOpen ? <FiChevronUp /> : <FiChevronDown />}</span>
                </button>

                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    transition={{ duration: 0.25 }}
                    className="wx-timeline-body"
                  >
                    <ul className="wx-resp-list">
                      {role.responsibilities.map((resp, rIdx) => (
                        <li key={rIdx}>
                          <FiCheckCircle style={{ color: role.accent, flexShrink: 0, marginTop: 3 }} />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>

                    {role.id === 'swe-projects' && (
                      <div style={{ marginTop: 12, paddingTop: 12, borderTop: '1px solid var(--os-border)' }}>
                        <div style={{ fontSize: '0.7rem', fontFamily: 'var(--font-code, monospace)', color: 'var(--os-accent)', fontWeight: 700, marginBottom: 8 }}>
                          KEY DELIVERED SYSTEMS (CLICK TO EXPLORE):
                        </div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                          {projects2026.map((p) => (
                            <button
                              key={p.slug}
                              type="button"
                              className="pipe-tag"
                              style={{ cursor: 'pointer' }}
                              onClick={() => onNavigate?.('projects')}
                            >
                              {p.title}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}
              </motion.div>
            )
          })}

          {/* Education Milestone Card */}
          <div className="wx-timeline-card open" style={{ '--role-accent': '#F59E0B' }}>
            <div className="wx-timeline-dot" />
            <div className="wx-timeline-head" style={{ cursor: 'default' }}>
              <div style={{ textAlign: 'left' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <span className="wx-role-cat">EDUCATION • CLASS OF {education.graduationYear}</span>
                  <span className="wx-role-period">
                    <FiMapPin style={{ verticalAlign: '-1px', marginRight: 4 }} />
                    {education.location}
                  </span>
                </div>
                <h3 className="wx-role-title">
                  {education.degree} <span style={{ color: '#F59E0B' }}>— {education.institution}</span>
                </h3>
                <p style={{ fontSize: '0.82rem', color: 'var(--os-text-secondary)', margin: '6px 0 0' }}>
                  Academic Achievement: <strong style={{ color: 'var(--os-text)' }}>{education.achievement}</strong>
                </p>
              </div>
              <button type="button" className="os-icon-btn" onClick={() => onNavigate?.('credentials')}>
                <FiLayers /> View Degree
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 3. RESEARCH EXPERIENCE (3 PILLARS) */}
      <div className="os-card" style={{ marginBottom: 20 }}>
        <div className="os-card-head">
          <div>
            <h2 className="os-card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <FiCpu style={{ color: '#2DD4BF' }} /> Research Experience (3 Pillars)
            </h2>
            <p className="os-card-sub">
              IoT Deep Learning Cybersecurity Research (2025), Undergraduate B.Sc. Thesis &amp; Independent Software R&amp;D
            </p>
          </div>
          <span className="os-brand-tag">ACADEMIC &amp; APPLIED R&amp;D</span>
        </div>

        <div className="proj-featured-grid" style={{ marginBottom: 0 }}>
          {researchExperience.map((res, idx) => (
            <motion.div
              key={res.id}
              className="proj-featured-card"
              style={{
                '--card-accent': res.accent,
                cursor: 'pointer',
                gridColumn: res.featured ? '1 / -1' : undefined,
              }}
              onClick={() => setSelectedResearch(res)}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.36, delay: idx * 0.05 }}
              whileHover={{ y: -5 }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 10 }}>
                <span className="ov-meta-chip" style={{ borderColor: `${res.accent}55`, color: res.accent }}>
                  <FiShield /> {res.badge}
                </span>
                <span className="pipe-tag">{res.category}</span>
              </div>

              <h3 className="proj-featured-title" style={{ fontSize: res.featured ? '1.16rem' : '1.02rem' }}>
                {res.number}. {res.title}
              </h3>

              <p style={{ fontSize: '0.86rem', lineHeight: 1.65, color: 'var(--os-text-secondary)', margin: '8px 0 12px' }}>
                {res.summary}
              </p>

              <ul className="wx-resp-list" style={{ marginBottom: 14 }}>
                {res.details.map((d, i) => (
                  <li key={i}>
                    <FiCheckCircle style={{ color: res.accent, flexShrink: 0, marginTop: 3 }} />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>

              <div className="pipe-tags" style={{ marginBottom: 10 }}>
                {res.tags.map((tag) => (
                  <span key={tag} className="pipe-tag">{tag}</span>
                ))}
              </div>
              <div className="pipe-footer" style={{ paddingTop: 8, borderTop: '1px solid var(--os-border)' }}>
                <span>Inspect Methodology &amp; Architecture</span>
                <FiArrowUpRight />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 4. ACHIEVEMENTS (7) + TESTIMONIALS */}
      <div className="ov-dual-list-grid" style={{ marginBottom: 0 }}>
        <div className="os-card">
          <div className="os-card-head">
            <div>
              <h2 className="os-card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <FiAward style={{ color: '#F59E0B' }} /> Achievements &amp; Recognition (7)
              </h2>
              <p className="os-card-sub">Somaliland Tech Expo, Admas 3.92 GPA, FullStack Academy, ISB, Odoo ERP &amp; SomDev</p>
            </div>
          </div>

          <ul className="ov-ach-list">
            {achievements.map((item, i) => (
              <li key={i} className="ov-ach-item">
                <FiAward style={{ color: i === 3 ? '#F59E0B' : 'var(--os-accent-bright)', flexShrink: 0, marginTop: 2 }} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="os-card">
          <div className="os-card-head">
            <div>
              <h2 className="os-card-title">Colleague &amp; Client Endorsements</h2>
              <p className="os-card-sub">Feedback from engineering leads &amp; collaborators</p>
            </div>
            <span className="os-brand-tag">5.0 ★</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {testimonials.map((tItem) => (
              <div
                key={tItem.id}
                style={{
                  padding: '14px 16px',
                  borderRadius: 14,
                  background: 'var(--os-bg)',
                  border: '1px solid var(--os-border)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                  <div>
                    <div style={{ fontSize: '0.86rem', fontWeight: 800, color: 'var(--os-text)' }}>{tItem.name}</div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--os-text-muted)' }}>
                      {tItem.role} • {tItem.company}
                    </div>
                  </div>
                  <div style={{ color: '#F59E0B', display: 'flex', gap: 2, fontSize: '0.78rem' }}>
                    {Array.from({ length: tItem.rating || 5 }).map((_, s) => (
                      <FiStar key={s} style={{ fill: '#F59E0B' }} />
                    ))}
                  </div>
                </div>
                <p style={{ fontSize: '0.8rem', lineHeight: 1.55, color: 'var(--os-text-secondary)', margin: 0 }}>
                  &ldquo;{tItem.text}&rdquo;
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Research & Architecture Deep-Dive Modal */}
      {selectedResearch && (
        <div className="lab-modal-backdrop" onClick={() => setSelectedResearch(null)}>
          <div className="proj-modal-card" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, marginBottom: 14 }}>
              <div>
                <span className="ov-meta-chip" style={{ borderColor: `${selectedResearch.accent}55`, color: selectedResearch.accent, marginBottom: 8 }}>
                  <FiShield /> {selectedResearch.badge}
                </span>
                <h2 style={{ margin: '6px 0 4px', fontSize: '1.35rem', fontWeight: 900, color: 'var(--os-text)' }}>
                  {selectedResearch.title}
                </h2>
                <div style={{ fontSize: '0.82rem', color: selectedResearch.accent, fontWeight: 700 }}>
                  {selectedResearch.category}
                </div>
              </div>
              <button
                type="button"
                className="os-icon-btn"
                onClick={() => setSelectedResearch(null)}
                aria-label="Close Research Modal"
              >
                <FiX />
              </button>
            </div>

            <p style={{ fontSize: '0.9rem', lineHeight: 1.65, color: 'var(--os-text-secondary)', marginBottom: 16 }}>
              {selectedResearch.summary}
            </p>

            {/* Research Pipeline Flow */}
            <div
              style={{
                padding: '14px 16px',
                borderRadius: 14,
                background: 'rgba(20, 184, 166, 0.08)',
                border: '1px solid rgba(45, 212, 191, 0.24)',
                marginBottom: 16,
              }}
            >
              <div style={{ fontSize: '0.72rem', fontFamily: 'var(--font-code, monospace)', fontWeight: 800, color: selectedResearch.accent, marginBottom: 8 }}>
                RESEARCH METHODOLOGY &amp; ARCHITECTURE PIPELINE
              </div>
              <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 8, fontSize: '0.8rem', fontWeight: 700 }}>
                <span className="pipe-tag">1. Problem Discovery</span>
                <span>→</span>
                <span className="pipe-tag">2. Literature &amp; Gap Analysis</span>
                <span>→</span>
                <span className="pipe-tag">3. Model / System Design</span>
                <span>→</span>
                <span className="pipe-tag">4. Validation &amp; Impact</span>
              </div>
            </div>

            <div style={{ marginBottom: 16 }}>
              <div style={{ fontSize: '0.74rem', fontFamily: 'var(--font-code, monospace)', fontWeight: 700, color: 'var(--os-accent)', marginBottom: 8 }}>
                KEY FINDINGS &amp; OUTCOMES
              </div>
              <ul className="proj-feat-list">
                {selectedResearch.details.map((d, i) => (
                  <li key={i}>
                    <FiCheckCircle style={{ color: selectedResearch.accent, flexShrink: 0, marginTop: 3 }} />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pipe-tags">
              {selectedResearch.tags.map((t) => (
                <span key={t} className="pipe-tag">{t}</span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
