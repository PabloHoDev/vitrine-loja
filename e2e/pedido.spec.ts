import { expect, test } from "@playwright/test";
import { anel, colar, linkPeca, reais, site } from "./apoio";

test.describe("pedido pelo WhatsApp", () => {
  test("do carrinho à mensagem, e a conferência recalcula os valores pelo catálogo", async ({ page }) => {
    await page.goto(linkPeca(anel));
    await page.getByRole("button", { name: `Adicionar ao carrinho: ${anel.nome}` }).click();

    const carrinho = page.getByRole("dialog", { name: "Seu carrinho" });
    await expect(carrinho).toBeVisible();
    await carrinho.getByRole("button", { name: `Aumentar quantidade: ${anel.nome}` }).click();
    await expect(carrinho.getByText(reais(anel.preco * 2)).first()).toBeVisible();

    // A mensagem vai para o número da loja, com as peças e o link de conferência no endereço oficial.
    const href = await carrinho.getByRole("link", { name: "Finalizar pelo WhatsApp" }).getAttribute("href");
    const whatsapp = new URL(href ?? "");
    expect(`${whatsapp.origin}${whatsapp.pathname}`).toBe(`https://wa.me/${site.whatsapp}`);
    const mensagem = whatsapp.searchParams.get("text") ?? "";
    expect(mensagem).toContain(`2x ${anel.nome} (ref. ${anel.ref})`);
    expect(mensagem).toContain("tamanho dos anéis");
    const conferencia = mensagem.match(/https?:\/\/\S+\/conferir\/#\S+/)?.[0];
    expect(conferencia).toBe(`${site.url}/conferir/#${anel.ref}x2`);

    // A loja abre o link: os valores vêm do catálogo, não do texto da mensagem.
    await page.goto((conferencia ?? "").replace(site.url, ""));
    await expect(page.getByRole("heading", { name: "Conferência do pedido" })).toBeVisible();
    const conteudo = page.getByRole("main");
    await expect(conteudo.getByRole("link", { name: anel.nome })).toBeVisible();
    await expect(conteudo.getByText("Total no cartão").locator("..")).toContainText(reais(anel.preco * 2));
    await expect(conteudo.getByText("Total no Pix").locator("..")).toContainText(reais(anel.precoPix * 2));
  });

  test("link de conferência alterado não mostra valor nenhum", async ({ page }) => {
    await page.goto(`/conferir/#${anel.ref}x99`);
    await expect(page.getByRole("main").getByRole("alert")).toContainText("Este link foi alterado");
    await expect(page.getByText("Total no cartão")).toHaveCount(0);
  });

  test("o carrinho continua no aparelho depois de recarregar a página", async ({ page }) => {
    await page.goto(linkPeca(colar));
    await page.getByRole("button", { name: `Adicionar ao carrinho: ${colar.nome}` }).click();
    await expect(page.getByRole("dialog", { name: "Seu carrinho" })).toBeVisible();
    await page.reload();
    await expect(page.getByRole("button", { name: "Abrir carrinho, 1 peça" })).toBeVisible();
  });

  test("remover a última peça deixa o carrinho vazio", async ({ page }) => {
    await page.goto(linkPeca(colar));
    await page.getByRole("button", { name: `Adicionar ao carrinho: ${colar.nome}` }).click();
    const carrinho = page.getByRole("dialog", { name: "Seu carrinho" });
    await carrinho.getByRole("button", { name: `Remover: ${colar.nome}` }).click();
    await expect(carrinho.getByText("Seu carrinho está vazio.")).toBeVisible();
  });
});
