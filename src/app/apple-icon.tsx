// Ícone da tela inicial do iPhone (180 × 180 px), gerado no build a partir do monograma.
import { ImageResponse } from "next/og";
import { COR, monograma } from "@/og/arte";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";
// Site exportado como estático: a imagem é gerada uma vez, no build.
export const dynamic = "force-static";

export default function IconeApple() {
  return new ImageResponse(
    (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "100%", height: "100%", background: COR.tinta }}>
        <img src={monograma(COR.fundo)} width={132} height={132} alt="" />
      </div>
    ),
    size,
  );
}
