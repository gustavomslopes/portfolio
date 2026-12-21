// Projetos exibidos em cards. Capa, por ordem de prioridade:
//  1. `image`: uma imagem em src/assets/projects (importe aqui);
//  2. `gallery`: várias prints [{ src, alt }] num carrossel em janela de app;
//  3. `terminal`: sessão de terminal animada (src/data/terminalSessions.js);
//  4. nenhuma delas: fundo gerado automaticamente.
import { huffmanSession, miniSgbdSession } from './terminalSessions'
// Importar a imagem faz o Vite incluí-la no build e devolver o caminho final
import maneMenu from '../assets/projects/mane-delivery-1.png'
import maneNovoPedido from '../assets/projects/mane-delivery-5.png'
import manePedidos from '../assets/projects/mane-delivery-6.png'
import bjjAtletas from '../assets/projects/academia-bjj-1.png'
import bjjTreino from '../assets/projects/academia-bjj-2.png'

export const projects = [
  {
    title: 'Mané Delivery',
    description:
      'Sistema desktop de gestão de pedidos com cadastros, acompanhamento de status, camada de acesso a dados (DAL), relatórios em PDF e gráficos de vendas.',
    tags: ['Java', 'JavaFX', 'PostgreSQL'],
    team: 'Equipe de 3 pessoas',
    image: null,
    gallery: [
      { src: maneMenu, alt: 'Menu inicial do Mané Delivery com logo' },
      { src: maneNovoPedido, alt: 'Tela de cadastro de novo pedido' },
      { src: manePedidos, alt: 'Lista de todos os pedidos com valor, data e status' },
    ],
    repo: 'https://github.com/gustavomslopes/mane-delivery',
    demo: '',
  },
  {
    title: 'Mini-SGBD',
    description:
      'Interpretador SQL em C que tokeniza e executa comandos DDL e DML com WHERE, AND/OR, BETWEEN, chave primária e estrangeira, sobre listas encadeadas dinâmicas.',
    tags: ['C', 'SQL', 'Estruturas de Dados'],
    team: '',
    image: null,
    terminal: miniSgbdSession,
    repo: 'https://github.com/gustavomslopes/bd-com-listas-encadeadas-dinamicas',
    demo: '',
  },
  {
    title: 'BJJ Academia',
    description:
      'Endpoints de cadastro de atletas e registro de treinos com persistência em SQLite, consumidos por um front-end em JavaScript.',
    tags: ['Java', 'Spring Boot', 'SQLite', 'JavaScript'],
    team: '',
    image: null,
    gallery: [
      {
        src: bjjAtletas,
        alt: 'Lista de atletas com faixa, peso, idade e treinos, ao lado do formulário de cadastro',
      },
      { src: bjjTreino, alt: 'Registro de novo treino com data, tipo e duração' },
    ],
    repo: 'https://github.com/gustavomslopes/academia-bjj',
    demo: '',
  },
  {
    title: 'Compressão com Huffman',
    description:
      'Compressão de texto com Árvore de Huffman: codificação por palavras, gravação bit a bit em arquivo binário e reconstrução da árvore na decodificação.',
    tags: ['C', 'Algoritmos', 'Estruturas de Dados'],
    team: '',
    image: null,
    terminal: huffmanSession,
    repo: 'https://github.com/gustavomslopes/codificacao-e-decodificacao-huffman',
    demo: '',
  },
  {
    title: 'RemedySync',
    description:
      'Caixa organizadora de medicamentos para idosos, feita para a ONG Movita Care. Protótipo com ESP32, sensor de peso (HX711), microservos e buzzer, e app Android em Java com histórico e alertas via Wi-Fi.',
    tags: ['Java', 'Android', 'ESP32', 'IoT'],
    team: 'Equipe de 7 pessoas',
    image: null,
    repo: '',
    demo: '',
  },
]
