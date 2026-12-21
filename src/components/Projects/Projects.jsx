import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FaGithub } from 'react-icons/fa'
import { projects } from '../../data/projects'
import { profile } from '../../data/profile'
import { useLanguage } from '../../i18n/useLanguage'
import Section from '../ui/Section'
import Button from '../ui/Button'
import ProjectCard from './ProjectCard'
import styles from './Projects.module.css'

// Valor interno do filtro "Todos"; o texto exibido vem de t.projects.all
const ALL = 'all'
const EASE = [0.22, 1, 0.36, 1]

/** Filtros = tecnologias que aparecem em 2 ou mais projetos (calculado sozinho). */
function buildFilters(list) {
  const counts = {}
  list.forEach((project) =>
    project.tags.forEach((tag) => {
      counts[tag] = (counts[tag] ?? 0) + 1
    }),
  )
  const tags = Object.entries(counts)
    .filter(([, count]) => count >= 2)
    .sort((a, b) => b[1] - a[1])
  return [[ALL, list.length], ...tags]
}

export default function Projects() {
  const [filter, setFilter] = useState(ALL)
  const { t } = useLanguage()
  // useMemo: só recalcula os filtros se a lista de projetos mudar
  const filters = useMemo(() => buildFilters(projects), [])

  const visible = filter === ALL ? projects : projects.filter((p) => p.tags.includes(filter))

  return (
    <Section id="projetos" index="02" title={t.projects.title}>
      <div className={styles.toolbar}>
        <p className={styles.intro}>{t.projects.intro}</p>

        <div className={styles.filters} role="group" aria-label={t.projects.filterLabel}>
          {filters.map(([name, count]) => (
            <button
              key={name}
              type="button"
              className={`${styles.filter} ${filter === name ? styles.filterActive : ''}`}
              aria-pressed={filter === name}
              onClick={() => setFilter(name)}
              data-cursor="hover"
            >
              {filter === name && (
                <motion.span
                  layoutId="filter-pill"
                  className={styles.filterPill}
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                />
              )}
              <span className={styles.filterText}>
                {/* "terms" traduz as poucas tags que mudam em inglês */}
                {name === ALL ? t.projects.all : (t.terms[name] ?? name)}
              </span>
              <span className={styles.filterCount}>{count}</span>
            </button>
          ))}
        </div>
      </div>

      {/* layout: quando um card some, os outros deslizam até a nova posição */}
      <motion.ul layout className={styles.grid}>
        {/* popLayout: o card que sai é retirado do fluxo na hora, para os
            outros já começarem a se reorganizar enquanto ele desaparece */}
        <AnimatePresence mode="popLayout">
          {visible.map((project) => {
            const index = projects.indexOf(project)
            return (
              <motion.li
                key={project.id}
                layout
                className={styles.item}
                initial={{ opacity: 0, y: 60, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.3 } }}
                transition={{ duration: 0.9, ease: EASE, delay: (index % 2) * 0.12 }}
              >
                <ProjectCard project={project} index={index} />
              </motion.li>
            )
          })}
        </AnimatePresence>
      </motion.ul>

      <motion.div
        className={styles.more}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: EASE }}
      >
        <Button href={profile.socials.github} external icon={<FaGithub />}>
          {t.projects.more}
        </Button>
      </motion.div>
    </Section>
  )
}
