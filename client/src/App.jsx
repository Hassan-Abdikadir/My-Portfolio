import { useState, useEffect, lazy, Suspense } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  FiGrid, FiLayers, FiCpu, FiBriefcase, FiAward,
  FiCompass, FiBookOpen, FiMail, FiSun, FiMoon,
  FiTerminal, FiFileText, FiPlus, FiGlobe, FiVolume2, FiVolumeX, FiShield
} from 'react-icons/fi'

import WorkspaceOverview from './sections/workspace/WorkspaceOverview'
import CinematicPreloader from './components/common/CinematicPreloader'

const WorkspaceProjects = lazy(() => import('./sections/workspace/WorkspaceProjects'))
const WorkspaceSkills = lazy(() => import('./sections/workspace/WorkspaceSkills'))
const WorkspaceExperience = lazy(() => import('./sections/workspace/WorkspaceExperience'))
const WorkspaceCredentials = lazy(() => import('./sections/workspace/WorkspaceCredentials'))
const ServicesHiring = lazy(() => import('./sections/services/ServicesHiring'))
const Blog = lazy(() => import('./sections/blog/Blog'))
const Contact = lazy(() => import('./sections/contact/Contact'))

const PAGE_PREFETCHERS = [
  () => import('./sections/workspace/WorkspaceProjects'),
  () => import('./sections/workspace/WorkspaceSkills'),
  () => import('./sections/workspace/WorkspaceExperience'),
  () => import('./sections/workspace/WorkspaceCredentials'),
  () => import('./sections/services/ServicesHiring'),
  () => import('./sections/blog/Blog'),
  () => import('./sections/contact/Contact'),
]

function PageStageFallback() {
  return (
    <div className="os-stage-loader" role="status" aria-label="Loading section">
      <div className="os-stage-spinner" />
    </div>
  )
}

import { usePortfolioData } from './hooks/usePortfolioData'
import { useLanguage } from './hooks/useLanguage'
import { useSoundFX } from './hooks/useSoundFX'
import { SO_PROFILE } from './constants/somaliTranslations'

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
const AdminInboxModal = lazy(() => import('./components/ui/AdminInboxModal'))

const WORKSPACE_TABS = [
  { id: 'overview', label: 'Overview', labelSo: 'Guudmar', icon: <FiGrid /> },
  { id: 'projects', label: 'Projects', labelSo: 'Mashaariic', icon: <FiLayers />, badge: '17' },
  { id: 'skills', label: 'Skills & 3D', labelSo: 'Xirfadaha', icon: <FiCpu /> },
  { id: 'experience', label: 'Experience', labelSo: 'Khibrad', icon: <FiBriefcase /> },
  { id: 'credentials', label: 'Credentials', labelSo: 'Shahaadooyin', icon: <FiAward />, badge: '3.92' },
  { id: 'services', label: 'Services', labelSo: 'Adeegyo', icon: <FiCompass /> },
  { id: 'insights', label: 'Insights', labelSo: 'Qoraallo', icon: <FiBookOpen /> },
  { id: 'contact', label: 'Contact', labelSo: 'Xiriir', icon: <FiMail /> },
]

const VALID_TAB_IDS = new Set(WORKSPACE_TABS.map((t) => t.id))

function resolveInitialTab() {
  if (typeof window === 'undefined') return 'overview'
  const hashTab = window.location.hash.replace(/^#/, '').toLowerCase()
  if (VALID_TAB_IDS.has(hashTab)) return hashTab
  const queryTab = new URLSearchParams(window.location.search).get('tab')?.toLowerCase()
  if (queryTab && VALID_TAB_IDS.has(queryTab)) return queryTab
  return 'overview'
}

function App() {
  const [activeTab, setActiveTab] = useState(resolveInitialTab)
  const [osTheme, setOsTheme] = useState('dark')
  const [resumeOpen, setResumeOpen] = useState(false)
  const [terminalOpen, setTerminalOpen] = useState(false)
  const [labOpen, setLabOpen] = useState(false)
  const [labTab, setLabTab] = useState('nexus')
  const [adminOpen, setAdminOpen] = useState(false)

  const { lang, switchLang, t } = useLanguage()
  const { developer, projects, certifications, testimonials, articles } = usePortfolioData()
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
    const safeTab = VALID_TAB_IDS.has(tabId) ? tabId : 'overview'
    if (safeTab !== activeTab) playTabSound()
    setActiveTab(safeTab)
    const nextHash = `#${safeTab}`
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash)
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Keep activeTab synchronized with browser Back/Forward buttons & shared URL hashes
  useEffect(() => {
    const onHashChange = () => {
      const next = resolveInitialTab()
      setActiveTab(next)
    }
    window.addEventListener('hashchange', onHashChange)
    window.addEventListener('popstate', onHashChange)
    return () => {
      window.removeEventListener('hashchange', onHashChange)
      window.removeEventListener('popstate', onHashChange)
    }
  }, [])

  // Desktop magnetic cursor-follow aura on primary cards (zero cost on touch screens)
  useEffect(() => {
    if (!window.matchMedia?.('(hover: hover) and (pointer: fine)').matches) return
    const onPointerMove = (e) => {
      const card = e.target?.closest?.('.os-card, .proj-featured-card, .pipe-card, .ov-kpi-card')
      if (!card) return
      const rect = card.getBoundingClientRect()
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`)
      card.style.setProperty('--my', `${e.clientY - rect.top}px`)
    }
    document.addEventListener('pointermove', onPointerMove, { passive: true })
    return () => document.removeEventListener('pointermove', onPointerMove)
  }, [])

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

  // Network-aware idle prefetch: instant 0ms tab switching on 3G/4G/5G without wasting 1G/2G/Save-Data bandwidth
  useEffect(() => {
    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection
    const isConstrained = Boolean(conn?.saveData) || ['slow-2g', '2g'].includes(conn?.effectiveType)
    if (isConstrained) return

    let cancelled = false
    const schedule = window.requestIdleCallback || ((cb) => setTimeout(cb, 1500))
    const cancelSchedule = window.cancelIdleCallback || clearTimeout

    const handle = schedule(() => {
      if (cancelled) return
      PAGE_PREFETCHERS.forEach((load, i) => {
        setTimeout(() => {
          if (!cancelled) load().catch(() => {})
        }, i * 180)
      })
    })

    return () => {
      cancelled = true
      cancelSchedule(handle)
    }
  }, [])

  const conn = typeof navigator !== 'undefined' ? (navigator.connection || navigator.mozConnection || navigator.webkitConnection) : null
  const allowHeavy3DBackdrop = !(conn?.saveData || conn?.effectiveType === 'slow-2g')

  return (
    <>
      <CinematicPreloader />

      {/* Bioluminescent Oceanic Mist / Aurora ("Hubmaagyo" — Moorly Video 2) */}
      <div className="os-aurora-layer" aria-hidden="true">
        <div className="os-mist-orb os-mist-1" />
        <div className="os-mist-orb os-mist-2" />
        <div className="os-mist-orb os-mist-3" />
      </div>

      {/* Subtle 3D Spatial Backdrop in Dark Mode (skipped on 1G/Save-Data for zero lag) */}
      {osTheme === 'dark' && allowHeavy3DBackdrop && (
        <Suspense fallback={null}>
          <SpatialUniverse3D />
        </Suspense>
      )}

      <div className="os-shell" data-os-theme={osTheme}>
        {/* Slim Left Icon Rail (Cilvo Signature) */}
        <aside className="os-rail" aria-label="Workspace quick rail">
          <div className="os-rail-brand" onClick={() => navigateTab('overview')} data-tooltip={lang === 'so' ? 'Hassan Abdikadir • Bogga Hore' : 'Hassan Abdikadir • Home'}>
            <img src="/hassan-profile.jpg" alt="Hassan Abdikadir" className="os-rail-avatar" />
          </div>

          <div className="os-rail-nav">
            {WORKSPACE_TABS.map((tab) => {
              const tip = `${lang === 'so' ? tab.labelSo : tab.label}${tab.badge ? ` • ${tab.badge}` : ''}`
              return (
                <button
                  key={tab.id}
                  type="button"
                  className={`os-rail-btn ${activeTab === tab.id ? 'active' : ''}`}
                  onClick={() => navigateTab(tab.id)}
                  data-tooltip={tip}
                  aria-label={tip}
                >
                  {tab.icon}
                </button>
              )
            })}
          </div>

          <div className="os-rail-bottom">
            <button
              type="button"
              className="os-rail-btn"
              onClick={() => openLab('nexus')}
              data-tooltip={lang === 'so' ? 'Shaybaadhka Injineerka & AI' : 'Engineering Lab & AI'}
              aria-label="Engineering Lab & AI"
            >
              <FiCpu style={{ color: '#F59E0B' }} />
            </button>
            <button
              type="button"
              className="os-rail-btn"
              onClick={() => setResumeOpen(true)}
              data-tooltip={lang === 'so' ? 'CV-ga & Resume-ka' : 'Interactive CV & Resume'}
              aria-label="Interactive CV & Resume"
            >
              <FiFileText />
            </button>
            <button
              type="button"
              className="os-rail-btn"
              onClick={() => setTerminalOpen(true)}
              data-tooltip={lang === 'so' ? 'Terminalka (⌘K)' : 'Command Terminal (⌘K)'}
              aria-label="Command Terminal"
            >
              <FiTerminal />
            </button>
          </div>
        </aside>

        {/* Main Right Workspace Column */}
        <div className="os-main-col">
          {/* Top Moorly + Cilvo Pill Navigation Bar */}
          <header className="os-topbar">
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
                data-top-tip={lang === 'en' ? 'Switch to Somali (SO)' : 'Switch to English (EN)'}
                aria-label="Switch Language"
              >
                <FiGlobe />
                <span>{lang.toUpperCase()}</span>
              </button>

              <button
                type="button"
                className="os-icon-btn"
                onClick={toggleSound}
                data-top-tip={soundEnabled ? 'Mute UI Sounds' : 'Enable UI Sounds'}
                aria-label={soundEnabled ? 'Mute UI Click Sounds' : 'Enable UI Click Sounds'}
              >
                {soundEnabled ? <FiVolume2 style={{ color: '#2DD4BF' }} /> : <FiVolumeX />}
              </button>

              <button
                type="button"
                className="os-icon-btn"
                onClick={toggleOsTheme}
                data-top-tip={osTheme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                aria-label={osTheme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              >
                {osTheme === 'dark' ? <FiSun style={{ color: '#FACC15' }} /> : <FiMoon />}
              </button>

              <button
                type="button"
                className="os-icon-btn os-btn-terminal"
                onClick={() => setTerminalOpen(true)}
                data-top-tip={lang === 'so' ? 'Terminalka (Ctrl+K)' : 'Command Terminal (Ctrl+K)'}
                aria-label="Command Terminal"
              >
                <FiTerminal />
              </button>

              <button
                type="button"
                className="os-icon-btn os-btn-lab"
                onClick={() => openLab('nexus')}
                data-top-tip={lang === 'so' ? 'Shaybaadhka & AI Suite' : 'Engineering Lab & AI Suite'}
                aria-label="Engineering Lab"
              >
                <FiCpu />
                <span>{lang === 'so' ? 'Shaybaadh' : 'Lab'}</span>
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
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                <Suspense fallback={<PageStageFallback />}>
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
                      lang={lang}
                    />
                  )}

                  {activeTab === 'skills' && (
                    <WorkspaceSkills onNavigate={navigateTab} lang={lang} />
                  )}

                  {activeTab === 'experience' && (
                    <WorkspaceExperience testimonials={testimonials} onNavigate={navigateTab} lang={lang} />
                  )}

                  {activeTab === 'credentials' && (
                    <WorkspaceCredentials certifications={certifications} t={t} lang={lang} />
                  )}

                  {activeTab === 'services' && (
                    <ServicesHiring developer={developer} onOpenLab={openLab} onNavigate={navigateTab} lang={lang} />
                  )}

                  {activeTab === 'insights' && (
                    <Blog articles={articles} lang={lang} />
                  )}

                  {activeTab === 'contact' && (
                    <Contact developer={developer} t={t} lang={lang} />
                  )}
                </Suspense>
              </motion.div>
            </AnimatePresence>

            {/* Unified OS Status Footer across all 8 pages */}
            <footer className="os-footer">
              <div className="os-footer-left">
                <span className="os-footer-dot" />
                <span>
                  <strong>Hassan Abdikadir</strong> • {lang === 'so' ? 'Software Engineer & Maamulaha IT ee SomBill POS • Hargeisa (GMT+3)' : 'Software Engineer & IT Manager at SomBill POS • Hargeisa (GMT+3)'}
                </span>
              </div>
              <div className="os-footer-links">
                <button type="button" onClick={() => setResumeOpen(true)}>{lang === 'so' ? 'CV-ga Tooska ah' : 'Interactive CV'}</button>
                <button type="button" onClick={() => navigateTab('projects')}>{lang === 'so' ? '17+ Mashaariic' : '17+ Projects'}</button>
                <button type="button" onClick={() => navigateTab('contact')}>{lang === 'so' ? 'Xiriir' : 'Contact'}</button>
                <button
                  type="button"
                  className="os-footer-admin"
                  onClick={() => setAdminOpen(true)}
                  title="Supabase Admin Inbox"
                >
                  <FiShield /> {lang === 'so' ? 'Fariimaha' : 'Inbox'}
                </button>
              </div>
            </footer>
          </main>
        </div>
      </div>

      {/* Mobile Bottom Glass Dock (<= 1024px) */}
      <nav className="os-mobile-dock" aria-label="Mobile quick navigation">
        <button
          type="button"
          className={`os-dock-btn ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => navigateTab('overview')}
        >
          <FiGrid />
          <span>{lang === 'so' ? SO_PROFILE.dock.home : 'Home'}</span>
        </button>
        <button
          type="button"
          className={`os-dock-btn ${activeTab === 'projects' ? 'active' : ''}`}
          onClick={() => navigateTab('projects')}
        >
          <FiLayers />
          <span>{lang === 'so' ? SO_PROFILE.dock.projects : 'Projects'}</span>
        </button>
        <button
          type="button"
          className="os-dock-btn"
          onClick={() => setResumeOpen(true)}
        >
          <FiFileText />
          <span>{lang === 'so' ? SO_PROFILE.dock.cv : 'CV'}</span>
        </button>
        <button
          type="button"
          className="os-dock-btn"
          onClick={() => openLab('nexus')}
        >
          <FiCpu />
          <span>{lang === 'so' ? SO_PROFILE.dock.lab : 'Lab'}</span>
        </button>
        <button
          type="button"
          className={`os-dock-btn ${activeTab === 'contact' ? 'active' : ''}`}
          onClick={() => navigateTab('contact')}
        >
          <FiMail />
          <span>{lang === 'so' ? SO_PROFILE.dock.contact : 'Contact'}</span>
        </button>
      </nav>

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
          <TerminalOverlay isOpen={terminalOpen} onClose={() => setTerminalOpen(false)} lang={lang} />
        )}
        <AIChatbot developer={developer} lang={lang} />
        {resumeOpen && (
          <ResumeModal
            isOpen={resumeOpen}
            onClose={() => setResumeOpen(false)}
            developer={developer}
            activeRole="all"
            lang={lang}
          />
        )}
        {adminOpen && (
          <AdminInboxModal isOpen={adminOpen} onClose={() => setAdminOpen(false)} />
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
