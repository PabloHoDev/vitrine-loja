import { IconeInstagram } from "@/components/Icones";
import { site } from "@/config/site";
import { assuntosDoBlog } from "@/data/dicas";
import { linkInstagram } from "@/lib/instagram";

// Aviso do blog que ainda vai existir. Sem data prometida. Se a loja tiver Instagram, o convite aponta para lá.
export function EmBreveBlog({ fundo = "claro" }: { fundo?: "claro" | "superficie" }) {
  return (
    <section
      id="em-breve"
      aria-labelledby="titulo-em-breve"
      className={`scroll-mt-28 px-4 py-16 ${fundo === "superficie" ? "bg-superficie" : "bg-fundo"}`}
    >
      <div className="mx-auto max-w-5xl">
        <div className="revelar text-center">
          <p className="text-xs font-medium tracking-[0.35em] text-destaque-texto uppercase">Em breve</p>
          <h2 id="titulo-em-breve" className="mt-3 font-serif text-4xl font-medium sm:text-5xl">
            O blog {site.marca.de}
          </h2>
          <p className="mx-auto mt-4 max-w-xl font-light">
            Um espaço para ir além das peças: cuidados, vídeos e ideias para combinar as semijoias com as suas roupas.
          </p>
        </div>
        <ul className="revelar-grupo mt-10 grid gap-4 md:grid-cols-3">
          {assuntosDoBlog.map((assunto) => (
            <li
              key={assunto.titulo}
              className={`flex h-full flex-col gap-2 border border-dashed border-linha p-6 ${fundo === "superficie" ? "bg-fundo" : "bg-superficie/50"}`}
            >
              <span className="text-xs font-medium tracking-[0.2em] text-destaque-texto uppercase">Em preparação</span>
              <span className="font-serif text-2xl leading-tight font-medium">{assunto.titulo}</span>
              <span className="font-light">{assunto.resumo}</span>
            </li>
          ))}
        </ul>
        {site.instagram && (
          <div className="revelar mt-10 text-center">
            <a
              href={linkInstagram(site.instagram)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-sm border border-tinta px-6 py-3 text-xs tracking-wider uppercase transition duration-300 hover:bg-tinta hover:text-fundo"
            >
              <IconeInstagram className="size-4" />
              Enquanto isso, no Instagram
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
