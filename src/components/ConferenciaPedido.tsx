"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/config/site";
import { linkPeca, produtos, produtosDisponiveis } from "@/data/produtos";
import { total, totalPix } from "@/lib/carrinho";
import { lerConferencia, type Conferencia } from "@/lib/conferencia";
import { moeda, parcelado } from "@/lib/moeda";

// O pedido vem no endereço (depois do #), que nunca sai do aparelho de quem abre.
export function ConferenciaPedido() {
  const [conferencia, setConferencia] = useState<Conferencia | null>(null);

  useEffect(() => {
    const ler = () => setConferencia(lerConferencia(window.location.hash, produtos, produtosDisponiveis));
    ler();
    window.addEventListener("hashchange", ler);
    return () => window.removeEventListener("hashchange", ler);
  }, []);

  if (!conferencia) return <p className="text-center font-light">Conferindo o pedido…</p>;

  if (!conferencia.valida) {
    return (
      <p role="alert" className="border-l-2 border-destaque bg-superficie px-4 py-3">
        Este link foi alterado ou tem peças que não existem no catálogo. Não dá para conferir este pedido. Peça à cliente para montar e
        enviar o pedido de novo pelo site.
      </p>
    );
  }

  const { linhas, indisponiveis } = conferencia;
  const cartao = total(linhas);

  return (
    <div className="flex flex-col gap-6">
      <p className="border-l-2 border-tinta-forte bg-superficie px-4 py-3">
        Valores calculados agora pelo catálogo do site, a partir das peças do pedido.{" "}
        <strong className="font-medium">Cobre por estes valores</strong>, mesmo que a mensagem diga outra coisa.
      </p>

      {indisponiveis.length > 0 && (
        <div role="alert" className="border-l-2 border-destaque bg-superficie px-4 py-3">
          <p>Fora do site hoje (vendida ou retirada), sem valor na conta:</p>
          <ul className="mt-1 list-disc pl-5">
            {indisponiveis.map((p) => (
              <li key={p.ref}>
                {p.nome} (ref. {p.ref})
              </li>
            ))}
          </ul>
        </div>
      )}

      {linhas.length > 0 && (
        <>
          <ul className="divide-y divide-linha/30 border-y border-linha/30">
            {linhas.map(({ produto, quantidade }) => (
              <li key={produto.ref} className="flex items-center gap-3 py-3">
                <div className="relative size-14 shrink-0 overflow-hidden bg-superficie">
                  <Image src={produto.fotos[0]} alt="" fill sizes="56px" className="object-cover" />
                </div>
                <div className="flex-1">
                  <Link prefetch={false} href={linkPeca(produto)} className="text-sm leading-snug hover:underline">
                    {produto.nome}
                  </Link>
                  <p className="mt-0.5 text-xs">
                    Ref. {produto.ref} · {quantidade}x {moeda.format(produto.preco)}
                  </p>
                </div>
                <p className="text-right font-medium">{moeda.format(produto.preco * quantidade)}</p>
              </li>
            ))}
          </ul>

          <div className="bg-superficie px-4 py-4">
            <p className="flex items-center justify-between font-medium">
              <span>Total no cartão</span>
              <span className="text-lg">{moeda.format(cartao)}</span>
            </p>
            <p className="mt-1 text-right text-xs font-light">{parcelado(cartao)}</p>
            <p className="mt-3 flex items-center justify-between font-medium text-destaque-texto">
              <span>Total no Pix</span>
              <span className="text-lg">{moeda.format(totalPix(linhas))}</span>
            </p>
          </div>
        </>
      )}

      <p className="text-xs font-light">
        Os valores são os de hoje no site. Em pedido enviado antes de uma mudança de preço, vale o que foi combinado na conversa.{" "}
        {site.entrega}
      </p>
    </div>
  );
}
