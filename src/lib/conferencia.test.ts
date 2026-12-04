import { describe, expect, it } from "vitest";
import { site } from "@/config/site";
import type { Produto } from "@/data/produtos";
import { mensagemCarrinho, resolver } from "./carrinho";
import { codigoConferencia, lerConferencia, linkConferencia } from "./conferencia";
import { linkWhatsapp } from "./whatsapp";

const colar: Produto = {
  ref: "LU-008",
  slug: "colar",
  nome: "Colar riviera 35 cm",
  categoria: "colares",
  preco: 199.9,
  precoPix: 182.9,
  disponivel: true,
  fotos: ["/x.webp"],
};
const anel: Produto = {
  ref: "LU-048",
  slug: "anel",
  nome: "Anel coração cravejado",
  categoria: "aneis",
  preco: 129.9,
  precoPix: 118.9,
  disponivel: true,
  fotos: ["/y.webp"],
};
const vendido: Produto = { ...colar, ref: "LU-009", disponivel: false };
const catalogo = [colar, anel, vendido];
const disponiveis = [colar, anel];
const ler = (hash: string) => lerConferencia(hash, catalogo, disponiveis);

describe("conferência do pedido", () => {
  const linhas = resolver(
    [
      { ref: "LU-008", quantidade: 2 },
      { ref: "LU-048", quantidade: 1 },
    ],
    catalogo,
  );

  it("leva só referência e quantidade, no endereço oficial", () => {
    expect(codigoConferencia(linhas)).toBe("LU-008x2.LU-048x1");
    expect(linkConferencia(linhas)).toBe(`${site.url}/conferir/#LU-008x2.LU-048x1`);
  });

  it("vai no fim da mensagem do WhatsApp e chega inteiro", () => {
    const msg = mensagemCarrinho(linhas);
    expect(msg.endsWith(linkConferencia(linhas))).toBe(true);
    expect(new URL(linkWhatsapp(msg)).searchParams.get("text")).toContain("/conferir/#LU-008x2.LU-048x1");
  });

  it("recalcula pelo catálogo o que o link traz", () => {
    const c = ler("#LU-008x2.LU-048x1");
    expect(c.valida).toBe(true);
    if (!c.valida) return;
    expect(c.linhas.map((l) => [l.produto.ref, l.quantidade, l.produto.preco])).toEqual([
      ["LU-008", 2, 199.9],
      ["LU-048", 1, 129.9],
    ]);
  });

  it("separa a peça que saiu do site, sem valor", () => {
    const c = ler("#LU-008x1.LU-009x1");
    expect(c.valida).toBe(true);
    if (!c.valida) return;
    expect(c.linhas.map((l) => l.produto.ref)).toEqual(["LU-008"]);
    expect(c.indisponiveis.map((p) => p.ref)).toEqual(["LU-009"]);
  });

  it("recusa link alterado", () => {
    for (const hash of [
      "",
      "#",
      "#LU-999x1",
      "#LU-008x0",
      "#LU-008x21",
      "#LU-008x1.LU-008x1",
      "#LU-008x1,5",
      "#LU-008",
      "#LU-008x1.",
      "#lu-008x1",
      "#LU-008x1&preco=1",
      "#AA-008x1",
    ]) {
      expect(ler(hash).valida, hash).toBe(false);
    }
  });
});
