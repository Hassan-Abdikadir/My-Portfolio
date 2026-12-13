import { useState, useEffect, lazy, Suspense } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  FiGrid, FiLayers, FiCpu, FiBriefcase, FiAward,
  FiCompass, FiBookOpen, FiMail, FiSun, FiMoon,
  FiTerminal, FiFileText, FiPlus, FiGlobe, FiVolume2, FiVolumeX
} from 'react-icons/fi'

import WorkspaceOverview from './sections/workspace/WorkspaceOverview'
import WorkspaceProjects from './sections/workspace/WorkspaceProjects'
import About from './sections/about/About'
import Skills from './sections/skills/Skills'
import Experience from './sections/experience/Experience'
import ServicesHiring from './sections/services/ServicesHiring'
import Certifications from './sections/certifications/Certifications'
import Testimonials from './sections/testimonials/Testimonials'
import Blog from './sections/blog/Blog'
import Contact from './sections/contact/Contact'
import CinematicPreloader from './components/common/CinematicPreloader'

import { usePortfolioData } from './hooks/usePortfolioData'
import { useLanguage } from './hooks/useLanguage'
import { useSoundFX } from './hooks/useSoundFX'

import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import './styles/app.css'
import './styles/luxury-spatial.css'
import './styles/workspace-os.css'

const SpatialUniverse3D = lazy(() => import('./components/three/SpatialUniverse3D'))
const EngineeringLabModal = lazy(() => import('./components/ui/EngineeringLabModal'))
const ResumeModal = lazy(() => import('./components/ui/ResumeModal'))
const AIChatbot = lazy(() => import('./components/ui/AIChatbot'))
const TerminalOverlay = lazy(() => import('./sections/terminal/TerminalOverlay'))

const WORKSPACE_TABS = [
  { id: 'overview', label: 'Overview', labelSo: 'Guudmar', icon: <FiGrid /> },
  { id: 'projects', label: 'Projects', labelSo: 'Mashaariic', icon: <FiLayers />, badge: '6' },
  { id: 'skills', label: 'Skills & 3D', labelSo: 'Xirfadaha', icon: <FiCpu /> },
  { id: 'experience', label: 'Experience', labelSo: 'Khibrad', icon: <FiBriefcase /> },
  { id: 'credentials', label: 'Credentials', labelSo: 'Shahaadooyin', icon: <FiAward />, badge: '3.96' },
  { id: 'services', label: 'Services', labelSo: 'Adeegyo', icon: <FiCompass /> },
  { id: 'insights', label: 'Insights', labelSo: 'Qoraallo', icon: <FiBookOpen /> },
  { id: 'contact', label: 'Contact', labelSo: 'Xiriir', icon: <FiMail /> },
]

function App() {
  const [activeTab, setActiveTab] = useState('overview')
  const [osTheme, setOsTheme] = useState(() => localStorage.getItem('ha_os_theme') || 'dark')
  const [resumeOpen, setResumeOpen] = useState(false)
  const [terminalOpen, setTerminalOpen] = useState(false)
  const [labOpen, setLabOpen] = useState(false)
  const [labTab, setLabTab] = useState('nexus')

  const { lang, switchLang, t } = useLanguage()
  const { developer, projects, skills, experiences, certifications, testimonials, articles } = usePortfolioData()
  const {
    soundEnabled,
    toggleSound,
    playHoverSound,
    playClickSound,
    playTabSound,
    playSliderSound,
    playThemeSound,
  } = useSoundFX()

  const toggleOsTheme = () => {
    setOsTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark'
      localStorage.setItem('ha_os_theme', next)
      playThemeSound(next === 'dark')
      return next
    })
  }

  const openLab = (tab = 'nexus') => {
    playClickSound()
    setLabTab(tab)
    setLabOpen(true)
  }

  const navigateTab = (tabId) => {
    if (tabId !== activeTab) playTabSound()
    setActiveTab(tabId)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Global tactile click & subtle hover audio for every interactive button/link
  useEffect(() => {
    const onGlobalClick = (e) => {
      const target = e.target?.closest?.('button, a, .pipe-card')
      if (target && !target.classList.contains('os-pill-tab')) {
        playClickSound()
      }
    }
    const onGlobalOver = (e) => {
      const target = e.target?.closest?.('button, .pipe-card, .ov-kpi-card')
      if (target) {
        playHoverSound()
      }
    }
    document.addEventListener('click', onGlobalClick, { passive: true })
    document.addEventListener('mouseover', onGlobalOver, { passive: true })
    return () => {
      document.removeEventListener('click', onGlobalClick)
      document.removeEventListener('mouseover', onGlobalOver)
    }
  }, [playClickSound, playHoverSound])

  useEffect(() => {
    document.body.classList.add('os-workspace-active')
    document.documentElement.setAttribute('data-os-theme', osTheme)
    return () => {
      document.body.classList.remove('os-workspace-active')
    }
  }, [osTheme])

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setTerminalOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <>
      <CinematicPreloader />

      {/* Bioluminescent Oceanic Mist / Aurora ("Hubmaagyo" — Moorly Video 2) */}
      <div className="os-aurora-layer" aria-hidden="true">
        <div className="os-mist-orb os-mist-1" />
        <div className="os-mist-orb os-mist-2" />
        <div className="os-mist-orb os-mist-3" />
      </div>

      {/* Subtle 3D Spatial Backdrop in Dark Mode */}
      {osTheme === 'dark' && (
        <Suspense fallback={null}>
          <SpatialUniverse3D />
        </Suspense>
      )}

      <div className="os-shell" data-os-theme={osTheme}>
        {/* Slim Left Icon Rail (Cilvo Signature) */}
        <aside className="os-rail" aria-label="Workspace quick rail">
          <div className="os-rail-brand" onClick={() => navigateTab('overview')} title="Hassan.dev OS">
            HA
          </div>

          <div className="os-rail-nav">
            {WORKSPACE_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`os-rail-btn ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => navigateTab(tab.id)}
                title={tab.label}
                aria-label={tab.label}
              >
                {tab.icon}
              </button>
            ))}
          </div>

          <div className="os-rail-bottom">
            <button
              type="button"
              className="os-rail-btn"
              onClick={() => openLab('nexus')}
              title="Engineering Lab & AI Sandboxes"
            >
              <FiCpu style={{ color: '#F59E0B' }} />
            </button>
            <button
              type="button"
              className="os-rail-btn"
              onClick={() => setResumeOpen(true)}
              title="Interactive CV & Resume"
            >
              <FiFileText />
            </button>
            <button
              type="button"
              className="os-rail-btn"
              onClick={() => setTerminalOpen(true)}
              title="Command Palette (Ctrl+K)"
            >
              <FiTerminal />
            </button>
          </div>
        </aside>

        {/* Main Right Workspace Column */}
        <div className="os-main-col">
          {/* Top Moorly + Cilvo Pill Navigation Bar */}
          <header className="os-topbar">
            <div className="os-topbar-brand" onClick={() => navigateTab('overview')}>
              <span className="os-brand-name">Hassan.dev</span>
              <span className="os-brand-tag">OS v2.6</span>
            </div>

            <nav className="os-pill-tabs" aria-label="Primary workspace sections">
              {WORKSPACE_TABS.map((tab) => {
                const isActive = activeTab === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    className={`os-pill-tab ${isActive ? 'active' : ''}`}
                    onClick={() => navigateTab(tab.id)}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="osActivePill"
                        className="os-pill-active-bg"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      />
                    )}
                    <span>{lang === 'so' ? tab.labelSo : tab.label}</span>
                    {tab.badge && <span className="os-tab-badge">{tab.badge}</span>}
                  </button>
                )
              })}
            </nav>

            <div className="os-topbar-actions">
              <button
                type="button"
                className="os-icon-btn"
                onClick={() => switchLang(lang === 'en' ? 'so' : 'en')}
                title="Switch Language (EN / SO)"
              >
                <FiGlobe />
                <span>{lang.toUpperCase()}</span>
              </button>

              <button
                type="button"
                className="os-icon-btn"
                onClick={toggleSound}
                title={soundEnabled ? 'Mute UI Click Sounds' : 'Enable UI Click Sounds'}
              >
                {soundEnabled ? <FiVolume2 style={{ color: '#2DD4BF' }} /> : <FiVolumeX />}
              </button>

              <button
                type="button"
                className="os-icon-btn"
                onClick={toggleOsTheme}
                title={osTheme === 'dark' ? 'Switch to Cilvo Light Mode' : 'Switch to Moorly Dark Mode'}
              >
                {osTheme === 'dark' ? <FiSun style={{ color: '#FACC15' }} /> : <FiMoon />}
              </button>

              <button
                type="button"
                className="os-icon-btn"
                onClick={() => setTerminalOpen(true)}
                title="Command Palette (Ctrl+K)"
              >
                <FiTerminal />
              </button>

              <button
                type="button"
                className="os-icon-btn"
                onClick={() => openLab('nexus')}
                title="Open Engineering Lab"
              >
                <FiCpu />
                <span>Lab</span>
              </button>

              <button
                type="button"
                className="os-cta-btn"
                onClick={() => navigateTab('contact')}
              >
                <FiPlus />
                <span>{lang === 'so' ? 'Ila Shaqee' : 'Hire Me'}</span>
              </button>
            </div>
          </header>

          {/* Animated Tab Stage */}
          <main className="os-stage">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              >
                {activeTab === 'overview' && (
                  <WorkspaceOverview
                    developer={developer}
                    onNavigate={navigateTab}
                    onOpenResume={() => setResumeOpen(true)}
                    onOpenLab={openLab}
                    lang={lang}
                  />
                )}

                {activeTab === 'projects' && (
                  <WorkspaceProjects
                    projects={projects}
                    onNavigate={navigateTab}
                    onSliderTick={playSliderSound}
                  />
                )}

                {activeTab === 'skills' && (
                  <>
                    <About developer={developer} t={t} lang={lang} onNavigate={navigateTab} onOpenLab={openLab} />
                    <Skills skills={skills} t={t} lang={lang} />
                  </>
                )}

                {activeTab === 'experience' && (
                  <>
                    <Experience experiences={experiences} t={t} lang={lang} />
                    <Testimonials testimonials={testimonials} t={t} lang={lang} />
                  </>
                )}

                {activeTab === 'credentials' && (
                  <Certifications certifications={certifications} t={t} lang={lang} />
                )}

                {activeTab === 'services' && (
                  <ServicesHiring developer={developer} onOpenLab={openLab} lang={lang} />
                )}

                {activeTab === 'insights' && (
                  <Blog articles={articles} t={t} lang={lang} />
                )}

                {activeTab === 'contact' && (
                  <Contact developer={developer} t={t} lang={lang} />
                )}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>
      </div>

      {/* Lazy-Loaded Power Modals */}
      <Suspense fallback={null}>
        <EngineeringLabModal
          isOpen={labOpen}
          activeTab={labTab}
          onSelectTab={setLabTab}
          onClose={() => setLabOpen(false)}
          developer={developer}
          t={t}
          lang={lang}
        />
        {terminalOpen && (
          <TerminalOverlay isOpen={terminalOpen} onClose={() => setTerminalOpen(false)} />
        )}
        <AIChatbot developer={developer} />
        {resumeOpen && (
          <ResumeModal
            isOpen={resumeOpen}
            onClose={() => setResumeOpen(false)}
            developer={developer}
            activeRole="all"
          />
        )}
      </Suspense>

      <ToastContainer
        position="bottom-right"
        autoClose={3500}
        theme={osTheme}
      />
    </>
  )
}

export default App
