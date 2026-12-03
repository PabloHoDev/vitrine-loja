import { describe, expect, it } from "vitest";
import { site } from "@/config/site";
import { linkWhatsapp, mensagemGeral, mensagemPeca } from "./whatsapp";

describe("link do WhatsApp", () => {
  it("usa o número da marca com o código do país", () => {
    expect(linkWhatsapp("oi")).toBe("https://wa.me/5511900000000?text=oi");
  });

  it("codifica a mensagem inteira (acentos e símbolos não a cortam)", () => {
    const url = new URL(linkWhatsapp(mensagemGeral()));
    expect(url.searchParams.get("text")).toBe(mensagemGeral());
    expect(url.searchParams.get("text")).toContain(site.nome);
  });

  it("concorda o artigo com o nome da marca", () => {
    expect(mensagemGeral()).toContain("Vi o site do Ateliê Lume");
    expect(site.marca).toEqual({ de: "do Ateliê Lume", para: "para o Ateliê Lume", a: "ao Ateliê Lume" });
  });

  it("identifica a peça na mensagem", () => {
    const msg = mensagemPeca({ nome: "Colar riviera 35 cm", ref: "LU-008" });
    expect(msg).toContain("Colar riviera 35 cm");
    expect(msg).toContain("LU-008");
    expect(msg).not.toContain("tamanho");
  });

  it("pergunta o tamanho também no anel de prata", () => {
    expect(mensagemPeca({ nome: "Anel liso, prata 925", ref: "LU-146", categoria: "prata" })).toContain("tamanho");
    expect(mensagemPeca({ nome: "Argola lisa, prata 925", ref: "LU-132", categoria: "prata" })).not.toContain("tamanho");
  });

  it("pergunta o tamanho quando a peça é um anel", () => {
    const msg = mensagemPeca({ nome: "Anel coração cravejado", ref: "LU-048", categoria: "aneis" });
    expect(msg).toContain("tamanho");
  });
});
