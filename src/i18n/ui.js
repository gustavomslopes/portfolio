// Textos fixos da interface (botões, títulos, rótulos), um bloco por idioma.
// Os dois blocos precisam ter as mesmas chaves.
// Conteúdo (perfil, projetos, competências...) fica em src/data, com campos { pt, en }.

export const ui = {
  pt: {
    htmlLang: 'pt-BR',
    pageTitle: 'Gustavo Lopes · Portfólio',
    pageDescription: 'Portfólio de Gustavo Lopes, desenvolvedor full stack e estudante de Ciência da Computação: projetos, competências e certificados.',
    loading: 'Carregando',
    loaderWord: 'Portfólio',

    nav: {
      label: 'Principal',
      sections: { sobre: 'Sobre', projetos: 'Projetos', competencias: 'Competências', contato: 'Contato' },
      openMenu: 'Abrir menu',
      closeMenu: 'Fechar menu',
      switchLang: 'Switch to English',
    },

    hero: {
      available: 'Disponível para estágio',
      downloadCv: 'Baixar currículo',
      scroll: 'Role',
      scrollLabel: 'Rolar para a seção Sobre',
    },

    about: {
      title: 'Sobre mim',
      experience: 'Experiência',
      education: 'Formação',
      languages: 'Idiomas',
    },

    projects: {
      title: 'Projetos',
      intro: 'Projetos acadêmicos e pessoais, de sistemas embarcados a interpretadores e APIs.',
      all: 'Todos',
      filterLabel: 'Filtrar projetos por tecnologia',
      techLabel: 'Tecnologias',
      code: 'Código',
      private: 'Projeto acadêmico · código não público',
      demo: 'Ver online',
      more: 'Ver mais no GitHub',
      screenshot: (title) => `Captura de tela do projeto ${title}`,
      showShot: (n, total) => `Mostrar print ${n} de ${total}`,
      terminalLabel: (title) => `Terminal mostrando a execução real do programa (${title})`,
    },

    skills: {
      title: 'Competências',
      stackLabel: 'Minha stack',
      stackLead:
        'Do hardware ao front-end: as linguagens, frameworks e ferramentas que uso nos meus projetos.',
      focus: 'Em foco',
      hintTouch: 'Arraste para girar',
      hintMouse: 'Mova o mouse sobre a esfera para girar',
      soft: 'Pessoais',
      certs: 'Cursos e certificados',
    },

    contact: {
      title: 'Contato',
      cta: 'Vamos conversar?',
      text: 'Estou em busca de uma oportunidade de estágio. Se você tem uma vaga, um projeto ou só quer trocar uma ideia, me mande uma mensagem.',
      send: 'Enviar e-mail',
      copy: 'Copiar e-mail',
      copied: 'Copiado!',
      localTime: 'horário local',
    },

    footer: {
      madeWith: 'Feito com React, GSAP e Three.js.',
      backToTop: 'Voltar ao topo',
    },

    // Nomes de tecnologias/áreas que mudam com o idioma (os demais ficam iguais)
    terms: {},
  },

  en: {
    htmlLang: 'en-US',
    pageTitle: 'Gustavo Lopes · Portfolio',
    pageDescription: 'Portfolio of Gustavo Lopes, full stack developer and Computer Science student: projects, skills and certificates.',
    loading: 'Loading',
    loaderWord: 'Portfolio',

    nav: {
      label: 'Main',
      sections: { sobre: 'About', projetos: 'Projects', competencias: 'Skills', contato: 'Contact' },
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      switchLang: 'Mudar para português',
    },

    hero: {
      available: 'Open to internships',
      downloadCv: 'Download résumé',
      scroll: 'Scroll',
      scrollLabel: 'Scroll to the About section',
    },

    about: {
      title: 'About me',
      experience: 'Experience',
      education: 'Education',
      languages: 'Languages',
    },

    projects: {
      title: 'Projects',
      intro: 'Academic and personal projects, from embedded systems to interpreters and APIs.',
      all: 'All',
      filterLabel: 'Filter projects by technology',
      techLabel: 'Technologies',
      code: 'Code',
      private: 'Academic project · private code',
      demo: 'Live demo',
      more: 'See more on GitHub',
      screenshot: (title) => `Screenshot of the ${title} project`,
      showShot: (n, total) => `Show screenshot ${n} of ${total}`,
      terminalLabel: (title) => `Terminal showing the program's real output (${title})`,
    },

    skills: {
      title: 'Skills',
      stackLabel: 'My stack',
      stackLead: 'From hardware to front-end: the languages, frameworks and tools I use in my projects.',
      focus: 'In focus',
      hintTouch: 'Drag to rotate',
      hintMouse: 'Move the mouse over the sphere to rotate it',
      soft: 'Soft skills',
      certs: 'Courses and certificates',
    },

    contact: {
      title: 'Contact',
      cta: "Let's talk.",
      text: "I'm looking for an internship opportunity. If you have an opening, a project or just want to chat, send me a message.",
      send: 'Send e-mail',
      copy: 'Copy e-mail',
      copied: 'Copied!',
      localTime: 'local time',
    },

    footer: {
      madeWith: 'Built with React, GSAP and Three.js.',
      backToTop: 'Back to top',
    },

    terms: {
      'Estruturas de Dados': 'Data Structures',
      Algoritmos: 'Algorithms',
      'APIs REST': 'REST APIs',
      'Noções de Linux': 'Linux basics',
      'Hardware básico': 'Basic hardware',
      'Protótipos com ESP32': 'ESP32 prototyping',
    },
  },
}
