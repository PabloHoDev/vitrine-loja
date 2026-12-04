// Imagem de compartilhamento de cada peça: ilustração, nome e preços. Gerada no build, uma por peça.
import { ImageResponse } from "next/og";
import { site } from "@/config/site";
import { categorias } from "@/data/departamentos";
import { produtosDisponiveis } from "@/data/produtos";
import { moeda, parcelado } from "@/lib/moeda";
import { Assinatura, COR, TAMANHO_COMPARTILHAMENTO, fontes, imagemPublica } from "@/og/arte";

export const alt = "Peça do catálogo, com nome e preço";
export const size = TAMANHO_COMPARTILHAMENTO;
export const contentType = "image/png";
// Site exportado como estático: a imagem é gerada uma vez, no build.
export const dynamic = "force-static";

export function generateStaticParams() {
  return produtosDisponiveis.map((p) => ({ categoria: p.categoria, slug: p.slug }));
}

type Props = { params: Promise<{ categoria: string; slug: string }> };

export default async function Imagem({ params }: Props) {
  const { categoria, slug } = await params;
  const peca = produtosDisponiveis.find((p) => p.categoria === categoria && p.slug === slug);
  if (!peca) throw new Error(`Peça não encontrada: ${categoria}/${slug}`);
  const cat = categorias.find((c) => c.slug === peca.categoria);
  const ilustracao = await imagemPublica(peca.fotos[1] ?? peca.fotos[0]);

  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", background: COR.fundo }}>
      <img src={ilustracao} width={630} height={630} alt="" />
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 570, padding: "56px 52px" }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontFamily: "Manrope", fontSize: 20, letterSpacing: 6, textTransform: "uppercase", color: COR.destaqueTexto }}>
            {cat?.nome ?? site.descritor}
          </span>
          <span style={{ fontFamily: "Fraunces", fontWeight: 500, fontSize: 54, lineHeight: 1.12, marginTop: 18, color: COR.tinta }}>
            {peca.nome}
          </span>
          <span style={{ fontFamily: "Manrope", fontSize: 18, marginTop: 12, color: COR.tinta }}>Ref. {peca.ref}</span>
        </div>
        {site.mostrarPrecos && (
          <div style={{ display: "flex", flexDirection: "column", borderTop: `2px solid ${COR.linha}`, paddingTop: 22 }}>
            <span style={{ fontFamily: "Fraunces", fontWeight: 500, fontSize: 46, color: COR.tinta }}>{moeda.format(peca.preco)}</span>
            <span style={{ fontFamily: "Manrope", fontSize: 20, color: COR.tinta }}>{parcelado(peca.preco)}</span>
            <span style={{ fontFamily: "Manrope", fontSize: 24, marginTop: 6, color: COR.destaqueTexto }}>
              ou {moeda.format(peca.precoPix)} no Pix
            </span>
          </div>
        )}
        <Assinatura nome={site.nome} />
      </div>
    </div>,
    { ...size, fonts: await fontes() },
  );
}
