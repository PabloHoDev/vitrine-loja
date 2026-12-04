import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

// Testes de unidade das regras (src/**/*.test.ts). Os de ponta a ponta ficam em e2e/ e rodam no Playwright.
export default defineConfig({
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  test: { include: ["src/**/*.test.ts"] },
});
