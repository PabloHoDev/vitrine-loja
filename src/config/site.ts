// Dados da loja usados em todo o site. Trocar de loja é editar este arquivo, os tokens em globals.css e o catálogo.
// A Luzir Semijoias é uma marca fictícia: nome, contatos, regras e valores abaixo são de demonstração.

// Regras de pagamento. O preço do cartão já inclui a taxa da maquininha; no Pix o preço é menor.
const parcelasMax = 4;
const parcelasMenor = 2;
const valorParaParcelasMax = 200;
const freteGratisAPartirDe = 200;

const reais = (valor: number) => `R$ ${valor}`;

const nome = "Luzir";
// Gênero do nome da marca: "o Ateliê", "a Loja". Os textos com preposição saem daqui, para trocar de loja sem erro de concordância.
// "as" mantém o tipo com as duas opções (sem estreitar), para o código valer para qualquer marca.
const artigo = "a" as "o" | "a";

export const site = {
  nome,
  marca: {
    de: `d${artigo} ${nome}`,
    para: `para ${artigo} ${nome}`,
    a: `${artigo === "o" ? "ao" : "à"} ${nome}`,
  },
  descritor: "Semijoias",
  assinatura: "Peças leves para iluminar o seu dia.",
  descricao: "Semijoias com acabamento cuidadoso para o dia a dia e para as datas especiais. Veja as peças e faça o pedido pelo WhatsApp.",
  cidade: "São Paulo/SP",
  // Endereço oficial: links de conferência, canônicos, sitemap e prévias apontam sempre para cá.
  url: "https://vitrine-loja-crowstack.vercel.app",
  // Prefixo das referências das peças (LU-001). A conferência do pedido só aceita referências com ele.
  prefixoRef: "LU",
  // Quem atende no WhatsApp (pessoa fictícia).
  responsavel: "Lia",
  entrega: `Entregamos em São Paulo de segunda a sábado: grátis nas compras a partir de ${reais(freteGratisAPartirDe)}. Abaixo desse valor, a taxa é combinada na conversa.`,
  prazoPrata: "Peça feita sob encomenda: prazo de 1 semana.",
  // Número fictício: o link abre o WhatsApp, mas não chega a ninguém.
  whatsapp: "5511900000000",
  whatsappExibicao: "(11) 90000-0000",
  // Perfil do Instagram, sem o @. null esconde os links: a demonstração não tem perfil próprio, e um nome
  // inventado poderia ser registrado por terceiros e receber clientes enganados.
  instagram: null as string | null,
  pagamento: `Aceitamos cartão, parcelando em até ${parcelasMax}x sem juros.`,
  pagamentoCurto: `Cartão em até ${parcelasMax}x sem juros`,
  pagamentoDetalhe: `Até ${parcelasMenor}x em compras abaixo de ${reais(valorParaParcelasMax)}. No Pix, o preço é menor.`,
  parcelasMax,
  parcelasMenor,
  valorParaParcelasMax,
  mostrarPrecos: true,
  // Aparecer nos buscadores (robots e meta robots). Desligado: uma loja fictícia não deve disputar busca com
  // lojas reais. Ver docs/adr/0006-demonstracao-sem-indexacao.md.
  indexar: false,
  // Modo demonstração: faixa de aviso em todas as páginas, com link para o código. Numa loja real, null.
  demonstracao: { repositorio: "https://github.com/PabloHoDev/vitrine-loja" } as { repositorio: string } | null,
} as const;
