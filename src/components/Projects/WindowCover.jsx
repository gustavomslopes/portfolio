import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView } from 'framer-motion'
import { useReducedMotion } from '../../hooks/useMediaQuery'
import { useLanguage } from '../../i18n/useLanguage'
import WindowBar from './WindowBar'
import styles from './WindowCover.module.css'

const INTERVAL = 3200 // ms entre uma print e outra
const EASE = [0.22, 1, 0.36, 1]

/**
 * Capa em forma de janela de aplicativo, com as prints inteiras (sem corte)
 * trocando sozinhas como um carrossel.
 * - só anda enquanto o card está visível e pausa com o mouse em cima;
 * - as bolinhas embaixo permitem escolher a print;
 * - images: [{ src, alt }]
 */
export default function WindowCover({ title, images }) {
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.3 })
  const reduced = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const { t, tr } = useLanguage()

  // Agenda a próxima troca. Como `index` está nas dependências, clicar numa
  // bolinha reinicia a contagem do zero.
  useEffect(() => {
    if (!inView || paused || reduced || images.length < 2) return
    const timer = setTimeout(() => setIndex((i) => (i + 1) % images.length), INTERVAL)
    return () => clearTimeout(timer)
  }, [index, inView, paused, reduced, images.length])

  const current = images[index]

  return (
    <div
      ref={ref}
      className={styles.window}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      <WindowBar title={title} />

      <div className={styles.screen}>
        {/* mode="sync": a print nova entra enquanto a antiga sai (crossfade) */}
        <AnimatePresence mode="sync" initial={false}>
          <motion.img
            key={current.src}
            src={current.src}
            alt={tr(current.alt)}
            className={styles.image}
            loading="lazy"
            initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 1.04, filter: 'blur(6px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.97, filter: 'blur(6px)' }}
            transition={{ duration: 0.7, ease: EASE }}
          />
        </AnimatePresence>

        {images.length > 1 && (
          <div className={styles.dots}>
            {images.map((image, i) => (
              <button
                key={image.src}
                type="button"
                className={`${styles.dot} ${i === index ? styles.dotActive : ''}`}
                aria-label={t.projects.showShot(i + 1, images.length)}
                aria-current={i === index}
                onClick={() => setIndex(i)}
                data-cursor="hover"
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
