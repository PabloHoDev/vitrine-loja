import { site } from "@/config/site";

// Faixa do modo demonstração: deixa claro, em todas as páginas, que a loja é fictícia e os pedidos não chegam
// a ninguém. Some quando site.demonstracao é null (loja real).
export function AvisoDemonstracao() {
  if (!site.demonstracao) return null;
  return (
    <div role="note" aria-label="Aviso de demonstração" className="bg-destaque-texto text-fundo">
      <p className="mx-auto max-w-6xl px-4 py-2 text-center text-xs leading-relaxed">
        <strong className="font-medium">Loja fictícia, feita para portfólio.</strong> Peças, preços e contatos são de demonstração e os
        pedidos não chegam a ninguém.{" "}
        <a
          href={site.demonstracao.repositorio}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium whitespace-nowrap underline underline-offset-2"
        >
          Ver o código no GitHub
        </a>
      </p>
    </div>
  );
}
