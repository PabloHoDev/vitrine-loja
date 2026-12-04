import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { EmBreveBlog } from "@/components/EmBreveBlog";
import { dicas } from "@/data/dicas";
import { linkPeca, produtosDisponiveis } from "@/data/produtos";

export const metadata: Metadata = {
  title: "Dicas de cuidado",
  description: "Três cuidados simples para preservar as suas semijoias por mais tempo.",
  alternates: { canonical: "/dicas/" },
};

export default function PaginaDicas() {
  return (
    <>
      <section className="bg-superficie px-4 py-14 text-center">
        <p className="entrar text-xs font-medium tracking-[0.35em] text-destaque-texto uppercase">Dicas</p>
        <h1 className="entrar mt-3 font-serif text-5xl leading-tight font-medium [--atraso:0.1s]">Sua semijoia bonita por mais tempo</h1>
        <p className="entrar mx-auto mt-4 max-w-xl text-lg font-light [--atraso:0.2s]">Três cuidados simples que cabem na sua rotina.</p>
      </section>

      <ol className="mx-auto max-w-5xl px-4 py-14">
        {dicas.map((dica, i) => {
          const peca = produtosDisponiveis.find((p) => p.ref === dica.peca);
          if (!peca) return null;
          return (
            <li
              key={dica.slug}
              id={dica.slug}
              className="revelar scroll-mt-28 grid items-center gap-6 border-b border-linha/40 py-10 first:pt-0 last:border-b-0 md:grid-cols-2 md:gap-12"
            >
              <Link prefetch={false} href={linkPeca(peca)} className={`group block ${i % 2 === 1 ? "md:order-2" : ""}`}>
                <span className="relative block aspect-square overflow-hidden bg-superficie">
                  <Image
                    src={peca.fotos[0]}
                    alt={peca.nome}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition duration-1000 ease-suave group-hover:scale-105"
                  />
                </span>
                <span className="mt-2 block text-xs underline-offset-4 group-hover:underline">Na foto: {peca.nome}</span>
              </Link>
              <div>
                <span className="font-serif text-5xl text-destaque-texto italic">{i + 1}</span>
                <h2 className="mt-2 font-serif text-4xl leading-tight font-medium">{dica.titulo}</h2>
                <p className="mt-3 text-lg font-light">{dica.resumo}</p>
                <ul className="mt-5 flex flex-col gap-2">
                  {dica.passos.map((passo) => (
                    <li key={passo} className="border-l-2 border-destaque pl-3">
                      {passo}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ol>

      <EmBreveBlog fundo="superficie" />
    </>
  );
}
