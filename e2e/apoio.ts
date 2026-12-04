// Dados e utilidades comuns aos testes de ponta a ponta. Tudo sai do próprio código: se o catálogo ou as regras
// mudarem, os testes acompanham.
import { site } from "../src/config/site";
import { linkPeca, produtosDisponiveis, type Produto } from "../src/data/produtos";

export { linkPeca, site };

function peca(ref: string): Produto {
  const encontrada = produtosDisponiveis.find((p) => p.ref === ref);
  if (!encontrada) throw new Error(`Peça ${ref} não está visível no catálogo`);
  return encontrada;
}

// Um anel (pede tamanho) e um colar, ambos visíveis no site.
export const anel = peca("LU-025");
export const colar = peca("LU-019");

// Valor como o site mostra, aceitando o espaço especial que o Intl usa depois do "R$".
export function reais(valor: number): RegExp {
  const texto = valor
    .toFixed(2)
    .replace(".", ",")
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return new RegExp(`R\\$\\s${texto.replace(".", "\\.")}`);
}
