import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { anel, linkPeca } from "./apoio";

// Varredura automática (axe-core) contra WCAG 2.1 níveis A e AA. Com "reduzir movimento", como a CSS prevê,
// nenhum elemento está no meio de uma animação de entrada na hora da análise.
test.use({ contextOptions: { reducedMotion: "reduce" } });

async function violacoes(page: Page): Promise<string[]> {
  // WCAG 2.1 A/AA, mais a ordem dos títulos (boa prática do axe que o Lighthouse também cobra).
  const resultado = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .withRules(["heading-order"])
    .analyze();
  return resultado.violations.map(
    (v) =>
      `${v.id} (${v.impact}): ${v.help} → ${v.nodes
        .slice(0, 3)
        .map((n) => n.target.join(" "))
        .join(" | ")}`,
  );
}

const paginas: [string, string][] = [
  ["início", "/"],
  ["categoria", "/semijoias/aneis/"],
  ["peça", linkPeca(anel)],
  ["dicas", "/dicas/"],
  ["conferência", `/conferir/#${anel.ref}x1`],
  ["página não encontrada", "/pagina-que-nao-existe/"],
];

for (const [nome, endereco] of paginas) {
  test(`sem violações WCAG A/AA: ${nome}`, async ({ page }) => {
    await page.goto(endereco);
    expect(await violacoes(page)).toEqual([]);
  });
}

test("sem violações WCAG A/AA: carrinho aberto", async ({ page }) => {
  await page.goto(linkPeca(anel));
  await page.getByRole("button", { name: `Adicionar ao carrinho: ${anel.nome}` }).click();
  await expect(page.getByRole("dialog", { name: "Seu carrinho" })).toBeVisible();
  expect(await violacoes(page)).toEqual([]);
});

test("sem violações WCAG A/AA: busca aberta com resultados", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Buscar peça pelo nome" }).click();
  await page.getByRole("searchbox", { name: "Nome da peça" }).fill("anel");
  await expect(page.getByRole("dialog", { name: "Buscar peça" }).getByRole("link").first()).toBeVisible();
  expect(await violacoes(page)).toEqual([]);
});
