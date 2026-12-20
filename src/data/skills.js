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

// Todas as tecnologias numa lista só (usada na esfera de ícones).
// flatMap percorre cada grupo e "achata" os arrays de items em um único array;
// o Set remove repetições, caso alguma tecnologia esteja em dois grupos.
export const allSkills = [...new Set(skillGroups.flatMap((group) => group.items))]
