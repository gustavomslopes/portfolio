// Sessões de terminal exibidas nas capas dos projetos em C.
// As linhas de saída são trechos REAIS da execução dos programas
// (compilados a partir do código-fonte dos repositórios no GitHub).
//
// Tipos de linha:
//  - cmd:   comando digitado após o prompt "$"
//  - typed: texto digitado pelo usuário, após um `prefix` exibido de imediato
//  - out:   saída do programa (aparece de uma vez). `tone`: 'strong' | 'wrap'
// `cols`: largura da linha mais longa, usada para ajustar o tamanho da fonte.

export const miniSgbdSession = {
  title: '~/mini-sgbd',
  cols: 62,
  lines: [
    { kind: 'cmd', text: 'gcc BancoDeDados.c -o SGBD -lconio && ./SGBD' },
    { kind: 'out', text: '### BANCO DE DADOS ###' },
    { kind: 'out', text: '[A] Importar um arquivo' },
    { kind: 'out', text: '[B] Escrever script do inicio' },
    { kind: 'typed', prefix: 'Nome do arquivo sql: ', text: 'script.txt' },
    { kind: 'out', text: '=== BANCO: db_oficina ===', tone: 'strong' },
    { kind: 'out', text: 'TABELA: peca' },
    { kind: 'out', text: '+--------------+--------------+--------------+--------------+' },
    { kind: 'out', text: '|id_peca*      |descricao     |valor         |estoque       |', tone: 'strong' },
    { kind: 'out', text: '+--------------+--------------+--------------+--------------+' },
    { kind: 'out', text: '|1             |Filtro de Oleo|35.50         |15            |' },
    { kind: 'out', text: '+--------------+--------------+--------------+--------------+' },
    { kind: 'out', text: '|2             |Pastilha Freio|120.00        |8             |' },
    { kind: 'out', text: '+--------------+--------------+--------------+--------------+' },
    { kind: 'out', text: '|3             |Vela Ignicao  |45.00         |20            |' },
    { kind: 'out', text: '+--------------+--------------+--------------+--------------+' },
    { kind: 'out', text: '|4             |Correia Dent  |180.00        |5             |' },
    { kind: 'out', text: '+--------------+--------------+--------------+--------------+' },
  ],
}

export const huffmanSession = {
  title: '~/huffman',
  cols: 68,
  lines: [
    { kind: 'cmd', text: 'gcc codificacao.c -o cod && ./cod' },
    { kind: 'out', text: '                  TABELA DE REGISTROS', tone: 'strong' },
    { kind: 'out', text: '...' },
    { kind: 'out', text: '[E              ] SIMBOLO: 19     FREQUENCIA: 4       CODIGO: 11101' },
    { kind: 'out', text: '[LEVAREMOS      ] SIMBOLO: 6      FREQUENCIA: 5       CODIGO: 1010' },
    { kind: 'out', text: '[TEMPO          ] SIMBOLO: 4      FREQUENCIA: 5       CODIGO: 1001' },
    { kind: 'out', text: '[PARA           ] SIMBOLO: 3      FREQUENCIA: 5       CODIGO: 1000' },
    { kind: 'out', text: '[UM             ] SIMBOLO: 5      FREQUENCIA: 8       CODIGO: 1101' },
    { kind: 'out', text: '[               ] SIMBOLO: 2      FREQUENCIA: 52      CODIGO: 0' },
    {
      kind: 'out',
      text: '11110101110101100000111010111101010111011010111001101101010010100001111100000000',
      tone: 'wrap',
    },
    { kind: 'cmd', text: 'gcc decodificacao.c -o dec && ./dec' },
    { kind: 'out', text: 'AMAR E VIVER E AMAR CADA UM TERA UM TEMPO PARA CRESCER', tone: 'strong' },
  ],
}
