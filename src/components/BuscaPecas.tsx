"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useMemo, useRef, useState } from "react";
import { site } from "@/config/site";
import { linkPeca, produtosDisponiveis } from "@/data/produtos";
import { buscarPecas } from "@/lib/busca";
import { moeda } from "@/lib/moeda";
import { linkWhatsapp, mensagemGeral } from "@/lib/whatsapp";

const ATALHOS = [
  { rotulo: "Prata 925", busca: "prata" },
  { rotulo: "Dourado", busca: "dourado" },
];

export function BuscaPecas({ className }: { className?: string }) {
  const painel = useRef<HTMLDialogElement>(null);
  const titulo = useId();
  const [texto, setTexto] = useState("");
  const resultado = useMemo(() => buscarPecas(texto, produtosDisponiveis), [texto]);
  const buscou = texto.trim().length > 0;

  const fechar = () => {
    painel.current?.close();
    setTexto("");
  };

  return (
    <>
      <button
        type="button"
        onClick={() => painel.current?.showModal()}
        aria-label="Buscar peça pelo nome"
        className={`group p-2 hover:text-destaque-texto ${className ?? ""}`}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          aria-hidden="true"
          className="size-6 transition-transform duration-300 ease-suave group-hover:scale-110"
        >
          <circle cx="11" cy="11" r="6.5" />
          <path d="m16 16 4.5 4.5" />
        </svg>
      </button>
      <dialog
        ref={painel}
        aria-labelledby={titulo}
        onClose={() => setTexto("")}
        onClick={(e) => {
          if (e.target === painel.current) fechar();
        }}
        className="painel-busca m-0 mx-auto h-dvh max-h-none w-full max-w-2xl bg-fundo text-tinta backdrop:bg-tinta/50 sm:mt-8 sm:h-auto sm:max-h-[85dvh]"
      >
        <div className="flex h-full flex-col sm:max-h-[85dvh]">
          <div className="flex items-center justify-between border-b border-linha/40 px-5 py-4">
            <h2 id={titulo} className="font-serif text-2xl font-medium">
              Buscar peça
            </h2>
            <button type="button" onClick={fechar} className="px-2 py-1 text-xs tracking-wider uppercase hover:text-destaque-texto">
              Fechar
            </button>
          </div>
          <div className="px-5 pt-4">
            {/* autoFocus: ao abrir, o teclado já fica pronto no celular. */}
            <input
              type="search"
              autoFocus
              value={texto}
              onChange={(e) => setTexto(e.target.value)}
              placeholder="Ex.: anel coração, prata, ouro"
              aria-label="Nome da peça"
              maxLength={60}
              className="w-full rounded-sm border border-linha bg-fundo px-4 py-3 text-base outline-none placeholder:text-tinta/70 focus:border-tinta"
            />
            <div className="mt-3 flex gap-2">
              {ATALHOS.map((a) => (
                <button
                  key={a.busca}
                  type="button"
                  aria-pressed={texto === a.busca}
                  onClick={() => setTexto(a.busca)}
                  className={`rounded-sm border px-3 py-1.5 text-xs tracking-wider uppercase transition-colors ${texto === a.busca ? "border-tinta bg-tinta text-fundo" : "border-linha hover:bg-superficie"}`}
                >
                  {a.rotulo}
                </button>
              ))}
            </div>
            <p aria-live="polite" className="mt-2 min-h-5 text-xs">
              {buscou && resultado.length > 0 && `${resultado.length} ${resultado.length === 1 ? "peça encontrada" : "peças encontradas"}`}
            </p>
          </div>
          {buscou && resultado.length === 0 ? (
            <div className="px-5 py-8 text-center">
              <p className="font-light">Não encontramos essa peça no mostruário.</p>
              <a
                href={linkWhatsapp(mensagemGeral())}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-sm underline underline-offset-4 hover:text-destaque-texto"
              >
                Pergunte para a {site.responsavel} no WhatsApp
              </a>
            </div>
          ) : (
            <ul className="flex-1 divide-y divide-linha/30 overflow-y-auto px-5 pb-4">
              {resultado.map((p) => (
                <li key={p.ref}>
                  <Link prefetch={false} href={linkPeca(p)} onClick={fechar} className="group flex items-center gap-3 py-3">
                    <span className="relative size-16 shrink-0 overflow-hidden bg-superficie">
                      <Image src={p.fotos[0]} alt="" fill sizes="64px" className="object-cover" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm leading-snug group-hover:underline">{p.nome}</span>
                      {site.mostrarPrecos && <span className="mt-0.5 block text-sm font-medium">{moeda.format(p.preco)}</span>}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </dialog>
    </>
  );
}
