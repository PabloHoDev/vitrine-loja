import { defineConfig, devices } from "@playwright/test";

// Testes de ponta a ponta contra o site estático já gerado (npm run build), servido como na hospedagem.
// Rodam em dois aparelhos: celular de 360 px (o público chega pelo Instagram e pelo WhatsApp) e computador.
// Com URL_TESTE definida, rodam contra esse endereço (o site no ar) e não sobem o servidor local.
const PORTA = 4321;
const URL_TESTE = process.env.URL_TESTE;

export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: URL_TESTE ?? `http://localhost:${PORTA}`,
    locale: "pt-BR",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [
    {
      name: "celular",
      use: { ...devices["Desktop Chrome"], viewport: { width: 360, height: 780 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
    },
    { name: "computador", use: { ...devices["Desktop Chrome"], viewport: { width: 1366, height: 900 } } },
  ],
  webServer: URL_TESTE
    ? undefined
    : {
        command: "npm run servir",
        env: { PORTA: String(PORTA) },
        url: `http://localhost:${PORTA}`,
        reuseExistingServer: !process.env.CI,
      },
});
