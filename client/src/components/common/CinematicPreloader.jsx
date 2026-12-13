import { useEffect, useState } from 'react'
import './CinematicPreloader.css'

export default function CinematicPreloader() {
  const [done, setDone] = useState(() => Boolean(sessionStorage.getItem('ha_intro_seen')))
  const [progress, setProgress] = useState(() => (done ? 100 : 0))

  useEffect(() => {
    if (done) return

    let current = 0
    const interval = setInterval(() => {
      current += Math.random() * 24 + 14
      if (current >= 100) {
        current = 100
        setProgress(100)
        clearInterval(interval)
        sessionStorage.setItem('ha_intro_seen', '1')
        setTimeout(() => setDone(true), 260)
      } else {
        setProgress(Math.round(current))
      }
    }, 65)

    return () => clearInterval(interval)
  }, [done])

  if (done) return null

  return (
    <div className={`cinematic-preloader ${progress === 100 ? 'exiting' : ''}`} aria-hidden="true">
      <div className="cp-inner">
        <div className="cp-brand">
          <span className="cp-monogram">HA</span>
          <span className="cp-name">HASSAN ABDIKADIR</span>
          <span className="cp-role">SOFTWARE ENGINEER • 3D SPATIAL PORTFOLIO</span>
        </div>

        <div className="cp-bar-wrap">
          <div className="cp-bar-fill" style={{ width: `${progress}%` }} />
        </div>

        <div className="cp-meta">
          <span>INITIALIZING WEBGL SPATIAL ENGINE</span>
          <span className="cp-pct">{String(progress).padStart(3, '0')}%</span>
        </div>
      </div>
    </div>
  )
}
