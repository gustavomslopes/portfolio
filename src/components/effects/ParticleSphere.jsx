import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { AdditiveBlending, MathUtils, Vector2 } from 'three'
import { vertexShader, fragmentShader } from './particleShaders'

const RADIUS = 1.6

/** Distribui `count` pontos de forma uniforme na superfície de uma esfera. */
function fibonacciSphere(count) {
  const positions = new Float32Array(count * 3)
  const randoms = new Float32Array(count)
  const golden = Math.PI * (3 - Math.sqrt(5)) // ângulo de ouro

  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2
    const r = Math.sqrt(1 - y * y)
    const theta = golden * i
    const jitter = RADIUS * (0.96 + Math.random() * 0.08)
    positions[i * 3] = Math.cos(theta) * r * jitter
    positions[i * 3 + 1] = y * jitter
    positions[i * 3 + 2] = Math.sin(theta) * r * jitter
    randoms[i] = Math.random()
  }
  return [positions, randoms]
}

function Particles({ count, active, reduced, progressRef }) {
  const points = useRef(null)
  const material = useRef(null)
  const viewport = useThree((state) => state.viewport)

  const [positions, randoms] = useMemo(() => fibonacciSphere(count), [count])

  // "uniforms" são as variáveis que enviamos do JavaScript para o shader
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uDistort: { value: 0.2 },
      uScatter: { value: reduced ? 0 : 1.5 },
      uSize: { value: 15 },
      uPixelRatio: { value: 1 },
    }),
    [reduced],
  )

  const intro = useRef(reduced ? 0 : 1)
  const lastPointer = useRef(new Vector2())

  // useFrame roda a cada quadro (~60x por segundo)
  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05) // evita "saltos" ao voltar de uma pausa
    const u = material.current.uniforms
    const pointer = state.pointer // mouse/toque de -1 a 1

    u.uTime.value += delta
    u.uPixelRatio.value = state.viewport.dpr

    // Entrada: as partículas começam espalhadas e se juntam quando `active`
    intro.current = MathUtils.damp(intro.current, active ? 0 : 1, 1.4, delta)
    const scroll = progressRef.current ?? 0
    u.uScatter.value = intro.current * 1.5 + scroll * 1.4

    // Quanto mais rápido o mouse, mais a esfera se deforma
    const speed = pointer.distanceTo(lastPointer.current) / Math.max(delta, 0.001)
    lastPointer.current.copy(pointer)
    const targetDistort = 0.2 + Math.min(speed * 0.05, 0.6)
    u.uDistort.value = MathUtils.damp(u.uDistort.value, targetDistort, 2.5, delta)

    // A esfera gira devagar e se inclina na direção do mouse
    const g = points.current
    g.rotation.y = MathUtils.damp(g.rotation.y, u.uTime.value * 0.08 + pointer.x * 0.6, 2.5, delta)
    g.rotation.x = MathUtils.damp(g.rotation.x, -pointer.y * 0.4, 2.5, delta)

    // PC: esfera à direita do texto. Celular: centralizada e mais acima.
    const wide = viewport.width > 7
    g.position.x = MathUtils.damp(g.position.x, wide ? viewport.width * 0.2 : 0, 3, delta)
    g.position.y = MathUtils.damp(g.position.y, wide ? 0 : viewport.height * 0.14, 3, delta)
    const scale = wide ? 1 : Math.min(viewport.width / 4.2, 1)
    g.scale.setScalar(MathUtils.damp(g.scale.x, scale, 3, delta))
  })

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aRandom" args={[randoms, 1]} />
      </bufferGeometry>
      <shaderMaterial
        ref={material}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={AdditiveBlending}
      />
    </points>
  )
}

/**
 * Esfera de partículas em WebGL (fundo do Hero).
 * - isTouch: menos partículas e resolução menor no celular (bateria/desempenho);
 * - reduced: visitante com "reduzir movimento" → esfera parada;
 * - pausa a renderização quando sai da tela (IntersectionObserver).
 */
export default function ParticleSphere({ active, reduced, isTouch, progressRef }) {
  const wrapper = useRef(null)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    observer.observe(wrapper.current)
    return () => observer.disconnect()
  }, [])

  let frameloop = visible ? 'always' : 'never'
  if (reduced) frameloop = 'demand'

  return (
    <div ref={wrapper} style={{ position: 'absolute', inset: 0 }}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={[1, isTouch ? 1.5 : 2]}
        gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
        frameloop={frameloop}
        // Os eventos vêm da página inteira: o mouse afeta a esfera mesmo
        // passando por cima do texto do Hero.
        eventSource={document.getElementById('root')}
        eventPrefix="client"
      >
        <Particles
          count={isTouch ? 3500 : 9000}
          active={active}
          reduced={reduced}
          progressRef={progressRef}
        />
      </Canvas>
    </div>
  )
}
