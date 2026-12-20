import { FiArrowUpRight, FiGithub, FiUsers } from 'react-icons/fi'
import TiltCard from '../ui/TiltCard'
import TerminalCover from './TerminalCover'
import WindowCover from './WindowCover'
import styles from './ProjectCard.module.css'

// Cinco padrões de capa (definidos no CSS), escolhidos pela posição do projeto
const PATTERNS = ['dots', 'lines', 'rings', 'grid', 'conic']

/** Card de um projeto: capa (imagem ou gerada), textos, tags e links. */
export default function ProjectCard({ project, index }) {
  const number = String(index + 1).padStart(2, '0')
  const pattern = PATTERNS[index % PATTERNS.length]

  return (
    <TiltCard className={styles.card}>
      <div className={styles.cover}>
        {project.image ? (
          <img src={project.image} alt={`Captura de tela do projeto ${project.title}`} loading="lazy" />
        ) : project.gallery ? (
          // Apps em janela: prints inteiras num carrossel
          <WindowCover title={project.title} images={project.gallery} />
        ) : project.terminal ? (
          // Programas de terminal: janela com a execução real "sendo digitada"
          <TerminalCover session={project.terminal} />
        ) : (
          // Capa gerada só com CSS quando não há imagem
          <div className={`${styles.art} ${styles[pattern]}`} aria-hidden="true">
            <span className={styles.artNumber}>{number}</span>
            <span className={styles.artTitle}>{project.title}</span>
          </div>
        )}
      </div>

      <div className={styles.body}>
        <div className={styles.head}>
          <span className={styles.number}>{number}</span>
          {project.team && (
            <span className={styles.team}>
              <FiUsers aria-hidden="true" /> {project.team}
            </span>
          )}
        </div>

        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.description}>{project.description}</p>

        <ul className={styles.tags} aria-label="Tecnologias">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>

        <div className={styles.links}>
          {project.repo ? (
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.link}
              data-cursor="hover"
            >
              <FiGithub aria-hidden="true" /> Código
              <FiArrowUpRight className={styles.arrow} aria-hidden="true" />
            </a>
          ) : (
            <span className={styles.private}>Projeto acadêmico · código não público</span>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.link}
              data-cursor="hover"
            >
              Ver online
              <FiArrowUpRight className={styles.arrow} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </TiltCard>
  )
}
