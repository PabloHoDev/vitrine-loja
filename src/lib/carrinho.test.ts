import { describe, expect, it } from "vitest";
import type { Produto } from "@/data/produtos";
import { adicionar, alterar, contar, lerSalvo, mensagemCarrinho, resolver, total, totalPix } from "./carrinho";
import { linkWhatsapp } from "./whatsapp";

const colar: Produto = {
  ref: "LU-008",
  slug: "colar",
  nome: "Colar riviera 35 cm",
  categoria: "colares",
  preco: 189.9,
  precoPix: 169.9,
  disponivel: true,
  fotos: [],
};
const anel: Produto = {
  ref: "LU-048",
  slug: "anel",
  nome: "Anel coração cravejado",
  categoria: "aneis",
  preco: 119.9,
  precoPix: 109.9,
  disponivel: true,
  fotos: [],
};
const vendido: Produto = { ...colar, ref: "LU-009", disponivel: false };
const catalogo = [colar, anel, vendido];

describe("carrinho", () => {
  it("soma a quantidade ao adicionar a mesma peça", () => {
    const itens = adicionar(adicionar([], "LU-008"), "LU-008");
    expect(itens).toEqual([{ ref: "LU-008", quantidade: 2 }]);
  });

  it("remove a peça quando a quantidade chega a zero e limita o máximo", () => {
    const itens = [{ ref: "LU-008", quantidade: 1 }];
    expect(alterar(itens, "LU-008", 0)).toEqual([]);
    expect(alterar(itens, "LU-008", 999)[0].quantidade).toBe(20);
  });

  it("descarta peça que saiu do catálogo ou foi vendida", () => {
    const linhas = resolver(
      [
        { ref: "LU-009", quantidade: 1 },
        { ref: "LU-999", quantidade: 1 },
        { ref: "LU-008", quantidade: 1 },
      ],
      catalogo,
    );
    expect(linhas.map((l) => l.produto.ref)).toEqual(["LU-008"]);
  });

  it("calcula contagem e total", () => {
    const linhas = resolver(
      [
        { ref: "LU-008", quantidade: 2 },
        { ref: "LU-048", quantidade: 1 },
      ],
      catalogo,
    );
    expect(contar(linhas)).toBe(3);
    expect(total(linhas)).toBeCloseTo(499.7, 2);
  });

  it("monta a mensagem com peças, referências, total e tamanho do anel", () => {
    const msg = mensagemCarrinho(
      resolver(
        [
          { ref: "LU-008", quantidade: 2 },
          { ref: "LU-048", quantidade: 1 },
        ],
        catalogo,
      ),
    );
    expect(msg).toContain("2x Colar riviera 35 cm (ref. LU-008)");
    expect(msg).toContain("LU-048");
    expect(msg).toContain("499,70");
    expect(msg).toContain("449,70");
    expect(msg).toContain("no Pix");
    expect(msg).toContain("tamanho dos anéis");
  });

  it("soma o total no Pix", () => {
    const linhas = resolver(
      [
        { ref: "LU-008", quantidade: 2 },
        { ref: "LU-048", quantidade: 1 },
      ],
      catalogo,
    );
    expect(totalPix(linhas)).toBeCloseTo(449.7);
  });

  it("não pergunta tamanho quando não há anel", () => {
    expect(mensagemCarrinho(resolver([{ ref: "LU-008", quantidade: 1 }], catalogo))).not.toContain("tamanho");
  });

  it("mantém a mensagem íntegra dentro do link do WhatsApp", () => {
    const msg = mensagemCarrinho(resolver([{ ref: "LU-008", quantidade: 1 }], catalogo));
    expect(new URL(linkWhatsapp(msg)).searchParams.get("text")).toBe(msg);
  });

  it("ignora dado salvo inválido no navegador", () => {
    expect(lerSalvo(null)).toEqual([]);
    expect(lerSalvo("{quebrado")).toEqual([]);
    expect(lerSalvo('{"ref":"LU-001"}')).toEqual([]);
    expect(lerSalvo('[{"ref":"LU-001","quantidade":-3},{"ref":7,"quantidade":1},{"ref":"LU-002","quantidade":2}]')).toEqual([
      { ref: "LU-002", quantidade: 2 },
    ]);
  });
});
