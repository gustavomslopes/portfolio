import { useEffect, useState } from 'react'
import { motion, useSpring } from 'framer-motion'
import { useMousePosition } from '../../hooks/useMousePosition'
import styles from './CustomCursor.module.css'

/**
 * Cursor customizado (só é montado no PC, veja App.jsx).
 * - ponto: segue o mouse exatamente;
 * - anel: segue com atraso de mola e cresce sobre elementos clicáveis
 *   (links, botões ou qualquer elemento com data-cursor="hover").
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
      setVariant(target ? 'hover' : 'default')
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

  const ringSize = variant === 'hover' ? 64 : 36

  return (
    <div className={styles.cursor} aria-hidden="true" style={{ opacity: visible ? 1 : 0 }}>
      <motion.div
        className={styles.ring}
        style={{ x: ringX, y: ringY }}
        animate={{ width: ringSize, height: ringSize, scale: pressed ? 0.8 : 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      />
      <motion.div
        className={styles.dot}
        style={{ x, y }}
        animate={{ scale: variant === 'default' ? 1 : 0 }}
      />
    </div>
  )
}
