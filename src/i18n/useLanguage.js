import { useContext } from 'react'
import { LanguageContext } from './LanguageContext'

/** Lê o idioma atual: { lang, toggleLang, t, tr } (ver LanguageProvider). */
export function useLanguage() {
  return useContext(LanguageContext)
}
