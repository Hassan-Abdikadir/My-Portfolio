import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  FiCode, FiLayers, FiBarChart2, FiWifi, FiClock, FiCalendar,
  FiCheck, FiArrowUpRight, FiCpu, FiMail, FiUsers, FiGlobe
} from 'react-icons/fi'
import { SiWhatsapp } from 'react-icons/si'
import { hassanMasterProfile } from '../../constants/profileMasterData'
import PageHeroBanner from '../../components/common/PageHeroBanner'
import './ServicesHiring.css'

const ENGAGEMENT_MODELS = [
  {
    id: 'fullstack',
    icon: <FiCode />,
    accent: '#14B8A6',
    badge: 'FULL-TIME / REMOTE',
    title: 'Software Engineer (Full-Stack)',
    desc: 'Join your engineering team to architect, ship, and scale production React.js, Node.js, Express, Django, and SQL/NoSQL applications.',
    deliverables: [
      'Clean JavaScript, Python, SQL & Go architecture',
      'REST APIs, JWT Auth & real-time WebSocket engines',
      'MongoDB, PostgreSQL, MySQL & SQL Server mastery',
      'Full daily overlap with UK, EU & MENA teams (GMT+3)',
    ],
  },
  {
    id: 'saas-erp',
    icon: <FiLayers />,
    accent: '#F59E0B',
    badge: 'CONTRACT / SAAS & ERP',
    title: 'SaaS, POS, E-Learning & ERP Builds',
    desc: 'End-to-end delivery of custom platforms like SomBill POS, MaamulHR, FullStack Academy, and Odoo ERP workflows in 2–6 weeks.',
    deliverables: [
      'Multi-role dashboards, billing & inventory systems',
      'Supabase PostgreSQL + RLS or MERN stack backends',
      'Odoo ERP configuration & computerized accounting',
      'Responsive 3D / luxury UI + production cloud deploy',
    ],
  },
  {
    id: 'data-ai',
    icon: <FiBarChart2 />,
    accent: '#38BDF8',
    badge: 'DATA & AI CONSULTING',
    title: 'Data Analytics & AI Solutions',
    desc: 'Transform raw business data into executive intelligence dashboards, SQL/Excel reporting systems, and practical AI assistants.',
    deliverables: [
      'Python, SQL & Microsoft Excel analytical pipelines',
      'Interactive BI & KPI telemetry dashboards',
      'Database query optimization & data management',
      'Bilingual Somali/English AI assistant workflows',
    ],
  },
  {
    id: 'network-ict',
    icon: <FiWifi />,
    accent: '#818CF8',
    badge: 'INFRASTRUCTURE & ICT',
    title: 'Networking, CCTV & IT Management',
    desc: 'Practical enterprise IT management, network installation, CCTV surveillance setup, and hardware/software troubleshooting (ISB & SomBill POS experience).',
    deliverables: [
      'LAN/WAN network installation & router configuration',
      'CCTV surveillance system deployment & maintenance',
      'POS hardware, server & network uptime monitoring',
      'Dedicated ICT technical support & diagnostics',
    ],
  },
]

export default function ServicesHiring({ developer, onOpenLab, onNavigate, lang }) {
  const [selectedServiceId, setSelectedServiceId] = useState('saas-erp')
  const [selectedTopics, setSelectedTopics] = useState(['Software Development Opportunities', 'Full-Stack Development Projects'])

  const { collaborateOpenTo, languagesSpoken, identity } = hassanMasterProfile
  const email = identity.email || developer?.email || 'hasanabdikadir15@gmail.com'
  const phoneDisplay = identity.phone || '+252 63 6364115'
  const cleanWaBase = (identity.whatsappUrl || developer?.whatsapp || 'https://wa.me/252636364115').split('?')[0].replace(/\/+$/, '')

  const selectedService = ENGAGEMENT_MODELS.find((m) => m.id === selectedServiceId) || ENGAGEMENT_MODELS[0]

  const toggleTopic = (topic) => {
    setSelectedTopics((prev) =>
      prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic]
    )
  }

  const inquirySummary = `Hi Hassan, I'm interested in "${selectedService.title}"${
    selectedTopics.length > 0 ? ` — Focus areas: ${selectedTopics.join(', ')}` : ''
  }. Let's connect!`

  const emailSubject = `Collaboration Inquiry: ${selectedService.title}`
  const gmailComposeHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    email
  )}&su=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(inquirySummary)}`

  const whatsappHref = `${cleanWaBase}?text=${encodeURIComponent(inquirySummary)}`

  return (
    <section id="services" className="section services-section">
      <div className="container">
        {/* Ultra-Premium Spatial Hero Banner */}
        <PageHeroBanner
          eyebrow={lang === 'so' ? 'ADEEGYADA & WADA-SHAQAYNTA' : 'SERVICES & COLLABORATION STUDIO'}
          tag="FULL-TIME • CONTRACT • CONSULTING"
          title={lang === 'so' ? 'Adeegyada &' : 'Services &'}
          highlight={lang === 'so' ? 'Aan Wada Shaqayno' : "Let's Collaborate"}
          subtitle={
            lang === 'so'
              ? 'Dooro adeegga ama mawduucyada wada-shaqaynta hoose si aad toos Email ama WhatsApp ugu dirto.'
              : 'Select an engineering package and collaboration topics below to generate an instant tailored Email or WhatsApp inquiry.'
          }
          accent="#38BDF8"
          accent2="#14B8A6"
          icon={<FiUsers />}
          chips={['Full-Stack Apps', 'SaaS & POS', 'Data & AI', 'Networking & CCTV', 'Odoo ERP']}
          metrics={[
            { value: '4', label: 'Packages', accent: '#38BDF8' },
            { value: '6', label: 'Collab Areas', accent: '#2DD4BF' },
            { value: 'GMT+3', label: 'EU/UK/MENA', accent: '#F59E0B' },
          ]}
          actions={
            <button type="button" className="os-cta-btn" onClick={() => onOpenLab?.('estimator')}>
              <FiCpu /> Open Scope Estimator <FiArrowUpRight />
            </button>
          }
        />

        {/* 1. 4 INTERACTIVE ENGAGEMENT CARDS (CLICK TO SELECT) */}
        <div className="proj-featured-grid" style={{ marginBottom: 20 }}>
          {ENGAGEMENT_MODELS.map((item, idx) => {
            const isSelected = selectedServiceId === item.id
            return (
              <motion.div
                key={item.id}
                className="service-card glass-card"
                onClick={() => setSelectedServiceId(item.id)}
                style={{
                  '--svc-accent': item.accent,
                  cursor: 'pointer',
                  borderColor: isSelected ? item.accent : undefined,
                  boxShadow: isSelected
                    ? `0 20px 48px rgba(0, 12, 16, 0.5), 0 0 28px ${item.accent}33`
                    : undefined,
                }}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.38, delay: idx * 0.05 }}
                whileHover={{ y: -6 }}
                whileTap={{ scale: 0.985 }}
              >
                <div className="service-top">
                  <div className="service-icon" style={{ color: item.accent, background: `${item.accent}18`, borderColor: `${item.accent}40` }}>
                    {item.icon}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    {isSelected && (
                      <span className="sk-tech-chip" style={{ '--chip-accent': item.accent }}>
                        SELECTED ✓
                      </span>
                    )}
                    <span className="service-badge font-code" style={{ color: item.accent, borderColor: `${item.accent}35` }}>
                      {item.badge}
                    </span>
                  </div>
                </div>

                <h3 className="service-title">{item.title}</h3>
                <p className="service-desc">{item.desc}</p>

                <ul className="service-list">
                  {item.deliverables.map((d, i) => (
                    <li key={i}>
                      <FiCheck className="svc-check" style={{ color: item.accent }} />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )
          })}
        </div>

        {/* 2. LET'S COLLABORATE (ALL 6 OPEN OPPORTUNITIES — INTERACTIVE MULTI-SELECT) + LANGUAGES */}
        <div className="ov-dual-list-grid" style={{ marginBottom: 20 }}>
          <div className="os-card">
            <div className="os-card-head">
              <div>
                <h2 className="os-card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <FiUsers style={{ color: 'var(--os-accent-bright)' }} /> {lang === 'so' ? 'Aan Wada Shaqayno — Dooro Mawduucyada' : "Let's Collaborate — Select Your Interests"}
                </h2>
                <p className="os-card-sub">
                  {lang === 'so'
                    ? 'Dooro hal ama ka badan si aad ugu habayso fariintaada WhatsApp ama Email-ka'
                    : 'Toggle one or more areas below to customize your direct WhatsApp or Email message'}
                </p>
              </div>
              <span className="os-brand-tag">{selectedTopics.length} SELECTED</span>
            </div>

            <div className="ov-learning-pills" style={{ marginBottom: 0 }}>
              {collaborateOpenTo.map((topic) => {
                const active = selectedTopics.includes(topic)
                return (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => toggleTopic(topic)}
                    className="ov-learning-pill"
                    style={{
                      cursor: 'pointer',
                      borderColor: active ? 'var(--os-accent-bright)' : undefined,
                      background: active ? 'var(--os-accent-soft)' : undefined,
                      color: active ? 'var(--os-accent-bright)' : undefined,
                    }}
                  >
                    <FiCheck style={{ opacity: active ? 1 : 0.35 }} />
                    {topic}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="os-card">
            <div className="os-card-head">
              <div>
                <h2 className="os-card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <FiGlobe style={{ color: 'var(--os-accent-bright)' }} /> {lang === 'so' ? 'Isgaadhsiinta & Luuqadaha' : 'Communication & Languages'}
                </h2>
                <p className="os-card-sub">{lang === 'so' ? 'Wada-shaqayn fudud oo Somaliland, MENA, UK & EU ah' : 'Seamless collaboration across Somaliland, MENA, UK & EU'}</p>
              </div>
            </div>

            <div className="ov-lang-bars">
              {languagesSpoken.map((l) => (
                <div
                  key={l.name}
                  style={{
                    padding: '12px 14px',
                    borderRadius: 12,
                    background: 'var(--os-bg)',
                    border: '1px solid var(--os-border)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', fontWeight: 700, marginBottom: 6 }}>
                    <span>{l.name}</span>
                    <span style={{ color: 'var(--os-accent-bright)' }}>{l.level}</span>
                  </div>
                  <div style={{ height: 6, borderRadius: 999, background: 'rgba(148,163,184,0.16)', overflow: 'hidden' }}>
                    <div style={{ width: `${l.pct}%`, height: '100%', background: 'var(--os-accent-bright)', borderRadius: 999 }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 3. LIVE TAILORED INQUIRY & DIRECT BOOKING BANNER */}
        <div className="hiring-cta-banner glass-card">
          <div className="hcb-left">
            <div className="hcb-tz-pill font-code">
              <FiClock /> HARGEISA (GMT+3) • FULL EU / UK / MENA OVERLAP • &lt; 12H RESPONSE
            </div>
            <h3 className="hcb-title">Ready to start: {selectedService.title}?</h3>
            <p className="hcb-desc">
              {inquirySummary}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 10, fontSize: '0.78rem', color: 'var(--os-text-secondary)' }}>
              <span className="pipe-tag"><FiMail style={{ marginRight: 5 }} /> {email}</span>
              <span className="pipe-tag"><SiWhatsapp style={{ marginRight: 5, color: '#25D366' }} /> {phoneDisplay}</span>
            </div>
          </div>

          <div className="hcb-actions">
            <a href={gmailComposeHref} target="_blank" rel="noreferrer" className="btn-primary hcb-btn" data-hover>
              <FiCalendar /> {lang === 'so' ? 'Dir Email Toos ah' : 'Send Tailored Email'} <FiArrowUpRight />
            </a>
            <a href={whatsappHref} target="_blank" rel="noreferrer" className="btn-outline hcb-btn" data-hover>
              <SiWhatsapp /> WhatsApp ({phoneDisplay})
            </a>
            <button
              type="button"
              className="hcb-lab-btn"
              onClick={() => onNavigate?.('contact')}
              data-hover
            >
              <FiMail /> {lang === 'so' ? 'Fur Foomka Xiriirka' : 'Open Full Contact Form'}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
