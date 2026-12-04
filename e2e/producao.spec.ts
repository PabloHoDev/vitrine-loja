import { expect, test } from "@playwright/test";
import { anel, linkPeca } from "./apoio";

// Só no site no ar (URL_TESTE): os cabeçalhos de segurança vêm da hospedagem (vercel.json), não do build.
test.skip(!process.env.URL_TESTE, "Rode com URL_TESTE apontando para o site publicado");

test.describe("hospedagem", () => {
  test("todas as páginas saem com os cabeçalhos de segurança", async ({ request }) => {
    for (const caminho of ["/", linkPeca(anel), "/conferir/", "/pagina-que-nao-existe/"]) {
      const h = (await request.get(caminho)).headers();
      expect(h["content-security-policy"], caminho).toContain("default-src 'self'");
      expect(h["content-security-policy"], caminho).toContain("frame-ancestors 'none'");
      expect(h["content-security-policy"], caminho).toContain("form-action 'none'");
      expect(h["x-frame-options"], caminho).toBe("DENY");
      expect(h["x-content-type-options"], caminho).toBe("nosniff");
      expect(h["referrer-policy"], caminho).toBe("strict-origin-when-cross-origin");
      expect(h["permissions-policy"], caminho).toContain("camera=()");
      expect(h["strict-transport-security"], caminho).toMatch(/max-age=\d+/);
    }
  });

  test("as imagens geradas sem extensão saem como PNG", async ({ request }) => {
    for (const caminho of ["/opengraph-image", "/apple-icon", `${linkPeca(anel)}opengraph-image`]) {
      const resposta = await request.get(caminho);
      expect(resposta.ok(), caminho).toBe(true);
      expect(resposta.headers()["content-type"], caminho).toBe("image/png");
    }
  });

  test("endereço inexistente responde 404 com a página da loja", async ({ request }) => {
    const resposta = await request.get("/pagina-que-nao-existe/");
    expect(resposta.status()).toBe(404);
    expect(await resposta.text()).toContain("Esta página não está aqui");
  });
});
