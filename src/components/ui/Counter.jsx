import { useRef } from 'react'
import { gsap, useGSAP } from '../../lib/gsap'
import { useReducedMotion } from '../../hooks/useMediaQuery'

/** Número que conta de 0 até `value` quando aparece na tela (uma vez só). */
export default function Counter({ value, suffix = '', duration = 2 }) {
  const ref = useRef(null)
  const reduced = useReducedMotion()

  useGSAP(
    () => {
      const el = ref.current
      if (reduced) {
        el.textContent = `${value}${suffix}`
        return
      }
      const counter = { value: 0 }
      gsap.to(counter, {
        value,
        duration,
        ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        onUpdate: () => {
          el.textContent = `${Math.round(counter.value)}${suffix}`
        },
      })
    },
    { dependencies: [value, suffix, reduced] },
  )

  return <span ref={ref}>0{suffix}</span>
}
