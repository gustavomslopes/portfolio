import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/global.css'
import App from './App.jsx'
import LanguageProvider from './i18n/LanguageProvider'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* Tudo dentro do Provider consegue ler o idioma com useLanguage() */}
    <LanguageProvider>
      <App />
    </LanguageProvider>
  </StrictMode>,
)
