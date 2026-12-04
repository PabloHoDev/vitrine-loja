// Imagem de compartilhamento do site (WhatsApp, LinkedIn, redes): gerada no build, como PNG estático.
import { ImageResponse } from "next/og";
import { site } from "@/config/site";
import { Assinatura, COR, TAMANHO_COMPARTILHAMENTO, fontes, imagemPublica } from "@/og/arte";

export const alt = `${site.nome}: vitrine de semijoias com pedido pelo WhatsApp`;
export const size = TAMANHO_COMPARTILHAMENTO;
export const contentType = "image/png";
// Site exportado como estático: a imagem é gerada uma vez, no build.
export const dynamic = "force-static";

export default async function Imagem() {
  const ilustracao = await imagemPublica("/pecas/lu-019-2.svg");
  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", background: COR.superficie }}>
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 600, padding: "64px 56px" }}>
        <span style={{ fontFamily: "Manrope", fontSize: 20, letterSpacing: 6, textTransform: "uppercase", color: COR.destaqueTexto }}>
          Vitrine online
        </span>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontFamily: "Fraunces", fontWeight: 500, fontSize: 64, lineHeight: 1.1, color: COR.tinta }}>
            Semijoias com pedido
          </span>
          <span
            style={{
              fontFamily: "Fraunces Itálico",
              fontStyle: "italic",
              fontWeight: 400,
              fontSize: 64,
              lineHeight: 1.1,
              color: COR.destaqueTexto,
            }}
          >
            pelo WhatsApp
          </span>
          <span style={{ fontFamily: "Manrope", fontSize: 24, marginTop: 24, color: COR.tinta }}>{site.assinatura}</span>
        </div>
        <Assinatura nome={site.nome} />
      </div>
      <img src={ilustracao} width={600} height={630} alt="" style={{ objectFit: "cover" }} />
    </div>,
    { ...size, fonts: await fontes() },
  );
}
