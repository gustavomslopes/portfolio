import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { FiArrowUpRight, FiCheck, FiCopy, FiMail } from 'react-icons/fi'
import { gsap, useGSAP } from '../../lib/gsap'
import { useIsTouch, useReducedMotion } from '../../hooks/useMediaQuery'
import { profile } from '../../data/profile'
import Section from '../ui/Section'
import Button from '../ui/Button'
import styles from './Contact.module.css'

const EASE = [0.22, 1, 0.36, 1]

const LINKS = [
  { label: 'E-mail', value: profile.email, href: `mailto:${profile.email}`, icon: FiMail },
  { label: 'LinkedIn', value: '/in/gustavomslopes', href: profile.socials.linkedin, icon: FaLinkedinIn },
  { label: 'GitHub', value: '@gustavomslopes', href: profile.socials.github, icon: FaGithub },
]

/** Horário atual em Presidente Prudente (fuso de São Paulo), atualizado a cada 30s. */
function useLocalTime() {
  const format = () =>
    new Intl.DateTimeFormat('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'America/Sao_Paulo',
    }).format(new Date())

  const [time, setTime] = useState(format)
  useEffect(() => {
    const id = setInterval(() => setTime(format()), 30_000)
    return () => clearInterval(id)
  }, [])
  return time
}

export default function Contact() {
  const root = useRef(null)
  const fill = useRef(null)
  const [copied, setCopied] = useState(false)
  const isTouch = useIsTouch()
  const reduced = useReducedMotion()
  const time = useLocalTime()

  useGSAP(
    () => {
      if (reduced) return

      // No celular (sem hover) o título se preenche conforme o scroll
      if (isTouch) {
        gsap.fromTo(
          fill.current,
          { clipPath: 'inset(0% 100% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            ease: 'none',
            scrollTrigger: { trigger: fill.current, start: 'top 85%', end: 'bottom 45%', scrub: true },
          },
        )
      }

      gsap.from('[data-contact-row]', {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'expo.out',
        stagger: 0.1,
        scrollTrigger: { trigger: '[data-contact-row]', start: 'top 90%' },
      })
    },
    { scope: root, dependencies: [isTouch, reduced] },
  )

  const copyEmail = async () => {
    try {
      // API do navegador para copiar texto para a área de transferência
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Se o navegador bloquear, abre o app de e-mail como alternativa
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <Section id="contato" index="04" title="Contato">
      <div ref={root}>
        <a
          href={`mailto:${profile.email}`}
          className={`${styles.cta} ${isTouch ? '' : styles.ctaHover}`}
          data-cursor="hover"
        >
          {/* Duas camadas com o mesmo texto: a de baixo só com contorno e a de
              cima preenchida, revelada por clip-path (um "recorte" animado) */}
          <span className={styles.ctaOutline} aria-hidden="true">
            Vamos conversar?
          </span>
          <span ref={fill} className={styles.ctaFill}>
            Vamos conversar?
          </span>
        </a>

        <div className={styles.grid}>
          <div className={styles.left}>
            <p className={styles.text}>
              Estou em busca de uma oportunidade de estágio. Se você tem uma vaga, um projeto ou
              só quer trocar uma ideia, me mande uma mensagem.
            </p>

            <div className={styles.actions}>
              <Button href={`mailto:${profile.email}`} variant="primary" icon={<FiMail />}>
                Enviar e-mail
              </Button>

              <button
                type="button"
                className={styles.copy}
                onClick={copyEmail}
                aria-live="polite"
                data-cursor="hover"
              >
                {/* AnimatePresence troca os textos com animação de entrada e saída */}
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={copied ? 'ok' : 'copy'}
                    className={styles.copyLabel}
                    initial={{ y: '100%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    exit={{ y: '-100%', opacity: 0 }}
                    transition={{ duration: 0.35, ease: EASE }}
                  >
                    {copied ? <FiCheck /> : <FiCopy />}
                    {copied ? 'Copiado!' : 'Copiar e-mail'}
                  </motion.span>
                </AnimatePresence>
              </button>
            </div>

            <p className={styles.time}>
              <span className={styles.timeDot} />
              {profile.location} · {time} (horário local)
            </p>
          </div>

          <ul className={styles.links}>
            {LINKS.map(({ label, value, href, icon: Icon }) => (
              <li key={label} data-contact-row>
                <a
                  href={href}
                  className={styles.link}
                  {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  data-cursor="hover"
                >
                  <span className={styles.linkIcon}>
                    <Icon aria-hidden="true" />
                  </span>
                  <span className={styles.linkText}>
                    <span className={styles.linkLabel}>{label}</span>
                    <span className={styles.linkValue}>{value}</span>
                  </span>
                  <FiArrowUpRight className={styles.linkArrow} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
