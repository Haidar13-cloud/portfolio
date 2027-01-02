import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

export type Lang = 'id' | 'en'
export type Theme = 'dark' | 'light'

interface PreferencesContextValue {
  lang: Lang
  setLang: (lang: Lang) => void
  toggleLang: () => void
  theme: Theme
  setTheme: (theme: Theme) => void
  toggleTheme: () => void
}

const PreferencesContext = createContext<PreferencesContextValue | null>(null)

function readInitialLang(): Lang {
  if (typeof window === 'undefined') return 'id'
  return window.localStorage.getItem('portfolio-lang') === 'en' ? 'en' : 'id'
}

function readInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'dark'
  return window.localStorage.getItem('portfolio-theme') === 'light' ? 'light' : 'dark'
}

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(readInitialLang)
  const [theme, setTheme] = useState<Theme>(readInitialTheme)

  useEffect(() => {
    document.documentElement.lang = lang
    window.localStorage.setItem('portfolio-lang', lang)
  }, [lang])

  useEffect(() => {
    const isDark = theme === 'dark'
    document.documentElement.classList.toggle('dark', isDark)
    window.localStorage.setItem('portfolio-theme', theme)
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', isDark ? '#0a0a0a' : '#f4f5f7')
  }, [theme])

  const toggleLang = () => setLang(prev => (prev === 'id' ? 'en' : 'id'))
  const toggleTheme = () => setTheme(prev => (prev === 'dark' ? 'light' : 'dark'))

  return (
    <PreferencesContext.Provider value={{ lang, setLang, toggleLang, theme, setTheme, toggleTheme }}>
      {children}
    </PreferencesContext.Provider>
  )
}

export function usePreferences() {
  const ctx = useContext(PreferencesContext)
  if (!ctx) throw new Error('usePreferences must be used within PreferencesProvider')
  return ctx
}
