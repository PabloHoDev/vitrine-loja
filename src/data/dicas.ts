// Dicas de cuidado com as semijoias. O conteúdo é atualizado por aqui, sem área de escrita no site.
// Cada dica mostra a imagem de uma peça visível no site, indicada em `peca`.
export type Dica = {
  slug: string;
  titulo: string;
  resumo: string;
  passos: string[];
  peca: string;
};

export const dicas: Dica[] = [
  {
    slug: "por-ultimo",
    titulo: "A semijoia é a última a entrar",
    resumo: "Perfume, creme e maquiagem têm substâncias que podem manchar a peça com o tempo.",
    passos: ["Passe primeiro o creme e o perfume.", "Espere secar.", "Só então coloque a sua peça."],
    peca: "LU-020",
  },
  {
    slug: "longe-da-agua",
    titulo: "Na hora da água, ela fica de fora",
    resumo: "Cloro, sal e suor são os maiores inimigos do brilho da sua peça.",
    passos: ["Tire antes do banho.", "Tire antes da piscina e do mar.", "Tire também antes do treino."],
    peca: "LU-034",
  },
  {
    slug: "seca-e-separada",
    titulo: "Guarde seca e separada",
    resumo: "Peças guardadas juntas se riscam, e a umidade acelera o desgaste.",
    passos: [
      "Passe um pano macio e seco depois de usar.",
      "Guarde cada peça em um saquinho ou caixinha.",
      "Deixe longe de banheiro e de lugares úmidos.",
    ],
    peca: "LU-004",
  },
];

// Assuntos do blog que ainda vai existir (seção "Em breve"). Sem data prometida.
export const assuntosDoBlog: { titulo: string; resumo: string }[] = [
  { titulo: "Cuidados", resumo: "Mais dicas para limpar, guardar e conservar as suas semijoias." },
  { titulo: "Vídeos", resumo: "As peças em movimento, com ideias de como usar cada uma." },
  { titulo: "Cores e estilo", resumo: "Como combinar as semijoias com a paleta das suas roupas, do dia a dia às ocasiões especiais." },
];
