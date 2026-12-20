import { FiArrowUp } from 'react-icons/fi'
import { getLenis } from '../../hooks/useLenis'
import { profile } from '../../data/profile'
import styles from './Footer.module.css'

// Calculado uma vez, ao carregar o arquivo (fora da renderização)
const YEAR = new Date().getFullYear()

export default function Footer() {
  const backToTop = () => {
    const lenis = getLenis()
    if (lenis) lenis.scrollTo(0, { duration: 2 })
    else window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p className={styles.name}>{profile.name}</p>

        <div className={styles.bottom}>
          <p>
            © {YEAR} {profile.name}. Feito com React, GSAP e Three.js.
          </p>
          <button type="button" className={styles.top} onClick={backToTop} data-cursor="hover">
            Voltar ao topo
            <span className={styles.topIcon}>
              <FiArrowUp aria-hidden="true" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  )
}
