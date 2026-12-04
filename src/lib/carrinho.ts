import { site } from "@/config/site";
import type { Produto } from "@/data/produtos";
import { linkConferencia } from "@/lib/conferencia";
import { moeda, parcelado } from "@/lib/moeda";
import { pedeTamanho } from "@/lib/whatsapp";

export type ItemCarrinho = { ref: string; quantidade: number };
export type LinhaCarrinho = { produto: Produto; quantidade: number };

export const MAX_POR_PECA = 20;

export function adicionar(itens: ItemCarrinho[], ref: string): ItemCarrinho[] {
  const existente = itens.find((i) => i.ref === ref);
  if (!existente) return [...itens, { ref, quantidade: 1 }];
  return alterar(itens, ref, existente.quantidade + 1);
}

export function alterar(itens: ItemCarrinho[], ref: string, quantidade: number): ItemCarrinho[] {
  if (quantidade <= 0) return itens.filter((i) => i.ref !== ref);
  return itens.map((i) => (i.ref === ref ? { ...i, quantidade: Math.min(quantidade, MAX_POR_PECA) } : i));
}

// Só guardamos a referência: preço e nome vêm sempre do catálogo atual, e peça que saiu do site cai fora.
export function resolver(itens: ItemCarrinho[], produtos: Produto[]): LinhaCarrinho[] {
  return itens.flatMap((item) => {
    const produto = produtos.find((p) => p.ref === item.ref && p.disponivel);
    return produto ? [{ produto, quantidade: item.quantidade }] : [];
  });
}

export function contar(linhas: LinhaCarrinho[]): number {
  return linhas.reduce((soma, l) => soma + l.quantidade, 0);
}

export function total(linhas: LinhaCarrinho[]): number {
  return linhas.reduce((soma, l) => soma + l.produto.preco * l.quantidade, 0);
}

export function totalPix(linhas: LinhaCarrinho[]): number {
  return linhas.reduce((soma, l) => soma + l.produto.precoPix * l.quantidade, 0);
}

export function mensagemCarrinho(linhas: LinhaCarrinho[]): string {
  const pecas = linhas.map(({ produto, quantidade }) => {
    const preco = site.mostrarPrecos ? `: ${moeda.format(produto.preco * quantidade)}` : "";
    return `• ${quantidade}x ${produto.nome} (ref. ${produto.ref})${preco}`;
  });
  const partes = [`Olá, ${site.responsavel}! Vi no site e gostaria de fazer este pedido:`, pecas.join("\n")];
  if (site.mostrarPrecos)
    partes.push(
      `Total estimado: ${moeda.format(total(linhas))} no cartão (${parcelado(total(linhas))}) ou ${moeda.format(totalPix(linhas))} no Pix`,
    );
  if (linhas.some((l) => pedeTamanho(l.produto))) partes.push("Queria combinar o tamanho dos anéis.");
  partes.push("Pode confirmar a disponibilidade, o prazo e a entrega?");
  partes.push(`Conferência do pedido (${site.marca.para}):\n${linkConferencia(linhas)}`);
  return partes.join("\n\n");
}

// O conteúdo salvo no navegador pode estar velho ou corrompido: nunca confiar nele.
export function lerSalvo(texto: string | null): ItemCarrinho[] {
  if (!texto) return [];
  try {
    const dados: unknown = JSON.parse(texto);
    if (!Array.isArray(dados)) return [];
    return dados.flatMap((d) => {
      const item = d as Partial<ItemCarrinho>;
      if (
        typeof item?.ref !== "string" ||
        typeof item?.quantidade !== "number" ||
        !Number.isInteger(item.quantidade) ||
        item.quantidade < 1
      )
        return [];
      return [{ ref: item.ref, quantidade: Math.min(item.quantidade, MAX_POR_PECA) }];
    });
  } catch {
    return [];
  }
}
