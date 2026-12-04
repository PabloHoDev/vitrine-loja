import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GradePecas } from "@/components/GradePecas";
import { site } from "@/config/site";
import { categorias, linkCategoria } from "@/data/departamentos";
import { produtosDisponiveis } from "@/data/produtos";

type Props = { params: Promise<{ categoria: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return categorias.filter((c) => c.departamento === "semijoias").map((c) => ({ categoria: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { categoria } = await params;
  const atual = categorias.find((c) => c.slug === categoria);
  if (!atual) return {};
  return {
    title: atual.nome,
    description: `${atual.nome}: ${atual.slug === "prata" ? "peças femininas" : "semijoias femininas"} ${site.marca.de}, com pedido pelo WhatsApp.`,
    alternates: { canonical: `${linkCategoria(atual)}/` },
  };
}

export default async function PaginaCategoria({ params }: Props) {
  const { categoria } = await params;
  const atual = categorias.find((c) => c.slug === categoria);
  if (!atual) notFound();
  const pecas = produtosDisponiveis.filter((p) => p.categoria === atual.slug);

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <nav aria-label="Caminho" className="text-xs tracking-wider">
        <Link prefetch={false} href="/" className="hover:text-destaque-texto">
          Início
        </Link>
        <span aria-hidden="true"> / </span>
        <span>{atual.nome}</span>
      </nav>
      <h1 className="mt-4 font-serif text-4xl font-medium sm:text-5xl">{atual.nome}</h1>
      <GradePecas pecas={pecas} />
    </section>
  );
}
