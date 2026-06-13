import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'
import { translations, type Lang, type Translations } from '@/i18n/translations'

interface LanguageContextType {
  lang: Lang
  t: Translations
  setLang: (lang: Lang) => void
  toggleLang: () => void
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en')

  const setLang = useCallback((newLang: Lang) => {
    setLangState(newLang)
    document.documentElement.lang = newLang
    document.documentElement.dir = newLang === 'bn' ? 'auto' : 'ltr'
  }, [])

  const toggleLang = useCallback(() => {
    setLang(lang === 'en' ? 'bn' : 'en')
  }, [lang, setLang])

  const t = translations[lang]

  return (
    <LanguageContext.Provider value={{ lang, t, setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider')
  }
  return context
}
