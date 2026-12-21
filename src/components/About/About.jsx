import { useRef } from 'react'
import { gsap, useGSAP, SplitText } from '../../lib/gsap'
import { useReducedMotion } from '../../hooks/useMediaQuery'
import { profile } from '../../data/profile'
import { useLanguage } from '../../i18n/useLanguage'
import Section from '../ui/Section'
import Counter from '../ui/Counter'
import styles from './About.module.css'

// Linha do tempo: experiência atual primeiro, depois a formação.
// Os textos ainda estão em { pt, en }; o componente escolhe o idioma com tr().
const timeline = [
  ...profile.experience.map((item) => ({
    type: 'experience',
    title: item.role,
    place: item.company,
    period: item.period,
    details: item.tasks,
  })),
  {
    type: 'education',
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
  const { lang, t, tr } = useLanguage()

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
    // lang: ao trocar o idioma, desfaz e refaz as animações com os textos novos
    { scope: root, dependencies: [reduced, lang], revertOnUpdate: true },
  )

  return (
    <Section id="sobre" index="01" title={t.about.title}>
      <div ref={root}>
        <div className={styles.grid}>
          {/* key={lang}: recria os parágrafos (quebrados pelo SplitText) a cada idioma */}
          <div key={lang} ref={text} className={styles.text}>
            {tr(profile.about).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <ul className={styles.stats}>
            {profile.stats.map((stat) => (
              <li key={stat.label.pt} data-stat className={styles.stat}>
                <span className={styles.statValue}>
                  <Counter value={stat.value} suffix={tr(stat.suffix)} />
                </span>
                <span className={styles.statLabel}>{tr(stat.label)}</span>
              </li>
            ))}
          </ul>
        </div>

        <div ref={track} className={styles.timeline}>
          <span className={styles.track} aria-hidden="true">
            <span ref={fill} className={styles.fill} />
          </span>

          {timeline.map((item) => (
            <article key={item.title.pt} data-timeline-item className={styles.item}>
              <span className={styles.marker} aria-hidden="true" />
              <div className={styles.itemHead}>
                <span className={styles.type}>{t.about[item.type]}</span>
                <span className={styles.period}>{tr(item.period)}</span>
              </div>
              <h3 className={styles.itemTitle}>{tr(item.title)}</h3>
              <p className={styles.place}>{tr(item.place)}</p>
              <ul className={styles.details}>
                {tr(item.details).map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <p className={styles.languages}>
          <span>{t.about.languages}</span> {tr(profile.languages)}
        </p>
      </div>
    </Section>
  )
}
