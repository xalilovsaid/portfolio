import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { LANGUAGES, DEFAULT_LANG, getContent } from '../data/content.js'

const STORAGE_KEY = 'portfolio-lang'
const SUPPORTED = LANGUAGES.map((l) => l.code)

function detectInitialLang() {
  if (typeof window === 'undefined') return DEFAULT_LANG
  const saved = window.localStorage.getItem(STORAGE_KEY)
  if (saved && SUPPORTED.includes(saved)) return saved
  const browser = (window.navigator.language || '').slice(0, 2).toLowerCase()
  return SUPPORTED.includes(browser) ? browser : DEFAULT_LANG
}

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(detectInitialLang)

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, lang)
    document.documentElement.lang = lang
  }, [lang])

  const value = useMemo(
    () => ({ lang, setLang, languages: LANGUAGES, content: getContent(lang) }),
    [lang]
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLang() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLang() LanguageProvider ichida ishlatilishi kerak')
  return ctx
}
