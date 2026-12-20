import { useEffect, useState } from 'react'
import { motion, useSpring } from 'framer-motion'
import { useMousePosition } from '../../hooks/useMousePosition'
import styles from './CustomCursor.module.css'

/**
 * Cursor customizado (só é montado no PC, veja App.jsx).
 * - ponto: segue o mouse exatamente;
 * - anel: segue com atraso de mola e muda de forma conforme o elemento:
 *     data-cursor="hover" (ou qualquer link/botão) → anel cresce
 *     data-cursor="view"  → anel grande com o texto "Ver"
 */
export default function CustomCursor() {
  const { x, y } = useMousePosition()
  const ringX = useSpring(x, { stiffness: 350, damping: 28, mass: 0.6 })
  const ringY = useSpring(y, { stiffness: 350, damping: 28, mass: 0.6 })

  const [variant, setVariant] = useState('default')
  const [visible, setVisible] = useState(false)
  const [pressed, setPressed] = useState(false)

  useEffect(() => {
    // Esconde o cursor nativo enquanto este componente existir
    document.documentElement.classList.add('has-custom-cursor')

    // "Delegação de eventos": um único listener na página descobre sobre
    // qual elemento o mouse está, em vez de um listener por elemento.
    const handleOver = (event) => {
      const target = event.target.closest('[data-cursor], a, button')
      if (!target) return setVariant('default')
      setVariant(target.dataset.cursor === 'view' ? 'view' : 'hover')
    }
    const show = () => setVisible(true)
    const hide = () => setVisible(false)
    const down = () => setPressed(true)
    const up = () => setPressed(false)

    window.addEventListener('pointerover', handleOver)
    window.addEventListener('pointermove', show, { once: true })
    document.documentElement.addEventListener('pointerenter', show)
    document.documentElement.addEventListener('pointerleave', hide)
    window.addEventListener('pointerdown', down)
    window.addEventListener('pointerup', up)

    return () => {
      document.documentElement.classList.remove('has-custom-cursor')
      window.removeEventListener('pointerover', handleOver)
      window.removeEventListener('pointermove', show)
      document.documentElement.removeEventListener('pointerenter', show)
      document.documentElement.removeEventListener('pointerleave', hide)
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
    }
  }, [])

  const ringSize = { default: 36, hover: 64, view: 96 }[variant]

  return (
    <div className={styles.cursor} aria-hidden="true" style={{ opacity: visible ? 1 : 0 }}>
      <motion.div
        className={`${styles.ring} ${variant === 'view' ? styles.ringView : ''}`}
        style={{ x: ringX, y: ringY }}
        animate={{ width: ringSize, height: ringSize, scale: pressed ? 0.8 : 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      >
        <motion.span
          className={styles.label}
          animate={{ opacity: variant === 'view' ? 1 : 0, scale: variant === 'view' ? 1 : 0.5 }}
        >
          Ver
        </motion.span>
      </motion.div>
      <motion.div
        className={styles.dot}
        style={{ x, y }}
        animate={{ scale: variant === 'default' ? 1 : 0 }}
      />
    </div>
  )
}
