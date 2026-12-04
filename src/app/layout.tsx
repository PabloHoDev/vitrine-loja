import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import { AvisoDemonstracao } from "@/components/AvisoDemonstracao";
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
  twitter: { card: "summary_large_image" },
  title: {
    default: `${site.nome} | ${site.descritor}`,
    template: `%s | ${site.nome}`,
  },
  description: site.descricao,
  // Buscadores: controlado por site.indexar (desligado na demonstração, ver docs/adr/0006).
  robots: site.indexar ? undefined : { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#1d2635",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${titulos.variable} ${texto.variable}`}>
      <body className="antialiased">
        {/* Primeiro item focável: quem navega pelo teclado pula a faixa, os contatos e o menu. */}
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-sm focus:bg-tinta focus:px-4 focus:py-3 focus:text-sm focus:text-fundo"
        >
          Pular para o conteúdo
        </a>
        <CarrinhoProvider>
          <AvisoDemonstracao />
          <BarraContato />
          <Cabecalho />
          <main id="conteudo" tabIndex={-1} className="focus:outline-none">
            {children}
          </main>
          <Rodape />
          <BotaoWhatsappFlutuante />
        </CarrinhoProvider>
      </body>
    </html>
  );
}
