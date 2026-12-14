import { useState, useEffect, useCallback } from 'react'
import { FiX, FiShield, FiMail, FiLogOut, FiRefreshCw, FiTrash2, FiLock } from 'react-icons/fi'
import { toast } from 'react-toastify'
import { useAuth } from '../../features/auth/useAuth'
import { supabase, isSupabaseConfigured } from '../../lib/supabase'

export default function AdminInboxModal({ isOpen, onClose }) {
  const { user, isLoggedIn, login, logout, loading } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [messages, setMessages] = useState([])
  const [fetching, setFetching] = useState(false)

  const fetchMessages = useCallback(async () => {
    if (!isSupabaseConfigured || !supabase || !isLoggedIn) return
    setFetching(true)
    try {
      const { data, error } = await supabase
        .from('contact_messages')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(50)
      if (error) throw error
      setMessages(data || [])
    } catch (err) {
      toast.error(err?.message || 'Could not load inbox messages.')
    } finally {
      setFetching(false)
    }
  }, [isLoggedIn])

  useEffect(() => {
    if (!isOpen || !isLoggedIn || !isSupabaseConfigured || !supabase) return
    let active = true
    supabase
      .from('contact_messages')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(50)
      .then(({ data, error }) => {
        if (!active) return
        if (error) {
          toast.error(error.message || 'Could not load inbox messages.')
          return
        }
        setMessages(data || [])
      })
    return () => {
      active = false
    }
  }, [isOpen, isLoggedIn])

  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  const handleLogin = async (e) => {
    e.preventDefault()
    if (!email.trim() || !password) return
    const res = await login({ email: email.trim(), password })
    if (res?.success) {
      toast.success('Signed in to Supabase Admin Inbox')
      setPassword('')
    } else {
      toast.error(res?.message || 'Sign in failed')
    }
  }

  const handleDelete = async (id) => {
    if (!supabase) return
    const { error } = await supabase.from('contact_messages').delete().eq('id', id)
    if (error) {
      toast.error(error.message)
      return
    }
    setMessages((prev) => prev.filter((m) => m.id !== id))
    toast.success('Message deleted')
  }

  return (
    <div className="lab-modal-backdrop" onClick={onClose}>
      <div
        className="resume-modal-card glass-card"
        style={{ maxWidth: 760 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close Admin Inbox">
          <FiX />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: 18 }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.72rem', fontFamily: 'var(--font-code, monospace)', color: '#2DD4BF', fontWeight: 700 }}>
              <FiShield /> SUPABASE ADMIN INBOX
            </div>
            <h2 className="resume-title gradient-text" style={{ fontSize: '1.55rem', margin: '4px 0 0' }}>
              Portfolio Contact Messages
            </h2>
          </div>

          {isLoggedIn && (
            <div style={{ display: 'flex', gap: 8 }}>
              <button type="button" className="os-icon-btn" onClick={fetchMessages} disabled={fetching}>
                <FiRefreshCw /> {fetching ? 'Syncing...' : 'Refresh'}
              </button>
              <button type="button" className="os-icon-btn" onClick={logout}>
                <FiLogOut /> Sign Out
              </button>
            </div>
          )}
        </div>

        {!isLoggedIn ? (
          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ padding: '12px 14px', borderRadius: 12, background: 'rgba(20, 184, 166, 0.08)', border: '1px solid rgba(45, 212, 191, 0.24)', fontSize: '0.84rem' }}>
              <FiLock style={{ verticalAlign: '-2px', marginRight: 6, color: '#2DD4BF' }} />
              Sign in with your Supabase Admin account to view and manage messages stored in <code>contact_messages</code>.
            </div>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Admin Email"
              required
              style={{
                padding: '11px 14px',
                borderRadius: 12,
                border: '1px solid var(--os-border)',
                background: 'var(--os-bg)',
                color: 'var(--os-text)',
              }}
            />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              required
              style={{
                padding: '11px 14px',
                borderRadius: 12,
                border: '1px solid var(--os-border)',
                background: 'var(--os-bg)',
                color: 'var(--os-text)',
              }}
            />
            <button type="submit" className="os-cta-btn" disabled={loading} style={{ alignSelf: 'flex-start' }}>
              <FiShield /> {loading ? 'Signing in...' : 'Sign In to Inbox'}
            </button>
          </form>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ fontSize: '0.78rem', color: 'var(--os-text-secondary)' }}>
              Signed in as <strong>{user?.email}</strong> • {messages.length} message(s)
            </div>

            {messages.length === 0 ? (
              <div style={{ padding: 28, textAlign: 'center', borderRadius: 14, border: '1px dashed var(--os-border)', color: 'var(--os-text-secondary)' }}>
                <FiMail style={{ fontSize: '1.6rem', marginBottom: 8, color: '#2DD4BF' }} />
                <div>No messages found in Supabase yet (or RLS requires admin role).</div>
              </div>
            ) : (
              messages.map((msg) => (
                <div key={msg.id} className="resume-exp-item" style={{ marginBottom: 0 }}>
                  <div className="exp-hdr" style={{ alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                    <span className="exp-role">
                      {msg.name} <span style={{ fontWeight: 500, opacity: 0.75 }}>({msg.email})</span>
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span className="exp-date">
                        {msg.created_at ? new Date(msg.created_at).toLocaleDateString() : 'Recent'}
                      </span>
                      <button
                        type="button"
                        className="os-icon-btn"
                        style={{ padding: '4px 8px', color: '#FB7185' }}
                        onClick={() => handleDelete(msg.id)}
                        title="Delete message"
                      >
                        <FiTrash2 />
                      </button>
                    </div>
                  </div>
                  {msg.subject && (
                    <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#2DD4BF', margin: '4px 0' }}>
                      {msg.subject}
                    </div>
                  )}
                  <p className="exp-desc" style={{ whiteSpace: 'pre-wrap' }}>{msg.message}</p>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  )
}
