import { useRef } from 'react'
import { gsap, useGSAP } from '../../lib/gsap'
import { useReducedMotion } from '../../hooks/useMediaQuery'
import { profile } from '../../data/profile'
import { useLanguage } from '../../i18n/useLanguage'
import styles from './Loader.module.css'

/**
 * Tela de entrada: contador 0 → 100 e uma "cortina" que sobe revelando o site.
 * - onReveal: chamado quando a cortina começa a subir (o Hero inicia a animação);
 * - onComplete: chamado no fim, para o App remover o Loader da página.
 */
export default function Loader({ onReveal, onComplete }) {
  const root = useRef(null)
  const count = useRef(null)
  const bar = useRef(null)
  const reduced = useReducedMotion()
  const { t } = useLanguage()

  // useGSAP funciona como um useEffect, mas desfaz as animações sozinho
  // quando o componente sai da tela. `scope` limita os seletores a este componente.
  useGSAP(
    () => {
      const counter = { value: 0 }
      const tl = gsap.timeline()

      tl.to(counter, {
        value: 100,
        duration: reduced ? 0.6 : 2.4,
        ease: 'power3.inOut',
        // Atualizamos o texto direto no DOM: mais leve que useState a cada quadro
        onUpdate: () => {
          count.current.textContent = String(Math.round(counter.value)).padStart(3, '0')
        },
      })
        .to(bar.current, { scaleX: 1, duration: reduced ? 0.6 : 2.4, ease: 'power3.inOut' }, 0)
        .from('[data-loader-word]', { yPercent: 110, duration: 0.9, ease: 'expo.out', stagger: 0.08 }, 0.1)
        .to('[data-loader-content]', { yPercent: -40, opacity: 0, duration: 0.5, ease: 'power2.in' })
        .call(onReveal)
        .to(root.current, {
          clipPath: 'inset(0% 0% 100% 0%)',
          duration: reduced ? 0.3 : 1.1,
          ease: 'expo.inOut',
        })
        .call(onComplete)
    },
    { scope: root },
  )

  return (
    <div ref={root} className={styles.loader} role="status" aria-label={t.loading}>
      <div data-loader-content className={styles.content}>
        <p className={styles.words}>
          {[t.loaderWord, '—', profile.name].map((word) => (
            <span key={word} className={styles.mask}>
              <span data-loader-word className={styles.word}>
                {word}
              </span>
            </span>
          ))}
        </p>
        <span ref={count} className={styles.count}>
          000
        </span>
      </div>
      <span ref={bar} className={styles.bar} />
    </div>
  )
}
