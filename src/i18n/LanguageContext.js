import { createContext } from 'react'

// "Caixa" compartilhada com o idioma atual. O valor real é colocado pelo
// LanguageProvider (em volta do App); os componentes leem com useLanguage().
export const LanguageContext = createContext(null)
