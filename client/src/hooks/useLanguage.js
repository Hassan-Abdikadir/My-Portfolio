import { useState, createContext } from 'react'
import { translations } from '../constants/translations'

export const LanguageContext = createContext(null)

export function useLanguage() {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem('hassan_portfolio_lang') || 'en'
    } catch {
      return 'en'
    }
  })

  const switchLang = (newLang) => {
    setLang(newLang)
    try {
      localStorage.setItem('hassan_portfolio_lang', newLang)
    } catch { /* ignore storage errors */ }
  }

  const t = translations[lang] || translations['en']

  return { lang, switchLang, t }
}
