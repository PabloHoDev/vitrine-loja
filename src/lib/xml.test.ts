import { describe, expect, it } from "vitest";
import { escaparXml } from "./xml";

describe("escaparXml", () => {
  it("neutraliza marcação vinda de um nome de peça", () => {
    const nome = `Colar</title><script>alert(1)</script>`;
    expect(escaparXml(nome)).toBe("Colar&lt;/title&gt;&lt;script&gt;alert(1)&lt;/script&gt;");
    expect(escaparXml(nome)).not.toMatch(/[<>]/);
  });

  it("escapa & e aspas, e escapa o & uma vez só", () => {
    expect(escaparXml(`Anel "Sol" & Lua's`)).toBe("Anel &quot;Sol&quot; &amp; Lua&apos;s");
  });

  it("não altera texto comum, com acento", () => {
    expect(escaparXml("Brinco pérola com halo cravejado")).toBe("Brinco pérola com halo cravejado");
  });
});
