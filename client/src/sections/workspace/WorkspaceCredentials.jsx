import { motion } from 'framer-motion'
import {
  FiBookOpen, FiCpu, FiCheckCircle, FiAward, FiLayers, FiShield,
  FiDatabase, FiWifi, FiBarChart2, FiCode, FiBriefcase
} from 'react-icons/fi'
import Certifications from '../certifications/Certifications'
import { hassanMasterProfile } from '../../constants/profileMasterData'
import PageHeroBanner from '../../components/common/PageHeroBanner'

const TRAINING_ICONS = [
  <FiCode key="fs" />,
  <FiShield key="cyb" />,
  <FiCpu key="ai" />,
  <FiWifi key="net" />,
  <FiDatabase key="db" />,
  <FiLayers key="erp" />,
  <FiBarChart2 key="da" />,
  <FiBriefcase key="acc" />,
]

/**
 * Page 5: Credentials, Training & Enterprise ERP
 * - Verified Academic Credentials & Graduation Video (Admas University 3.92/4.00 GPA, Merit Award, Thesis, DCA)
 * - Training & Professional Development (All 8 Areas)
 * - Enterprise Software Experience (Odoo ERP System, Odoo Accounting, QuickBooks Online)
 */
export default function WorkspaceCredentials({ certifications = [], t, lang }) {
  const { trainingAreas, enterpriseSoftware, education } = hassanMasterProfile

  return (
    <div>
      {/* Ultra-Premium Spatial Hero Banner */}
      <PageHeroBanner
        eyebrow={lang === 'so' ? 'SHAHAADOOYINKA & ERP-GA' : 'VERIFIED ACADEMIC & ERP CREDENTIALS'}
        tag={lang === 'so' ? 'JAAMACADDA ADMAS • DUFCADDA 2026' : 'ADMAS UNIVERSITY • CLASS OF 2026'}
        title={lang === 'so' ? 'Shahaadooyinka, Tababarrada &' : 'Credentials, Training &'}
        highlight={lang === 'so' ? 'Nidaamyada ERP' : 'Enterprise ERP'}
        subtitle={
          lang === 'so'
            ? 'Shahaadada B.Sc. Computer Science (Software Engineering) ee GPA 3.92/4.00, Abaalmarinta Merit Award, 8 tababar oo xirfadeed, iyo khibradda Odoo ERP & Accounting.'
            : 'B.Sc. in Computer Science (Software Engineering) with 3.92/4.00 GPA, Presidential Merit Award, 8 Professional Development tracks, and hands-on Odoo ERP & Accounting systems.'
        }
        accent="#F59E0B"
        accent2="#38BDF8"
        icon={<FiAward />}
        chips={['3.92 / 4.00 GPA', 'Merit Award', '8 Training Tracks', 'Odoo ERP & Accounting', 'QuickBooks']}
        metrics={[
          { value: '3.92', label: 'GPA Honor', accent: '#F59E0B' },
          { value: `${certifications.length || 12}+`, label: 'Verified Certs', accent: '#2DD4BF' },
          { value: '8', label: 'Trainings', accent: '#38BDF8' },
        ]}
      />

      {/* 1. VERIFIED ACADEMIC CREDENTIALS, SCANS & GRADUATION VIDEO */}
      <Certifications certifications={certifications} t={t} lang={lang} />

      {/* 2. TRAINING & PROFESSIONAL DEVELOPMENT (ALL 8 AREAS) */}
      <div className="os-card" style={{ marginTop: 20, marginBottom: 20 }}>
        <div className="os-card-head">
          <div>
            <h2 className="os-card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <FiBookOpen style={{ color: 'var(--os-accent-bright)' }} /> {lang === 'so' ? 'Tababarrada & Horumarinta Xirfadeed (8 Qaybood)' : 'Training & Professional Development (8 Areas)'}
            </h2>
            <p className="os-card-sub">
              {lang === 'so'
                ? 'Maalgashi joogto ah oo ku aaddan Software Engineering, Cybersecurity, ERP, Networking & Accounting'
                : 'Continuously investing in practical software engineering, cybersecurity, ERP, networking & accounting mastery'}
            </p>
          </div>
          <span className="os-brand-tag">CONTINUOUS LEARNING</span>
        </div>

        <div className="ov-whatido-grid" style={{ marginBottom: 0 }}>
          {trainingAreas.map((area, idx) => {
            const accents = ['#14B8A6', '#FB7185', '#38BDF8', '#818CF8', '#34D399', '#F59E0B', '#2DD4BF', '#A78BFA']
            const accent = accents[idx % accents.length]
            return (
              <motion.div
                key={area}
                className="ov-whatido-card"
                style={{ '--card-accent': accent }}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                whileHover={{ y: -5 }}
              >
                <div className="ov-whatido-icon">{TRAINING_ICONS[idx] || <FiCheckCircle />}</div>
                <h3 className="ov-whatido-title">{area}</h3>
                <p className="ov-whatido-desc">
                  Structured hands-on training &amp; practical implementation aligned with industry standards.
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* 3. ENTERPRISE SOFTWARE EXPERIENCE (ODOO ERP, ODOO ACCOUNTING, QUICKBOOKS ONLINE) */}
      <div className="os-card">
        <div className="os-card-head">
          <div>
            <h2 className="os-card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <FiAward style={{ color: '#F59E0B' }} /> {lang === 'so' ? 'Khibradda Software-ka Ganacsiga & ERP' : 'Enterprise Software & ERP Experience'}
            </h2>
            <p className="os-card-sub">
              {lang === 'so'
                ? `Habaynta ERP-ga, xisaabaadka kombiyuutaraysan & maamulka maaliyadda • ${education.institution} (${education.graduationYear})`
                : `Practical ERP configuration, computerized accounting workflows & financial systems • ${education.institution} (${education.graduationYear})`}
            </p>
          </div>
          <span className="os-brand-tag">ERP &amp; FINANCE</span>
        </div>

        <div className="sk-categories-grid" style={{ marginBottom: 0 }}>
          {enterpriseSoftware.map((item, idx) => (
            <motion.div
              key={item.name}
              className="ov-whatido-card"
              style={{ '--card-accent': item.accent, padding: 22 }}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.38, delay: idx * 0.06 }}
              whileHover={{ y: -5 }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <span className="sk-tech-chip" style={{ '--chip-accent': item.accent }}>
                  {item.status}
                </span>
                <FiCheckCircle style={{ color: item.accent, fontSize: '1.1rem' }} />
              </div>
              <h3 className="ov-whatido-title" style={{ fontSize: '1.05rem', marginTop: 4 }}>{item.name}</h3>
              <p className="ov-whatido-desc" style={{ fontSize: '0.82rem' }}>{item.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
