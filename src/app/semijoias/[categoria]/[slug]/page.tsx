import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BotaoAdicionar } from "@/components/BotoesCarrinho";
import { CartaoProduto } from "@/components/CartaoProduto";
import { GaleriaPeca } from "@/components/GaleriaPeca";
import { site } from "@/config/site";
import { categorias, linkCategoria } from "@/data/departamentos";
import { linkPeca, produtosDisponiveis } from "@/data/produtos";
import { jsonLdPeca, serializarJsonLd } from "@/lib/dados-estruturados";
import { moeda, parcelado } from "@/lib/moeda";
import { linkWhatsapp, mensagemPeca, pedeTamanho } from "@/lib/whatsapp";

type Props = { params: Promise<{ categoria: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return produtosDisponiveis.map((p) => ({ categoria: p.categoria, slug: p.slug }));
}

function buscar(categoria: string, slug: string) {
  return produtosDisponiveis.find((p) => p.categoria === categoria && p.slug === slug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { categoria, slug } = await params;
  const peca = buscar(categoria, slug);
  if (!peca) return {};
  return {
    title: peca.nome,
    description: `${peca.nome}. ${peca.categoria === "prata" ? "Peça" : "Semijoia"} ${site.marca.de}, com pedido pelo WhatsApp.`,
    alternates: { canonical: linkPeca(peca) },
  };
}

export default async function PaginaPeca({ params }: Props) {
  const { categoria, slug } = await params;
  const peca = buscar(categoria, slug);
  const cat = categorias.find((c) => c.slug === categoria);
  if (!peca || !cat) notFound();
  const relacionadas = produtosDisponiveis.filter((p) => p.categoria === peca.categoria && p.ref !== peca.ref).slice(0, 4);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      {/* Dados estruturados (schema.org Product). Conteúdo escapado em serializarJsonLd: ver src/lib/dados-estruturados.ts. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializarJsonLd(jsonLdPeca(peca)) }} />
      <nav aria-label="Caminho" className="text-xs tracking-wider">
        <Link prefetch={false} href="/" className="hover:text-destaque-texto">
          Início
        </Link>
        <span aria-hidden="true"> / </span>
        <Link prefetch={false} href={linkCategoria(cat)} className="hover:text-destaque-texto">
          {cat.nome}
        </Link>
      </nav>

      <article className="mt-6 grid gap-8 md:grid-cols-2 md:gap-12">
        <GaleriaPeca fotos={peca.fotos} nome={peca.nome} />

        <div className="md:py-4">
          <p className="text-xs font-medium tracking-[0.3em] text-destaque-texto uppercase">
            {peca.categoria === "prata" ? cat.nome : site.descritor}
          </p>
          <h1 className="mt-3 font-serif text-4xl leading-tight font-medium">{peca.nome}</h1>
          <p className="mt-2 text-xs tracking-wider">Ref. {peca.ref}</p>
          {site.mostrarPrecos && (
            <>
              <p className="mt-6 text-2xl font-medium">{moeda.format(peca.preco)}</p>
              <p className="mt-1 text-sm font-light">{parcelado(peca.preco)}</p>
              <p className="mt-1 font-medium text-destaque-texto">ou {moeda.format(peca.precoPix)} no Pix</p>
            </>
          )}
          <BotaoAdicionar
            refPeca={peca.ref}
            nome={peca.nome}
            className="mt-8 block w-full rounded-sm bg-tinta px-8 py-4 text-center text-sm tracking-wider text-fundo uppercase transition hover:bg-tinta-forte"
          />
          <a
            href={linkWhatsapp(mensagemPeca(peca))}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 block rounded-sm border border-tinta px-8 py-4 text-center text-sm tracking-wider uppercase transition hover:bg-tinta hover:text-fundo"
          >
            Pedir só esta pelo WhatsApp
          </a>
          <p className="mt-4 text-sm font-light">
            {pedeTamanho(peca) && "Combine o seu tamanho na conversa. "}
            {peca.categoria === "prata" && `${site.prazoPrata} `}A {site.responsavel} confirma a disponibilidade, o prazo e a entrega pelo
            WhatsApp. {site.entrega}
          </p>
          <Link prefetch={false} href="/dicas" className="mt-3 inline-block text-sm underline underline-offset-4 hover:text-destaque-texto">
            Veja como cuidar da sua peça
          </Link>
        </div>
      </article>

      {relacionadas.length > 0 && (
        <section className="mt-16">
          <h2 className="border-b border-linha/50 pb-3 font-serif text-3xl font-medium">Você também pode gostar</h2>
          <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">
            {relacionadas.map((p) => (
              <li key={p.ref}>
                <CartaoProduto produto={p} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
