import Link from "next/link";
import { BotaoAbrirCarrinho } from "@/components/BotoesCarrinho";
import { BuscaPecas } from "@/components/BuscaPecas";
import { Monograma } from "@/components/Monograma";
import { site } from "@/config/site";
import { categorias, linkCategoria } from "@/data/departamentos";

export function Cabecalho() {
  return (
    <header className="sticky top-0 z-20 border-b border-linha/30 bg-fundo">
      <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3 xl:flex-row xl:items-center xl:justify-between xl:gap-5">
        <div className="flex shrink-0 items-center justify-between gap-3">
          <Link prefetch={false} href="/" className="flex items-center gap-3" aria-label={`${site.nome}, início`}>
            <Monograma className="size-11" />
            <span className="font-serif text-xl font-medium tracking-[0.12em] whitespace-nowrap uppercase">{site.nome}</span>
          </Link>
          <div className="flex items-center xl:hidden">
            <BuscaPecas />
            <BotaoAbrirCarrinho />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <nav aria-label="Menu" className="max-w-full overflow-x-auto">
            <ul className="flex gap-5 text-xs tracking-[0.15em] whitespace-nowrap uppercase xl:gap-2.5 xl:text-[0.7rem] xl:tracking-[0.03em]">
              {categorias.map((c) => (
                <li key={c.slug}>
                  <Link prefetch={false} href={linkCategoria(c)} className="inline-block py-2 hover:text-destaque-texto">
                    {c.menu}
                  </Link>
                </li>
              ))}
              <li>
                <Link prefetch={false} href="/dicas" className="inline-block py-2 hover:text-destaque-texto">
                  Dicas
                </Link>
              </li>
              <li>
                <Link prefetch={false} href="/#como-comprar" className="inline-block py-2 hover:text-destaque-texto">
                  Como comprar
                </Link>
              </li>
              <li>
                <Link prefetch={false} href="/#proximos-capitulos" className="inline-block py-2 hover:text-destaque-texto">
                  Próximos capítulos
                </Link>
              </li>
            </ul>
          </nav>
          <div className="hidden items-center xl:flex">
            <BuscaPecas />
            <BotaoAbrirCarrinho />
          </div>
        </div>
      </div>
      <div className="barra-leitura absolute inset-x-0 -bottom-px h-0.5 bg-destaque" aria-hidden="true" />
    </header>
  );
}
