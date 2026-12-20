import { useRef } from 'react'
import { gsap, useGSAP, SplitText } from '../../lib/gsap'
import { useReducedMotion } from '../../hooks/useMediaQuery'
import { profile } from '../../data/profile'
import Section from '../ui/Section'
import Counter from '../ui/Counter'
import styles from './About.module.css'

// Linha do tempo: experiência atual primeiro, depois a formação
const timeline = [
  ...profile.experience.map((item) => ({
    type: 'Experiência',
    title: item.role,
    place: item.company,
    period: item.period,
    details: item.tasks,
  })),
  {
    type: 'Formação',
    title: profile.education.course,
    place: profile.education.institution,
    period: profile.education.period,
    details: profile.education.highlights,
  },
]

export default function About() {
  const root = useRef(null)
  const text = useRef(null)
  const track = useRef(null)
  const fill = useRef(null)
  const reduced = useReducedMotion()

  useGSAP(
    () => {
      if (reduced) return

      // 1) Texto que "acende" palavra por palavra conforme o scroll.
      //    scrub: true liga o progresso da animação diretamente à rolagem
      //    (rolar para cima "apaga" de novo).
      const split = SplitText.create(text.current.querySelectorAll('p'), { type: 'words' })
      gsap.fromTo(
        split.words,
        { opacity: 0.12 },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.05,
          scrollTrigger: { trigger: text.current, start: 'top 80%', end: 'bottom 50%', scrub: true },
        },
      )

      // 2) Contadores sobem em cascata
      gsap.from('[data-stat]', {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'expo.out',
        stagger: 0.12,
        scrollTrigger: { trigger: '[data-stat]', start: 'top 88%' },
      })

      // 3) Linha do tempo: a barra se preenche com o scroll...
      gsap.fromTo(
        fill.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: { trigger: track.current, start: 'top 75%', end: 'bottom 60%', scrub: true },
        },
      )

      // ...e cada item entra deslizando quando chega na tela
      gsap.utils.toArray('[data-timeline-item]').forEach((item) => {
        gsap.from(item, {
          x: 50,
          opacity: 0,
          duration: 1.1,
          ease: 'expo.out',
          // ao terminar, remove o transform inline para o hover do CSS funcionar
          clearProps: 'transform',
          scrollTrigger: { trigger: item, start: 'top 85%' },
        })
      })
    },
    { scope: root, dependencies: [reduced] },
  )

  return (
    <Section id="sobre" index="01" title="Sobre mim">
      <div ref={root}>
        <div className={styles.grid}>
          <div ref={text} className={styles.text}>
            {profile.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <ul className={styles.stats}>
            {profile.stats.map((stat) => (
              <li key={stat.label} data-stat className={styles.stat}>
                <span className={styles.statValue}>
                  <Counter value={stat.value} suffix={stat.suffix} />
                </span>
                <span className={styles.statLabel}>{stat.label}</span>
              </li>
            ))}
          </ul>
        </div>

        <div ref={track} className={styles.timeline}>
          <span className={styles.track} aria-hidden="true">
            <span ref={fill} className={styles.fill} />
          </span>

          {timeline.map((item) => (
            <article key={item.title} data-timeline-item className={styles.item}>
              <span className={styles.marker} aria-hidden="true" />
              <div className={styles.itemHead}>
                <span className={styles.type}>{item.type}</span>
                <span className={styles.period}>{item.period}</span>
              </div>
              <h3 className={styles.itemTitle}>{item.title}</h3>
              <p className={styles.place}>{item.place}</p>
              <ul className={styles.details}>
                {item.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <p className={styles.languages}>
          <span>Idiomas</span> {profile.languages}
        </p>
      </div>
    </Section>
  )
}
