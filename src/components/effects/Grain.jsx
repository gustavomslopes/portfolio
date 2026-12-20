import styles from './Grain.module.css'

/**
 * Textura de granulação ("ruído de filme") sobre o site inteiro.
 * O ruído é gerado por um filtro SVG (feTurbulence) embutido no CSS,
 * sem baixar nenhuma imagem.
 */
export default function Grain() {
  return <div className={styles.grain} aria-hidden="true" />
}
