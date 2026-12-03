import { site } from "@/config/site";

const FRASES = ["Feitas para iluminar", "Leveza", "Acabamento cuidadoso", "Pedido pelo WhatsApp", site.pagamentoCurto, site.cidade];

function Trecho() {
  return (
    <ul className="flex shrink-0 items-center">
      {[...FRASES, ...FRASES].map((frase, i) => (
        <li key={i} className="flex items-center">
          <span className="px-6 font-serif text-lg italic sm:text-xl">{frase}</span>
          <svg viewBox="0 0 24 24" className="size-3 fill-destaque" aria-hidden="true">
            <path d="M12 0c1 7 4 10 12 12-8 2-11 5-12 12-1-7-4-10-12-12 8-2 11-5 12-12Z" />
          </svg>
        </li>
      ))}
    </ul>
  );
}

// Decorativa: as frases já aparecem no restante da página.
export function FaixaRolante() {
  return (
    <div className="faixa border-y border-linha/40 py-3" aria-hidden="true">
      <div className="faixa-trilho">
        <Trecho />
        <Trecho />
      </div>
    </div>
  );
}
