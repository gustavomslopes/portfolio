import { useEffect, useRef } from 'react'
import { FiArrowUp } from 'react-icons/fi'
import { getLenis } from '../../hooks/useLenis'
import { profile } from '../../data/profile'
import { useLanguage } from '../../i18n/useLanguage'
import styles from './Footer.module.css'

// Calculado uma vez, ao carregar o arquivo (fora da renderização)
const YEAR = new Date().getFullYear()

/**
 * Ajusta o tamanho da fonte para o texto ocupar exatamente a largura do
 * container, sem cortar. Mede o texto num tamanho de referência (100px) e
 * calcula a proporção. Refaz a conta ao redimensionar e quando a fonte carrega.
 */
function useFitText() {
  const container = useRef(null)
  const text = useRef(null)

  useEffect(() => {
    const fit = () => {
      const el = text.current
      el.style.fontSize = '100px'
      const ratio = container.current.clientWidth / el.scrollWidth
      el.style.fontSize = `${Math.floor(100 * ratio * 0.98)}px` // 2% de folga
    }

    fit()
    document.fonts?.ready.then(fit)
    // ResizeObserver avisa quando o tamanho do container muda
    const observer = new ResizeObserver(fit)
    observer.observe(container.current)
    return () => observer.disconnect()
  }, [])

  return { container, text }
}

export default function Footer() {
  const { container, text } = useFitText()
  const { t } = useLanguage()

  const backToTop = () => {
    const lenis = getLenis()
    if (lenis) lenis.scrollTo(0, { duration: 2 })
    else window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div ref={container} className={styles.nameWrap}>
          <p ref={text} className={styles.name}>
            {profile.name}
          </p>
        </div>

        <div className={styles.bottom}>
          <p>
            © {YEAR} {profile.name}. {t.footer.madeWith}
          </p>
          <button type="button" className={styles.top} onClick={backToTop} data-cursor="hover">
            {t.footer.backToTop}
            <span className={styles.topIcon}>
              <FiArrowUp aria-hidden="true" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  )
}
