import { IconeWhatsapp } from "@/components/Icones";
import { linkWhatsapp, mensagemGeral } from "@/lib/whatsapp";

export function BotaoWhatsappFlutuante() {
  return (
    <a
      href={linkWhatsapp(mensagemGeral())}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className="aro-whatsapp fixed right-4 bottom-4 z-30 flex size-14 items-center justify-center rounded-full bg-tinta-forte text-fundo shadow-md transition duration-300 hover:scale-105 hover:bg-tinta"
    >
      <IconeWhatsapp className="size-7" />
    </a>
  );
}
