import { useEffect, useRef } from 'react'
import { gsap } from '../../lib/gsap'
import { useIsTouch, useReducedMotion } from '../../hooks/useMediaQuery'
import { getTechIcon } from '../../data/techIcons'
import styles from './IconSphere.module.css'

const IDLE_SPEED = 0.004 // giro automático (radianos por quadro)
const MOUSE_SPEED = 0.03 // velocidade máxima com o mouse na borda
const DRAG_FACTOR = 0.006 // quanto o arrasto do dedo gira a esfera
const LIT_DEPTH = 0.82 // a partir de qual profundidade o ícone "acende"

/** Pontos distribuídos de forma uniforme numa esfera de raio 1 (Fibonacci). */
function spherePoints(count) {
  const golden = Math.PI * (3 - Math.sqrt(5))
  return Array.from({ length: count }, (_, i) => {
    const y = 1 - (i / (count - 1)) * 2
    const r = Math.sqrt(1 - y * y)
    return { x: Math.cos(golden * i) * r, y, z: Math.sin(golden * i) * r }
  })
}

/**
 * Esfera 3D formada pelos ícones das tecnologias, feita só com JS e CSS.
 * A cada quadro, giramos os pontos com seno/cosseno e "projetamos" em 2D:
 * quanto mais à frente (z), maior, mais opaco e mais acima (z-index).
 *
 * - PC: o mouse define a direção e a velocidade do giro;
 * - celular: arrastar com o dedo gira, com inércia;
 * - onFocusChange(nome): avisa qual ícone está mais à frente.
 */
export default function IconSphere({ items, onFocusChange }) {
  const wrapper = useRef(null)
  const nodes = useRef([])
  const isTouch = useIsTouch()
  const reduced = useReducedMotion()

  useEffect(() => {
    const wrap = wrapper.current
    const base = spherePoints(items.length)

    // Raio proporcional ao container; recalculado se o tamanho mudar
    let radius = 0
    const measure = () => {
      radius = Math.min(wrap.clientWidth, wrap.clientHeight) * 0.38
    }
    measure()

    // Estado da rotação. `spread` vai de 0 (tudo no centro) a 1 (esfera).
    const state = {
      rotX: 0.35,
      rotY: 0,
      velX: 0,
      velY: IDLE_SPEED,
      targetX: 0,
      targetY: IDLE_SPEED,
      spread: reduced ? 1 : 0,
      dragging: false,
      lastX: 0,
    }
    let front = -1
    let raf = 0
    let introduced = reduced

    const render = () => {
      const cosX = Math.cos(state.rotX)
      const sinX = Math.sin(state.rotX)
      const cosY = Math.cos(state.rotY)
      const sinY = Math.sin(state.rotY)
      const r = radius * state.spread
      let maxZ = -Infinity
      let maxIndex = 0

      base.forEach((p, i) => {
        // gira em torno do eixo Y, depois do eixo X
        const x1 = p.x * cosY + p.z * sinY
        const z1 = -p.x * sinY + p.z * cosY
        const y2 = p.y * cosX - z1 * sinX
        const z2 = p.y * sinX + z1 * cosX

        const depth = (z2 + 1) / 2 // 0 = atrás, 1 = na frente
        const el = nodes.current[i]
        el.style.transform = `translate3d(${x1 * r}px, ${y2 * r}px, 0) translate(-50%, -50%) scale(${0.55 + depth * 0.75})`
        el.style.opacity = String(0.2 + depth * 0.8)
        el.style.zIndex = String(Math.round(depth * 100))
        el.classList.toggle(styles.lit, depth > LIT_DEPTH && state.spread > 0.9)

        if (z2 > maxZ) {
          maxZ = z2
          maxIndex = i
        }
      })

      if (maxIndex !== front) {
        front = maxIndex
        onFocusChange?.(items[maxIndex])
      }
    }

    const tick = () => {
      // a velocidade "persegue" o alvo aos poucos (5% por quadro): dá inércia
      if (!state.dragging) {
        state.velX += (state.targetX - state.velX) * 0.05
        state.velY += (state.targetY - state.velY) * 0.05
      }
      state.rotX += state.velX
      state.rotY += state.velY
      render()
      raf = requestAnimationFrame(tick)
    }

    const start = () => {
      if (!raf) raf = requestAnimationFrame(tick)
    }
    const stop = () => {
      cancelAnimationFrame(raf)
      raf = 0
    }

    // Só anima enquanto a esfera está na tela
    const visibility = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return stop()
      if (reduced) return render()
      start()
      if (!introduced) {
        introduced = true
        // entrada: os ícones "voam" do centro até a superfície da esfera
        gsap.to(state, { spread: 1, duration: 1.8, ease: 'expo.out' })
      }
    })
    visibility.observe(wrap)

    const resize = new ResizeObserver(() => {
      measure()
      render()
    })
    resize.observe(wrap)

    // ---- Interação ----
    const handleMouseMove = (event) => {
      if (event.pointerType !== 'mouse') return
      const rect = wrap.getBoundingClientRect()
      // posição do mouse em relação ao centro, de -1 a 1
      const dx = (event.clientX - rect.left - rect.width / 2) / (rect.width / 2)
      const dy = (event.clientY - rect.top - rect.height / 2) / (rect.height / 2)
      state.targetY = dx * MOUSE_SPEED
      state.targetX = -dy * MOUSE_SPEED
    }
    const handleLeave = () => {
      state.targetY = IDLE_SPEED
      state.targetX = 0
    }

    const handleDown = (event) => {
      if (event.pointerType === 'mouse') return
      state.dragging = true
      state.lastX = event.clientX
    }
    const handleDrag = (event) => {
      if (!state.dragging) return
      state.velY = (event.clientX - state.lastX) * DRAG_FACTOR
      state.lastX = event.clientX
    }
    const handleUp = () => {
      state.dragging = false // a inércia leva de volta ao giro automático
    }

    if (!reduced) {
      wrap.addEventListener('pointermove', handleMouseMove)
      wrap.addEventListener('pointerleave', handleLeave)
      wrap.addEventListener('pointerdown', handleDown)
      wrap.addEventListener('pointermove', handleDrag)
      window.addEventListener('pointerup', handleUp)
      // pointercancel: o navegador assumiu o gesto (rolagem vertical)
      wrap.addEventListener('pointercancel', handleUp)
    }

    render()

    return () => {
      stop()
      gsap.killTweensOf(state)
      visibility.disconnect()
      resize.disconnect()
      wrap.removeEventListener('pointermove', handleMouseMove)
      wrap.removeEventListener('pointerleave', handleLeave)
      wrap.removeEventListener('pointerdown', handleDown)
      wrap.removeEventListener('pointermove', handleDrag)
      window.removeEventListener('pointerup', handleUp)
      wrap.removeEventListener('pointercancel', handleUp)
    }
  }, [items, reduced, onFocusChange])

  return (
    // aria-hidden: decorativo; a mesma lista aparece na grade de ícones abaixo
    <div
      ref={wrapper}
      className={`${styles.sphere} ${isTouch ? styles.touch : ''}`}
      aria-hidden="true"
    >
      {items.map((name, i) => {
        const { icon: Icon, color } = getTechIcon(name)
        return (
          <span
            key={name}
            ref={(el) => {
              nodes.current[i] = el
            }}
            className={styles.item}
            style={{ '--brand': color }}
          >
            <Icon />
          </span>
        )
      })}
    </div>
  )
}
