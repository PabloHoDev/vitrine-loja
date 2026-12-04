import { describe, expect, it } from "vitest";
import type { Produto } from "@/data/produtos";
import { buscarPecas } from "./busca";

const peca = (ref: string, nome: string, categoria: Produto["categoria"]): Produto => ({
  ref,
  slug: ref,
  nome,
  categoria,
  preco: 100,
  precoPix: 90,
  disponivel: true,
  fotos: [],
});
const pecas = [
  peca("LU-001", "Anel coração liso", "aneis"),
  peca("LU-002", "Brinco coração vazado", "brincos"),
  peca("LU-003", "Colar riviera", "colares"),
  peca("LU-004", "Anel liso, prata 925", "prata"),
];
const refs = (texto: string) => buscarPecas(texto, pecas).map((p) => p.ref);

describe("busca de peças", () => {
  it("ignora acento e maiúscula", () => {
    expect(refs("CORACAO")).toEqual(["LU-001", "LU-002"]);
  });

  it("exige todas as palavras, em qualquer ordem", () => {
    expect(refs("coração anel")).toEqual(["LU-001"]);
  });

  it("encontra pela referência e pela categoria", () => {
    expect(refs("lu-003")).toEqual(["LU-003"]);
    expect(refs("anéis")).toEqual(["LU-001"]);
  });

  it("encontra por prata e por ouro, sem misturar", () => {
    expect(refs("prata")).toEqual(["LU-004"]);
    expect(refs("ouro")).toEqual(["LU-001", "LU-002", "LU-003"]);
    expect(refs("dourado")).toEqual(["LU-001", "LU-002", "LU-003"]);
  });

  it("entende a busca escrita como frase", () => {
    expect(refs("anel de prata")).toEqual(["LU-004"]);
    expect(refs("anel de ouro")).toEqual(["LU-001"]);
  });

  it("não devolve nada com busca vazia ou sem resultado", () => {
    expect(refs("   ")).toEqual([]);
    expect(refs("relógio")).toEqual([]);
  });
});
