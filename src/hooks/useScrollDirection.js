import { useEffect, useState } from 'react'

/**
 * Diz se a página está sendo rolada para 'up' ou 'down'.
 * `threshold` ignora movimentos pequenos para a navbar não "tremer".
 * Também informa se estamos no topo da página (`atTop`).
 */
export function useScrollDirection(threshold = 8) {
  const [direction, setDirection] = useState('up')
  const [atTop, setAtTop] = useState(true)

  useEffect(() => {
    let lastY = window.scrollY

    const handleScroll = () => {
      const y = window.scrollY
      setAtTop(y < 40)
      if (Math.abs(y - lastY) < threshold) return
      setDirection(y > lastY ? 'down' : 'up')
      lastY = y
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [threshold])

  return { direction, atTop }
}
