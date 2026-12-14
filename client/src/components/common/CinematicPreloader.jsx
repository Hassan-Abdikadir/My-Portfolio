import { useEffect, useState } from 'react'
import { FiCheck, FiCpu, FiDatabase, FiLayers, FiZap } from 'react-icons/fi'
import './CinematicPreloader.css'

const BOOT_MODULES = [
  { label: '3D WEBGL CORE', threshold: 22, icon: <FiCpu /> },
  { label: 'SUPABASE SQL', threshold: 48, icon: <FiDatabase /> },
  { label: '17+ SYSTEMS', threshold: 74, icon: <FiLayers /> },
  { label: 'AI ASSISTANT', threshold: 94, icon: <FiZap /> },
]

function getBootStage(p) {
  if (p < 26) return 'INITIALIZING 3D WEBGL NEURAL CORE...'
  if (p < 56) return 'SYNCING SUPABASE POSTGRESQL & 17+ SYSTEMS...'
  if (p < 86) return 'CALIBRATING MOORLY OCEANIC WORKSPACE OS...'
  return 'SYSTEM ONLINE • WELCOME TO HASSAN OS'
}

export default function CinematicPreloader() {
  const [done, setDone] = useState(() => Boolean(sessionStorage.getItem('ha_intro_seen')))
  const [progress, setProgress] = useState(() => (done ? 100 : 0))

  useEffect(() => {
    if (done) return

    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection
    const isSlowNet = Boolean(conn?.saveData) || ['slow-2g', '2g'].includes(conn?.effectiveType)
    const DURATION_MS = isSlowNet ? 1100 : 3000 // 3s on 3G/4G/5G; faster on 1G/2G/Save-Data so slow nets feel snappy
    const startTime = performance.now()
    let rafId = null
    let exitTimer = null

    const tick = (now) => {
      const elapsed = now - startTime
      const raw = Math.min(1, elapsed / DURATION_MS)
      // Smooth ease-in-out curve so 0% -> 100% glides gracefully over 3 full seconds
      const eased = raw < 0.5 ? 2 * raw * raw : 1 - Math.pow(-2 * raw + 2, 2) / 2
      const nextPct = Math.round(eased * 100)
      setProgress(nextPct)

      if (raw < 1) {
        rafId = requestAnimationFrame(tick)
      } else {
        setProgress(100)
        sessionStorage.setItem('ha_intro_seen', '1')
        exitTimer = setTimeout(() => setDone(true), 450)
      }
    }

    rafId = requestAnimationFrame(tick)

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      if (exitTimer) clearTimeout(exitTimer)
    }
  }, [done])

  if (done) return null

  const radius = 64
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference * (1 - progress / 100)

  return (
    <div className={`cinematic-preloader ${progress === 100 ? 'exiting' : ''}`} aria-hidden="true">
      {/* Volumetric Oceanic Aurora & Subtle Grid */}
      <div className="cp-aurora-a" />
      <div className="cp-aurora-b" />
      <div className="cp-grid-overlay" />

      <div className="cp-stage">
        {/* Holographic Dual-Ring Circular Progress Reactor */}
        <div className="cp-reactor">
          <svg className="cp-ring-svg" viewBox="0 0 156 156">
            <defs>
              <linearGradient id="cpRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#14B8A6" />
                <stop offset="50%" stopColor="#38BDF8" />
                <stop offset="100%" stopColor="#F59E0B" />
              </linearGradient>
            </defs>
            {/* Outer dashed orbit */}
            <circle cx="78" cy="78" r="73" className="cp-orbit-dashed" />
            {/* Base track */}
            <circle cx="78" cy="78" r={radius} className="cp-track-circle" />
            {/* Glowing active progress arc */}
            <circle
              cx="78"
              cy="78"
              r={radius}
              className="cp-progress-circle"
              stroke="url(#cpRingGrad)"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
            />
          </svg>

          {/* Center Executive Portrait Core */}
          <div className="cp-avatar-core">
            <img
              src="/hassan-profile.jpg"
              alt="Hassan Abdikadir"
              className="cp-avatar-img"
              loading="eager"
              decoding="sync"
              fetchPriority="high"
            />
            <div className="cp-avatar-scan" />
          </div>
        </div>

        {/* Brand Identity + Oversized Glowing Counter */}
        <div className="cp-brand">
          <div className="cp-big-pct">
            {String(progress).padStart(2, '0')}
            <span className="cp-pct-sym">%</span>
          </div>
          <div className="cp-name">HASSAN ABDIKADIR</div>
          <div className="cp-role">SOFTWARE ENGINEER • FULL-STACK • DATA ANALYST</div>
        </div>

        {/* High-Precision Glowing Linear Progress Bar */}
        <div className="cp-bar-shell">
          <div className="cp-bar-track">
            <div className="cp-bar-fill" style={{ width: `${progress}%` }}>
              <span className="cp-bar-spark" />
            </div>
          </div>
          <div className="cp-stage-text">{getBootStage(progress)}</div>
        </div>

        {/* 4 Live Boot Verification Pills */}
        <div className="cp-modules-row">
          {BOOT_MODULES.map((mod) => {
            const ready = progress >= mod.threshold
            return (
              <div key={mod.label} className={`cp-mod-pill ${ready ? 'ready' : ''}`}>
                <span className="cp-mod-icon">{ready ? <FiCheck /> : mod.icon}</span>
                <span>{mod.label}</span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
