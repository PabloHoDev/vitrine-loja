import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { EmBreveBlog } from "@/components/EmBreveBlog";
import { FaixaRolante } from "@/components/FaixaRolante";
import { Monograma } from "@/components/Monograma";
import { IconeInstagram } from "@/components/Icones";
import { PalavraGirando } from "@/components/PalavraGirando";
import { Vitrine } from "@/components/Vitrine";
import { site } from "@/config/site";
import { categorias, departamentos, linkCategoria } from "@/data/departamentos";
import { dicas } from "@/data/dicas";
import { produtosDisponiveis } from "@/data/produtos";
import { linkInstagram } from "@/lib/instagram";
import { linkWhatsapp, mensagemGeral } from "@/lib/whatsapp";

const passos = [
  { titulo: "Escolha", texto: "Veja as peças e coloque as suas no carrinho." },
  { titulo: "Envie", texto: "Toque em “Finalizar pelo WhatsApp”. A mensagem já vai com as peças escolhidas e o total." },
  { titulo: "Combine", texto: `A ${site.responsavel} confirma a disponibilidade, o prazo, o pagamento e a entrega. ${site.entrega}` },
];

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-superficie">
        <Monograma className="monograma-fundo pointer-events-none absolute top-8 left-1/2 w-[34rem] max-w-none -translate-x-1/2 opacity-[0.09] sm:w-[44rem] lg:left-1/4" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 lg:grid-cols-2 lg:gap-14 lg:py-20">
          <div className="text-center lg:text-left">
            <p className="entrar text-xs font-medium tracking-[0.35em] text-destaque-texto uppercase">{site.cidade}</p>
            <h1 className="entrar mt-5 font-serif text-5xl leading-tight font-medium [--atraso:0.1s] sm:text-6xl xl:text-7xl">
              <span className="sr-only">Sua versão em forma de semijoias</span>
              <span aria-hidden="true">
                Sua versão em forma de{" "}
                <span className="block h-[1.25em] overflow-hidden">
                  <PalavraGirando />
                </span>
              </span>
            </h1>
            <p className="entrar mt-5 text-lg font-light [--atraso:0.2s]">{site.assinatura}</p>
            <div className="entrar mt-8 flex flex-col items-center justify-center gap-3 [--atraso:0.3s] sm:flex-row lg:justify-start">
              <a
                href="#categorias"
                className="w-full rounded-sm bg-tinta px-8 py-3.5 text-center text-sm tracking-wider text-fundo uppercase transition duration-300 hover:bg-tinta-forte active:scale-[0.98] sm:w-auto"
              >
                Ver as peças
              </a>
              <a
                href={linkWhatsapp(mensagemGeral())}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full rounded-sm border border-tinta px-8 py-3.5 text-center text-sm tracking-wider uppercase transition duration-300 hover:bg-tinta hover:text-fundo active:scale-[0.98] sm:w-auto"
              >
                Falar no WhatsApp
              </a>
            </div>
          </div>
          <div className="entrar relative mx-auto aspect-square w-full max-w-md overflow-hidden [--atraso:0.25s] lg:max-w-none">
            <Image
              src="/pecas/lu-019-2.svg"
              alt="Ilustração de um colar com pingente de pérola"
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <FaixaRolante />

      <section id="categorias" className="mx-auto max-w-6xl px-4 pt-16">
        <div className="revelar text-center">
          <p className="text-xs font-medium tracking-[0.35em] text-destaque-texto uppercase">Mostruário</p>
          <h2 className="mt-3 font-serif text-4xl font-medium sm:text-5xl">Categorias</h2>
        </div>
        <ul className="revelar-grupo mt-10 grid grid-cols-2 gap-4 lg:grid-cols-3">
          {categorias.map((c) => {
            const total = produtosDisponiveis.filter((p) => p.categoria === c.slug).length;
            return (
              <li key={c.slug}>
                <Link
                  prefetch={false}
                  href={linkCategoria(c)}
                  className="bloco-categoria group flex h-full flex-col bg-superficie text-center"
                >
                  <span className="relative block aspect-square overflow-hidden">
                    <Image
                      src={c.capa}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 33vw, 50vw"
                      className="object-cover transition duration-1000 ease-suave group-hover:scale-105"
                    />
                  </span>
                  <span className="flex flex-1 flex-col justify-center gap-1 px-2 py-4">
                    <span className="font-serif text-xl font-medium sm:text-2xl">{c.nome}</span>
                    <span className="text-xs tracking-[0.15em] uppercase">{total} peças</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <Vitrine />

      <section id="como-comprar" className="scroll-mt-28 bg-tinta px-4 py-16 text-fundo">
        <div className="mx-auto max-w-5xl">
          <h2 className="revelar text-center font-serif text-4xl font-medium">Como comprar</h2>
          <ol className="revelar-grupo mt-10 grid gap-8 sm:grid-cols-3">
            {passos.map((passo, i) => (
              <li key={passo.titulo} className="text-center">
                <span className="font-serif text-3xl text-superficie italic">{i + 1}</span>
                <h3 className="mt-1 text-sm font-medium tracking-[0.25em] uppercase">{passo.titulo}</h3>
                <p className="mt-3 font-light">{passo.texto}</p>
              </li>
            ))}
          </ol>
          <div className="revelar mx-auto mt-10 max-w-xl border-t border-fundo/30 pt-6 text-center">
            <p className="font-serif text-2xl">{site.pagamento}</p>
            <p className="mt-2 text-sm font-light">{site.pagamentoDetalhe}</p>
          </div>
        </div>
      </section>

      <section id="dicas" className="bg-superficie px-4 py-16">
        <div className="mx-auto max-w-5xl">
          <div className="revelar text-center">
            <p className="text-xs font-medium tracking-[0.35em] text-destaque-texto uppercase">Dicas</p>
            <h2 className="mt-3 font-serif text-4xl font-medium sm:text-5xl">Sua semijoia bonita por mais tempo</h2>
          </div>
          <ol className="revelar-grupo mt-10 grid gap-4 md:grid-cols-3">
            {dicas.map((dica, i) => (
              <li key={dica.slug}>
                <Link
                  prefetch={false}
                  href={`/dicas#${dica.slug}`}
                  className="flex h-full flex-col gap-2 border border-linha/50 bg-fundo p-6 transition duration-500 ease-suave hover:-translate-y-1 hover:border-tinta"
                >
                  <span className="font-serif text-3xl text-destaque-texto italic">{i + 1}</span>
                  <span className="font-serif text-2xl leading-tight font-medium">{dica.titulo}</span>
                  <span className="font-light">{dica.resumo}</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <EmBreveBlog />

      <section id="proximos-capitulos" className="mx-auto max-w-6xl scroll-mt-28 px-4 py-16">
        <div className="revelar text-center">
          <p className="text-xs font-medium tracking-[0.35em] text-destaque-texto uppercase">O futuro da marca</p>
          <h2 className="mt-3 font-serif text-4xl font-medium sm:text-5xl">Próximos capítulos</h2>
          <p className="mx-auto mt-4 max-w-xl font-light">A história {site.marca.de} começa pelas semijoias, mas não termina nelas.</p>
        </div>
        <div className="linha-capitulos mt-10 hidden h-px bg-destaque md:block" aria-hidden="true" />
        <ol className="revelar-grupo mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {departamentos.map((d, i) => (
            <li key={d.slug}>
              <div
                className={`flex h-full flex-col gap-3 border p-7 transition duration-500 ease-suave hover:-translate-y-1 ${d.ativo ? "border-tinta bg-superficie" : "border-linha/50 hover:border-tinta"}`}
              >
                <p className="text-xs font-medium tracking-[0.2em] text-destaque-texto uppercase">
                  Capítulo {i + 1} · {d.ativo ? "Agora" : "Em preparação"}
                </p>
                <h3 className="font-serif text-3xl font-medium">{d.nome}</h3>
                <p className="font-light">{d.descricao}</p>
              </div>
            </li>
          ))}
        </ol>
        {site.instagram && (
          <div className="revelar mt-10 text-center">
            <a
              href={linkInstagram(site.instagram)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-sm border border-tinta px-6 py-3 text-xs tracking-wider uppercase transition duration-300 hover:bg-tinta hover:text-fundo"
            >
              <IconeInstagram className="size-4" />
              Acompanhe no Instagram
            </a>
          </div>
        )}
      </section>
    </>
  );
}
