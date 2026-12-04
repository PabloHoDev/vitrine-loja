import Image from "next/image";
import Link from "next/link";
import { BotaoAdicionar } from "@/components/BotoesCarrinho";
import { site } from "@/config/site";
import { linkPeca, type Produto } from "@/data/produtos";
import { moeda, parcelado } from "@/lib/moeda";
import { linkWhatsapp, mensagemPeca } from "@/lib/whatsapp";

const TAMANHOS = "(min-width: 1024px) 25vw, 50vw";

// nivel: o título do cartão segue a hierarquia da página (h2 logo abaixo do h1 da categoria; h3 sob um h2).
export function CartaoProduto({ produto, nivel = "h3" }: { produto: Produto; nivel?: "h2" | "h3" }) {
  const Titulo = nivel;
  const link = linkPeca(produto);
  const [primeira, segunda] = produto.fotos;
  return (
    <article className="flex h-full flex-col">
      <Link prefetch={false} href={link} className="group block">
        <div className="relative aspect-square overflow-hidden bg-superficie">
          {/* Decorativa: o nome da peça já está escrito dentro do mesmo link. */}
          <Image
            src={primeira}
            alt=""
            fill
            sizes={TAMANHOS}
            className="object-cover transition duration-700 ease-suave group-hover:scale-105"
          />
          {/* Segunda foto: troca ao passar o mouse. */}
          {segunda && (
            <Image
              src={segunda}
              alt=""
              fill
              sizes={TAMANHOS}
              className="object-cover opacity-0 transition duration-700 ease-suave group-hover:scale-105 group-hover:opacity-100"
            />
          )}
        </div>
        <Titulo className="mt-3 mb-3 text-sm leading-snug">
          <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 ease-suave group-hover:bg-[length:100%_1px]">
            {produto.nome}
          </span>
        </Titulo>
      </Link>
      <div className="mt-auto">
        {site.mostrarPrecos && (
          <div className="mb-2">
            <p className="font-medium">{moeda.format(produto.preco)}</p>
            <p className="text-xs font-light">{parcelado(produto.preco)}</p>
            <p className="mt-0.5 text-xs font-medium text-destaque-texto">{moeda.format(produto.precoPix)} no Pix</p>
          </div>
        )}
        <BotaoAdicionar
          refPeca={produto.ref}
          nome={produto.nome}
          className="block w-full rounded-sm bg-tinta px-2 py-2.5 text-center text-[0.7rem] tracking-wider text-fundo uppercase transition duration-300 hover:bg-tinta-forte active:scale-[0.97]"
        />
        <a
          href={linkWhatsapp(mensagemPeca(produto))}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1 block py-2 text-center text-xs underline underline-offset-4 transition-colors hover:text-destaque-texto"
        >
          {/* O nome acessível começa pelo texto visível (WCAG 2.5.3) e completa com a peça, só para leitor de tela. */}
          ou pedir pelo WhatsApp<span className="sr-only">: {produto.nome}</span>
        </a>
      </div>
    </article>
  );
}
