import { motion } from 'framer-motion'
import './PageHeroBanner.css'

/**
 * Ultra-Premium Spatial Hero Banner for Workspace Pages 2–8
 * Features volumetric aurora orbs, holographic orbital emblem, flowing gradient typography,
 * live telemetry metric tiles, and seamless Dark + Crystal-Pearl Light mode styling.
 */
export default function PageHeroBanner({
  eyebrow,
  tag,
  title,
  highlight,
  subtitle,
  accent = '#14B8A6',
  accent2 = '#38BDF8',
  icon,
  metrics = [],
  chips = [],
  actions = null,
}) {
  return (
    <motion.div
      className="phb-hero"
      style={{
        '--phb-accent': accent,
        '--phb-accent-2': accent2,
      }}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Volumetric Aurora Orbs + Holographic Grid + Sweeping Light */}
      <div className="phb-orb phb-orb-a" aria-hidden="true" />
      <div className="phb-orb phb-orb-b" aria-hidden="true" />
      <div className="phb-grid" aria-hidden="true" />
      <div className="phb-shimmer" aria-hidden="true" />

      <div className="phb-inner">
        {/* Left: Identity, Animated Gradient Title, Subtitle, Chips & Actions */}
        <div className="phb-left">
          <div className="phb-top-pills">
            {eyebrow && (
              <span className="phb-eyebrow">
                <span className="phb-live-dot" />
                {eyebrow}
              </span>
            )}
            {tag && <span className="phb-tag">{tag}</span>}
          </div>

          <h1 className="phb-title">
            <span className="phb-title-main">{title}</span>
            {highlight && (
              <>
                {' '}
                <span className="phb-title-highlight">{highlight}</span>
              </>
            )}
          </h1>

          {subtitle && <p className="phb-subtitle">{subtitle}</p>}

          {chips.length > 0 && (
            <div className="phb-chips">
              {chips.map((chip) => (
                <span key={chip} className="phb-chip">
                  {chip}
                </span>
              ))}
            </div>
          )}

          {actions && <div className="phb-actions">{actions}</div>}
        </div>

        {/* Right: Holographic Orbital Emblem + 3 Live Telemetry Metric Tiles */}
        <div className="phb-right">
          {icon && (
            <div className="phb-emblem-wrap" aria-hidden="true">
              <div className="phb-orbit-outer" />
              <div className="phb-orbit-inner" />
              <div className="phb-emblem-core">{icon}</div>
            </div>
          )}

          {metrics.length > 0 && (
            <div className="phb-metrics">
              {metrics.map((m) => (
                <div
                  key={m.label}
                  className="phb-metric-tile"
                  style={m.accent ? { '--tile-accent': m.accent } : undefined}
                >
                  <div className="phb-metric-val">{m.value}</div>
                  <div className="phb-metric-lbl">{m.label}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  )
}
