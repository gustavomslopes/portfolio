import { useRef } from 'react'
import { gsap, useGSAP } from '../../lib/gsap'
import { useIsTouch } from '../../hooks/useMediaQuery'
import styles from './Button.module.css'

/**
 * Botão-link com efeito "magnético": no PC, ele é puxado na direção do
 * cursor e o texto se move um pouco mais que o fundo (sensação de profundidade).
 * No celular o efeito é desligado e fica só o feedback de toque (CSS :active).
 *
 * Props: href, children, icon, variant ('primary' | 'outline'),
 * external (abre em nova aba) e qualquer outro atributo de <a> (ex.: download).
 */
export default function Button({
  href,
  children,
  icon,
  variant = 'outline',
  external = false,
  className = '',
  ...rest
}) {
  const ref = useRef(null)
  const label = useRef(null)
  const isTouch = useIsTouch()

  useGSAP(
    () => {
      if (isTouch) return
      const el = ref.current

      // quickTo cria uma função otimizada para animar a mesma propriedade
      // várias vezes por segundo (ideal para seguir o mouse).
      const xTo = gsap.quickTo(el, 'x', { duration: 0.8, ease: 'elastic.out(1, 0.35)' })
      const yTo = gsap.quickTo(el, 'y', { duration: 0.8, ease: 'elastic.out(1, 0.35)' })
      const lxTo = gsap.quickTo(label.current, 'x', { duration: 0.8, ease: 'elastic.out(1, 0.35)' })
      const lyTo = gsap.quickTo(label.current, 'y', { duration: 0.8, ease: 'elastic.out(1, 0.35)' })

      const handleMove = (event) => {
        const rect = el.getBoundingClientRect()
        // distância do cursor até o centro do botão
        const dx = event.clientX - (rect.left + rect.width / 2)
        const dy = event.clientY - (rect.top + rect.height / 2)
        xTo(dx * 0.35)
        yTo(dy * 0.35)
        lxTo(dx * 0.15)
        lyTo(dy * 0.15)
      }
      const handleLeave = () => {
        xTo(0)
        yTo(0)
        lxTo(0)
        lyTo(0)
      }

      el.addEventListener('pointermove', handleMove)
      el.addEventListener('pointerleave', handleLeave)
      return () => {
        el.removeEventListener('pointermove', handleMove)
        el.removeEventListener('pointerleave', handleLeave)
      }
    },
    { dependencies: [isTouch] },
  )

  const externalProps = external ? { target: '_blank', rel: 'noopener noreferrer' } : {}

  return (
    <a
      ref={ref}
      href={href}
      className={`${styles.button} ${styles[variant]} ${className}`}
      data-cursor="hover"
      {...externalProps}
      {...rest}
    >
      <span ref={label} className={styles.label}>
        {icon && <span className={styles.icon}>{icon}</span>}
        {children}
      </span>
    </a>
  )
}
