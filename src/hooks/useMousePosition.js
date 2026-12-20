import { useEffect } from 'react'
import { useMotionValue } from 'framer-motion'

/**
 * Posição do ponteiro (mouse ou dedo) na tela.
 *
 * Retorna "motion values" do framer-motion em vez de useState: eles mudam
 * sem re-renderizar o componente a cada movimento, o que deixa efeitos que
 * seguem o mouse muito mais leves (60fps).
 */
export function useMousePosition() {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)

  useEffect(() => {
    const handleMove = (event) => {
      x.set(event.clientX)
      y.set(event.clientY)
    }
    // pointermove cobre mouse, caneta e toque num evento só
    window.addEventListener('pointermove', handleMove, { passive: true })
    return () => window.removeEventListener('pointermove', handleMove)
  }, [x, y])

  return { x, y }
}
