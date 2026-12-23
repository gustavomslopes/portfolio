// Informações pessoais exibidas no site. Fonte: currículo em public/.
// Campos { pt, en } mudam com o idioma; os demais são iguais nos dois.
export const profile = {
  name: 'Gustavo Lopes',
  fullName: 'Gustavo Medeiros Scheidegger Lopes',
  role: { pt: 'Desenvolvedor Full Stack', en: 'Full Stack Developer' },
  subtitle: {
    pt: 'Estudante de Ciência da Computação · Monitor acadêmico',
    en: 'Computer Science student · Teaching assistant',
  },
  tagline: {
    pt: 'Transformo problemas reais em soluções funcionais.',
    en: 'I turn real problems into working solutions.',
  },
  location: { pt: 'Presidente Prudente/SP', en: 'Presidente Prudente, Brazil' },
  email: 'gustavomsl120307@gmail.com',
  // Arquivos em public/; o inglês é gerado a partir de curriculo/resume-en.html
  cvPath: { pt: '/curriculo-gustavo-lopes.pdf', en: '/resume-gustavo-lopes.pdf' },
  cvFileName: { pt: 'curriculo-gustavo-lopes.pdf', en: 'resume-gustavo-lopes.pdf' },
  socials: {
    linkedin: 'https://www.linkedin.com/in/gustavomslopes',
    github: 'https://github.com/gustavomslopes',
  },
  about: {
    pt: [
      'Sou estudante do 5º termo de Ciência da Computação na UNOESTE, com foco em transformar problemas reais em soluções funcionais.',
      'Tenho experiência em desenvolvimento de software com Java, C, Python e JavaScript, banco de dados relacional e projetos em equipe, além de prática em comunicação como monitor universitário.',
      'Busco uma oportunidade de estágio para iniciar a carreira e aprender com times experientes.',
    ],
    en: [
      "I'm a 5th-term Computer Science student at UNOESTE, focused on turning real problems into working solutions.",
      'I have experience in software development with Java, C, Python and JavaScript, relational databases and team projects, plus communication practice as a university teaching assistant.',
      "I'm looking for an internship to start my career and learn from experienced teams.",
    ],
  },
  stats: [
    {
      value: 5,
      suffix: { pt: 'º', en: 'th' },
      label: { pt: 'termo de Ciência da Computação', en: 'term of Computer Science' },
    },
    { value: 5, suffix: '', label: { pt: 'projetos em destaque', en: 'featured projects' } },
    { value: 6, suffix: '', label: { pt: 'cursos e certificados', en: 'courses and certificates' } },
  ],
  education: {
    course: { pt: 'Bacharelado em Ciência da Computação', en: 'B.Sc. in Computer Science' },
    institution: { pt: 'UNOESTE · Presidente Prudente/SP', en: 'UNOESTE · Presidente Prudente, Brazil' },
    period: { pt: 'Fev/2025 – Dez/2028 (previsão)', en: 'Feb 2025 – Dec 2028 (expected)' },
    highlights: {
      pt: [
        'Certificado de Honra ao Mérito em todos os termos',
        'Melhor média da turma no 2º e no 3º termo e 3ª melhor média no 1º termo',
      ],
      en: [
        'Certificate of Merit in every term',
        'Highest GPA in the class in the 2nd and 3rd terms, and 3rd highest in the 1st term',
      ],
    },
  },
  experience: [
    {
      role: { pt: 'Monitor', en: 'Teaching Assistant' },
      company: { pt: 'UNOESTE (meio período)', en: 'UNOESTE (part-time)' },
      period: { pt: 'Ago/2026 – atual', en: 'Aug 2026 – present' },
      tasks: {
        pt: [
          'Atendimento a alunos em plantão de dúvidas, reforçando conteúdos fora do horário de aula',
          'Apoio ao professor em sala, resolvendo dúvidas dos alunos em tempo real durante as explicações',
        ],
        en: [
          'Office hours for students, reinforcing course content outside class time',
          "Supporting the professor in class, answering students' questions in real time during lectures",
        ],
      },
    },
  ],
  languages: {
    pt: 'Português (nativo) · Inglês (intermediário)',
    en: 'Portuguese (native) · English (intermediate)',
  },
}
