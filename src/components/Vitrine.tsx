"use client";

import Link from "next/link";
import { useState } from "react";
import { CartaoProduto } from "@/components/CartaoProduto";
import { categorias, linkCategoria } from "@/data/departamentos";
import { pecasDaVitrine } from "@/data/produtos";

const TODAS = "todas";

// Abas na própria página: a cliente troca de categoria sem recarregar.
export function Vitrine() {
  const [aba, setAba] = useState(TODAS);
  const pecas = pecasDaVitrine(aba === TODAS ? undefined : aba);
  const atual = categorias.find((c) => c.slug === aba);
  const opcoes = [{ slug: TODAS, menu: "Destaques" }, ...categorias];

  return (
    <section aria-labelledby="titulo-vitrine" className="mx-auto max-w-6xl px-4 py-16">
      <h2 id="titulo-vitrine" className="revelar text-center font-serif text-4xl font-medium sm:text-5xl">
        A vitrine
      </h2>
      <div className="mt-7 flex justify-start overflow-x-auto border-b border-linha/40 lg:justify-center">
        <ul className="flex gap-1">
          {opcoes.map((opcao) => (
            <li key={opcao.slug}>
              <button
                type="button"
                aria-pressed={aba === opcao.slug}
                onClick={() => setAba(opcao.slug)}
                className={`relative px-4 py-3 text-xs tracking-[0.15em] whitespace-nowrap uppercase transition-colors after:absolute after:inset-x-3 after:-bottom-px after:h-0.5 after:origin-left after:bg-tinta after:transition-transform after:duration-500 after:ease-suave ${
                  aba === opcao.slug ? "font-medium after:scale-x-100" : "after:scale-x-0 hover:text-destaque-texto"
                }`}
              >
                {opcao.menu}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <ul key={aba} className="grade-viva mt-8 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">
        {pecas.map((produto) => (
          <li key={produto.ref}>
            <CartaoProduto produto={produto} />
          </li>
        ))}
      </ul>
      {atual && (
        <p className="mt-10 text-center">
          <Link
            prefetch={false}
            href={linkCategoria(atual)}
            className="inline-block rounded-sm border border-tinta px-6 py-3 text-xs tracking-wider uppercase transition hover:bg-tinta hover:text-fundo"
          >
            Ver todas: {atual.nome}
          </Link>
        </p>
      )}
    </section>
  );
}
