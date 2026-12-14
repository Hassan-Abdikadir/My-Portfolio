import { useState, useEffect, useRef } from 'react'
import { FiX, FiTerminal, FiSend, FiZap, FiShield, FiCpu } from 'react-icons/fi'
import './TerminalOverlay.css'

const QUICK_COMMANDS = [
  { cmd: 'help', label: 'help' },
  { cmd: 'bio', label: 'bio' },
  { cmd: 'sombill', label: 'sombill' },
  { cmd: 'skills', label: 'skills' },
  { cmd: 'projects', label: 'projects' },
  { cmd: 'contact', label: 'contact' },
  { cmd: 'clear', label: 'clear' },
]

export default function TerminalOverlay({ isOpen, onClose }) {
  const [inputVal, setInputVal] = useState('')
  const [history, setHistory] = useState([
    { type: 'sys', text: '⚡ HASSAN OS — SPATIAL COMMAND SHELL v5.0  //  Type "help" or click any quick command below' },
    { type: 'sys', text: 'STATUS: ONLINE  •  SUPABASE POSTGRESQL CONNECTED  •  17+ PRODUCTION SYSTEMS READY' },
  ])
  const bottomRef = useRef(null)

  useEffect(() => {
    if (isOpen) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [history, isOpen])

  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  const executeCommand = (rawInput) => {
    const cmd = rawInput.trim().toLowerCase()
    if (!cmd) return

    if (cmd === 'clear') {
      setHistory([
        { type: 'sys', text: '⚡ HASSAN OS — Terminal cleared. Type "help" or click a quick command.' },
      ])
      setInputVal('')
      return
    }

    if (cmd === 'exit' || cmd === 'quit') {
      onClose?.()
      setInputVal('')
      return
    }

    const newHistory = [...history, { type: 'user', text: `hassan@os:~$ ${rawInput.trim()}` }]

    let response = ''
    switch (cmd) {
      case 'help':
        response = `AVAILABLE COMMANDS:
  • bio       — Hassan Abdikadir profile, education (3.92 GPA) & vision
  • sombill   — Current Leadership Role: IT Manager at SomBill POS
  • skills    — Full-Stack, Databases, Data Analytics, Networking & ERP stack
  • projects  — 4 Flagships + 13 Software Projects of 2026
  • matrix    — Performance & engineering benchmark table
  • github    — GitHub activity stats & repository highlights
  • contact   — Email, Phone, WhatsApp, LinkedIn & Hargeisa location
  • clear     — Clear terminal screen
  • exit      — Close Command Terminal`
        break
      case 'bio':
        response = `NAME       : Hassan Abdikadir
ROLE       : Software Engineer | Full-Stack Developer | Data Analyst | IT Manager
EDUCATION  : B.Sc. Computer Science (Software Engineering) — Admas University (2026)
ACHIEVEMENT: 3.92 / 4.00 GPA  •  Somaliland Tech Expo Recognition
LOCATION   : Hargeisa, Somaliland (GMT+3 • EU/UK/MENA Overlap)
PHILOSOPHY : "Dream Big. Work Hard. Build Something That Matters."`
        break
      case 'sombill':
        response = `FLAGSHIP LEADERSHIP ROLE — SOMBILL POS:
  • Position : IT Manager & Lead Software Architect
  • Focus    : Multi-branch POS & SaaS platform, real-time inventory, invoicing & analytics
  • Scope    : System uptime, PostgreSQL/MongoDB architecture, POS hardware & LAN support`
        break
      case 'skills':
        response = `TECHNICAL STACK:
  • Languages  : JavaScript, Python, SQL, Go, HTML5, CSS3
  • Frameworks : React.js, Node.js, Express.js, Django, Three.js
  • Databases  : PostgreSQL (Supabase), MongoDB, MySQL, Microsoft SQL Server
  • Data & ERP : Microsoft Excel, SQL Analytics, Odoo ERP, Odoo Accounting
  • ICT & Net  : LAN/WAN Networking, CCTV Surveillance, Troubleshooting (ISB)`
        break
      case 'projects':
        response = `4 FLAGSHIPS + 13 PROJECTS OF 2026:
  [FLAGSHIPS] FullStack Academy • Data Ray • Personal 3D Portfolio • Edu/Mgmt Systems
  [2026 #01-07] SmartQueue-System • MaamulHR • DalabHub • Horumar-Mgmt • KaydPro • GuriMaamul • SomaliAI-Assistant
  [2026 #08-13] SecureScan • SmartLedger • NetWatch • SomBill POS • Caato GYM • DataRay`
        break
      case 'matrix':
        response = `ENGINEERING BENCHMARKS:
  • Academic GPA      : 3.92 / 4.00 (Admas University)
  • Production Apps   : 17+ Real-World Software Systems
  • Cloud Backend     : Supabase PostgreSQL + Edge Functions + Vercel CDN
  • Response Time     : < 24 Hours Direct Engineering Reply`
        break
      case 'github':
        response = `GITHUB PROFILE TELEMETRY:
  • Handle   : github.com/Hassan-Abdikadir
  • Repo     : My-Portfolio (SHA-256 Verified • Auto-Deploy to Vercel)
  • Stack    : React 18, Three.js WebGL, Supabase PostgreSQL, Node.js, Python`
        break
      case 'socials':
      case 'contact':
        response = `DIRECT CONTACT CHANNELS:
  • Email    : hasanabdikadir15@gmail.com
  • Phone    : +252 63 6364115
  • WhatsApp : https://wa.me/252636364115
  • GitHub   : https://github.com/Hassan-Abdikadir
  • LinkedIn : https://linkedin.com/in/hassanabdikadir
  • Location : Hargeisa, Somaliland`
        break
      default:
        response = `Command not recognized: "${cmd}". Type "help" or click one of the quick commands above.`
    }

    setHistory([...newHistory, { type: 'response', text: response }])
    setInputVal('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    executeCommand(inputVal)
  }

  return (
    <div className="terminal-overlay-backdrop" onClick={onClose}>
      <div className="terminal-overlay-window" onClick={(e) => e.stopPropagation()}>
        <div className="term-aura-glow" aria-hidden="true" />

        {/* Luxury macOS + Spatial Titlebar */}
        <div className="term-window-bar">
          <div className="term-bar-left">
            <div className="term-dots">
              <span className="dot red" onClick={onClose} title="Close Terminal" />
              <span className="dot yellow" />
              <span className="dot green" />
            </div>
            <div className="term-title font-code">
              <span className="term-title-icon"><FiTerminal /></span>
              <span>hassan@os:~/portfolio</span>
            </div>
          </div>

          <div className="term-bar-right">
            <span className="term-status-pill">
              <span className="term-status-dot" />
              <FiShield /> LIVE CLI
            </span>
            <button type="button" className="term-close-btn" onClick={onClose} aria-label="Close Command Terminal">
              <FiX />
            </button>
          </div>
        </div>

        {/* 1-Click Quick Command Pills */}
        <div className="term-quick-bar">
          <span className="term-quick-label">
            <FiZap /> QUICK RUN:
          </span>
          <div className="term-quick-chips">
            {QUICK_COMMANDS.map((item) => (
              <button
                key={item.cmd}
                type="button"
                className="term-quick-chip"
                onClick={() => executeCommand(item.cmd)}
              >
                $ {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Output Stream */}
        <div className="term-body font-code">
          {history.map((h, i) => (
            <div key={i} className={`term-line ${h.type}`}>
              <pre>{h.text}</pre>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Glowing Input Prompt */}
        <form onSubmit={handleSubmit} className="term-input-form font-code">
          <span className="term-prompt">
            <FiCpu /> $
          </span>
          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="Type a command (help, bio, sombill, skills, projects, contact, clear)..."
            className="term-input"
            autoFocus
          />
          <button type="submit" className="term-send-btn">
            <span>Run</span>
            <FiSend />
          </button>
        </form>
      </div>
    </div>
  )
}
