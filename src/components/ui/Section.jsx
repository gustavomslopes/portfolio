import { useRef } from 'react'
import { gsap, useGSAP, SplitText } from '../../lib/gsap'
import { useReducedMotion } from '../../hooks/useMediaQuery'
import styles from './Section.module.css'

/**
 * Moldura padrão de cada seção: número (01, 02...), uma linha que se desenha
 * e o título, cujas palavras sobem de dentro de uma máscara ao entrar na tela.
 */
export default function Section({ id, index, title, children, className = '' }) {
  const root = useRef(null)
  const indexRef = useRef(null)
  const line = useRef(null)
  const heading = useRef(null)
  const reduced = useReducedMotion()

  useGSAP(
    () => {
      if (reduced) return
      const split = SplitText.create(heading.current, { type: 'words', mask: 'words' })

      // scrollTrigger: a animação só começa quando o título chega a 85% da tela
      gsap
        .timeline({ scrollTrigger: { trigger: root.current, start: 'top 80%' } })
        .from(indexRef.current, { opacity: 0, x: -20, duration: 0.8, ease: 'power3.out' })
        .from(line.current, { scaleX: 0, duration: 1.2, ease: 'expo.inOut' }, '<')
        .from(
          split.words,
          { yPercent: 110, duration: 1.1, ease: 'expo.out', stagger: 0.06 },
          '-=0.8',
        )
    },
    // title nas dependências: ao trocar o idioma a animação roda de novo com o
    // título novo; revertOnUpdate desfaz a anterior (inclusive o SplitText) antes
    { scope: root, dependencies: [reduced, title], revertOnUpdate: true },
  )

  return (
    <section id={id} ref={root} className={`${styles.section} ${className}`}>
      <div className="container">
        <header className={styles.header}>
          <div className={styles.meta}>
            <span ref={indexRef} className={styles.index}>
              {index}
            </span>
            <span ref={line} className={styles.line} />
          </div>
          {/* key={title}: o SplitText "quebra" o texto em vários elementos, e o React
              não consegue mais atualizá-lo; trocando a key ele cria um <h2> novo */}
          <h2 key={title} ref={heading} className={styles.title}>
            {title}
          </h2>
        </header>
        {children}
      </div>
    </section>
  )
}
