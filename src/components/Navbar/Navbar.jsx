import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useScrollDirection } from '../../hooks/useScrollDirection'
import { useActiveSection } from '../../hooks/useActiveSection'
import { getLenis } from '../../hooks/useLenis'
import { profile } from '../../data/profile'
import { useLanguage } from '../../i18n/useLanguage'
import LanguageToggle from './LanguageToggle'
import styles from './Navbar.module.css'

// ids das seções; o texto de cada link vem de t.nav.sections (ui.js)
const LINKS = ['sobre', 'projetos', 'competencias', 'contato'].map((id) => ({ id }))

const EASE = [0.22, 1, 0.36, 1]

/** Rola suavemente até a seção (pelo Lenis, se estiver ativo). */
function scrollToSection(id) {
  const target = document.getElementById(id)
  if (!target) return
  const lenis = getLenis()
  if (lenis) {
    lenis.start()
    lenis.scrollTo(target, { offset: id === 'inicio' ? 0 : -72 })
  } else {
    target.scrollIntoView({ behavior: 'smooth' })
  }
}

export default function Navbar({ visible }) {
  const [open, setOpen] = useState(false)
  const { t } = useLanguage()
  const { direction, atTop } = useScrollDirection()
  const active = useActiveSection(['inicio', ...LINKS.map((link) => link.id)])

  // Esconde ao rolar para baixo; mostra ao rolar para cima ou no topo
  const hidden = !visible || (direction === 'down' && !atTop && !open)

  // Menu aberto: trava a rolagem da página e permite fechar com Esc
  useEffect(() => {
    const html = document.documentElement
    html.classList.toggle('menu-open', open)
    if (open) getLenis()?.stop()
    else getLenis()?.start()

    const handleKey = (event) => event.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [open])

  const handleClick = (event, id) => {
    event.preventDefault()
    setOpen(false)
    scrollToSection(id)
  }

  return (
    <>
      {/* motion.header: um <header> que o framer-motion consegue animar */}
      <motion.header
        className={`${styles.header} ${atTop ? '' : styles.scrolled}`}
        initial={{ y: '-100%' }}
        animate={{ y: hidden ? '-100%' : '0%' }}
        transition={{ duration: 0.6, ease: EASE }}
      >
        <nav className={`container ${styles.nav}`} aria-label={t.nav.label}>
          <a
            href="#inicio"
            className={styles.logo}
            onClick={(event) => handleClick(event, 'inicio')}
            data-cursor="hover"
          >
            GL<span className={styles.logoDot}>.</span>
          </a>

          {/* Lado direito: links (só no PC), idioma e botão do menu (só no celular) */}
          <div className={styles.right}>
            <ul className={styles.links}>
              {LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className={`${styles.link} ${active === link.id ? styles.active : ''}`}
                    onClick={(event) => handleClick(event, link.id)}
                    data-cursor="hover"
                  >
                    {/* layoutId: o mesmo "id" em lugares diferentes faz o framer-motion
                        animar a pílula deslizando de um link para o outro */}
                    {active === link.id && (
                      <motion.span
                        layoutId="nav-pill"
                        className={styles.pill}
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className={styles.linkText}>{t.nav.sections[link.id]}</span>
                  </a>
                </li>
              ))}
            </ul>
  
            <LanguageToggle />
  
            <button
              type="button"
              className={styles.burger}
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
              onClick={() => setOpen((value) => !value)}
            >
              <span />
              <span />
            </button>
          </div>
        </nav>
      </motion.header>

      {/* AnimatePresence permite animar o menu também quando ele SAI da tela */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-mobile"
            className={styles.overlay}
            initial={{ clipPath: 'circle(0% at 100% 0%)' }}
            animate={{ clipPath: 'circle(150% at 100% 0%)' }}
            exit={{ clipPath: 'circle(0% at 100% 0%)' }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <ul className={`container ${styles.mobileLinks}`}>
              {LINKS.map((link, i) => (
                <li key={link.id} className={styles.mobileItem}>
                  <motion.a
                    href={`#${link.id}`}
                    onClick={(event) => handleClick(event, link.id)}
                    className={active === link.id ? styles.mobileActive : ''}
                    initial={{ y: '110%' }}
                    animate={{ y: '0%' }}
                    exit={{ y: '110%' }}
                    transition={{ duration: 0.7, ease: EASE, delay: 0.2 + i * 0.07 }}
                  >
                    <span className={styles.mobileIndex}>0{i + 1}</span>
                    {t.nav.sections[link.id]}
                  </motion.a>
                </li>
              ))}
            </ul>

            <motion.div
              className={`container ${styles.mobileFooter}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <div className={styles.mobileSocials}>
                <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
                <a href={profile.socials.github} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
