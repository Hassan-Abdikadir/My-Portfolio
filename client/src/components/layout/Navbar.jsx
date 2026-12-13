import { useState, useEffect, useRef } from 'react'
import { FiVolume2, FiVolumeX, FiUser, FiLogOut, FiMenu, FiX, FiTerminal, FiCpu, FiCalendar } from 'react-icons/fi'
import ThemeToggle from '../common/ThemeToggle'
import LanguageSwitcher from '../common/LanguageSwitcher'
import RoleSwitcher from '../common/RoleSwitcher'
import './Navbar.css'

/**
 * Luxury 1-Tier Floating Glass Navbar.
 * Replaces the cluttered 2-tier utility bar with refined editorial hierarchy.
 */
export default function Navbar({
  activeSection,
  theme,
  toggleTheme,
  soundEnabled,
  toggleSound,
  activeRole,
  setRole,
  lang,
  switchLang,
  t,
  onOpenAuth,
  onOpenTerminal,
  onOpenLab,
  user,
  isLoggedIn,
  logout,
}) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const navRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { href: '#home', label: t?.nav?.home || 'Home' },
    { href: '#about', label: t?.nav?.about || 'About' },
    { href: '#projects', label: t?.nav?.projects || 'Projects' },
    { href: '#experience', label: t?.nav?.experience || 'Experience' },
    { href: '#services', label: lang === 'so' ? 'Adeegyo' : 'Services' },
    { href: '#certifications', label: t?.nav?.certifications || 'Credentials' },
    { href: '#contact', label: t?.nav?.contact || 'Contact' },
  ]

  const scrollTo = (href) => {
    setMobileOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className={`navbar luxury-nav ${scrolled ? 'scrolled' : ''}`} ref={navRef}>
      <div className="luxury-nav-shell">
        {/* Brand Monogram */}
        <div className="nav-logo" onClick={() => scrollTo('#home')} data-hover>
          <div className="luxury-monogram">HA</div>
          <div className="logo-text">
            <span className="logo-name">Hassan</span>
            <span className="logo-dot">.dev</span>
          </div>
        </div>

        {/* Center Clean Links */}
        <div className="nav-links luxury-nav-links">
          {navLinks.map((link) => {
            const id = link.href.substring(1)
            const isActive = activeSection === id
            return (
              <button
                key={link.href}
                className={`nav-link luxury-link ${isActive ? 'active' : ''}`}
                onClick={() => scrollTo(link.href)}
                data-hover
              >
                {link.label}
              </button>
            )
          })}
        </div>

        {/* Right Compact Actions */}
        <div className="luxury-nav-actions">
          <button
            className="luxury-lab-pill"
            onClick={() => onOpenLab?.('nexus')}
            title="Open Interactive Engineering Lab, AI Twin, API & Code Sandboxes"
            data-hover
          >
            <FiCpu />
            <span>Lab</span>
          </button>

          <button
            className="luxury-icon-btn"
            onClick={onOpenTerminal}
            title="Command Palette (Ctrl+K)"
            data-hover
          >
            <FiTerminal />
            <span className="kbd-mini">⌘K</span>
          </button>

          <div className="luxury-compact-controls">
            <LanguageSwitcher lang={lang} switchLang={switchLang} />
            <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
            <button
              className="luxury-icon-btn"
              onClick={toggleSound}
              title={soundEnabled ? 'Mute Sound FX' : 'Enable Sound FX'}
              data-hover
            >
              {soundEnabled ? <FiVolume2 style={{ color: '#10B981' }} /> : <FiVolumeX />}
            </button>
          </div>

          <button
            className="luxury-hire-btn"
            onClick={() => scrollTo('#services')}
            data-hover
          >
            <FiCalendar />
            <span>{lang === 'so' ? 'Ballan Qabso' : 'Hire Me'}</span>
          </button>

          {isLoggedIn && (
            <button className="luxury-icon-btn" onClick={logout} title={`Sign Out (${user?.name})`}>
              <FiLogOut />
            </button>
          )}

          {/* Mobile Toggle */}
          <button
            className="mobile-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation"
            data-hover
          >
            {mobileOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="mobile-drawer luxury-mobile-drawer glass-card">
          <div className="mobile-drawer-section">
            <span className="drawer-label">Navigation</span>
            {navLinks.map((link) => (
              <button
                key={link.href}
                className={`mobile-link ${activeSection === link.href.substring(1) ? 'active' : ''}`}
                onClick={() => scrollTo(link.href)}
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="mobile-drawer-section">
            <span className="drawer-label">Interactive Tools</span>
            <button
              className="mobile-link"
              onClick={() => {
                setMobileOpen(false)
                onOpenLab?.('nexus')
              }}
            >
              ⚡ Open Engineering Lab &amp; AI Sandboxes
            </button>
            <button
              className="mobile-link"
              onClick={() => {
                setMobileOpen(false)
                onOpenTerminal?.()
              }}
            >
              ⌘K Command Terminal
            </button>
          </div>

          <div className="mobile-drawer-section">
            <span className="drawer-label">Role Lens &amp; Preferences</span>
            <RoleSwitcher activeRole={activeRole} setRole={setRole} lang={lang} />
            <div className="mobile-controls-row">
              <LanguageSwitcher lang={lang} switchLang={switchLang} />
              <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
              <button className="luxury-icon-btn" onClick={toggleSound}>
                {soundEnabled ? <FiVolume2 style={{ color: '#10B981' }} /> : <FiVolumeX />}
              </button>
              {!isLoggedIn && (
                <button
                  className="luxury-icon-btn"
                  onClick={() => {
                    setMobileOpen(false)
                    onOpenAuth?.('login')
                  }}
                >
                  <FiUser />
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
