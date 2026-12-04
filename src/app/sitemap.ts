import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { categorias, linkCategoria } from "@/data/departamentos";
import { linkPeca, produtosDisponiveis } from "@/data/produtos";

// sitemap.xml gerado no build com as páginas públicas. A conferência do pedido fica de fora: é uma ferramenta
// da loja, sem conteúdo próprio, e já tem noindex.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pagina = (caminho: string, prioridade: number) => ({ url: `${site.url}${caminho}`, priority: prioridade });
  return [
    pagina("/", 1),
    pagina("/dicas/", 0.5),
    ...categorias.map((c) => pagina(`${linkCategoria(c)}/`, 0.8)),
    ...produtosDisponiveis.map((p) => pagina(linkPeca(p), 0.6)),
  ];
}
