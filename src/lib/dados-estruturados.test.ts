import { describe, expect, it } from "vitest";
import { site } from "@/config/site";
import type { Produto } from "@/data/produtos";
import { jsonLdPeca, serializarJsonLd } from "./dados-estruturados";

const anel: Produto = {
  ref: "LU-025",
  slug: "anel-solitario-fino",
  nome: "Anel solitário fino",
  categoria: "aneis",
  preco: 119.9,
  precoPix: 109.9,
  disponivel: true,
  fotos: ["/pecas/lu-025-1.svg"],
};

describe("dados estruturados da peça", () => {
  it("descreve a peça como Product com preço em reais e endereço absoluto", () => {
    const dados = jsonLdPeca(anel);
    expect(dados["@type"]).toBe("Product");
    expect(dados.sku).toBe("LU-025");
    expect(dados.url).toBe(`${site.url}/semijoias/aneis/anel-solitario-fino/`);
    expect(dados.image).toEqual([`${site.url}/pecas/lu-025-1.svg`]);
    expect(dados.offers).toMatchObject({ price: "119.90", priceCurrency: "BRL", availability: "https://schema.org/InStock" });
  });

  it("marca a peça esgotada como fora de estoque", () => {
    expect(jsonLdPeca({ ...anel, disponivel: false }).offers.availability).toBe("https://schema.org/OutOfStock");
  });

  it("não deixa um nome fechar a tag <script>", () => {
    const texto = serializarJsonLd(jsonLdPeca({ ...anel, nome: "Anel</script><script>alert(1)</script>" }));
    expect(texto).not.toContain("<");
    expect(JSON.parse(texto).name).toBe("Anel</script><script>alert(1)</script>");
  });
});
