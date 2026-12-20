import { useRef } from 'react'
import { FiArrowUpRight } from 'react-icons/fi'
import { gsap, useGSAP } from '../../lib/gsap'
import { useReducedMotion } from '../../hooks/useMediaQuery'
import { allSkills, skillGroups, softSkills } from '../../data/skills'
import { certificates } from '../../data/certificates'
import Section from '../ui/Section'
import Marquee from '../effects/Marquee'
import styles from './Skills.module.css'

export default function Skills() {
  const root = useRef(null)
  const reduced = useReducedMotion()

  // Metade das tecnologias em cada faixa
  const half = Math.ceil(allSkills.length / 2)

  useGSAP(
    () => {
      if (reduced) return

      // Cada grupo: o card sobe e depois os chips entram em cascata
      gsap.utils.toArray('[data-group]').forEach((group) => {
        gsap
          .timeline({ scrollTrigger: { trigger: group, start: 'top 85%' } })
          .from(group, { y: 50, opacity: 0, duration: 0.9, ease: 'expo.out' })
          .from(
            group.querySelectorAll('[data-chip]'),
            {
              y: 16,
              opacity: 0,
              scale: 0.8,
              duration: 0.5,
              ease: 'back.out(2)',
              stagger: 0.04,
              clearProps: 'transform', // libera o transform para o hover do CSS
            },
            '-=0.5',
          )
      })

      // Certificados: as linhas divisórias se desenham e o conteúdo sobe
      gsap.utils.toArray('[data-cert]').forEach((row, i) => {
        gsap
          .timeline({ scrollTrigger: { trigger: row, start: 'top 92%' } })
          .from(row.querySelector('[data-cert-line]'), {
            scaleX: 0,
            duration: 1.2,
            ease: 'expo.inOut',
            delay: i * 0.05,
          })
          .from(
            row.querySelectorAll('[data-cert-cell]'),
            {
              yPercent: 100,
              opacity: 0,
              duration: 0.8,
              ease: 'expo.out',
              stagger: 0.06,
              clearProps: 'transform',
            },
            '-=0.7',
          )
      })
    },
    { scope: root, dependencies: [reduced] },
  )

  return (
    <Section id="competencias" index="03" title="Competências">
      <div ref={root}>
        <div className={styles.marquees}>
          <Marquee items={allSkills.slice(0, half)} />
          <Marquee items={allSkills.slice(half)} reverse outlined duration={45} />
        </div>

        <div className={styles.groups}>
          {skillGroups.map((group) => (
            <article key={group.title} data-group className={styles.group}>
              <h3 className={styles.groupTitle}>{group.title}</h3>
              <ul className={styles.chips}>
                {group.items.map((item) => (
                  <li key={item} data-chip className={styles.chip}>
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <p className={styles.soft}>
          <span>Pessoais</span>
          {softSkills.join(' · ')}
        </p>

        <div className={styles.certs}>
          <header className={styles.certsHead}>
            <h3 className={styles.certsTitle}>Cursos e certificados</h3>
            <span className={styles.certsCount}>
              {String(certificates.length).padStart(2, '0')}
            </span>
          </header>

          <ul>
            {certificates.map((cert) => {
              const content = (
                <>
                  <span data-cert-cell className={styles.certYear}>
                    {cert.year}
                  </span>
                  <span data-cert-cell className={styles.certName}>
                    {cert.name}
                    {cert.url && <FiArrowUpRight className={styles.certArrow} aria-hidden="true" />}
                  </span>
                  <span data-cert-cell className={styles.certIssuer}>
                    {cert.issuer}
                  </span>
                  <span data-cert-cell className={styles.certHours}>
                    {cert.hours}
                  </span>
                </>
              )

              return (
                <li key={cert.name} data-cert className={styles.cert}>
                  <span data-cert-line className={styles.certLine} aria-hidden="true" />
                  {/* com link de verificação, a linha inteira vira um link */}
                  {cert.url ? (
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.certRow}
                      data-cursor="hover"
                    >
                      {content}
                    </a>
                  ) : (
                    <div className={styles.certRow}>{content}</div>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </Section>
  )
}
