import { IconeInstagram, IconeWhatsapp } from "@/components/Icones";
import { Monograma } from "@/components/Monograma";
import { site } from "@/config/site";
import { linkInstagram } from "@/lib/instagram";
import { linkWhatsapp, mensagemGeral } from "@/lib/whatsapp";

export function Rodape() {
  return (
    <footer className="bg-superficie px-4 pt-14 pb-24 text-center">
      <Monograma className="mx-auto size-20" />
      <p className="mt-4 font-serif text-3xl font-medium tracking-[0.12em] uppercase">{site.nome}</p>
      <p className="mt-1 text-xs tracking-[0.35em] uppercase">{site.descritor}</p>
      <p className="mt-6 font-serif text-xl italic">{site.assinatura}</p>
      <ul className="mt-6 flex flex-col items-center justify-center gap-2 text-sm sm:flex-row sm:gap-8">
        <li>
          <a
            href={linkWhatsapp(mensagemGeral())}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 underline-offset-4 hover:underline"
          >
            <IconeWhatsapp className="size-4" />
            {site.whatsappExibicao}
          </a>
        </li>
        {site.instagram && (
          <li>
            <a
              href={linkInstagram(site.instagram)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 underline-offset-4 hover:underline"
            >
              <IconeInstagram className="size-4" />@{site.instagram}
            </a>
          </li>
        )}
        <li>{site.cidade}</li>
      </ul>
      <p className="mt-4 text-sm font-light">{site.pagamento}</p>
    </footer>
  );
}
