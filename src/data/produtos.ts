// Catálogo de demonstração da Luzir: peças, preços e ilustrações são fictícios.
// Só dados públicos aqui: custo, margem e fornecedor nunca entram neste arquivo.
// As imagens são geradas por `npm run ilustracoes` (scripts/gerar-ilustracoes.mts) a partir deste catálogo.
export type Produto = {
  ref: string;
  slug: string;
  nome: string;
  categoria: "aneis" | "argolas" | "brincos" | "colares" | "conjuntos" | "pulseiras" | "prata";
  preco: number;
  precoPix: number;
  disponivel: boolean;
  fotos: string[];
};

// Duas vistas por peça: /pecas/lu-001-1.svg e /pecas/lu-001-2.svg.
function ilustracoes(ref: string, vistas = 2): string[] {
  return Array.from({ length: vistas }, (_, i) => `/pecas/${ref.toLowerCase()}-${i + 1}.svg`);
}

// Uma peça por linha, como uma tabela: o Prettier não quebra esta lista.
// prettier-ignore
export const produtos: Produto[] = [
  { ref: "LU-001", slug: "brinco-gota-lisa", nome: "Brinco gota lisa", categoria: "brincos", preco: 129.9, precoPix: 118.9, disponivel: true, fotos: ilustracoes("LU-001") },
  { ref: "LU-002", slug: "brinco-ponto-de-luz-4-mm", nome: "Brinco ponto de luz 4 mm", categoria: "brincos", preco: 99.9, precoPix: 90.9, disponivel: true, fotos: ilustracoes("LU-002") },
  { ref: "LU-003", slug: "brinco-coracao-vazado", nome: "Brinco coração vazado", categoria: "brincos", preco: 119.9, precoPix: 109.9, disponivel: true, fotos: ilustracoes("LU-003") },
  { ref: "LU-004", slug: "brinco-perola-com-halo-cravejado", nome: "Brinco pérola com halo cravejado", categoria: "brincos", preco: 149.9, precoPix: 136.9, disponivel: true, fotos: ilustracoes("LU-004") },
  { ref: "LU-005", slug: "brinco-estrela-cravejada", nome: "Brinco estrela cravejada", categoria: "brincos", preco: 109.9, precoPix: 100.9, disponivel: true, fotos: ilustracoes("LU-005") },
  { ref: "LU-006", slug: "brinco-lua-crescente", nome: "Brinco lua crescente", categoria: "brincos", preco: 119.9, precoPix: 109.9, disponivel: true, fotos: ilustracoes("LU-006") },
  { ref: "LU-007", slug: "brinco-flor-de-zirconias", nome: "Brinco flor de zircônias", categoria: "brincos", preco: 139.9, precoPix: 127.9, disponivel: true, fotos: ilustracoes("LU-007") },
  { ref: "LU-008", slug: "brinco-gota-com-pedra-azul", nome: "Brinco gota com pedra azul", categoria: "brincos", preco: 159.9, precoPix: 146.9, disponivel: true, fotos: ilustracoes("LU-008") },
  { ref: "LU-009", slug: "argola-lisa-media-3-cm", nome: "Argola lisa média, 3 cm", categoria: "argolas", preco: 139.9, precoPix: 127.9, disponivel: true, fotos: ilustracoes("LU-009") },
  { ref: "LU-010", slug: "argola-fina-2-cm", nome: "Argola fina, 2 cm", categoria: "argolas", preco: 99.9, precoPix: 90.9, disponivel: true, fotos: ilustracoes("LU-010") },
  { ref: "LU-011", slug: "argola-cravejada-pequena", nome: "Argola cravejada pequena", categoria: "argolas", preco: 149.9, precoPix: 136.9, disponivel: true, fotos: ilustracoes("LU-011") },
  { ref: "LU-012", slug: "argola-torcida-grande", nome: "Argola torcida grande", categoria: "argolas", preco: 169.9, precoPix: 155.9, disponivel: true, fotos: ilustracoes("LU-012") },
  { ref: "LU-013", slug: "argola-com-pingente-de-gota", nome: "Argola com pingente de gota", categoria: "argolas", preco: 159.9, precoPix: 146.9, disponivel: true, fotos: ilustracoes("LU-013") },
  { ref: "LU-014", slug: "argola-dupla-entrelacada", nome: "Argola dupla entrelaçada", categoria: "argolas", preco: 179.9, precoPix: 164.9, disponivel: true, fotos: ilustracoes("LU-014") },
  { ref: "LU-015", slug: "argola-tubo-larga", nome: "Argola tubo larga", categoria: "argolas", preco: 159.9, precoPix: 146.9, disponivel: true, fotos: ilustracoes("LU-015") },
  { ref: "LU-016", slug: "argola-com-perola", nome: "Argola com pérola", categoria: "argolas", preco: 149.9, precoPix: 136.9, disponivel: true, fotos: ilustracoes("LU-016") },
  { ref: "LU-017", slug: "colar-ponto-de-luz-45-cm", nome: "Colar ponto de luz, 45 cm", categoria: "colares", preco: 159.9, precoPix: 146.9, disponivel: true, fotos: ilustracoes("LU-017") },
  { ref: "LU-018", slug: "colar-coracao-liso-40-cm", nome: "Colar coração liso, 40 cm", categoria: "colares", preco: 149.9, precoPix: 136.9, disponivel: true, fotos: ilustracoes("LU-018") },
  { ref: "LU-019", slug: "colar-perola-unica-42-cm", nome: "Colar pérola única, 42 cm", categoria: "colares", preco: 139.9, precoPix: 127.9, disponivel: true, fotos: ilustracoes("LU-019") },
  { ref: "LU-020", slug: "colar-riviera-fina-38-cm", nome: "Colar riviera fina, 38 cm", categoria: "colares", preco: 229.9, precoPix: 210.9, disponivel: true, fotos: ilustracoes("LU-020") },
  { ref: "LU-021", slug: "colar-medalha-com-estrela", nome: "Colar medalha com estrela", categoria: "colares", preco: 179.9, precoPix: 164.9, disponivel: true, fotos: ilustracoes("LU-021") },
  { ref: "LU-022", slug: "colar-gota-cravejada", nome: "Colar gota cravejada", categoria: "colares", preco: 189.9, precoPix: 173.9, disponivel: true, fotos: ilustracoes("LU-022") },
  { ref: "LU-023", slug: "colar-lua-crescente-45-cm", nome: "Colar lua crescente, 45 cm", categoria: "colares", preco: 169.9, precoPix: 155.9, disponivel: true, fotos: ilustracoes("LU-023") },
  { ref: "LU-024", slug: "colar-flor-com-pedra-verde", nome: "Colar flor com pedra verde", categoria: "colares", preco: 199.9, precoPix: 182.9, disponivel: true, fotos: ilustracoes("LU-024") },
  { ref: "LU-025", slug: "anel-solitario-fino", nome: "Anel solitário fino", categoria: "aneis", preco: 119.9, precoPix: 109.9, disponivel: true, fotos: ilustracoes("LU-025") },
  { ref: "LU-026", slug: "anel-meia-alianca-cravejado", nome: "Anel meia aliança cravejado", categoria: "aneis", preco: 139.9, precoPix: 127.9, disponivel: true, fotos: ilustracoes("LU-026") },
  { ref: "LU-027", slug: "anel-coracao-cravejado", nome: "Anel coração cravejado", categoria: "aneis", preco: 149.9, precoPix: 136.9, disponivel: true, fotos: ilustracoes("LU-027") },
  { ref: "LU-028", slug: "anel-aparador-liso", nome: "Anel aparador liso", categoria: "aneis", preco: 89.9, precoPix: 81.9, disponivel: true, fotos: ilustracoes("LU-028") },
  { ref: "LU-029", slug: "anel-pedra-oval-azul", nome: "Anel pedra oval azul", categoria: "aneis", preco: 169.9, precoPix: 155.9, disponivel: true, fotos: ilustracoes("LU-029") },
  { ref: "LU-030", slug: "anel-trama-dupla", nome: "Anel trama dupla", categoria: "aneis", preco: 129.9, precoPix: 118.9, disponivel: true, fotos: ilustracoes("LU-030") },
  { ref: "LU-031", slug: "anel-flor-delicada", nome: "Anel flor delicada", categoria: "aneis", preco: 129.9, precoPix: 118.9, disponivel: true, fotos: ilustracoes("LU-031") },
  { ref: "LU-032", slug: "anel-gota-com-pedra-verde", nome: "Anel gota com pedra verde", categoria: "aneis", preco: 159.9, precoPix: 146.9, disponivel: true, fotos: ilustracoes("LU-032") },
  { ref: "LU-033", slug: "pulseira-riviera-17-cm", nome: "Pulseira riviera, 17 cm", categoria: "pulseiras", preco: 219.9, precoPix: 201.9, disponivel: true, fotos: ilustracoes("LU-033") },
  { ref: "LU-034", slug: "pulseira-elos-finos-18-cm", nome: "Pulseira elos finos, 18 cm", categoria: "pulseiras", preco: 129.9, precoPix: 118.9, disponivel: true, fotos: ilustracoes("LU-034") },
  { ref: "LU-035", slug: "pulseira-com-pingente-de-coracao", nome: "Pulseira com pingente de coração", categoria: "pulseiras", preco: 139.9, precoPix: 127.9, disponivel: true, fotos: ilustracoes("LU-035") },
  { ref: "LU-036", slug: "bracelete-liso-aberto", nome: "Bracelete liso aberto", categoria: "pulseiras", preco: 179.9, precoPix: 164.9, disponivel: true, fotos: ilustracoes("LU-036") },
  { ref: "LU-037", slug: "pulseira-de-perolas", nome: "Pulseira de pérolas", categoria: "pulseiras", preco: 149.9, precoPix: 136.9, disponivel: true, fotos: ilustracoes("LU-037") },
  { ref: "LU-038", slug: "pulseira-com-pingente-de-estrela", nome: "Pulseira com pingente de estrela", categoria: "pulseiras", preco: 139.9, precoPix: 127.9, disponivel: true, fotos: ilustracoes("LU-038") },
  { ref: "LU-039", slug: "bracelete-cravejado-fino", nome: "Bracelete cravejado fino", categoria: "pulseiras", preco: 229.9, precoPix: 210.9, disponivel: true, fotos: ilustracoes("LU-039") },
  { ref: "LU-040", slug: "pulseira-com-pingente-de-lua", nome: "Pulseira com pingente de lua", categoria: "pulseiras", preco: 139.9, precoPix: 127.9, disponivel: true, fotos: ilustracoes("LU-040") },
  { ref: "LU-041", slug: "conjunto-ponto-de-luz", nome: "Conjunto ponto de luz", categoria: "conjuntos", preco: 219.9, precoPix: 201.9, disponivel: true, fotos: ilustracoes("LU-041") },
  { ref: "LU-042", slug: "conjunto-coracao", nome: "Conjunto coração", categoria: "conjuntos", preco: 239.9, precoPix: 219.9, disponivel: true, fotos: ilustracoes("LU-042") },
  { ref: "LU-043", slug: "conjunto-gota", nome: "Conjunto gota", categoria: "conjuntos", preco: 249.9, precoPix: 228.9, disponivel: true, fotos: ilustracoes("LU-043") },
  { ref: "LU-044", slug: "conjunto-perola", nome: "Conjunto pérola", categoria: "conjuntos", preco: 229.9, precoPix: 210.9, disponivel: true, fotos: ilustracoes("LU-044") },
  { ref: "LU-045", slug: "conjunto-estrela", nome: "Conjunto estrela", categoria: "conjuntos", preco: 239.9, precoPix: 219.9, disponivel: true, fotos: ilustracoes("LU-045") },
  { ref: "LU-046", slug: "conjunto-lua-crescente", nome: "Conjunto lua crescente", categoria: "conjuntos", preco: 239.9, precoPix: 219.9, disponivel: true, fotos: ilustracoes("LU-046") },
  { ref: "LU-047", slug: "conjunto-flor", nome: "Conjunto flor", categoria: "conjuntos", preco: 259.9, precoPix: 238.9, disponivel: true, fotos: ilustracoes("LU-047") },
  { ref: "LU-048", slug: "conjunto-gota-com-pedra-azul", nome: "Conjunto gota com pedra azul", categoria: "conjuntos", preco: 279.9, precoPix: 256.9, disponivel: true, fotos: ilustracoes("LU-048") },
  { ref: "LU-049", slug: "brinco-ponto-de-luz-prata-925", nome: "Brinco ponto de luz, prata 925", categoria: "prata", preco: 119.9, precoPix: 109.9, disponivel: true, fotos: ilustracoes("LU-049") },
  { ref: "LU-050", slug: "argola-lisa-pequena-prata-925", nome: "Argola lisa pequena, prata 925", categoria: "prata", preco: 129.9, precoPix: 118.9, disponivel: true, fotos: ilustracoes("LU-050") },
  { ref: "LU-051", slug: "colar-coracao-prata-925", nome: "Colar coração, prata 925", categoria: "prata", preco: 179.9, precoPix: 164.9, disponivel: true, fotos: ilustracoes("LU-051") },
  { ref: "LU-052", slug: "anel-liso-prata-925", nome: "Anel liso, prata 925", categoria: "prata", preco: 109.9, precoPix: 100.9, disponivel: true, fotos: ilustracoes("LU-052") },
  { ref: "LU-053", slug: "pulseira-elos-finos-prata-925", nome: "Pulseira elos finos, prata 925", categoria: "prata", preco: 159.9, precoPix: 146.9, disponivel: true, fotos: ilustracoes("LU-053") },
  { ref: "LU-054", slug: "conjunto-gota-prata-925", nome: "Conjunto gota, prata 925", categoria: "prata", preco: 259.9, precoPix: 238.9, disponivel: true, fotos: ilustracoes("LU-054") },
  { ref: "LU-055", slug: "brinco-estrela-prata-925", nome: "Brinco estrela, prata 925", categoria: "prata", preco: 119.9, precoPix: 109.9, disponivel: true, fotos: ilustracoes("LU-055") },
  { ref: "LU-056", slug: "anel-meia-alianca-prata-925", nome: "Anel meia aliança, prata 925", categoria: "prata", preco: 149.9, precoPix: 136.9, disponivel: true, fotos: ilustracoes("LU-056") },
  // Aguardando foto: fica fora do site até ganhar uma imagem.
  { ref: "LU-057", slug: "colar-gravata-com-franjas", nome: "Colar gravata com franjas", categoria: "colares", preco: 199.9, precoPix: 182.9, disponivel: true, fotos: [] },
  // Esgotada: some do site, mas a conferência de um pedido antigo ainda a reconhece.
  { ref: "LU-058", slug: "anel-tricolor-entrelacado", nome: "Anel tricolor entrelaçado", categoria: "aneis", preco: 149.9, precoPix: 136.9, disponivel: false, fotos: ilustracoes("LU-058") },
];

// Endereço da página da peça. Todo link para peça sai daqui (páginas, carrinho, sitemap, dados estruturados).
export function linkPeca(peca: Pick<Produto, "categoria" | "slug">): string {
  return `/semijoias/${peca.categoria}/${peca.slug}/`;
}

// Só aparece no site a peça disponível e com foto. Basta preencher `fotos` para ela entrar.
export const produtosDisponiveis = produtos.filter((p) => p.disponivel && p.fotos.length > 0);

const POR_VITRINE = 8;

// Sem categoria: mostra um pouco de cada uma, para a vitrine da home ter variedade.
export function pecasDaVitrine(categoria?: string): Produto[] {
  if (categoria) return produtosDisponiveis.filter((p) => p.categoria === categoria).slice(0, POR_VITRINE);
  const cats = [...new Set(produtosDisponiveis.map((p) => p.categoria))];
  const rodadas = [0, 1].flatMap((i) => cats.map((c) => produtosDisponiveis.filter((p) => p.categoria === c)[i]));
  return rodadas.filter(Boolean).slice(0, POR_VITRINE);
}
