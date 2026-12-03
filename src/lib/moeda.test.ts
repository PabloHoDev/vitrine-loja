import { describe, expect, it } from "vitest";
import { site } from "@/config/site";
import { parcelado } from "./moeda";

const texto = (valor: number) => parcelado(valor).replace(/\s/g, " ");

describe("parcelado", () => {
  it("abaixo do valor mínimo parcela no limite menor, sem juros", () => {
    expect(site.valorParaParcelasMax).toBe(200);
    expect(texto(89.9)).toBe("em até 2x de R$ 44,95 sem juros");
    expect(texto(199.9)).toBe("em até 2x de R$ 99,95 sem juros");
  });

  it("a partir do valor mínimo parcela no limite maior, sem juros", () => {
    expect(texto(200)).toBe("em até 4x de R$ 50,00 sem juros");
    expect(texto(310)).toBe("em até 4x de R$ 77,50 sem juros");
  });
});
