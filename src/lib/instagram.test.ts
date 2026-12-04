import { describe, expect, it } from "vitest";
import { linkInstagram } from "./instagram";

describe("link do Instagram", () => {
  it("monta o endereço do perfil", () => {
    expect(linkInstagram("minhaloja")).toBe("https://www.instagram.com/minhaloja/");
  });

  it("aceita o perfil escrito com @", () => {
    expect(linkInstagram("@minhaloja")).toBe("https://www.instagram.com/minhaloja/");
  });

  it("não deixa o perfil sair do domínio do Instagram", () => {
    expect(new URL(linkInstagram("../../outro.site/x")).hostname).toBe("www.instagram.com");
  });
});
