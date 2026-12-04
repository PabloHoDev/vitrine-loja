import { IconeInstagram, IconeWhatsapp } from "@/components/Icones";
import { site } from "@/config/site";
import { linkInstagram } from "@/lib/instagram";
import { linkWhatsapp, mensagemGeral } from "@/lib/whatsapp";

export function BarraContato() {
  return (
    <div className="bg-tinta text-fundo">
      <div className="mx-auto flex max-w-6xl items-center justify-center gap-5 px-4 py-2 text-xs lg:justify-between">
        <p className="hidden tracking-[0.2em] uppercase lg:block">
          Semijoias · {site.cidade} · {site.pagamentoCurto}
        </p>
        <ul className="flex items-center gap-5">
          <li>
            <a
              href={linkWhatsapp(mensagemGeral())}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`WhatsApp ${site.whatsappExibicao}`}
              className="flex items-center gap-1.5 py-1 hover:underline"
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
                aria-label={`Instagram @${site.instagram}`}
                className="flex items-center gap-1.5 py-1 hover:underline"
              >
                <IconeInstagram className="size-4" />@{site.instagram}
              </a>
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}
