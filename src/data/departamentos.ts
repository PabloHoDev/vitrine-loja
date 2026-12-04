// Crescimento da marca: semijoias agora; maquiagem, roupas e bolsas depois.
// Departamento inativo não tem menu nem catálogo: aparece só na seção "Próximos capítulos" da home.
export type Departamento = {
  slug: string;
  nome: string;
  ativo: boolean;
  descricao: string;
};

export const departamentos: Departamento[] = [
  {
    slug: "semijoias",
    nome: "Semijoias",
    ativo: true,
    descricao: "Onde a nossa história começa: peças para o seu dia a dia e para as datas que você quer lembrar.",
  },
  {
    slug: "maquiagem",
    nome: "Maquiagem",
    ativo: false,
    descricao: "O próximo passo é realçar o que já é seu, com o mesmo cuidado na escolha de cada produto.",
  },
  { slug: "roupas", nome: "Roupas", ativo: false, descricao: "Mais adiante, a mesma elegância natural chega ao que você veste." },
  {
    slug: "bolsas",
    nome: "Bolsas",
    ativo: false,
    descricao: "Para completar o visual, bolsas escolhidas com o mesmo olhar das nossas peças.",
  },
];

export type Categoria = {
  slug: string;
  nome: string;
  menu: string;
  departamento: string;
  capa: string;
};

const todasCategorias: Categoria[] = [
  { slug: "brincos", nome: "Brincos", menu: "Brincos", departamento: "semijoias", capa: "/pecas/lu-004-2.svg" },
  { slug: "argolas", nome: "Argolas", menu: "Argolas", departamento: "semijoias", capa: "/pecas/lu-012-2.svg" },
  { slug: "colares", nome: "Colares", menu: "Colares", departamento: "semijoias", capa: "/pecas/lu-021-2.svg" },
  { slug: "aneis", nome: "Anéis", menu: "Anéis", departamento: "semijoias", capa: "/pecas/lu-029-2.svg" },
  { slug: "pulseiras", nome: "Pulseiras e braceletes", menu: "Pulseiras", departamento: "semijoias", capa: "/pecas/lu-037-2.svg" },
  { slug: "conjuntos", nome: "Conjuntos", menu: "Conjuntos", departamento: "semijoias", capa: "/pecas/lu-043-2.svg" },
  { slug: "prata", nome: "Prata 925", menu: "Prata 925", departamento: "semijoias", capa: "/pecas/lu-051-2.svg" },
];

const ativos = departamentos.filter((d) => d.ativo).map((d) => d.slug);

export const categorias = todasCategorias.filter((c) => ativos.includes(c.departamento));

export function linkCategoria(categoria: Categoria): string {
  return `/${categoria.departamento}/${categoria.slug}`;
}
