import { motion, useScroll, useSpring } from 'framer-motion'

/** Barra no topo da tela que cresce conforme a página é rolada. */
export default function ScrollProgress() {
  // scrollYProgress vai de 0 (topo) a 1 (fim da página)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })

  return (
    <motion.div
      aria-hidden="true"
      style={{
        scaleX,
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: 2,
        zIndex: 101,
        background: 'var(--accent)',
        transformOrigin: 'left',
      }}
    />
  )
}
