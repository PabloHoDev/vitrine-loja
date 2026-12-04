import { expect, test } from "@playwright/test";
import { anel, linkPeca } from "./apoio";

test("a busca ignora acento e leva à página da peça", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Buscar peça pelo nome" }).click();
  const busca = page.getByRole("dialog", { name: "Buscar peça" });
  await busca.getByRole("searchbox", { name: "Nome da peça" }).fill("anel solitario");
  await busca.getByRole("link", { name: anel.nome }).click();
  await expect(page).toHaveURL(linkPeca(anel));
  await expect(page.getByRole("heading", { level: 1, name: anel.nome })).toBeVisible();
});

test("o menu leva à categoria, com as peças dela", async ({ page, isMobile }) => {
  await page.goto("/");
  const menu = page.getByRole("navigation", { name: "Menu" });
  const link = menu.getByRole("link", { name: "Anéis", exact: true });
  if (isMobile) await link.scrollIntoViewIfNeeded();
  await link.click();
  await expect(page).toHaveURL("/semijoias/aneis/");
  await expect(page.getByRole("heading", { level: 1, name: "Anéis" })).toBeVisible();
  await expect(page.getByRole("link", { name: anel.nome }).first()).toBeVisible();
});

test("o primeiro Tab oferece pular direto para o conteúdo", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const pular = page.getByRole("link", { name: "Pular para o conteúdo" });
  await expect(pular).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#conteudo")).toBeFocused();
});

test("endereço inexistente mostra a página 404 da loja", async ({ page }) => {
  const resposta = await page.goto("/pagina-que-nao-existe/");
  expect(resposta?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Esta página não está aqui" })).toBeVisible();
});

test.describe("sem JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("o catálogo e os preços continuam visíveis", async ({ page }) => {
    await page.goto(linkPeca(anel));
    await expect(page.getByRole("heading", { level: 1, name: anel.nome })).toBeVisible();
    await expect(page.getByText(/no Pix/).first()).toBeVisible();
    await page.goto("/semijoias/aneis/");
    await expect(page.getByRole("link", { name: anel.nome }).first()).toBeVisible();
  });
});
