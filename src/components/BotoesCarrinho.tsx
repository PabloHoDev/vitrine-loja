"use client";

import { useCarrinho } from "@/components/CarrinhoProvider";

export function BotaoAbrirCarrinho({ className }: { className?: string }) {
  const { quantidade, abrir } = useCarrinho();
  return (
    <button
      type="button"
      onClick={abrir}
      aria-label={`Abrir carrinho, ${quantidade} ${quantidade === 1 ? "peça" : "peças"}`}
      className={`group relative p-2 hover:text-destaque-texto ${className ?? ""}`}
    >
      {/* A chave reinicia o balanço sempre que a quantidade muda. */}
      <svg
        key={quantidade}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className={`size-6 transition-transform duration-300 ease-suave group-hover:-translate-x-0.5 ${quantidade > 0 ? "carrinho-balanco" : ""}`}
      >
        <path d="M2.5 4h2.6l2.3 11h10.2l2-8H5.9" className={`transition-colors duration-300 ${quantidade > 0 ? "fill-destaque/35" : ""}`} />
        <circle cx="9" cy="19.5" r="1.4" />
        <circle cx="16.5" cy="19.5" r="1.4" />
      </svg>
      {quantidade > 0 && (
        <span
          key={quantidade}
          className="selo-pulso absolute -top-0.5 -right-0.5 flex size-5 items-center justify-center rounded-full bg-tinta text-[0.65rem] font-medium text-fundo"
        >
          {quantidade}
        </span>
      )}
    </button>
  );
}

export function BotaoAdicionar({ refPeca, nome, className }: { refPeca: string; nome: string; className?: string }) {
  const { adicionarPeca } = useCarrinho();
  return (
    <button type="button" onClick={() => adicionarPeca(refPeca)} aria-label={`Adicionar ao carrinho: ${nome}`} className={className}>
      Adicionar ao carrinho
    </button>
  );
}
