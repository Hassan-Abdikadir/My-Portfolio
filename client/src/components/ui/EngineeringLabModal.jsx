import { lazy, Suspense, useEffect } from 'react'
import { FiX, FiCpu, FiTarget, FiBarChart2, FiDollarSign, FiCode, FiZap, FiGithub, FiActivity, FiTerminal, FiLayers } from 'react-icons/fi'
import './EngineeringLabModal.css'

const NexusArcadeSection = lazy(() => import('../../sections/nexus/NexusArcadeSection'))
const RecruiterMatch = lazy(() => import('../../sections/dev-suite/RecruiterMatch'))
const BenchmarkMatrix = lazy(() => import('../../sections/dev-suite/BenchmarkMatrix'))
const ProjectEstimator = lazy(() => import('../../sections/projects/ProjectEstimator'))
const APIPlayground = lazy(() => import('../../sections/dev-suite/APIPlayground'))
const CodePlayground = lazy(() => import('../../sections/dev-suite/CodePlayground'))
const GitHubActivityWidget = lazy(() => import('../../sections/dev-suite/GitHubActivityWidget'))
const SystemTelemetry = lazy(() => import('../../sections/dev-suite/SystemTelemetry'))
const Terminal = lazy(() => import('../../sections/terminal/Terminal'))

const LAB_TABS = [
  { id: 'nexus', label: 'AI Twin & Arcade', icon: <FiCpu /> },
  { id: 'match', label: 'AI Job Match', icon: <FiTarget /> },
  { id: 'estimator', label: 'Scope Estimator', icon: <FiDollarSign /> },
  { id: 'code', label: 'Code Runner', icon: <FiCode /> },
  { id: 'api', label: 'API Sandbox', icon: <FiZap /> },
  { id: 'roi', label: 'ROI Matrix', icon: <FiBarChart2 /> },
  { id: 'github', label: 'GitHub Live', icon: <FiGithub /> },
  { id: 'telemetry', label: 'Telemetry HUD', icon: <FiActivity /> },
  { id: 'terminal', label: 'CLI Terminal', icon: <FiTerminal /> },
]

export default function EngineeringLabModal({ isOpen, activeTab = 'nexus', onSelectTab, onClose, developer, t, lang }) {
  useEffect(() => {
    if (!isOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div className="lab-modal-backdrop" onClick={onClose}>
      <div className="lab-modal-shell" onClick={(e) => e.stopPropagation()}>
        <div className="lab-header-aura" aria-hidden="true" />

        {/* Luxury Spatial Top Header */}
        <div className="lab-modal-header">
          <div className="lab-modal-title-group">
            <div className="lab-emblem-badge">
              <FiCpu />
            </div>
            <div>
              <div className="lab-title-row">
                <h2 className="lab-modal-title">Interactive Engineering Lab &amp; AI Suite</h2>
                <span className="lab-modules-badge">
                  <span className="lab-live-dot" />
                  <FiLayers /> 9 LIVE MODULES
                </span>
              </div>
              <p className="lab-modal-sub">
                AI Digital Twin, Job Match Engine, Scope Estimator, Live Code Runner, Supabase API Sandbox &amp; Telemetry HUD
              </p>
            </div>
          </div>

          <button type="button" className="lab-close-btn" onClick={onClose} aria-label="Close Engineering Lab">
            <FiX />
          </button>
        </div>

        {/* Glowing Pill Tab Bar */}
        <div className="lab-tabs-bar">
          {LAB_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`lab-tab-pill ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => onSelectTab?.(tab.id)}
            >
              <span className="lab-tab-icon">{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Lazy Module Stage */}
        <div className="lab-modal-body">
          <Suspense
            fallback={
              <div className="lab-loading">
                <div className="lab-spinner" />
                <span>Initializing Interactive Engineering Module...</span>
              </div>
            }
          >
            {activeTab === 'nexus' && <NexusArcadeSection />}
            {activeTab === 'match' && <RecruiterMatch t={t} lang={lang} />}
            {activeTab === 'estimator' && <ProjectEstimator />}
            {activeTab === 'code' && <CodePlayground t={t} lang={lang} />}
            {activeTab === 'api' && <APIPlayground t={t} lang={lang} />}
            {activeTab === 'roi' && <BenchmarkMatrix />}
            {activeTab === 'github' && <GitHubActivityWidget />}
            {activeTab === 'telemetry' && <SystemTelemetry t={t} lang={lang} />}
            {activeTab === 'terminal' && <Terminal developer={developer} t={t} lang={lang} />}
          </Suspense>
        </div>
      </div>
    </div>
  )
}
