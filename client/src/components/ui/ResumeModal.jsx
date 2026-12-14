import { useState } from 'react'
import {
  FiX, FiDownload, FiCheckCircle, FiBriefcase, FiAward, FiCode,
  FiMail, FiMapPin, FiPhone, FiLayers, FiFileText, FiShield
} from 'react-icons/fi'
import { toast } from 'react-toastify'
import { hassanMasterProfile } from '../../constants/profileMasterData'
import './ResumeModal.css'

export default function ResumeModal({ isOpen, onClose, developer, activeRole: initialRole = 'all' }) {
  const [selectedRole, setSelectedRole] = useState(initialRole === 'all' ? 'fullstack' : initialRole)

  if (!isOpen) return null

  const { identity, education, professionalExperience, researchExperience } = hassanMasterProfile

  const handlePrint = () => {
    window.print()
  }

  const roleTitles = {
    fullstack: 'Software Engineer & Full-Stack Architect CV',
    data: 'Data Analyst & AI / ML Specialist CV',
    architect: 'IT Manager, ERP & Network Systems CV',
  }

  const summaries = {
    fullstack:
      "Software Engineer & Full-Stack Developer (B.Sc. Computer Science, 3.92/4.00 GPA, Admas University 2026) and IT Manager at SomBill POS. Proven track record shipping 17+ real-world systems including FullStack Academy, SomBill POS, and SmartQueue-System using React.js, Node.js, Express, Django, Go, MongoDB, and PostgreSQL.",
    data:
      'Data Analyst, SQL & AI Researcher combining Python, SQL (PostgreSQL, MySQL, SQL Server), Microsoft Excel, and Deep Learning cybersecurity research (2025 IoT Threat Detection) to build data-driven dashboards, DataRay initiatives, and intelligent automation.',
    architect:
      'IT Manager at SomBill POS & Network Technician (ISB) experienced in multi-branch cloud POS SaaS, LAN/WAN network infrastructure, CCTV surveillance, Odoo ERP & Accounting, and cybersecurity hardening.',
  }

  const roleCompetencies = {
    fullstack: [
      'React.js, JavaScript ES6+, HTML5, CSS3 & Three.js',
      'Node.js, Express.js, Django (Python) & Go',
      'PostgreSQL (Supabase), MongoDB, MySQL & SQL Server',
      'RESTful APIs, JWT Auth & Role-Based Access',
      'Git, GitHub, VS Code, Antigravity & Cursor',
      '17+ Production & 2026 Systems Delivered',
    ],
    data: [
      'Python, SQL & Microsoft Excel Data Analytics',
      'Deep Learning for IoT Cybersecurity (2025 Research)',
      'PostgreSQL, SQL Server & MongoDB Aggregation',
      'Data Science, ML & Intelligent Systems',
      'Business Reporting & Data Visualization',
      'DataRay Digital Data Learning Initiative',
    ],
    architect: [
      'IT Management & Cloud POS Ops (SomBill POS)',
      'LAN/WAN Networking & Troubleshooting (ISB)',
      'CCTV Surveillance Installation & ICT Support',
      'Odoo ERP Configuration & Odoo Accounting',
      'QuickBooks Online & Computerized Accounting',
      'Software Testing, Security & System Design',
    ],
  }

  const activeSummary = summaries[selectedRole] || summaries.fullstack
  const activeSkills = roleCompetencies[selectedRole] || roleCompetencies.fullstack
  const activeTitle = roleTitles[selectedRole] || roleTitles.fullstack

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="resume-modal-card glass-card" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close Resume">
          <FiX />
        </button>

        {/* Role Selector Header Bar */}
        <div className="resume-role-selector-bar">
          <span className="role-selector-label font-code">
            <FiLayers /> SELECT TAILORED RESUME LENS:
          </span>
          <div className="role-btns-group">
            <button
              type="button"
              className={`role-tab-btn ${selectedRole === 'fullstack' ? 'active' : ''}`}
              onClick={() => setSelectedRole('fullstack')}
            >
              Full-Stack SWE
            </button>
            <button
              type="button"
              className={`role-tab-btn ${selectedRole === 'data' ? 'active' : ''}`}
              onClick={() => setSelectedRole('data')}
            >
              Data &amp; AI
            </button>
            <button
              type="button"
              className={`role-tab-btn ${selectedRole === 'architect' ? 'active' : ''}`}
              onClick={() => setSelectedRole('architect')}
            >
              IT Mgr &amp; ERP
            </button>
          </div>
        </div>

        <div className="resume-header">
          <div className="resume-header-top">
            <div>
              <h2 className="resume-title gradient-text">{developer?.name || identity.name}</h2>
              <p className="resume-subtitle">{activeTitle}</p>
              <div className="resume-meta">
                <span><FiMapPin /> {developer?.location || identity.location}</span>
                <span><FiMail /> {developer?.email || identity.email}</span>
                <span><FiPhone /> {developer?.phone || identity.phone}</span>
              </div>
            </div>
            <div className="resume-actions-group" style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <a
                href="/Hassan_Abdikadir_Resume.pdf"
                download="Hassan_Abdikadir_Resume.pdf"
                className="btn-primary resume-export-btn"
                onClick={() => {
                  toast.success('Downloading Hassan Abdikadir Resume (PDF)...')
                }}
                style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '8px' }}
              >
                <FiDownload /> Download PDF CV
              </a>
              <button
                type="button"
                className="btn-outline resume-print-btn"
                onClick={() => {
                  toast.info(`Preparing print/save view for ${activeTitle}...`)
                  handlePrint()
                }}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
              >
                <FiFileText /> Print / Save PDF
              </button>
            </div>
          </div>
        </div>

        <div className="resume-body">
          {/* Executive Summary */}
          <div className="resume-section">
            <h3 className="resume-sec-title"><FiCode /> Executive Summary</h3>
            <p className="resume-text">{activeSummary}</p>
          </div>

          {/* Education */}
          <div className="resume-section">
            <h3 className="resume-sec-title"><FiAward /> Education &amp; Academic Honors</h3>
            <div className="resume-exp-item">
              <div className="exp-hdr">
                <span className="exp-role">{education.degree} — {education.institution}</span>
                <span className="exp-date">Class of {education.graduationYear}</span>
              </div>
              <p className="exp-desc">
                {education.achievement} • {education.location} • Somaliland Tech Expo Recognition
              </p>
            </div>
          </div>

          {/* Core Competencies */}
          <div className="resume-section">
            <h3 className="resume-sec-title"><FiAward /> Key Technical Competencies</h3>
            <div className="resume-skills-grid">
              {activeSkills.map((sk, idx) => (
                <span key={idx} className="res-skill"><FiCheckCircle /> {sk}</span>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div className="resume-section">
            <h3 className="resume-sec-title"><FiBriefcase /> Professional Experience</h3>
            {professionalExperience.slice(0, 3).map((exp) => (
              <div key={exp.id} className="resume-exp-item">
                <div className="exp-hdr">
                  <span className="exp-role">{exp.role} — {exp.org}</span>
                  <span className="exp-date">{exp.period}</span>
                </div>
                <p className="exp-desc">
                  {exp.summary || exp.responsibilities.slice(0, 3).join(' • ')}
                </p>
              </div>
            ))}
          </div>

          {/* Research Experience */}
          <div className="resume-section" style={{ marginBottom: 0 }}>
            <h3 className="resume-sec-title"><FiShield /> Research Experience</h3>
            {researchExperience.slice(0, 2).map((res) => (
              <div key={res.id} className="resume-exp-item">
                <div className="exp-hdr">
                  <span className="exp-role">{res.title}</span>
                  <span className="exp-date">{res.badge}</span>
                </div>
                <p className="exp-desc">{res.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
