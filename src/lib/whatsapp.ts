import { site } from "@/config/site";

type Peca = { nome: string; ref: string; categoria?: string };

// Anel pede tamanho, inclusive os da linha de prata.
export function pedeTamanho(peca: Peca): boolean {
  return peca.categoria === "aneis" || /^anel\b/i.test(peca.nome);
}

export function mensagemPeca(peca: Peca): string {
  const base = `Olá, ${site.responsavel}! Vi no site e tenho interesse nesta peça: ${peca.nome} (ref. ${peca.ref}).`;
  if (pedeTamanho(peca)) return `${base} Ainda está disponível? Queria saber sobre o tamanho.`;
  return `${base} Ainda está disponível?`;
}

export function mensagemGeral(): string {
  return `Olá, ${site.responsavel}! Vi o site ${site.marca.de} e gostaria de conhecer as peças.`;
}

export function linkWhatsapp(mensagem: string): string {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(mensagem)}`;
}
