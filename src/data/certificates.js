// Cursos e certificados, do mais recente para o mais antigo.
// Se tiver o link de verificação, preencha `url` para o item virar um link.
// Nomes em { pt, en } mudam com o idioma; `id` é fixo (key do React).
export const certificates = [
  { id: 'claude-code', name: 'Claude Code 101', issuer: 'Anthropic / Claude Academy', hours: '', year: '2026', url: '' },
  {
    id: 'genai',
    name: { pt: 'GenAI & Dados', en: 'GenAI & Data' },
    issuer: 'DIO / Bradesco',
    hours: '52h',
    year: '2026',
    url: '',
  },
  { id: 'power-bi', name: 'Microsoft Power BI', issuer: 'SENAI', hours: '32h', year: '2025', url: '' },
  {
    id: 'swift-poo',
    name: { pt: 'Algoritmos e POO com Swift', en: 'Algorithms and OOP with Swift' },
    issuer: 'HackaTruck / IBM',
    hours: '50h',
    year: '2025',
    url: '',
  },
  {
    id: 'swift-cloud',
    name: {
      pt: 'Cloud Services com Swift e Serviços Cognitivos',
      en: 'Cloud Services with Swift and Cognitive Services',
    },
    issuer: 'HackaTruck / IBM',
    hours: '100h',
    year: '2025',
    url: '',
  },
  {
    id: 'python',
    name: { pt: 'Python Completo do Zero ao Avançado', en: 'Complete Python from Zero to Advanced' },
    issuer: 'Udemy',
    hours: { pt: '26,5h', en: '26.5h' },
    year: '2025',
    url: '',
  },
]
