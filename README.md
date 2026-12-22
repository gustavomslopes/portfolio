# Portfólio · Gustavo Lopes

Meu site de portfólio: projetos, competências, certificados e contato, em uma página única, responsiva e disponível em português e inglês.

**[Ver o site no ar](https://gustavomslopes.vercel.app)**

![Prévia do portfólio](public/og-image-2x.png)

## Destaques

- **Esfera de partículas em 3D** na abertura, feita com Three.js e shaders próprios
- **Animações ligadas à rolagem** com GSAP: texto que acende palavra por palavra, linha do tempo e títulos revelados
- **Capas de projeto animadas**: terminais que "digitam" a saída real dos programas em C e janelas com carrossel de prints
- **Esfera de ícones** interativa com as tecnologias que uso
- **Português e inglês** com um clique, sem biblioteca de tradução (React Context)
- **Animações reduzidas** para quem ativa "reduzir movimento" no sistema

## Tecnologias

| Uso | Ferramentas |
| --- | --- |
| Base | React, Vite, JavaScript, CSS Modules |
| Animações | GSAP (ScrollTrigger, SplitText), Framer Motion, Lenis |
| 3D | Three.js, React Three Fiber |
| Ícones | React Icons |
| Qualidade | Oxlint |

## Como rodar

Você precisa do [Node.js](https://nodejs.org) 22.12 ou mais recente.

```bash
git clone https://github.com/gustavomslopes/portfolio.git
cd portfolio
npm install
npm run dev
```

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Abre o site em modo de desenvolvimento |
| `npm run build` | Gera a versão de produção em `dist/` |
| `npm run preview` | Mostra localmente a versão de produção |
| `npm run lint` | Procura problemas no código |

## Estrutura

```
src/
├── components/   Seções da página, efeitos visuais e peças reutilizáveis
├── data/         Conteúdo: perfil, projetos, competências e certificados
├── i18n/         Troca de idioma e textos da interface
├── hooks/        Hooks de rolagem, mouse e media queries
├── lib/          Configuração do GSAP
└── styles/       Variáveis e estilos globais
```

Para mudar o conteúdo, edite os arquivos de `src/data/`. Os textos de botões e títulos ficam em `src/i18n/ui.js`.

## Contato

- E-mail: [gustavomsl120307@gmail.com](mailto:gustavomsl120307@gmail.com)
- LinkedIn: [gustavomslopes](https://www.linkedin.com/in/gustavomslopes)
- GitHub: [gustavomslopes](https://github.com/gustavomslopes)
