import type { NextConfig } from "next";

// Site 100% estático: `next build` gera a pasta out/, que roda em qualquer hospedagem.
const config: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  // Gera pasta/index.html: abre em qualquer servidor, sem regra de reescrita.
  trailingSlash: true,
};

export default config;
