import { useState, useRef, useEffect } from 'react'
import { FiX, FiSend, FiUser, FiZap, FiTrash2, FiCpu } from 'react-icons/fi'
import { sendChatMessage } from '../../services/portfolioService'
import './AIChatbot.css'

const PRESET_PROMPTS = [
  '💼 Tell me about SomBill POS & IT Manager role',
  "🚀 What are Hassan's key skills & 17+ projects?",
  '🎓 Education, 3.92 GPA & Odoo ERP experience',
  '🤝 How can I hire or collaborate with Hassan?',
]

const createWelcomeMessage = (lang = 'en') => ({
  sender: 'bot',
  text:
    lang === 'so'
      ? `Ku soo dhawoow! Waxaan ahay Kaaliyaha AI ee Hassan. ✨\nI weydii wax kasta oo ku saabsan shaqadiisa Software Engineering, SomBill POS, 17+ mashaariic, Data Analytics, ama sida loola shaqeeyo!`
      : `Welcome! I'm Hassan's Neural AI Concierge. ✨\nAsk me anything about his Software Engineering work, SomBill POS leadership, 17+ projects, Data Analytics, or hiring availability!`,
  time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
})

export default function AIChatbot({ lang = 'en' }) {
  const [isOpen, setIsOpen] = useState(false)
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [messages, setMessages] = useState(() => [createWelcomeMessage(lang)])
  const [sessionId] = useState(() => `visitor_${Math.random().toString(36).slice(2, 10)}`)
  const messagesEndRef = useRef(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen])

  const resetChat = () => {
    setMessages([createWelcomeMessage()])
  }

  const handleSend = async (textToSend) => {
    const query = (textToSend || input).trim()
    if (!query || isTyping) return

    const userMsg = {
      sender: 'user',
      text: query,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }

    setMessages((prev) => [...prev, userMsg])
    if (!textToSend) setInput('')
    setIsTyping(true)

    try {
      const res = await sendChatMessage({ message: query, sessionId })
      const botResponse =
        res?.botResponse ||
        `Hassan Abdikadir is a Software Engineer, Full-Stack Developer, Data Analyst & IT Manager at SomBill POS (B.Sc. Computer Science, 3.92/4.00 GPA, Admas University). Reach him at hasanabdikadir15@gmail.com.`
      setMessages((prev) => [
        ...prev,
        {
          sender: 'bot',
          text: botResponse,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ])
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          sender: 'bot',
          text: `Thanks for reaching out! Hassan is available for Full-Stack, SaaS/ERP, Data Analytics & IT leadership roles.\nEmail: hasanabdikadir15@gmail.com | WhatsApp: +252 63 6364115`,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ])
    } finally {
      setIsTyping(false)
    }
  }

  return (
    <div className="ai-chatbot-wrapper">
      {/* Floating Holographic Trigger Button */}
      {!isOpen && (
        <button
          type="button"
          className="ai-toggle-btn"
          onClick={() => setIsOpen(true)}
          aria-label="Open Hassan AI Assistant"
        >
          <span className="ai-toggle-ring" aria-hidden="true" />
          <span className="ai-toggle-avatar">
            <img src="/hassan-profile.jpg" alt="Hassan AI" />
            <span className="ai-btn-pulse" />
          </span>
          <span className="ai-toggle-copy">
            <span className="ai-btn-text">{lang === 'so' ? 'Weydii Hassan AI' : 'Ask Hassan AI'}</span>
            <span className="ai-btn-sub">
              <FiZap /> {lang === 'so' ? 'Jawaab Degdeg ah' : 'Instant Neural Reply'}
            </span>
          </span>
        </button>
      )}

      {/* Holographic Neural Chat Window */}
      {isOpen && (
        <div className="ai-chat-window" role="dialog" aria-label="Hassan AI Assistant">
          <div className="ai-win-orb ai-win-orb-a" aria-hidden="true" />
          <div className="ai-win-orb ai-win-orb-b" aria-hidden="true" />
          <div className="ai-win-grid" aria-hidden="true" />

          {/* Luxury Spatial Header */}
          <div className="ai-chat-header">
            <div className="ai-header-left">
              <div className="ai-avatar-orbital">
                <span className="ai-orbit-spin" aria-hidden="true" />
                <img src="/hassan-profile.jpg" alt="Hassan AI" className="ai-avatar-photo" />
                <span className="ai-online-dot" />
              </div>
              <div>
                <div className="ai-title">
                  <span className="ai-title-grad">Hassan AI Concierge</span>
                  <span className="ai-badge">NEURAL v5</span>
                </div>
                <div className="ai-subtitle">
                  <FiCpu /> Online • Powered by Supabase Edge AI
                </div>
              </div>
            </div>

            <div className="ai-header-actions">
              <button
                type="button"
                className="ai-hdr-btn"
                onClick={resetChat}
                title="Clear conversation"
                aria-label="Clear conversation"
              >
                <FiTrash2 />
              </button>
              <button
                type="button"
                className="ai-hdr-btn ai-close-btn"
                onClick={() => setIsOpen(false)}
                title="Close AI Assistant"
                aria-label="Close AI Assistant"
              >
                <FiX />
              </button>
            </div>
          </div>

          {/* Messages Stream */}
          <div className="ai-chat-messages">
            {messages.map((m, i) => (
              <div key={i} className={`ai-msg-group msg-${m.sender}`}>
                <div className="ai-msg-avatar">
                  {m.sender === 'bot' ? (
                    <img src="/hassan-profile.jpg" alt="Hassan AI" />
                  ) : (
                    <FiUser />
                  )}
                </div>
                <div className="ai-msg-content">
                  <div className="ai-msg-text">
                    {String(m?.text || '').split('\n').map((line, idx) => (
                      <p key={idx}>{line}</p>
                    ))}
                  </div>
                  <span className="ai-msg-time">{m.time}</span>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="ai-msg-group msg-bot">
                <div className="ai-msg-avatar">
                  <img src="/hassan-profile.jpg" alt="Hassan AI" />
                </div>
                <div className="ai-msg-content">
                  <div className="ai-typing-indicator">
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Glowing Quick Prompt Pills */}
          <div className="ai-presets">
            {PRESET_PROMPTS.map((p, i) => (
              <button
                key={i}
                type="button"
                className="ai-preset-chip"
                disabled={isTyping}
                onClick={() => handleSend(p)}
              >
                {p}
              </button>
            ))}
          </div>

          {/* Futuristic Glowing Input Dock */}
          <form
            className="ai-input-bar"
            onSubmit={(e) => {
              e.preventDefault()
              handleSend()
            }}
          >
            <div className="ai-input-shell">
              <input
                type="text"
                className="ai-input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={lang === 'so' ? 'Weydii wax ku saabsan Hassan...' : 'Ask anything about Hassan...'}
                maxLength={300}
              />
              <button
                type="submit"
                className="ai-send-btn"
                disabled={!input.trim() || isTyping}
                aria-label="Send message"
              >
                <FiSend />
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}
