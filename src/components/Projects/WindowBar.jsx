import styles from './WindowBar.module.css'

/** Barra de título de janela (três bolinhas + título), usada nas capas. */
export default function WindowBar({ title }) {
  return (
    <div className={styles.bar} aria-hidden="true">
      <span className={styles.dot} />
      <span className={styles.dot} />
      <span className={styles.dot} />
      <span className={styles.title}>{title}</span>
    </div>
  )
}
