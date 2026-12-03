import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import { BarraContato } from "@/components/BarraContato";
import { BotaoWhatsappFlutuante } from "@/components/BotaoWhatsappFlutuante";
import { Cabecalho } from "@/components/Cabecalho";
import { CarrinhoProvider } from "@/components/CarrinhoProvider";
import { Rodape } from "@/components/Rodape";
import { site } from "@/config/site";
import "./globals.css";

const titulos = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--fonte-titulos",
});

const texto = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--fonte-texto",
});

export const metadata: Metadata = {
  // Base dos endereços absolutos das imagens de compartilhamento.
  metadataBase: new URL(site.url),
  openGraph: { siteName: site.nome, locale: "pt_BR", type: "website" },
  title: {
    default: `${site.nome} | ${site.descritor}`,
    template: `%s | ${site.nome}`,
  },
  description: site.descricao,
  // Rascunho: tirar na etapa de lançamento, com domínio e catálogo aprovados.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#1d2635",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${titulos.variable} ${texto.variable}`}>
      <body className="antialiased">
        <CarrinhoProvider>
          <BarraContato />
          <Cabecalho />
          <main>{children}</main>
          <Rodape />
          <BotaoWhatsappFlutuante />
        </CarrinhoProvider>
      </body>
    </html>
  );
}
