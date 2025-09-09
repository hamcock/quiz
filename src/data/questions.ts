import { Question } from '../types/quiz';

export const questions: Question[] = [
  // Parte 1 – Programação (10 questões – 40%)
  {
    id: 1,
    question: "Em uma pilha, o elemento removido é sempre:",
    options: ["O mais antigo (FIFO)", "O último inserido (LIFO)", "O menor valor", "O primeiro da fila"],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "Busca binária só funciona se:",
    options: ["O vetor estiver ordenado", "O vetor tiver números pares", "Não houver repetição de elementos", "O vetor tiver índice 0"],
    correctAnswer: 0
  },
  {
    id: 3,
    question: "A complexidade no pior caso da busca linear é:",
    options: ["O(1)", "O(n)", "O(log n)", "O(n²)"],
    correctAnswer: 1
  },
  {
    id: 4,
    question: "O algoritmo MergeSort pertence à classe:",
    options: ["Troca de vizinhos", "Divisão e conquista", "Inserção direta", "Seleção sucessiva"],
    correctAnswer: 1
  },
  {
    id: 5,
    question: "Em uma tabela hash, colisões podem ser tratadas por:",
    options: ["Árvores AVL", "Endereçamento aberto", "Notação Big-O", "Herança de classes"],
    correctAnswer: 1
  },
  {
    id: 6,
    question: "Na travessia in-order de uma árvore binária de busca, os elementos aparecem:",
    options: ["Em ordem crescente", "Em ordem decrescente", "De forma aleatória", "Apenas as folhas"],
    correctAnswer: 0
  },
  {
    id: 7,
    question: "O algoritmo SelectionSort funciona:",
    options: ["Comparando pares vizinhos", "Escolhendo o menor elemento e colocando na posição correta", "Dividindo o vetor em metades", "Através de recursão em pilhas"],
    correctAnswer: 1
  },
  {
    id: 8,
    question: "A notação Big-O serve para:",
    options: ["Definir o tamanho de um vetor", "Medir o tempo de execução assintótico de um algoritmo", "Calcular determinantes de matrizes", "Resolver integrais definidas"],
    correctAnswer: 1
  },
  {
    id: 9,
    question: "Uma fila (queue) segue o princípio:",
    options: ["LIFO (Last-In, First-Out)", "FIFO (First-In, First-Out)", "Aleatório", "Binário"],
    correctAnswer: 1
  },
  {
    id: 10,
    question: "O pior caso do QuickSort ocorre quando:",
    options: ["O pivô sempre divide o vetor ao meio", "O pivô é consistentemente o menor ou maior elemento", "O vetor está vazio", "Todos os elementos são iguais"],
    correctAnswer: 1
  },

  // Parte 2 – Estatística (10 questões – 40%)
  {
    id: 11,
    question: "O desvio padrão mede:",
    options: ["A frequência absoluta dos dados", "A dispersão dos dados em torno da média", "A média dos valores extremos", "A moda do conjunto de dados"],
    correctAnswer: 1
  },
  {
    id: 12,
    question: "A probabilidade condicional P(A|B) significa:",
    options: ["A probabilidade de A e B ocorrerem simultaneamente", "A probabilidade de A ocorrer, dado que B já ocorreu", "A probabilidade de B ocorrer, dado que A já ocorreu", "A soma das probabilidades de A e B"],
    correctAnswer: 1
  },
  {
    id: 13,
    question: "Em uma distribuição Normal Padrão, a média e a variância são, respectivamente:",
    options: ["1 e 0", "0 e 1", "-1 e 1", "1 e 2"],
    correctAnswer: 1
  },
  {
    id: 14,
    question: "Quando se deve usar o teste t em vez do teste Z?",
    options: ["Quando a população é muito grande", "Quando a variância populacional é conhecida", "Quando a variância populacional é desconhecida e o tamanho da amostra (n) é pequeno", "Quando não há uma hipótese nula"],
    correctAnswer: 2
  },
  {
    id: 15,
    question: "O Erro do Tipo I em um teste de hipóteses é:",
    options: ["Rejeitar a hipótese nula (H0) quando ela é verdadeira", "Aceitar a hipótese nula (H0) quando ela é falsa", "Escolher a estatística de teste errada", "Inverter a média com a mediana"],
    correctAnswer: 0
  },
  {
    id: 16,
    question: "O Teorema de Bayes é fundamental para:",
    options: ["Estimar a variância de uma amostra", "Atualizar a probabilidade de uma hipótese com base em novas evidências", "Calcular a média ponderada", "Definir autovalores de uma matriz"],
    correctAnswer: 1
  },
  {
    id: 17,
    question: "O teste qui-quadrado (χ²) é frequentemente usado para:",
    options: ["Comparar as variâncias de duas populações", "Testar a aderência de uma distribuição ou a independência entre variáveis categóricas", "Calcular o desvio padrão de uma amostra", "Determinar um intervalo de confiança para a média"],
    correctAnswer: 1
  },
  {
    id: 18,
    question: "Um intervalo de confiança de 95% para a média populacional significa que:",
    options: ["95% dos dados da amostra estão dentro do intervalo", "Se repetirmos o experimento várias vezes, 95% dos intervalos calculados conterão a verdadeira média populacional", "O desvio padrão é 95% do valor da média", "A probabilidade de cometer um erro do tipo II é de 5%"],
    correctAnswer: 1
  },
  {
    id: 19,
    question: "A Função Densidade de Probabilidade (PDF) para variáveis contínuas fornece:",
    options: ["A probabilidade em pontos específicos (que é sempre zero)", "A probabilidade em um intervalo, calculada através da integral da função nesse intervalo", "A soma das frequências relativas", "O valor da variância"],
    correctAnswer: 1
  },
  {
    id: 20,
    question: "A Análise de Variância (ANOVA) é usada para:",
    options: ["Comparar as médias de exatamente duas populações", "Comparar as médias de três ou mais populações simultaneamente", "Calcular intervalos de confiança para a variância", "Determinar a moda e a mediana de um conjunto de dados"],
    correctAnswer: 1
  },

  // Parte 3 – Matemática (5 questões – 20%)
  {
    id: 21,
    question: "Qual é o valor do limite: lim(x→0) sin(x)/x ?",
    options: ["0", "1", "Infinito", "-1"],
    correctAnswer: 1
  },
  {
    id: 22,
    question: "A derivada da função f(x) = 3x² + 2x - 5 é:",
    options: ["3x + 2", "6x + 2", "2x - 5", "6x - 3"],
    correctAnswer: 1
  },
  {
    id: 23,
    question: "A integral indefinida de ∫x² dx é:",
    options: ["x² + C", "x³/3 + C", "2x + C", "3x³ + C"],
    correctAnswer: 1
  },
  {
    id: 24,
    question: "O determinante da matriz [[2, 1], [3, 4]] é:",
    options: ["5", "-2", "11", "8"],
    correctAnswer: 0
  },
  {
    id: 25,
    question: "No sistema linear { x + y = 6; x - y = 2 }, qual é o valor de x?",
    options: ["2", "3", "4", "5"],
    correctAnswer: 2
  }
];
