import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import { useReducedMotion } from '../../hooks/useMediaQuery'
import styles from './TerminalCover.module.css'

const TYPE_DELAY = 30 // ms entre letras digitadas (mais um pouco de aleatoriedade)
const OUTPUT_DELAY = 55 // ms entre linhas de saída
const AFTER_TYPING = 380 // pausa depois de "apertar Enter"

const isTyped = (line) => line.kind === 'cmd' || line.kind === 'typed'

/**
 * Capa em forma de janela de terminal. Quando aparece na tela, "digita" os
 * comandos letra por letra e mostra a saída linha por linha.
 * `session`: { title, cols, lines } (veja src/data/terminalSessions.js).
 */
export default function TerminalCover({ session }) {
  const ref = useRef(null)
  // useInView (framer-motion): vira true quando 40% do terminal está visível
  const inView = useInView(ref, { once: true, amount: 0.4 })
  const reduced = useReducedMotion()
  const { lines } = session

  // Progresso da "digitação": em qual linha e em qual letra estamos
  const [progress, setProgress] = useState({ line: 0, char: 0 })

  useEffect(() => {
    if (!inView || reduced) return
    let line = 0
    let char = 0
    let timer

    const step = () => {
      const current = lines[line]
      if (!current) return
      let delay
      if (isTyped(current) && char < current.text.length) {
        char++
        delay = TYPE_DELAY + Math.random() * 45 // ritmo irregular, como uma pessoa
      } else {
        delay = isTyped(current) ? AFTER_TYPING : OUTPUT_DELAY
        line++
        char = 0
      }
      setProgress({ line, char })
      timer = setTimeout(step, delay)
    }

    timer = setTimeout(step, 500)
    return () => clearTimeout(timer)
  }, [inView, reduced, lines])

  // Visitante com "reduzir movimento": mostra tudo pronto, sem digitação
  const current = reduced ? { line: lines.length, char: 0 } : progress
  const done = current.line >= lines.length

  const renderText = (line, index) => {
    if (index < current.line) return line.text
    return line.text.slice(0, current.char) // linha sendo digitada agora
  }

  const visible = lines.slice(0, Math.min(current.line + 1, lines.length))

  return (
    <div
      ref={ref}
      className={styles.terminal}
      style={{ '--cols': session.cols }}
      role="img"
      aria-label={`Terminal mostrando a execução real do programa (${session.title})`}
    >
      <div className={styles.bar} aria-hidden="true">
        <span className={styles.dot} />
        <span className={styles.dot} />
        <span className={styles.dot} />
        <span className={styles.title}>{session.title}</span>
      </div>

      <div className={styles.screen} aria-hidden="true">
        {visible.map((line, index) => {
          const isCurrent = index === current.line
          // linhas de saída só aparecem quando chega a vez delas
          if (!isTyped(line) && isCurrent && !done) return null

          return (
            <div
              key={index}
              className={`${styles.line} ${line.tone ? styles[line.tone] : ''} ${
                line.kind === 'cmd' ? styles.cmd : ''
              }`}
            >
              {line.kind === 'cmd' && <span className={styles.prompt}>$ </span>}
              {line.kind === 'typed' && line.prefix}
              {isTyped(line) ? renderText(line, index) : line.text}
              {isCurrent && !done && <span className={styles.caret} />}
            </div>
          )
        })}
        {done && (
          <div className={`${styles.line} ${styles.cmd}`}>
            <span className={styles.prompt}>$ </span>
            <span className={styles.caret} />
          </div>
        )}
      </div>
    </div>
  )
}
