import { useEffect, useRef, useState } from 'react'
import { FiArrowUpRight } from 'react-icons/fi'
import { gsap, useGSAP } from '../../lib/gsap'
import { useIsTouch, useReducedMotion } from '../../hooks/useMediaQuery'
import { allSkills, skillGroups, softSkills } from '../../data/skills'
import { getTechIcon } from '../../data/techIcons'
import { certificates } from '../../data/certificates'
import { useLanguage } from '../../i18n/useLanguage'
import Section from '../ui/Section'
import IconSphere from '../effects/IconSphere'
import styles from './Skills.module.css'

export default function Skills() {
  const root = useRef(null)
  const reduced = useReducedMotion()
  const isTouch = useIsTouch()
  const { t, tr } = useLanguage()
  // Nome exibido de uma tecnologia (a maioria é igual nos dois idiomas)
  const term = (name) => t.terms[name] ?? name

  // Celular (sem hover): o bloco "acende" quando passa pelo centro da tela.
  // O rootMargin reduz a área observada a uma faixa de 30% no meio da tela.
  useEffect(() => {
    if (!isTouch) return
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => entry.target.classList.toggle(styles.lit, entry.isIntersecting)),
      { rootMargin: '-35% 0px -35% 0px' },
    )
    root.current.querySelectorAll('[data-chip]').forEach((tile) => observer.observe(tile))
    return () => observer.disconnect()
  }, [isTouch])

  // Nome do ícone que está mais à frente na esfera
  const [focus, setFocus] = useState(allSkills[0])

  useGSAP(
    () => {
      if (reduced) return

      // Cada grupo: o título sobe e os blocos de ícones "viram" em cascata,
      // como cartas (rotationX de -90° até 0°, com perspectiva 3D)
      gsap.utils.toArray('[data-group]').forEach((group) => {
        gsap
          .timeline({ scrollTrigger: { trigger: group, start: 'top 85%' } })
          .from(group.querySelector('h3'), { y: 30, opacity: 0, duration: 0.8, ease: 'expo.out' })
          .from(
            group.querySelectorAll('[data-chip]'),
            {
              rotationX: -90,
              y: 30,
              opacity: 0,
              transformPerspective: 600,
              transformOrigin: '50% 100%',
              duration: 0.8,
              ease: 'back.out(1.6)',
              stagger: { each: 0.05, from: 'start' },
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
    <Section id="competencias" index="03" title={t.skills.title}>
      <div ref={root}>
        <div className={styles.stack}>
          <div className={styles.stackText}>
            <p className={styles.stackLabel}>{t.skills.stackLabel}</p>
            <p className={styles.stackLead}>{t.skills.stackLead}</p>
            <p className={styles.stackFocus}>
              <span className={styles.stackFocusLabel}>{t.skills.focus}</span>
              {/* key muda a cada troca → o React recria o span e a animação CSS roda de novo */}
              <span key={focus} className={styles.stackFocusName}>
                {term(focus)}
              </span>
            </p>
            <p className={styles.stackHint}>{isTouch ? t.skills.hintTouch : t.skills.hintMouse}</p>
          </div>

          <IconSphere items={allSkills} onFocusChange={setFocus} />
        </div>

        <div className={styles.groups}>
          {skillGroups.map((group) => (
            <article key={group.title.pt} data-group className={styles.group}>
              <h3 className={styles.groupTitle}>{tr(group.title)}</h3>
              <ul className={styles.tiles}>
                {group.items.map((item) => {
                  const { icon: Icon, color } = getTechIcon(item)
                  return (
                    // --brand: variável CSS com a cor da marca deste bloco
                    <li key={item} data-chip className={styles.tile} style={{ '--brand': color }}>
                      <span className={styles.tileIcon}>
                        <Icon aria-hidden="true" />
                      </span>
                      <span className={styles.tileName}>{term(item)}</span>
                    </li>
                  )
                })}
              </ul>
            </article>
          ))}
        </div>

        <p className={styles.soft}>
          <span>{t.skills.soft}</span>
          {tr(softSkills).join(' · ')}
        </p>

        <div className={styles.certs}>
          <header className={styles.certsHead}>
            <h3 className={styles.certsTitle}>{t.skills.certs}</h3>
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
                    {tr(cert.name)}
                    {cert.url && <FiArrowUpRight className={styles.certArrow} aria-hidden="true" />}
                  </span>
                  <span data-cert-cell className={styles.certIssuer}>
                    {cert.issuer}
                  </span>
                  <span data-cert-cell className={styles.certHours}>
                    {tr(cert.hours)}
                  </span>
                </>
              )

              return (
                <li key={cert.id} data-cert className={styles.cert}>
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
