// Arte comum das imagens geradas no build (compartilhamento e ícone da Apple), com ImageResponse do Next.
// As fontes ficam em ./fontes (licença OFL, ao lado): o ImageResponse só aceita ttf, otf ou woff.
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Cores da marca: as mesmas de src/app/globals.css (aqui não há CSS, só estilo inline).
export const COR = {
  fundo: "#faf8f4",
  superficie: "#efe9df",
  tinta: "#1d2635",
  destaque: "#c4933f",
  destaqueTexto: "#85561a",
  linha: "#c8b68c",
} as const;

// Tamanho recomendado para WhatsApp, LinkedIn e redes em geral.
export const TAMANHO_COMPARTILHAMENTO = { width: 1200, height: 630 };

const pasta = join(process.cwd(), "src", "og", "fontes");

// Lidas uma vez por módulo: não dependem de nada da requisição.
const fontesCarregadas = Promise.all([
  readFile(join(pasta, "fraunces-500.ttf")),
  readFile(join(pasta, "fraunces-italico-400.ttf")),
  readFile(join(pasta, "manrope-500.ttf")),
]);

export async function fontes() {
  const [titulo, italico, texto] = await fontesCarregadas;
  return [
    { name: "Fraunces", data: titulo, weight: 500 as const, style: "normal" as const },
    // Nome próprio para o itálico: com o mesmo nome, o motor escolhe pela proximidade do peso e trocaria os estilos.
    { name: "Fraunces Itálico", data: italico, weight: 400 as const, style: "italic" as const },
    { name: "Manrope", data: texto, weight: 500 as const, style: "normal" as const },
  ];
}

// Ilustração da peça (SVG em public/) como data URI, para entrar no ImageResponse.
export async function imagemPublica(caminho: string): Promise<string> {
  const svg = await readFile(join(process.cwd(), "public", caminho));
  return `data:image/svg+xml;base64,${svg.toString("base64")}`;
}

// Monograma em SVG (o mesmo de components/Monograma.tsx), em data URI.
export function monograma(cor: string = COR.tinta): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="none" stroke="${cor}" stroke-width="2.5"/><path d="M40 27v44h24" fill="none" stroke="${cor}" stroke-width="7" stroke-linecap="square"/><path d="M33 27h14" stroke="${cor}" stroke-width="3"/><path d="M66 22c.9 6.3 3.6 9 9.9 9.9-6.3.9-9 3.6-9.9 9.9-.9-6.3-3.6-9-9.9-9.9 6.3-.9 9-3.6 9.9-9.9Z" fill="${COR.destaque}"/></svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}

// Assinatura da marca no rodapé das imagens: monograma, nome e aviso de demonstração.
export function Assinatura({ nome }: { nome: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
      <img src={monograma()} width={56} height={56} alt="" />
      <div style={{ display: "flex", flexDirection: "column" }}>
        <span
          style={{ fontFamily: "Fraunces", fontWeight: 500, fontSize: 30, letterSpacing: 4, textTransform: "uppercase", color: COR.tinta }}
        >
          {nome}
        </span>
        <span style={{ fontFamily: "Manrope", fontSize: 18, color: COR.destaqueTexto }}>Loja fictícia · projeto de portfólio</span>
      </div>
    </div>
  );
}
