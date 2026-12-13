import { lazy, Suspense } from 'react'
import { TypeAnimation } from 'react-type-animation'
import { FiGithub, FiLinkedin, FiMail, FiArrowDown, FiExternalLink, FiFileText, FiAward, FiClock, FiLayers, FiZap, FiCpu } from 'react-icons/fi'
import { SiKaggle, SiLeetcode, SiWhatsapp } from 'react-icons/si'
import CountUp from 'react-countup'
import { useInView } from 'react-intersection-observer'
import VoicePitchWidget from '../../components/ui/VoicePitchWidget'
import './Hero.css'

const HeroNeuralCore3D = lazy(() => import('../../components/three/HeroNeuralCore3D'))

export default function Hero({ developer, metrics = [], onOpenResume, onOpenLab, t, lang }) {
  const { ref, inView } = useInView({ threshold: 0.01, triggerOnce: true })

  // Executive developer profiles only — high signal, zero clutter
  const executiveSocials = [
    { href: developer.github || 'https://github.com/HassanAbdikadir', icon: <FiGithub />, title: 'GitHub' },
    { href: developer.linkedin || 'https://linkedin.com/in/hassanabdikadir', icon: <FiLinkedin />, title: 'LinkedIn' },
    { href: developer.kaggle || 'https://www.kaggle.com/hassanabdikadir', icon: <SiKaggle />, title: 'Kaggle' },
    { href: developer.leetcode || 'https://leetcode.com/u/hassan_abdikadir/', icon: <SiLeetcode />, title: 'LeetCode' },
    { href: developer.whatsapp || 'https://wa.me/252636364115', icon: <SiWhatsapp />, title: 'WhatsApp' },
    { href: `mailto:${developer.email || 'hasanabdikadir15@gmail.com'}`, icon: <FiMail />, title: 'Email', sameTab: true },
  ]

  return (
    <section id="home" className="hero">
      <div className="container hero-container" ref={ref}>
        {/* Left Content */}
        <div className={`hero-content ${inView ? 'visible' : ''}`}>
          {/* Availability & Timezone Advantage Pill */}
          <div className="hero-status-pill glass-card">
            <span className="pulse-dot hero-pulse-dot" />
            <span className="hero-status-text">
              AVAILABLE FOR REMOTE &amp; CONTRACT • HARGEISA (GMT+3 • EU/UK OVERLAP)
            </span>
          </div>

          <h1 className="hero-title">
            <span className="hero-greeting">{lang === 'so' ? 'Kushoodhaw, Waxaan Ahay' : "Hi, I'm"}</span>
            <span className="hero-name ocean-gradient-text">Hassan Abdikadir</span>
          </h1>

          <div className="hero-typing">
            <span className="typing-prefix">❯ </span>
            <TypeAnimation
              sequence={
                lang === 'so'
                  ? [
                      'Software Engineer (3.96 GPA)', 2200,
                      'FullStack MERN Architect', 2200,
                      'Data Analyst & AI Systems', 2200,
                      'Engineer Dhisa Nidaamyo Waaweyn', 2200,
                    ]
                  : [
                      'Software Engineer (3.96 GPA)', 2200,
                      'FullStack MERN Architect', 2200,
                      'Data Analyst & AI Systems', 2200,
                      'Scalable Systems Builder', 2200,
                    ]
              }
              wrapper="span"
              speed={52}
              repeat={Infinity}
              className="typing-text gradient-text"
            />
            <span className="typing-cursor">_</span>
          </div>

          <p className="hero-desc">
            {t?.hero?.subtitle ||
              `B.Sc. Software Engineering graduate (Very Great Distinction, 3.96 GPA). I architect production-grade MERN platforms, real-time WebSocket engines, and Python data intelligence systems that scale.`}
          </p>

          <div className="hero-badges">
            <span className="tech-badge">React &amp; Next.js</span>
            <span className="tech-badge">Node.js &amp; Express</span>
            <span className="tech-badge violet">MongoDB &amp; PostgreSQL</span>
            <span className="tech-badge emerald">Python &amp; Data Analytics</span>
            <span className="tech-badge">WebGL / Three.js</span>
          </div>

          <div className="hero-actions">
            <button
              className="btn-primary"
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              data-hover
            >
              <FiExternalLink /> {t?.hero?.exploreProjects || 'Explore Flagships'}
            </button>
            <button
              className="btn-outline"
              onClick={onOpenResume}
              data-hover
            >
              <FiFileText /> {lang === 'so' ? 'CV & Resume-ka' : 'Interactive CV'}
            </button>
            {onOpenLab && (
              <button
                className="btn-auto-tour"
                onClick={() => onOpenLab('nexus')}
                data-hover
                title="Open Interactive Engineering Lab, AI Twin, API & Code Sandboxes"
              >
                <span className="bat-dot" />
                <FiCpu className="bat-icon" />
                <span>{lang === 'so' ? 'Fur Engineering Lab' : 'Engineering Lab'}</span>
              </button>
            )}
          </div>

          {/* AI Voice Twin Executive Pitch */}
          <VoicePitchWidget />

          <div className="hero-socials">
            {executiveSocials.map((item, idx) => (
              <a
                key={idx}
                href={item.href}
                target={item.sameTab ? undefined : '_blank'}
                rel={item.sameTab ? undefined : 'noreferrer'}
                className="social-link"
                data-hover
                title={item.title}
                aria-label={item.title}
              >
                {item.icon}
              </a>
            ))}
            <div className="social-divider" />
            <span className="social-label">hassanabdikadir.dev</span>
          </div>
        </div>

        {/* Right Content Visual — True WebGL 3D Holographic Neural Core */}
        <div className={`hero-visual ${inView ? 'visible' : ''}`}>
          <Suspense fallback={<div className="neural-core-fallback" />}>
            <HeroNeuralCore3D />
          </Suspense>
        </div>
      </div>

      {/* Executive Stats Bar */}
      <div className="hero-stats">
        <div className="container">
          <div className="stats-grid">
            {metrics.map((stat, i) => {
              const metaList = [
                { icon: <FiClock />, tag: 'EXPERIENCE', sub: 'Production & Consulting', accent: '#38BDF8' },
                { icon: <FiLayers />, tag: 'DELIVERED', sub: 'Full-Stack & Data Apps', accent: '#818CF8' },
                { icon: <FiAward />, tag: 'HONORS', sub: '3.96 GPA • Presidential Merit', accent: '#F59E0B' },
                { icon: <FiZap />, tag: 'RELIABILITY', sub: 'Clean Scalable Architecture', accent: '#10B981' },
              ]
              const metaByKey = {
                years_tech: metaList[0],
                projects_built: metaList[1],
                flagships: metaList[2],
                passion: metaList[3],
              }
              const meta = metaByKey[stat.key] || metaList[i % metaList.length]
              return (
                <div key={i} className="stat-item glass-card" style={{ '--stat-accent': meta.accent }}>
                  <div className="stat-top">
                    <span className="stat-icon-box" style={{ color: meta.accent, borderColor: `${meta.accent}44`, background: `${meta.accent}14` }}>
                      {meta.icon}
                    </span>
                    <span className="stat-tag font-code">
                      <span className="stat-tag-dot" style={{ background: meta.accent }} />
                      {meta.tag}
                    </span>
                  </div>
                  <div className="stat-value gradient-text">
                    {inView && <CountUp end={stat.value} duration={2} delay={i * 0.15} />}
                    <span>{stat.suffix}</span>
                  </div>
                  <div className="stat-label">{stat.label}</div>
                  <div className="stat-sub">{meta.sub}</div>
                  <div className="stat-accent-bar" style={{ background: `linear-gradient(90deg, ${meta.accent}, transparent)` }} />
                </div>
              )
            })}
          </div>
        </div>
      </div>

      <div className="scroll-indicator">
        <div className="scroll-mouse">
          <div className="scroll-wheel" />
        </div>
        <FiArrowDown className="scroll-arrow" />
      </div>
    </section>
  )
}
