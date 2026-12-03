import type { Metadata } from "next";
import { ConferenciaPedido } from "@/components/ConferenciaPedido";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Conferência do pedido",
  description: `Confira peças e valores de um pedido enviado pelo WhatsApp ${site.marca.a}.`,
  robots: { index: false, follow: false },
};

export default function PaginaConferir() {
  return (
    <section className="mx-auto max-w-xl px-4 py-14">
      <p className="text-center text-xs font-medium tracking-[0.35em] text-destaque-texto uppercase">{site.marca.para}</p>
      <h1 className="mt-3 mb-8 text-center font-serif text-4xl leading-tight font-medium">Conferência do pedido</h1>
      <noscript>
        <p className="border-l-2 border-destaque bg-superficie px-4 py-3">Para conferir o pedido, ative o JavaScript do navegador.</p>
      </noscript>
      <ConferenciaPedido />
    </section>
  );
}
