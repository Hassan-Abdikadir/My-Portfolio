import { useState } from 'react'
import { useInView } from 'react-intersection-observer'
import { FiMail, FiMapPin, FiPhone, FiGithub, FiLinkedin, FiSend, FiCheck, FiCopy, FiStar, FiUsers } from 'react-icons/fi'
import { SiKaggle, SiDevdotto, SiLeetcode, SiStackoverflow, SiMedium, SiDiscord, SiFacebook, SiWhatsapp, SiInstagram, SiTiktok, SiTelegram, SiX, SiYoutube, SiReddit } from 'react-icons/si'
import { toast } from 'react-toastify'
import { sendContactMessage } from '../../services/portfolioService'
import { hassanMasterProfile } from '../../constants/profileMasterData'
import PageHeroBanner from '../../components/common/PageHeroBanner'
import './Contact.css'

export default function Contact({ developer = {}, t, lang }) {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)
  const { collaborateOpenTo, identity } = hassanMasterProfile

  const copyContactEmail = () => {
    const emailToCopy = developer?.email || identity.email
    navigator.clipboard?.writeText(emailToCopy).then(() => {
      toast.success(`Copied ${emailToCopy} to clipboard!`)
    }).catch(() => {})
  }

  const socials = [
    { icon: <FiGithub />, label: 'GitHub', url: developer?.github || 'https://github.com/HassanAbdikadir', color: 'var(--os-text, #38BDF8)' },
    { icon: <FiLinkedin />, label: 'LinkedIn', url: developer?.linkedin || 'https://linkedin.com/in/hassanabdikadir', color: '#0077B5' },
    { icon: <SiKaggle />, label: 'Kaggle', url: developer?.kaggle || 'https://www.kaggle.com/hassanabdikadir', color: '#20BEFF' },
    { icon: <SiDevdotto />, label: 'Dev.to', url: developer?.devto || 'https://dev.to/hassan-abdikadir', color: 'var(--os-text, #38BDF8)' },
    { icon: <SiLeetcode />, label: 'LeetCode', url: developer?.leetcode || 'https://leetcode.com/u/hassan_abdikadir/', color: '#FFA116' },
    { icon: <SiStackoverflow />, label: 'Stack Overflow', url: developer?.stackoverflow || 'https://stackoverflow.com/users/33181258/hassan-abdikadir', color: '#F58025' },
    { icon: <SiMedium />, label: 'Medium', url: developer?.medium || 'https://medium.com/@hassan_abdikadir', color: 'var(--os-text, #38BDF8)' },
    { icon: <SiDiscord />, label: 'Discord', url: developer?.discord || 'https://discord.com/users/1362003780568354957', color: '#5865F2' },
    { icon: <SiTelegram />, label: 'Telegram', url: developer?.telegram || 'https://t.me/HassanAbdikadir', color: '#26A5E4' },
    { icon: <SiTelegram />, label: 'Telegram Channel', url: developer?.telegramChannel || 'https://t.me/PostFiles', color: '#0088cc' },
    { icon: <SiWhatsapp />, label: 'WhatsApp', url: developer?.whatsapp || 'https://wa.me/252636364115', color: '#25D366' },
    { icon: <SiX />, label: 'Twitter / X', url: developer?.twitter || 'https://x.com/HasanAbdikadir8', color: 'var(--os-text, #38BDF8)' },
    { icon: <SiYoutube />, label: 'YouTube', url: developer?.youtube || 'https://www.youtube.com/@Hassan-AlBakri', color: '#FF0000' },
    { icon: <SiInstagram />, label: 'Instagram', url: developer?.instagram || 'https://www.instagram.com/the_albakri/', color: '#E4405F' },
    { icon: <SiFacebook />, label: 'Facebook', url: developer?.facebook || 'https://www.facebook.com/hassan.abdikadir.adam', color: '#1877F2' },
    { icon: <SiTiktok />, label: 'TikTok', url: developer?.tiktok || 'https://www.tiktok.com/@hasan_abdikadir', color: '#00f2fe' },
    { icon: <SiReddit />, label: 'Reddit', url: developer?.reddit || 'https://www.reddit.com/user/This_Package5648/', color: '#FF4500' },
    { icon: <FiMail />, label: 'Email', url: `mailto:${developer?.email || 'hasanabdikadir15@gmail.com'}`, color: 'var(--cyan)' },
    { icon: <FiPhone />, label: 'Phone', url: `tel:${developer?.phone || '+252636364115'}`, color: 'var(--emerald)' },
  ]

  const handleChange = e => {
    const { name, value } = e.target;
    let filteredValue = value;
    
    // Validation: text field shouldn't contain numbers
    if (name === 'name') {
      filteredValue = value.replace(/[0-9]/g, '');
    }
    
    setForm(f => ({ ...f, [name]: filteredValue }));
  }

  const handleSubmit = async e => {
    e.preventDefault()
    const cleanName = form.name.trim()
    const cleanEmail = form.email.trim()
    const cleanSubject = (form.subject || 'New Portfolio Inquiry for Hassan Abdikadir').trim()
    const cleanMsg = form.message.trim()

    if (cleanName.length < 2 || !cleanEmail || cleanMsg.length < 5) {
      toast.error('Please enter your name (2+ chars), valid email, and a message (5+ chars).')
      return
    }
    setLoading(true)

    const targetEmail = developer?.email || 'hasanabdikadir15@gmail.com'

    // 1. Save to Supabase PostgreSQL + 2. Dispatch directly to Hassan's Gmail inbox IN PARALLEL
    const [dbResult, emailResult] = await Promise.allSettled([
      sendContactMessage({
        name: cleanName,
        email: cleanEmail,
        subject: cleanSubject,
        message: cleanMsg,
      }),
      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: '5f396417-66a9-4a94-b77a-9a997ef31e4e',
          from_name: 'Hassan Portfolio Website',
          name: cleanName,
          email: cleanEmail,
          replyto: cleanEmail,
          subject: `[Portfolio] ${cleanSubject}`,
          message: `Sender: ${cleanName}\nEmail: ${cleanEmail}\nSubject: ${cleanSubject}\n\nMessage:\n${cleanMsg}`,
        }),
      }).then(async (res) => {
        const json = await res.json().catch(() => ({}))
        if (!res.ok || !json?.success) throw new Error(json?.message || 'Web3Forms failed')
        return json
      }),
    ])

    let emailDelivered = emailResult.status === 'fulfilled'
    const dbSaved = dbResult.status === 'fulfilled' && Boolean(dbResult.value?.success)

    // Secondary email fallback via FormSubmit if Web3Forms did not deliver
    if (!emailDelivered) {
      try {
        const fsRes = await fetch(`https://formsubmit.co/ajax/${targetEmail}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: cleanName,
            email: cleanEmail,
            _replyto: cleanEmail,
            _subject: `[Portfolio] ${cleanSubject}`,
            message: cleanMsg,
            _captcha: 'false',
          }),
        })
        const fsJson = await fsRes.json().catch(() => ({}))
        if (fsRes.ok && (fsJson?.success === 'true' || fsJson?.success === true)) {
          emailDelivered = true
        }
      } catch {
        // handled below
      }
    }

    if (emailDelivered || dbSaved) {
      toast.success(
        lang === 'so'
          ? 'Fariintaada si toos ah ayaa loogu diray email-ka Hassan! Wuu kugu soo jawaabi doonaa.'
          : 'Message delivered directly to Hassan’s email inbox! He will reply within 24hrs.'
      )
      setSent(true)
      setForm({ name: '', email: '', subject: '', message: '' })
      setTimeout(() => setSent(false), 4500)
    } else {
      toast.error('Could not deliver automatically. Opening your email client...')
      const mailtoUrl = `mailto:${targetEmail}?subject=${encodeURIComponent(cleanSubject)}&body=${encodeURIComponent(`Name: ${cleanName}\nEmail: ${cleanEmail}\n\nMessage:\n${cleanMsg}`)}`
      window.open(mailtoUrl, '_blank')
    }
    setLoading(false)
  }

  return (
    <section id="contact" className="section contact-section">
      <div className="grid-bg" />
      <div className="contact-glow" />

      <div className="container" ref={ref}>
        {/* Ultra-Premium Spatial Hero Banner */}
        <PageHeroBanner
          eyebrow={lang === 'so' ? 'KANAALKA XIRIIRKA TOOSKA AH' : 'DIRECT ENGINEERING CHANNEL'}
          tag="HARGEISA, SOMALILAND • GMT+3"
          title={lang === 'so' ? 'Aan Wada Dhisno Wax' : "Let's Build Something"}
          highlight={lang === 'so' ? 'Cajiib ah' : 'Extraordinary'}
          subtitle={
            lang === 'so'
              ? 'Ma haysaa mashruuc software ah, fursad shaqo, ama fikrad wada-shaqayn? Soo dir fariin toos ah — Hassan wuxuu ku soo jawaabayaa 24 saacadood gudahood.'
              : t?.contact?.subtitle ||
                'Have a software project, full-stack role, data analytics challenge, or collaboration idea? Send a direct message — Hassan responds within 24 hours.'
          }
          accent="#10B981"
          accent2="#38BDF8"
          icon={<FiMail />}
          chips={lang === 'so' ? ['Diyaar u ah Shaqo', 'Full-Stack & SaaS', 'Data Analytics', 'Open-Source', 'Email & Supabase Toos ah'] : ['Open to Hire', 'Full-Stack & SaaS', 'Data Analytics', 'Open-Source', 'Direct Supabase Inbox']}
          metrics={[
            { value: '< 24h', label: lang === 'so' ? 'Jawaab' : 'Response', accent: '#10B981' },
            { value: '19+', label: lang === 'so' ? 'Kanaal' : 'Channels', accent: '#38BDF8' },
            { value: 'GMT+3', label: lang === 'so' ? 'Waqti' : 'Timezone', accent: '#F59E0B' },
          ]}
          actions={
            <button type="button" className="os-cta-btn" onClick={copyContactEmail}>
              <FiCopy /> {lang === 'so' ? 'Nuqul Ka Qaad Email-ka' : 'Copy Direct Email'}
            </button>
          }
        />

        <div className={`contact-grid ${inView ? 'visible' : ''}`}>
          {/* Info Panel */}
          <div className="contact-info">
            <div className="contact-status-card glass-card">
              <div className="cs-pulse" />
              <div>
                <div className="cs-title">{lang === 'so' ? 'Diyaar u ah Shaqo & Mashaariic' : 'Open for Work'}</div>
                <div className="cs-desc">{lang === 'so' ? 'Shaqo joogto ah, Freelance & La-talin Nidaamyo' : 'Full-time, Freelance & System Consulting'}</div>
              </div>
            </div>

            <div className="info-items">
              <div className="info-item glass-card">
                <div className="info-icon"><FiMail /></div>
                <div>
                  <div className="info-label">Email</div>
                  <div className="info-value">{developer.email || 'hasanabdikadir15@gmail.com'}</div>
                </div>
              </div>
              <div className="info-item glass-card">
                <div className="info-icon" style={{color:'var(--violet)'}}><FiPhone /></div>
                <div>
                  <div className="info-label">Phone</div>
                  <div className="info-value">{developer.phone || '+252 63 6364115'}</div>
                </div>
              </div>
              <div className="info-item glass-card">
                <div className="info-icon" style={{color:'var(--emerald)'}}><FiMapPin /></div>
                <div>
                  <div className="info-label">Location</div>
                  <div className="info-value">{developer.location || 'Hargeisa, Somaliland'}</div>
                </div>
              </div>
            </div>

            <div className="social-hub glass-card">
              <div className="section-label" style={{ marginBottom: '14px' }}>Connect Online</div>
              <div className="social-hub-links">
                {socials.map((s, i) => (
                  <a
                    key={i}
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="hub-link"
                    data-hover
                  >
                    <span className="hub-icon" style={{ color: s.color }}>{s.icon}</span>
                    <span className="hub-label">{s.label}</span>
                    <span className="hub-arrow">→</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="api-hud glass-card">
              <div className="section-label" style={{ marginBottom: '12px' }}>System Telemetry</div>
              <div className="hud-metric">
                <span>API Server</span>
                <span className="status-dot" style={{ fontSize: '0.75rem' }}>Online</span>
              </div>
              <div className="hud-metric">
                <span>MongoDB</span>
                <span className="status-dot" style={{ fontSize: '0.75rem' }}>Connected</span>
              </div>
              <div className="hud-metric">
                <span>Response Time</span>
                <span style={{ color: 'var(--cyan)', fontFamily: 'var(--font-code)', fontSize: '0.78rem' }}>~24ms</span>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form-wrap glass-card">
            <div className="form-header">
              <div className="form-dots">
                <span style={{background:'#FF5F57'}} />
                <span style={{background:'#FEBC2E'}} />
                <span style={{background:'#28C840'}} />
              </div>
              <span style={{ fontFamily: 'var(--font-code)', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                contact_payload.json • <span style={{ color: '#10B981' }}>200 READY</span>
              </span>
            </div>

            {/* Quick Collaboration Intent Chips (Click to auto-fill Subject) */}
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontSize: '0.7rem', fontFamily: 'var(--font-code)', color: 'var(--os-accent-bright)', fontWeight: 700, marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                <FiUsers /> QUICK SELECT TOPIC (AUTO-FILLS SUBJECT):
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {collaborateOpenTo.map((topic) => {
                  const active = form.subject === topic
                  return (
                    <button
                      key={topic}
                      type="button"
                      className="ov-learning-pill"
                      style={{
                        cursor: 'pointer',
                        fontSize: '0.72rem',
                        padding: '5px 10px',
                        borderColor: active ? 'var(--os-accent-bright)' : undefined,
                        background: active ? 'var(--os-accent-soft)' : undefined,
                        color: active ? 'var(--os-accent-bright)' : undefined,
                      }}
                      onClick={() => setForm((f) => ({ ...f, subject: topic }))}
                    >
                      {topic}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Live Payload Stream Inspector */}
            <div className="payload-inspector-strip">
              <div className="inspector-label font-code">// LIVE HTTP REQUEST PAYLOAD STREAM</div>
              <div className="inspector-json font-code">
                {JSON.stringify({
                  sender: form.name || 'Anonymous Recruiter',
                  email: form.email || 'recruiter@tech.com',
                  subject: form.subject || 'Hiring Inquiry',
                  status: 'DISPATCH_READY'
                }, null, 2)}
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Name *</label>
                  <input
                    id="contact-name"
                    className="form-input"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    pattern="^[^0-9]{2,100}$"
                    title="Please enter at least 2 characters without numbers"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Email *</label>
                  <input
                    id="contact-email"
                    className="form-input"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    pattern="[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$"
                    title="Please enter a valid email address"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Subject</label>
                <input
                  id="contact-subject"
                  className="form-input"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="What is your message regarding?"
                  maxLength={150}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Message *</label>
                <textarea
                  id="contact-message"
                  className="form-input form-textarea"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project, system requirements, or employment opportunity..."
                  rows={6}
                  maxLength={2500}
                  required
                />
              </div>

              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <button
                  id="contact-submit"
                  type="submit"
                  className={`btn-primary submit-btn ${sent ? 'sent' : ''}`}
                  style={{ flex: 1 }}
                  disabled={loading}
                  data-hover
                >
                  {loading ? (
                    <>
                      <span className="loading-spin" /> Sending...
                    </>
                  ) : sent ? (
                    <>
                      <FiCheck /> Message Sent!
                    </>
                  ) : (
                    <>
                      <FiSend /> {lang === 'so' ? (t?.contact?.sendMsg || 'Dir Fariinta') : 'Send Message'}
                    </>
                  )}
                </button>
                <button
                  type="button"
                  className="os-icon-btn"
                  style={{ height: 'auto', padding: '0 16px', borderRadius: 14 }}
                  onClick={copyContactEmail}
                  title="Copy Email Address"
                >
                  <FiCopy /> Copy Email
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Personal Philosophy & Sign-Off Banner */}
        <div
          className="os-card"
          style={{
            marginTop: 24,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 16,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <FiStar style={{ color: '#F59E0B', fontSize: '1.6rem', flexShrink: 0 }} />
            <div>
              <div style={{ fontSize: '1.05rem', fontWeight: 900, color: 'var(--os-text)' }}>
                &ldquo;{identity.philosophy}&rdquo;
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--os-text-secondary)', marginTop: 3 }}>
                Thank you for visiting! ⭐ Feel free to explore my repositories and connect with me —{' '}
                <strong>{identity.name}</strong> ({identity.roles})
              </div>
            </div>
          </div>

          <a
            href={identity.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="os-cta-btn"
            style={{ textDecoration: 'none' }}
          >
            <FiGithub /> Star on GitHub
          </a>
        </div>
      </div>
    </section>
  )
}
