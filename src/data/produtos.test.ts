import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { site } from "@/config/site";
import { categorias } from "./departamentos";
import { pecasDaVitrine, produtos, produtosDisponiveis } from "./produtos";

describe("catálogo", () => {
  it("não repete referência nem slug", () => {
    expect(new Set(produtos.map((p) => p.ref)).size).toBe(produtos.length);
    expect(new Set(produtos.map((p) => p.slug)).size).toBe(produtos.length);
  });

  it("toda peça tem preço positivo e categoria existente", () => {
    const slugs = categorias.map((c) => c.slug);
    for (const p of produtos) {
      expect(p.preco).toBeGreaterThan(0);
      expect(slugs).toContain(p.categoria);
    }
  });

  it("tem peças visíveis em todas as categorias, o bastante para a vitrine", () => {
    for (const c of categorias) {
      expect(produtosDisponiveis.filter((p) => p.categoria === c.slug).length).toBeGreaterThanOrEqual(8);
    }
  });

  it("usa o prefixo de referência da loja em todas as peças", () => {
    expect(produtos.every((p) => new RegExp(String.raw`^${site.prefixoRef}-\d{3}$`).test(p.ref))).toBe(true);
  });

  it("deixa fora do site a peça esgotada e a peça sem foto", () => {
    const fora = produtos.filter((p) => !produtosDisponiveis.includes(p));
    expect(fora.some((p) => !p.disponivel)).toBe(true);
    expect(fora.some((p) => p.fotos.length === 0)).toBe(true);
  });

  it("não expõe a fornecedora nem nome de marca de terceiros", () => {
    const proibidos = /cartier|valentino|dior|van cleef|tiffany|bvlgari|vivara|pandora/i;
    for (const p of produtos) {
      expect(p.nome).not.toMatch(proibidos);
      for (const foto of p.fotos) expect(foto).not.toMatch(proibidos);
    }
  });

  it("monta a vitrine com variedade e respeita a categoria pedida", () => {
    const geral = pecasDaVitrine();
    expect(geral).toHaveLength(8);
    expect(new Set(geral.map((p) => p.categoria)).size).toBe(7);
    const aneis = pecasDaVitrine("aneis");
    expect(aneis).toHaveLength(8);
    expect(aneis.every((p) => p.categoria === "aneis")).toBe(true);
    expect(geral.every((p) => p.fotos.length > 0)).toBe(true);
  });

  it("o Pix sai mais barato que o cartão em todas as peças", () => {
    expect(produtos.every((p) => p.precoPix > 0 && p.precoPix < p.preco)).toBe(true);
  });

  it("identifica o material em todas as peças da linha de prata", () => {
    const prata = produtos.filter((p) => p.categoria === "prata");
    expect(prata.length).toBeGreaterThan(0);
    expect(prata.every((p) => p.nome.endsWith(", prata 925"))).toBe(true);
  });

  it("não mostra no site peça sem foto", () => {
    expect(produtosDisponiveis.every((p) => p.fotos.length > 0)).toBe(true);
  });

  it("não usa foto hospedada fora do site", () => {
    for (const p of produtos) {
      for (const foto of p.fotos) {
        expect(foto.startsWith("/pecas/")).toBe(true);
        expect(existsSync(`public${foto}`)).toBe(true);
      }
    }
  });
});
