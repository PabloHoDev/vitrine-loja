import { categorias } from "@/data/departamentos";
import type { Produto } from "@/data/produtos";

const PALAVRAS_VAZIAS = new Set(["a", "as", "o", "os", "de", "da", "do", "das", "dos", "e", "em", "com"]);

// Ignora acento e maiúscula: "anel coracao" encontra "Anel coração".
function normalizar(texto: string): string {
  return texto.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

// "ouro" encontra as peças de tom dourado, sem o site afirmar o material: o catálogo não informa banho.
function palavrasDoMaterial(p: Produto): string {
  return normalizar(p.nome).includes("prata") ? "prata" : "dourado dourada ouro";
}

// Busca no nome, na referência, na categoria e no material: "brincos", "LU-012" e "prata" também funcionam.
export function buscarPecas(texto: string, pecas: Produto[]): Produto[] {
  const termos = normalizar(texto)
    .split(/\s+/)
    .filter((t) => t && !PALAVRAS_VAZIAS.has(t));
  if (termos.length === 0) return [];
  return pecas.filter((p) => {
    const categoria = categorias.find((c) => c.slug === p.categoria)?.nome ?? "";
    const alvo = normalizar(`${p.nome} ${p.ref} ${categoria} ${palavrasDoMaterial(p)}`);
    return termos.every((t) => alvo.includes(t));
  });
}
