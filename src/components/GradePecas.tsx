"use client";

import { useMemo, useState } from "react";
import { CartaoProduto } from "@/components/CartaoProduto";
import { site } from "@/config/site";
import type { Produto } from "@/data/produtos";

type Ordem = "destaque" | "menor" | "maior";

export function GradePecas({ pecas }: { pecas: Produto[] }) {
  const [ordem, setOrdem] = useState<Ordem>("destaque");

  const visiveis = useMemo(() => {
    if (ordem === "menor") return [...pecas].sort((a, b) => a.preco - b.preco);
    if (ordem === "maior") return [...pecas].sort((a, b) => b.preco - a.preco);
    return pecas;
  }, [pecas, ordem]);

  return (
    <>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-b border-linha/50 pb-3 text-sm">
        <p aria-live="polite">{visiveis.length} peças</p>
        {site.mostrarPrecos && (
          <label className="flex items-center gap-2">
            Ordenar
            <select
              value={ordem}
              onChange={(e) => setOrdem(e.target.value as Ordem)}
              className="rounded-sm border border-linha bg-fundo px-2 py-1.5"
            >
              <option value="destaque">Destaques</option>
              <option value="menor">Menor preço</option>
              <option value="maior">Maior preço</option>
            </select>
          </label>
        )}
      </div>
      <ul key={ordem} className="grade-viva mt-6 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">
        {visiveis.map((produto) => (
          <li key={produto.ref}>
            <CartaoProduto produto={produto} nivel="h2" />
          </li>
        ))}
      </ul>
    </>
  );
}
