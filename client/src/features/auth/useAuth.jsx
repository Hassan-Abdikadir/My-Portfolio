import { useState, useEffect, createContext, useContext, useCallback } from 'react'
import { supabase, isSupabaseConfigured } from '../../lib/supabase'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(false)
  const [sessionChecked, setSessionChecked] = useState(!isSupabaseConfigured)

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return

    let mounted = true
    supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return
      setSession(data?.session || null)
      setUser(data?.session?.user || null)
      setSessionChecked(true)
    })

    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession)
      setUser(nextSession?.user || null)
    })

    return () => {
      mounted = false
      listener?.subscription?.unsubscribe()
    }
  }, [])

  const register = async ({ name, email, password, company, role }) => {
    if (!isSupabaseConfigured || !supabase) {
      return { success: false, message: 'Supabase Auth is not configured yet.' }
    }
    setLoading(true)
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { name, company, role } },
      })
      if (error) return { success: false, message: error.message }
      return { success: true, user: data.user, message: 'Account created! Check your email to confirm.' }
    } finally {
      setLoading(false)
    }
  }

  const login = async ({ email, password }) => {
    if (!isSupabaseConfigured || !supabase) {
      return { success: false, message: 'Supabase Auth is not configured yet.' }
    }
    setLoading(true)
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) return { success: false, message: error.message }
      return { success: true, user: data.user, message: 'Signed in successfully.' }
    } finally {
      setLoading(false)
    }
  }

  const logout = useCallback(async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut()
    }
    setUser(null)
    setSession(null)
  }, [])

  const refreshUser = async () => {
    if (!isSupabaseConfigured || !supabase) return
    const { data } = await supabase.auth.getUser()
    if (data?.user) setUser(data.user)
  }

  const updateProfile = async (updates) => {
    if (!isSupabaseConfigured || !supabase) return { success: false }
    const { data, error } = await supabase.auth.updateUser({ data: updates })
    if (error) return { success: false, message: error.message }
    setUser(data.user)
    return { success: true, user: data.user }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        token: session?.access_token || null,
        loading,
        sessionChecked,
        isLoggedIn: Boolean(user),
        isAdmin: user?.app_metadata?.role === 'admin',
        register,
        login,
        logout,
        refreshUser,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

// oxlint-disable-next-line react/only-export-components
export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
