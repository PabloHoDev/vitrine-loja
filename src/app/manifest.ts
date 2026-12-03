import type { MetadataRoute } from "next";
import { site } from "@/config/site";

// Manifest: permite "adicionar à tela inicial" no celular, com o nome e as cores da marca.
export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.nome} | ${site.descritor}`,
    short_name: site.nome,
    description: site.descricao,
    lang: "pt-BR",
    start_url: "/",
    display: "standalone",
    background_color: "#faf8f4",
    theme_color: "#1d2635",
    icons: [
      { src: "/icon.svg", type: "image/svg+xml", sizes: "any" },
      { src: "/apple-icon", type: "image/png", sizes: "180x180" },
    ],
  };
}
