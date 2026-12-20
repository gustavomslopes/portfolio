import { useRef } from 'react'
import { gsap, useGSAP, ScrollTrigger } from '../../lib/gsap'
import { useReducedMotion } from '../../hooks/useMediaQuery'
import styles from './Marquee.module.css'

/**
 * Faixa infinita de texto.
 * - O conteúdo é repetido 2x; ao andar 50% da largura, o loop recomeça sem
 *   emenda aparente (a 2ª metade é idêntica à 1ª).
 * - Rolar a página rápido acelera a faixa e a inclina (skew).
 * - Passar o mouse por cima desacelera.
 */
export default function Marquee({ items, reverse = false, outlined = false, duration = 40 }) {
  const root = useRef(null)
  const track = useRef(null)
  const reduced = useReducedMotion()

  useGSAP(
    () => {
      if (reduced) return

      const loop = gsap.fromTo(
        track.current,
        { xPercent: reverse ? -50 : 0 },
        { xPercent: reverse ? 0 : -50, duration, ease: 'none', repeat: -1 },
      )

      const skewTo = gsap.quickTo(root.current, 'skewX', { duration: 0.6, ease: 'power3' })
      let hovering = false
      let settle

      // Velocidade do scroll → mais rápido e inclinado
      ScrollTrigger.create({
        trigger: root.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          const velocity = self.getVelocity() // pixels por segundo
          const boost = 1 + Math.min(Math.abs(velocity) / 400, 5)
          gsap.to(loop, { timeScale: hovering ? 0.25 : boost, duration: 0.3, overwrite: true })
          skewTo(gsap.utils.clamp(-10, 10, velocity / -250))

          // quando o scroll para, volta ao normal
          clearTimeout(settle)
          settle = setTimeout(() => {
            skewTo(0)
            gsap.to(loop, { timeScale: hovering ? 0.25 : 1, duration: 1, overwrite: true })
          }, 120)
        },
      })

      const slow = () => {
        hovering = true
        gsap.to(loop, { timeScale: 0.25, duration: 0.6, overwrite: true })
      }
      const resume = () => {
        hovering = false
        gsap.to(loop, { timeScale: 1, duration: 0.6, overwrite: true })
      }
      const el = root.current
      el.addEventListener('pointerenter', slow)
      el.addEventListener('pointerleave', resume)

      return () => {
        clearTimeout(settle)
        el.removeEventListener('pointerenter', slow)
        el.removeEventListener('pointerleave', resume)
      }
    },
    { scope: root, dependencies: [reduced, reverse, duration] },
  )

  return (
    // aria-hidden: é decorativo; as mesmas tecnologias estão listadas logo abaixo
    <div ref={root} className={`${styles.marquee} ${outlined ? styles.outlined : ''}`} aria-hidden="true">
      <div ref={track} className={styles.track}>
        {[...items, ...items].map((item, i) => (
          <span key={`${item}-${i}`} className={styles.item}>
            {item}
            <span className={styles.separator}>✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
