import { useSyncExternalStore } from 'react'

/**
 * Retorna true/false conforme uma media query CSS, e atualiza sozinho
 * quando ela muda (ex.: girar o celular, redimensionar a janela).
 *
 * useSyncExternalStore é o jeito oficial do React de "assinar" algo que
 * vive fora dele (aqui, o window.matchMedia do navegador):
 *  - subscribe: avisa o React quando o valor muda;
 *  - getSnapshot: lê o valor atual.
 */
export function useMediaQuery(query) {
  return useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia(query)
      mql.addEventListener('change', onChange)
      return () => mql.removeEventListener('change', onChange)
    },
    () => window.matchMedia(query).matches,
    () => false,
  )
}

/** Dispositivo de toque (celular/tablet): sem mouse para "hover". */
export function useIsTouch() {
  return useMediaQuery('(hover: none), (pointer: coarse)')
}

/**
 * Acessibilidade: true quando o VISITANTE ativou "reduzir movimento" nas
 * configurações do próprio sistema (opção usada por quem sente tontura com
 * animações). Por padrão é false e o site roda com todos os efeitos; só
 * nesse caso específico trocamos efeitos intensos por versões mais suaves.
 */
export function useReducedMotion() {
  return useMediaQuery('(prefers-reduced-motion: reduce)')
}
