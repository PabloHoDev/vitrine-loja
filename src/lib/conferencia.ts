import { site } from "@/config/site";
import type { Produto } from "@/data/produtos";
import { MAX_POR_PECA, type LinhaCarrinho } from "@/lib/carrinho";

// Link de conferência do pedido. Leva só referência e quantidade (sem nome nem telefone da cliente).
// Ao abrir, o site recalcula os valores pelo catálogo: a loja cobra por eles, não pelo texto da mensagem,
// que a cliente pode editar antes de enviar. Formato: /conferir/#LU-003x1.LU-014x2
// Só usa letras, números, "-", "x" e ".": nada que o WhatsApp leia como formatação (* _ ~).

const ITEM = new RegExp(String.raw`^(${site.prefixoRef}-\d{3})x(\d{1,2})$`);

export function codigoConferencia(linhas: LinhaCarrinho[]): string {
  return linhas.map((l) => `${l.produto.ref}x${l.quantidade}`).join(".");
}

// Aponta sempre para o endereço oficial, nunca para o endereço aberto: uma cópia do site
// em outro domínio não consegue gerar uma conferência que pareça oficial.
export function linkConferencia(linhas: LinhaCarrinho[]): string {
  return `${site.url}/conferir/#${codigoConferencia(linhas)}`;
}

export type Conferencia =
  | { valida: true; linhas: LinhaCarrinho[]; indisponiveis: Produto[] }
  | { valida: false };

// produtos: o catálogo inteiro; disponiveis: o que o site mostra hoje.
export function lerConferencia(hash: string, produtos: Produto[], disponiveis: Produto[]): Conferencia {
  const codigo = hash.replace(/^#/, "");
  if (!codigo) return { valida: false };
  const linhas: LinhaCarrinho[] = [];
  const indisponiveis: Produto[] = [];
  const vistas = new Set<string>();
  for (const parte of codigo.split(".")) {
    const m = ITEM.exec(parte);
    if (!m) return { valida: false };
    const [, ref, qtd] = m;
    const quantidade = Number(qtd);
    if (quantidade < 1 || quantidade > MAX_POR_PECA || vistas.has(ref)) return { valida: false };
    vistas.add(ref);
    const produto = produtos.find((p) => p.ref === ref);
    if (!produto) return { valida: false };
    if (disponiveis.some((p) => p.ref === ref)) linhas.push({ produto, quantidade });
    else indisponiveis.push(produto);
  }
  return { valida: true, linhas, indisponiveis };
}
