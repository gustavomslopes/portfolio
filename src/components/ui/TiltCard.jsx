import { useRef } from 'react'
import { motion, useSpring } from 'framer-motion'
import { useIsTouch, useReducedMotion } from '../../hooks/useMediaQuery'
import styles from './TiltCard.module.css'

const MAX_TILT = 10 // graus

/**
 * Card que inclina em 3D na direção do mouse, com um brilho (spotlight) que
 * segue o cursor por dentro e pela borda.
 * No celular (toque) ou com "reduzir movimento", a inclinação fica desligada.
 */
export default function TiltCard({ children, className = '', ...rest }) {
  const ref = useRef(null)
  const isTouch = useIsTouch()
  const reduced = useReducedMotion()
  const enabled = !isTouch && !reduced

  // useSpring: o valor "persegue" o alvo como uma mola, com inércia natural
  const rotateX = useSpring(0, { stiffness: 180, damping: 18 })
  const rotateY = useSpring(0, { stiffness: 180, damping: 18 })

  const handleMove = (event) => {
    if (!enabled) return
    const rect = ref.current.getBoundingClientRect()
    // posição do mouse dentro do card, de 0 a 1
    const px = (event.clientX - rect.left) / rect.width
    const py = (event.clientY - rect.top) / rect.height
    rotateY.set((px - 0.5) * MAX_TILT * 2)
    rotateX.set((0.5 - py) * MAX_TILT * 2)
    // variáveis CSS usadas pelo gradiente do brilho
    ref.current.style.setProperty('--x', `${px * 100}%`)
    ref.current.style.setProperty('--y', `${py * 100}%`)
  }

  const handleLeave = () => {
    rotateX.set(0)
    rotateY.set(0)
  }

  return (
    <motion.div
      ref={ref}
      className={`${styles.tilt} ${className}`}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      {...rest}
    >
      <span className={styles.spotlight} aria-hidden="true" />
      {children}
    </motion.div>
  )
}
