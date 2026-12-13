import { useInView } from 'react-intersection-observer'
import { FiCode, FiLayers, FiBarChart2, FiClock, FiCalendar, FiCheck, FiArrowUpRight, FiCpu, FiMail } from 'react-icons/fi'
import { SiWhatsapp } from 'react-icons/si'
import './ServicesHiring.css'

const ENGAGEMENT_MODELS = [
  {
    icon: <FiCode />,
    accent: '#38BDF8',
    badge: 'FULL-TIME / REMOTE',
    title: 'Software Engineer (Full-Stack)',
    desc: 'Join your engineering team remotely to architect, ship, and scale production React, Next.js, Node.js, and MongoDB/PostgreSQL applications.',
    deliverables: [
      'Clean, tested TypeScript / ES6+ architecture',
      'REST & WebSocket (Socket.io) backend engineering',
      'Security-first JWT auth, RBAC & CI/CD workflows',
      'Full daily overlap with UK, EU & MENA teams (GMT+3)',
    ],
  },
  {
    icon: <FiLayers />,
    accent: '#F59E0B',
    badge: 'CONTRACT / MVP BUILD',
    title: 'End-to-End SaaS & MVP Delivery',
    desc: 'Go from concept to deployed production MVP in 2–6 weeks — complete with luxury UI, payment integration, admin dashboard, and cloud hosting.',
    deliverables: [
      'Full-stack MERN / Next.js product architecture',
      'Stripe payments, multi-role portals & real-time chat',
      'Responsive 3D / luxury UI & performance tuning',
      'Complete documentation, repo handoff & post-launch support',
    ],
  },
  {
    icon: <FiBarChart2 />,
    accent: '#10B981',
    badge: 'DATA & AI CONSULTING',
    title: 'Data Analytics & AI Systems',
    desc: 'Transform raw operational data into real-time executive dashboards, automated Python ETL pipelines, and GPT-4 powered workflows.',
    deliverables: [
      'Python (Pandas/NumPy) data pipelines & cleaning',
      'Interactive BI & telemetry dashboards (React + Chart.js)',
      'SQL / MongoDB aggregation optimization',
      'Custom LLM / AI assistant & workflow integrations',
    ],
  },
]

export default function ServicesHiring({ developer, onOpenLab, lang }) {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })
  const email = developer?.email || 'hasanabdikadir15@gmail.com'
  const whatsapp = developer?.whatsapp || 'https://wa.me/252636364115'

  return (
    <section id="services" className="section services-section">
      <div className="container" ref={ref}>
        <div className={`services-header ${inView ? 'visible' : ''}`}>
          <div className="section-label">services.hiring</div>
          <h2 className="section-title">
            Work With Me — <span className="gradient-text">Built for Impact</span>
          </h2>
          <p className="section-subtitle">
            {lang === 'so'
              ? 'Diyaar u ah shaqo remote ah, dhisidda mashaariic MVP/SaaS, iyo la-talinta Data & AI — iyadoo la heli karo jadwal toos ah.'
              : 'Available for remote software engineering roles, rapid SaaS MVP builds, and data intelligence consulting with seamless international timezone overlap.'}
          </p>
        </div>

        {/* 3 Engagement Cards */}
        <div className={`services-grid ${inView ? 'visible' : ''}`}>
          {ENGAGEMENT_MODELS.map((item, idx) => (
            <div
              key={idx}
              className="service-card glass-card"
              style={{ '--svc-accent': item.accent, transitionDelay: `${idx * 0.1}s` }}
            >
              <div className="service-top">
                <div className="service-icon" style={{ color: item.accent, background: `${item.accent}18`, borderColor: `${item.accent}40` }}>
                  {item.icon}
                </div>
                <span className="service-badge font-code" style={{ color: item.accent, borderColor: `${item.accent}35` }}>
                  {item.badge}
                </span>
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
            </div>
          ))}
        </div>

        {/* Direct Booking & Timezone Advantage Banner */}
        <div className="hiring-cta-banner glass-card">
          <div className="hcb-left">
            <div className="hcb-tz-pill font-code">
              <FiClock /> HARGEISA (GMT+3) • FULL EU / UK / DUBAI OVERLAP • &lt; 12H RESPONSE
            </div>
            <h3 className="hcb-title">Ready to ship your next system or hire a 3.96 GPA engineer?</h3>
            <p className="hcb-desc">
              Book a 15-minute discovery call, message directly on WhatsApp, or run the interactive AI Job-Match &amp; Project Scope Estimator in the Engineering Lab.
            </p>
          </div>

          <div className="hcb-actions">
            <a
              href={`mailto:${email}?subject=15-Min%20Discovery%20Call%20—%20Hassan%20Abdikadir&body=Hi%20Hassan,%0A%0AI'd%20love%20to%20discuss%20a%20role%20or%20project%20with%20you.`}
              className="btn-primary hcb-btn"
              data-hover
            >
              <FiCalendar /> Book 15-Min Call <FiArrowUpRight />
            </a>
            <a
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
              className="btn-outline hcb-btn"
              data-hover
            >
              <SiWhatsapp /> WhatsApp Direct
            </a>
            <button
              type="button"
              className="hcb-lab-btn"
              onClick={() => onOpenLab?.('estimator')}
              data-hover
            >
              <FiCpu /> Scope Estimator &amp; AI Fit Score
            </button>
            <a href={`mailto:${email}`} className="hcb-email-link">
              <FiMail /> {email}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
