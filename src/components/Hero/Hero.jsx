import { lazy, Suspense, useRef } from 'react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { FiArrowDown, FiDownload } from 'react-icons/fi'
import { gsap, useGSAP, ScrollTrigger, SplitText } from '../../lib/gsap'
import { useIsTouch, useReducedMotion } from '../../hooks/useMediaQuery'
import { profile } from '../../data/profile'
import { useLanguage } from '../../i18n/useLanguage'
import Button from '../ui/Button'
import styles from './Hero.module.css'

// lazy(): o código 3D (three.js) só é baixado quando o Hero aparece,
// então o resto do site carrega rápido.
const ParticleSphere = lazy(() => import('../effects/ParticleSphere'))

// Caracteres usados no efeito de "embaralhar" o título
const SCRAMBLE_CHARS = '01<>/{}[]#$%&*+=_'

export default function Hero({ ready }) {
  const root = useRef(null)
  const content = useRef(null)
  const name = useRef(null)
  const role = useRef(null)
  const progress = useRef(0) // progresso do scroll no Hero (0 a 1), lido pela esfera
  const introPlayed = useRef(false) // a animação de entrada já rodou?
  const isTouch = useIsTouch()
  const reduced = useReducedMotion()
  const { t, tr } = useLanguage()
  const roleText = tr(profile.role)

  const [firstName, ...lastNames] = profile.name.split(' ')

  useGSAP(
    () => {
      if (!ready) return
      introPlayed.current = true

      // Animação de entrada ------------------------------------------------
      if (reduced) {
        role.current.textContent = roleText
        gsap.from([name.current, '[data-hero-fade]', '[data-hero-btn]'], {
          opacity: 0,
          duration: 0.8,
        })
      } else {
        // SplitText quebra o nome em letras (chars) dentro de linhas com
        // máscara (overflow hidden), para cada letra "subir" de dentro da linha.
        const split = SplitText.create(name.current, { type: 'lines,chars', mask: 'lines' })

        gsap
          .timeline({ delay: 0.15 })
          .from(split.chars, {
            yPercent: 115,
            rotate: 10,
            duration: 1.2,
            ease: 'expo.out',
            stagger: 0.04,
          })
          .to(
            role.current,
            {
              duration: 1.6,
              scrambleText: { text: roleText, chars: SCRAMBLE_CHARS, speed: 0.6 },
            },
            '-=0.8',
          )
          .from(
            '[data-hero-fade]',
            { y: 24, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.1 },
            '<',
          )
          .from(
            '[data-hero-btn]',
            { y: 40, opacity: 0, duration: 0.9, ease: 'back.out(1.6)', stagger: 0.08 },
            '<0.2',
          )
          .from('[data-hero-scroll]', { opacity: 0, y: -10, duration: 0.8 }, '-=0.4')

        // Parallax: ao rolar, o texto sobe mais devagar e desaparece
        gsap.to(content.current, {
          yPercent: -30,
          opacity: 0,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
        })
      }

      // Informa à esfera 3D o quanto já rolamos (ela se espalha)
      ScrollTrigger.create({
        trigger: root.current,
        start: 'top top',
        end: 'bottom top',
        onUpdate: (self) => {
          progress.current = self.progress
        },
      })
    },
    { scope: root, dependencies: [ready, reduced] },
  )

  // Troca de idioma depois da entrada: o cargo se "embaralha" até o novo texto.
  // (O span do cargo é preenchido pelo GSAP, não pelo React, por isso o efeito à parte.)
  useGSAP(
    () => {
      if (!introPlayed.current) return // na 1ª vez quem escreve o cargo é a entrada
      if (reduced) {
        role.current.textContent = roleText
        return
      }
      gsap.to(role.current, {
        duration: 1.1,
        overwrite: true, // cancela uma troca anterior que ainda esteja rodando
        scrambleText: { text: roleText, chars: SCRAMBLE_CHARS, speed: 0.6 },
      })
    },
    { scope: root, dependencies: [roleText] },
  )

  return (
    <section id="inicio" ref={root} className={styles.hero}>
      <div className={styles.canvas} aria-hidden="true">
        <Suspense fallback={null}>
          <ParticleSphere active={ready} reduced={reduced} isTouch={isTouch} progressRef={progress} />
        </Suspense>
      </div>
      <div className={styles.vignette} aria-hidden="true" />

      <div ref={content} className={`container ${styles.content}`}>
        <p data-hero-fade className={styles.eyebrow}>
          <span className={styles.dot} />
          {t.hero.available} · {tr(profile.location)}
        </p>

        <h1 ref={name} className={styles.name}>
          {firstName}
          <br />
          {lastNames.join(' ')}
        </h1>

        <div className={styles.meta}>
          <p className={styles.role}>
            <span className={styles.prompt}>&gt;</span>
            {/* o texto real fica para leitores de tela; o animado é decorativo */}
            <span ref={role} aria-hidden="true" />
            <span className="sr-only">{roleText}</span>
            <span className={styles.caret} aria-hidden="true" />
          </p>
          <p data-hero-fade className={styles.tagline}>
            {tr(profile.tagline)}
          </p>
          <p data-hero-fade className={styles.subtitle}>
            {tr(profile.subtitle)}
          </p>
        </div>

        <div className={styles.actions}>
          <div data-hero-btn>
            <Button href={profile.socials.linkedin} external icon={<FaLinkedinIn />}>
              LinkedIn
            </Button>
          </div>
          <div data-hero-btn>
            <Button href={profile.socials.github} external icon={<FaGithub />}>
              GitHub
            </Button>
          </div>
          <div data-hero-btn>
            <Button
              href={tr(profile.cvPath)}
              download={tr(profile.cvFileName)}
              variant="primary"
              icon={<FiDownload />}
            >
              {t.hero.downloadCv}
            </Button>
          </div>
        </div>
      </div>

      <a href="#sobre" data-hero-scroll className={styles.scroll} aria-label={t.hero.scrollLabel}>
        <span>{t.hero.scroll}</span>
        <FiArrowDown className={styles.scrollIcon} />
      </a>
    </section>
  )
}
