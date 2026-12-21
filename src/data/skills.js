// Competências técnicas agrupadas, conforme o currículo.
// Os nomes dos itens são a "chave" do ícone (techIcons.js) e ficam em português aqui;
// os poucos que mudam em inglês estão em `terms` (src/i18n/ui.js).
export const skillGroups = [
  {
    title: { pt: 'Linguagens', en: 'Languages' },
    items: ['Java', 'C', 'C++', 'Python', 'JavaScript', 'HTML/CSS', 'Swift'],
  },
  {
    title: { pt: 'Frameworks e dados', en: 'Frameworks and data' },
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
    title: { pt: 'Ferramentas', en: 'Tools' },
    items: ['Git/GitHub', 'Postman', 'VS Code', 'Claude Code'],
  },
  {
    title: { pt: 'Hardware e informática', en: 'Hardware and IT' },
    items: ['Windows', 'Noções de Linux', 'Hardware básico', 'Protótipos com ESP32'],
  },
]

export const softSkills = {
  pt: ['Comunicação', 'Trabalho em equipe', 'Proatividade', 'Aprendizado rápido'],
  en: ['Communication', 'Teamwork', 'Proactivity', 'Fast learning'],
}

// Todas as tecnologias numa lista só (usada na esfera de ícones).
// flatMap percorre cada grupo e "achata" os arrays de items em um único array;
// o Set remove repetições, caso alguma tecnologia esteja em dois grupos.
export const allSkills = [...new Set(skillGroups.flatMap((group) => group.items))]
