export const skillGroups = [
  {
    title: 'Front-end',
    items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Vite', 'Framer Motion'],
  },
  {
    title: 'Back-end',
    items: ['Node.js', 'Express', 'REST APIs', 'PostgreSQL', 'MongoDB'],
  },
  {
    title: 'Ferramentas',
    items: ['Git', 'GitHub', 'Figma', 'VS Code', 'Docker', 'Linux'],
  },
]

// Todas as tecnologias, usadas no marquee
export const allSkills = skillGroups.flatMap((group) => group.items)
