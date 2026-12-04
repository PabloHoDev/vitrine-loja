import { expect, test } from "@playwright/test";
import { anel, linkPeca, site } from "./apoio";

// Arquivos gerados no build que os buscadores e as redes leem.
test.describe("SEO e compartilhamento", () => {
  test("robots.txt segue a chave de indexação", async ({ request }) => {
    const texto = await (await request.get("/robots.txt")).text();
    expect(texto).toContain(site.indexar ? "Allow: /" : "Disallow: /");
  });

  test("sitemap.xml lista as peças no endereço oficial", async ({ request }) => {
    const texto = await (await request.get("/sitemap.xml")).text();
    expect(texto).toContain(`<loc>${site.url}${linkPeca(anel)}</loc>`);
    expect(texto).not.toContain("/conferir/");
  });

  test("a página da peça tem canônico, imagem de compartilhamento e dados estruturados", async ({ page, request }) => {
    await page.goto(linkPeca(anel));
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `${site.url}${linkPeca(anel)}`);

    const imagem = await page.locator('meta[property="og:image"]').getAttribute("content");
    expect(imagem).toContain(`${linkPeca(anel)}opengraph-image`);
    const resposta = await request.get((imagem ?? "").replace(site.url, ""));
    expect(resposta.ok()).toBe(true);
    expect(resposta.headers()["content-type"]).toBe("image/png");

    const jsonLd = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent()) ?? "{}");
    expect(jsonLd).toMatchObject({
      "@type": "Product",
      name: anel.nome,
      sku: anel.ref,
      offers: { price: anel.preco.toFixed(2), priceCurrency: "BRL" },
    });
  });
});
