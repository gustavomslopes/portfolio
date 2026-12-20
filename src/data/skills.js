// Competências técnicas agrupadas, conforme o currículo.
export const skillGroups = [
  {
    title: 'Linguagens',
    items: ['Java', 'C', 'C++', 'Python', 'JavaScript', 'HTML/CSS', 'Swift'],
  },
  {
    title: 'Frameworks e dados',
    items: [
      'Node.js',
      'Express',
      'React',
      'SQL',
      'PostgreSQL',
      'MySQL',
      'SQLite',
      'MongoDB',
      'APIs REST',
      'Power BI',
    ],
  },
  {
    title: 'Ferramentas',
    items: ['Git/GitHub', 'Postman', 'VS Code', 'Claude Code'],
  },
  {
    title: 'Hardware e informática',
    items: ['Windows', 'Noções de Linux', 'Hardware básico', 'Protótipos com ESP32'],
  },
]

export const softSkills = [
  'Comunicação',
  'Trabalho em equipe',
  'Proatividade',
  'Aprendizado rápido',
]

// Todas as tecnologias numa lista só (usada na faixa animada/marquee).
// flatMap percorre cada grupo e "achata" os arrays de items em um único array.
export const allSkills = skillGroups.slice(0, 3).flatMap((group) => group.items)
