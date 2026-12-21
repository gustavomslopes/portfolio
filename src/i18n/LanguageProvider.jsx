import { useCallback, useEffect, useMemo, useState } from 'react'
import { LanguageContext } from './LanguageContext'
import { ui } from './ui'

const STORAGE_KEY = 'lang'

/** Idioma inicial: o que a pessoa escolheu antes ou, na 1ª visita, o do navegador. */
function getInitialLang() {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved === 'pt' || saved === 'en') return saved
  return navigator.language?.toLowerCase().startsWith('pt') ? 'pt' : 'en'
}

/**
 * Guarda o idioma do site e o entrega a todos os componentes via Context.
 * - t: textos fixos da interface no idioma atual (ui.js);
 * - tr(valor): escolhe a versão certa de um dado bilíngue { pt, en }.
 *   Se o valor não for bilíngue (ex.: nome de tecnologia), devolve como está.
 */
export default function LanguageProvider({ children }) {
  // Passar uma função ao useState faz ela rodar só na primeira renderização
  const [lang, setLang] = useState(getInitialLang)

  const toggleLang = useCallback(() => setLang((current) => (current === 'pt' ? 'en' : 'pt')), [])

  // Sincroniza o que fica fora do React: memória do navegador, <html lang> e o título da aba
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, lang)
    document.documentElement.lang = ui[lang].htmlLang
    document.title = ui[lang].pageTitle
    document.querySelector('meta[name="description"]')?.setAttribute('content', ui[lang].pageDescription)
  }, [lang])

  // useMemo: o objeto só é recriado quando o idioma muda, evitando
  // re-renderizar à toa todos os componentes que usam o Context
  const value = useMemo(() => {
    const tr = (field) =>
      field && typeof field === 'object' && !Array.isArray(field) && 'pt' in field ? field[lang] : field
    return { lang, toggleLang, t: ui[lang], tr }
  }, [lang, toggleLang])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
