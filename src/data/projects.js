// Projetos exibidos em cards. Capa, por ordem de prioridade:
//  1. `image`: uma imagem em src/assets/projects (importe aqui);
//  2. `gallery`: várias prints [{ src, alt }] num carrossel em janela de app;
//  3. `terminal`: sessão de terminal animada (src/data/terminalSessions.js);
//  4. nenhuma delas: fundo gerado automaticamente.
// Textos em { pt, en } mudam com o idioma. `id` é fixo (usado como key do React).
import { huffmanSession, miniSgbdSession } from './terminalSessions'
// Importar a imagem faz o Vite incluí-la no build e devolver o caminho final
import maneMenu from '../assets/projects/mane-delivery-1.png'
import maneNovoPedido from '../assets/projects/mane-delivery-5.png'
import manePedidos from '../assets/projects/mane-delivery-6.png'
import bjjAtletas from '../assets/projects/academia-bjj-1.png'
import bjjTreino from '../assets/projects/academia-bjj-2.png'

export const projects = [
  {
    id: 'mane-delivery',
    title: 'Mané Delivery',
    description: {
      pt: 'Sistema desktop de gestão de pedidos com cadastros, acompanhamento de status, camada de acesso a dados (DAL), relatórios em PDF e gráficos de vendas.',
      en: 'Desktop order management system with records, status tracking, a data access layer (DAL), PDF reports and sales charts.',
    },
    tags: ['Java', 'JavaFX', 'PostgreSQL'],
    team: { pt: 'Equipe de 3 pessoas', en: 'Team of 3' },
    image: null,
    gallery: [
      {
        src: maneMenu,
        alt: { pt: 'Menu inicial do Mané Delivery com logo', en: 'Mané Delivery main menu with logo' },
      },
      {
        src: maneNovoPedido,
        alt: { pt: 'Tela de cadastro de novo pedido', en: 'New order form' },
      },
      {
        src: manePedidos,
        alt: {
          pt: 'Lista de todos os pedidos com valor, data e status',
          en: 'List of all orders with amount, date and status',
        },
      },
    ],
    repo: 'https://github.com/gustavomslopes/mane-delivery',
    demo: '',
  },
  {
    id: 'mini-sgbd',
    title: { pt: 'Mini-SGBD', en: 'Mini-DBMS' },
    description: {
      pt: 'Interpretador SQL em C que tokeniza e executa comandos DDL e DML com WHERE, AND/OR, BETWEEN, chave primária e estrangeira, sobre listas encadeadas dinâmicas.',
      en: 'SQL interpreter in C that tokenizes and runs DDL and DML commands with WHERE, AND/OR, BETWEEN, primary and foreign keys, built on dynamic linked lists.',
    },
    tags: ['C', 'SQL', 'Estruturas de Dados'],
    team: '',
    image: null,
    terminal: miniSgbdSession,
    repo: 'https://github.com/gustavomslopes/bd-com-listas-encadeadas-dinamicas',
    demo: '',
  },
  {
    id: 'bjj-academia',
    title: 'BJJ Academia',
    description: {
      pt: 'Endpoints de cadastro de atletas e registro de treinos com persistência em SQLite, consumidos por um front-end em JavaScript.',
      en: 'Endpoints for registering athletes and logging training sessions, persisted in SQLite and consumed by a JavaScript front-end.',
    },
    tags: ['Java', 'Spring Boot', 'SQLite', 'JavaScript'],
    team: '',
    image: null,
    gallery: [
      {
        src: bjjAtletas,
        alt: {
          pt: 'Lista de atletas com faixa, peso, idade e treinos, ao lado do formulário de cadastro',
          en: 'List of athletes with belt, weight, age and training sessions, next to the sign-up form',
        },
      },
      {
        src: bjjTreino,
        alt: {
          pt: 'Registro de novo treino com data, tipo e duração',
          en: 'Logging a new training session with date, type and duration',
        },
      },
    ],
    repo: 'https://github.com/gustavomslopes/academia-bjj',
    demo: '',
  },
  {
    id: 'huffman',
    title: { pt: 'Compressão com Huffman', en: 'Huffman Compression' },
    description: {
      pt: 'Compressão de texto com Árvore de Huffman: codificação por palavras, gravação bit a bit em arquivo binário e reconstrução da árvore na decodificação.',
      en: 'Text compression with a Huffman tree: word-based encoding, bit-by-bit writing to a binary file and tree reconstruction for decoding.',
    },
    tags: ['C', 'Algoritmos', 'Estruturas de Dados'],
    team: '',
    image: null,
    terminal: huffmanSession,
    repo: 'https://github.com/gustavomslopes/codificacao-e-decodificacao-huffman',
    demo: '',
  },
  {
    id: 'remedysync',
    title: 'RemedySync',
    description: {
      pt: 'Caixa organizadora de medicamentos para idosos, feita para a ONG Movita Care. Protótipo com ESP32, sensor de peso (HX711), microservos e buzzer, e app Android em Java com histórico e alertas via Wi-Fi.',
      en: 'Pill organizer box for elderly people, built for the NGO Movita Care. Prototype with an ESP32, a load cell (HX711), micro servos and a buzzer, plus a Java Android app with history and Wi-Fi alerts.',
    },
    tags: ['Java', 'Android', 'ESP32', 'IoT'],
    team: { pt: 'Equipe de 7 pessoas', en: 'Team of 7' },
    image: null,
    repo: '',
    demo: '',
  },
]
