"use client";

import Image from "next/image";
import Link from "next/link";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { site } from "@/config/site";
import { linkPeca, produtosDisponiveis } from "@/data/produtos";
import { adicionar, alterar, contar, lerSalvo, mensagemCarrinho, resolver, total, totalPix, type ItemCarrinho } from "@/lib/carrinho";
import { moeda, parcelado } from "@/lib/moeda";
import { linkWhatsapp } from "@/lib/whatsapp";

const CHAVE = "luzir-carrinho-v1";

type Carrinho = {
  quantidade: number;
  adicionarPeca: (ref: string) => void;
  abrir: () => void;
};

const Contexto = createContext<Carrinho | null>(null);

export function useCarrinho(): Carrinho {
  const valor = useContext(Contexto);
  if (!valor) throw new Error("useCarrinho precisa estar dentro de CarrinhoProvider");
  return valor;
}

export function CarrinhoProvider({ children }: { children: React.ReactNode }) {
  const [itens, setItens] = useState<ItemCarrinho[]>([]);
  const [carregado, setCarregado] = useState(false);
  const painel = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    try {
      setItens(lerSalvo(window.localStorage.getItem(CHAVE)));
    } catch {
      // Navegador sem acesso ao armazenamento: o carrinho funciona só nesta visita.
    }
    setCarregado(true);
  }, []);

  useEffect(() => {
    if (!carregado) return;
    try {
      window.localStorage.setItem(CHAVE, JSON.stringify(itens));
    } catch {
      // Idem: sem armazenamento, nada a fazer.
    }
  }, [itens, carregado]);

  const linhas = useMemo(() => resolver(itens, produtosDisponiveis), [itens]);
  const abrir = useCallback(() => painel.current?.showModal(), []);
  const fechar = useCallback(() => painel.current?.close(), []);
  const adicionarPeca = useCallback(
    (ref: string) => {
      setItens((atual) => adicionar(atual, ref));
      abrir();
    },
    [abrir],
  );

  const valor = useMemo(() => ({ quantidade: contar(linhas), adicionarPeca, abrir }), [linhas, adicionarPeca, abrir]);

  return (
    <Contexto.Provider value={valor}>
      {children}
      <dialog
        ref={painel}
        aria-labelledby="titulo-carrinho"
        onClick={(e) => {
          if (e.target === painel.current) fechar();
        }}
        className="painel-carrinho m-0 ml-auto h-dvh max-h-none w-full max-w-md bg-fundo text-tinta backdrop:bg-tinta/50"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-linha/40 px-5 py-4">
            <h2 id="titulo-carrinho" className="font-serif text-2xl font-medium">
              Seu carrinho
            </h2>
            <button type="button" onClick={fechar} className="px-2 py-1 text-xs tracking-wider uppercase hover:text-destaque-texto">
              Fechar
            </button>
          </div>

          {linhas.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-5 px-6 text-center">
              <p className="font-light">Seu carrinho está vazio.</p>
              <button
                type="button"
                onClick={fechar}
                className="rounded-sm bg-tinta px-6 py-3 text-xs tracking-wider text-fundo uppercase hover:bg-tinta-forte"
              >
                Continuar vendo as peças
              </button>
            </div>
          ) : (
            <>
              <ul className="flex-1 divide-y divide-linha/30 overflow-y-auto px-5">
                {linhas.map(({ produto, quantidade }) => (
                  <li key={produto.ref} className="entrar py-4">
                    <div className="flex gap-3">
                      <div className="relative size-16 shrink-0 overflow-hidden bg-superficie">
                        <Image src={produto.fotos[0]} alt="" fill sizes="64px" className="object-cover" />
                      </div>
                      <div>
                        <Link prefetch={false} href={linkPeca(produto)} onClick={fechar} className="text-sm leading-snug hover:underline">
                          {produto.nome}
                        </Link>
                        <p className="mt-0.5 text-xs">Ref. {produto.ref}</p>
                      </div>
                    </div>
                    <div className="mt-3 flex items-center justify-between gap-3">
                      <div className="flex items-center border border-linha">
                        <button
                          type="button"
                          aria-label={`Diminuir quantidade: ${produto.nome}`}
                          onClick={() => setItens((a) => alterar(a, produto.ref, quantidade - 1))}
                          className="size-9 hover:bg-superficie"
                        >
                          −
                        </button>
                        <span aria-live="polite" className="w-8 text-center text-sm">
                          {quantidade}
                        </span>
                        <button
                          type="button"
                          aria-label={`Aumentar quantidade: ${produto.nome}`}
                          onClick={() => setItens((a) => alterar(a, produto.ref, quantidade + 1))}
                          className="size-9 hover:bg-superficie"
                        >
                          +
                        </button>
                      </div>
                      {site.mostrarPrecos && <p className="font-medium">{moeda.format(produto.preco * quantidade)}</p>}
                      <button
                        type="button"
                        onClick={() => setItens((a) => alterar(a, produto.ref, 0))}
                        aria-label={`Remover: ${produto.nome}`}
                        className="text-xs underline underline-offset-4 hover:text-destaque-texto"
                      >
                        Remover
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="border-t border-linha/40 bg-superficie px-5 py-4">
                {site.mostrarPrecos && (
                  <>
                    <p className="flex items-center justify-between font-medium">
                      <span>Total estimado</span>
                      <span className="text-lg">{moeda.format(total(linhas))}</span>
                    </p>
                    <p className="mt-1 text-right text-xs font-light">{parcelado(total(linhas))}</p>
                    <p className="mt-0.5 text-right text-sm font-medium text-destaque-texto">ou {moeda.format(totalPix(linhas))} no Pix</p>
                  </>
                )}
                <a
                  href={linkWhatsapp(mensagemCarrinho(linhas))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 block rounded-sm bg-tinta px-4 py-3.5 text-center text-sm tracking-wider text-fundo uppercase transition hover:bg-tinta-forte"
                >
                  Finalizar pelo WhatsApp
                </a>
                <p className="mt-3 text-xs font-light">
                  O pagamento não é feito no site. {site.pagamento} A {site.responsavel} confirma a disponibilidade, o prazo, o pagamento e
                  a entrega na conversa.
                </p>
              </div>
            </>
          )}
        </div>
      </dialog>
    </Contexto.Provider>
  );
}
