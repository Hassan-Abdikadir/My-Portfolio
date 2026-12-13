import { useState, useEffect, useCallback, useRef } from 'react'

// Shared singleton AudioContext to prevent Chrome's 6-context leak limit
let sharedCtx = null
function getAudioCtx() {
  if (typeof window === 'undefined') return null
  if (!sharedCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (AudioCtx) sharedCtx = new AudioCtx()
  }
  if (sharedCtx && sharedCtx.state === 'suspended') {
    sharedCtx.resume().catch(() => {})
  }
  return sharedCtx
}

/**
 * Tactile Studio-Grade Web Audio UI Sound Engine.
 * Enabled by default (can be muted anytime from the topbar).
 */
export function useSoundFX() {
  const [soundEnabled, setSoundEnabled] = useState(() => {
    try {
      const saved = localStorage.getItem('hassan_sound_fx')
      return saved === null ? true : saved === 'true'
    } catch {
      return true
    }
  })

  const lastHoverRef = useRef(0)

  useEffect(() => {
    try {
      localStorage.setItem('hassan_sound_fx', String(soundEnabled))
    } catch { /* ignore storage errors */ }
  }, [soundEnabled])

  // Ultra-subtle tactile hover tick (throttled to avoid spam)
  const playHoverSound = useCallback(() => {
    if (!soundEnabled) return
    const nowMs = performance.now()
    if (nowMs - lastHoverRef.current < 55) return
    lastHoverRef.current = nowMs

    const ctx = getAudioCtx()
    if (!ctx) return
    try {
      const t = ctx.currentTime
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(620, t)
      osc.frequency.exponentialRampToValueAtTime(920, t + 0.025)

      gain.gain.setValueAtTime(0.018, t)
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.028)

      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(t)
      osc.stop(t + 0.03)
    } catch {}
  }, [soundEnabled])

  // Crisp Moorly-style glass-pop tactile button click
  const playClickSound = useCallback(() => {
    if (!soundEnabled) return
    const ctx = getAudioCtx()
    if (!ctx) return
    try {
      const t = ctx.currentTime

      // Body thump
      const osc1 = ctx.createOscillator()
      const gain1 = ctx.createGain()
      osc1.type = 'triangle'
      osc1.frequency.setValueAtTime(520, t)
      osc1.frequency.exponentialRampToValueAtTime(180, t + 0.045)
      gain1.gain.setValueAtTime(0.08, t)
      gain1.gain.exponentialRampToValueAtTime(0.0001, t + 0.05)
      osc1.connect(gain1)
      gain1.connect(ctx.destination)
      osc1.start(t)
      osc1.stop(t + 0.055)

      // Glass harmonic crisp top
      const osc2 = ctx.createOscillator()
      const gain2 = ctx.createGain()
      osc2.type = 'sine'
      osc2.frequency.setValueAtTime(1480, t)
      osc2.frequency.exponentialRampToValueAtTime(1960, t + 0.035)
      gain2.gain.setValueAtTime(0.03, t)
      gain2.gain.exponentialRampToValueAtTime(0.0001, t + 0.04)
      osc2.connect(gain2)
      gain2.connect(ctx.destination)
      osc2.start(t)
      osc2.stop(t + 0.045)
    } catch {}
  }, [soundEnabled])

  // Silky oceanic chime when switching workspace tabs
  const playTabSound = useCallback(() => {
    if (!soundEnabled) return
    const ctx = getAudioCtx()
    if (!ctx) return
    try {
      const t = ctx.currentTime
      ;[587.33, 880].forEach((freq, idx) => {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = 'sine'
        osc.frequency.setValueAtTime(freq, t + idx * 0.035)
        gain.gain.setValueAtTime(0.045, t + idx * 0.035)
        gain.gain.exponentialRampToValueAtTime(0.0001, t + idx * 0.035 + 0.12)
        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.start(t + idx * 0.035)
        osc.stop(t + idx * 0.035 + 0.13)
      })
    } catch {}
  }, [soundEnabled])

  // Pitch-mapped slider tick
  const playSliderSound = useCallback((norm = 0.5) => {
    if (!soundEnabled) return
    const ctx = getAudioCtx()
    if (!ctx) return
    try {
      const t = ctx.currentTime
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      const freq = 420 + Math.max(0, Math.min(1, norm)) * 680
      osc.frequency.setValueAtTime(freq, t)
      gain.gain.setValueAtTime(0.035, t)
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.03)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(t)
      osc.stop(t + 0.035)
    } catch {}
  }, [soundEnabled])

  // Shimmering theme transition chord
  const playThemeSound = useCallback((toDark = true) => {
    if (!soundEnabled) return
    const ctx = getAudioCtx()
    if (!ctx) return
    try {
      const t = ctx.currentTime
      const freqs = toDark ? [660, 523.25, 392] : [392, 523.25, 660]
      freqs.forEach((f, i) => {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = 'sine'
        osc.frequency.setValueAtTime(f, t + i * 0.04)
        gain.gain.setValueAtTime(0.04, t + i * 0.04)
        gain.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.04 + 0.16)
        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.start(t + i * 0.04)
        osc.stop(t + i * 0.04 + 0.18)
      })
    } catch {}
  }, [soundEnabled])

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => !prev)
  }, [])

  return {
    soundEnabled,
    toggleSound,
    playHoverSound,
    playClickSound,
    playTabSound,
    playSliderSound,
    playThemeSound,
  }
}
