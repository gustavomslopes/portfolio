import { motion } from 'framer-motion'
import { useLanguage } from '../../i18n/useLanguage'
import styles from './LanguageToggle.module.css'

const OPTIONS = [
  { code: 'pt', label: 'PT' },
  { code: 'en', label: 'EN' },
]

/**
 * Botão PT | EN: um clique alterna o idioma do site inteiro.
 * A pílula clara desliza para o idioma ativo (layoutId, como na navegação).
 */
export default function LanguageToggle() {
  const { lang, toggleLang, t } = useLanguage()

  return (
    <button
      type="button"
      className={styles.toggle}
      onClick={toggleLang}
      aria-label={t.nav.switchLang}
      data-cursor="hover"
    >
      {OPTIONS.map((option) => (
        <span
          key={option.code}
          className={`${styles.option} ${lang === option.code ? styles.active : ''}`}
          aria-hidden="true"
        >
          {lang === option.code && (
            <motion.span
              layoutId="lang-pill"
              className={styles.pill}
              transition={{ type: 'spring', stiffness: 420, damping: 30 }}
            />
          )}
          <span className={styles.label}>{option.label}</span>
        </span>
      ))}
    </button>
  )
}
