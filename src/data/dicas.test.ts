import { describe, expect, it } from "vitest";
import { dicas } from "./dicas";
import { produtosDisponiveis } from "./produtos";

describe("dicas", () => {
  it("cada dica mostra uma peça visível no site", () => {
    for (const dica of dicas) {
      expect(produtosDisponiveis.some((p) => p.ref === dica.peca)).toBe(true);
    }
  });

  it("não repete o endereço de uma dica", () => {
    expect(new Set(dicas.map((d) => d.slug)).size).toBe(dicas.length);
  });
});
