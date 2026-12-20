import { useEffect } from 'react'
import Lenis from 'lenis'
import { ScrollTrigger } from '../lib/gsap'

// Guardamos a instância aqui para outros componentes (ex.: o Loader)
// poderem pausar ou retomar a rolagem com getLenis()?.stop() / start().
let lenisInstance = null
export const getLenis = () => lenisInstance

/**
 * Liga a rolagem suave com inércia (Lenis) na página inteira.
 * - autoRaf: o próprio Lenis roda o loop de animação (requestAnimationFrame);
 * - anchors: cliques em links "#secao" também rolam suavemente, descontando
 *   a altura da navbar (offset negativo).
 * `enabled` permite desligar a inércia para visitantes com "reduzir
 * movimento" ativado no sistema (veja useReducedMotion).
 */
export function useLenis(enabled = true) {
  useEffect(() => {
    if (!enabled) return

    const lenis = new Lenis({
      duration: 1.2,
      autoRaf: true,
      anchors: { offset: -72 },
    })
    lenisInstance = lenis
    // A cada quadro de rolagem suave, avisa o ScrollTrigger do GSAP para
    // que as animações ligadas ao scroll fiquem sincronizadas.
    lenis.on('scroll', ScrollTrigger.update)

    return () => {
      lenis.destroy()
      lenisInstance = null
    }
  }, [enabled])
}
