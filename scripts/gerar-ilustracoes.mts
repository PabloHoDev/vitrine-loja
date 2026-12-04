// Gera as ilustrações SVG das peças do catálogo de demonstração em public/pecas/.
// Uso: npm run ilustracoes. O desenho sai da categoria e do nome da peça, então é sempre o mesmo para o
// mesmo catálogo. Para usar fotos de verdade, basta trocar os caminhos em `fotos` (src/data/produtos.ts).
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { produtos, type Produto } from "../src/data/produtos.ts";
import { escaparXml } from "../src/lib/xml.ts";

const PASTA = join(import.meta.dirname, "..", "public", "pecas");
const LADO = 800;

type Tipo = "brinco" | "argola" | "colar" | "anel" | "pulseira" | "conjunto";
type Motivo = "coracao" | "gota" | "perola" | "estrela" | "lua" | "flor" | "pedra" | "liso";

const METAIS = {
  dourado: ["#fbecc0", "#d9a94e", "#8f6422"],
  prata: ["#ffffff", "#cdd2d9", "#7b828d"],
} as const;

const PEDRAS = { azul: "#3d6fb8", verde: "#3c8c69", clara: "#f4f8ff" } as const;

function normalizar(texto: string): string {
  return texto.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

function tipoDa(p: Produto): Tipo {
  if (p.categoria !== "prata") {
    const porCategoria: Record<string, Tipo> = {
      brincos: "brinco",
      argolas: "argola",
      colares: "colar",
      aneis: "anel",
      pulseiras: "pulseira",
      conjuntos: "conjunto",
    };
    return porCategoria[p.categoria];
  }
  const nome = normalizar(p.nome);
  const tipos: Tipo[] = ["argola", "brinco", "colar", "anel", "pulseira", "conjunto"];
  return tipos.find((t) => nome.includes(t)) ?? "brinco";
}

function motivoDa(p: Produto): Motivo {
  const nome = normalizar(p.nome);
  const pares: [string, Motivo][] = [
    ["coracao", "coracao"],
    ["gota", "gota"],
    ["perola", "perola"],
    ["estrela", "estrela"],
    ["lua", "lua"],
    ["flor", "flor"],
    ["ponto de luz", "pedra"],
    ["oval", "pedra"],
    ["solitario", "pedra"],
  ];
  return pares.find(([palavra]) => nome.includes(palavra))?.[1] ?? "liso";
}

function pedraDa(p: Produto): string {
  const nome = normalizar(p.nome);
  if (nome.includes("azul")) return PEDRAS.azul;
  if (nome.includes("verde")) return PEDRAS.verde;
  return PEDRAS.clara;
}

// Número estável a partir da referência, para variar um pouco cada desenho.
function semente(ref: string): number {
  return [...ref].reduce((acc, c) => (acc * 31 + c.charCodeAt(0)) % 9973, 7);
}

function pontos(xs: [number, number][], r: number, cor: string): string {
  return xs
    .map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${cor}" stroke="url(#metal)" stroke-width="1.5"/>`)
    .join("");
}

// Desenha o motivo centrado em (x, y), com tamanho t.
function motivo(m: Motivo, x: number, y: number, t: number, pedra: string, cravejado: boolean): string {
  const brilho = cravejado ? "url(#pedra)" : "url(#metal)";
  switch (m) {
    case "coracao":
      return `<path d="M${x} ${y + t * 0.9} C${x - t * 1.4} ${y - t * 0.1} ${x - t * 0.7} ${y - t * 1.1} ${x} ${y - t * 0.35} C${x + t * 0.7} ${y - t * 1.1} ${x + t * 1.4} ${y - t * 0.1} ${x} ${y + t * 0.9}Z" fill="${brilho}" stroke="url(#metal)" stroke-width="${t * 0.12}"/>`;
    case "gota":
      return `<path d="M${x} ${y - t} C${x + t * 0.25} ${y - t * 0.3} ${x + t * 0.75} ${y + t * 0.1} ${x + t * 0.75} ${y + t * 0.5} A${t * 0.75} ${t * 0.75} 0 0 1 ${x - t * 0.75} ${y + t * 0.5} C${x - t * 0.75} ${y + t * 0.1} ${x - t * 0.25} ${y - t * 0.3} ${x} ${y - t}Z" fill="${pedra === PEDRAS.clara ? "url(#metal)" : pedra}" stroke="url(#metal)" stroke-width="${t * 0.12}"/>`;
    case "perola":
      return (
        `<circle cx="${x}" cy="${y}" r="${t * 0.75}" fill="url(#perola)"/>` +
        (cravejado
          ? `<circle cx="${x}" cy="${y}" r="${t * 0.95}" fill="none" stroke="url(#pedra)" stroke-width="${t * 0.18}" stroke-dasharray="${t * 0.12} ${t * 0.1}"/>`
          : "")
      );
    case "estrela": {
      const vertices = Array.from({ length: 10 }, (_, i) => {
        const raio = i % 2 === 0 ? t : t * 0.42;
        const ang = (Math.PI / 5) * i - Math.PI / 2;
        return `${(x + raio * Math.cos(ang)).toFixed(1)},${(y + raio * Math.sin(ang)).toFixed(1)}`;
      });
      return `<polygon points="${vertices.join(" ")}" fill="${brilho}" stroke="url(#metal)" stroke-width="${t * 0.1}" stroke-linejoin="round"/>`;
    }
    case "lua":
      return `<path d="M${x + t * 0.3} ${y - t * 0.95} A${t} ${t} 0 1 0 ${x + t * 0.3} ${y + t * 0.95} A${t * 0.78} ${t * 0.78} 0 1 1 ${x + t * 0.3} ${y - t * 0.95}Z" fill="url(#metal)"/>`;
    case "flor": {
      const petalas = Array.from({ length: 5 }, (_, i) => {
        const ang = ((Math.PI * 2) / 5) * i - Math.PI / 2;
        return `<circle cx="${(x + t * 0.55 * Math.cos(ang)).toFixed(1)}" cy="${(y + t * 0.55 * Math.sin(ang)).toFixed(1)}" r="${t * 0.42}" fill="${brilho}" stroke="url(#metal)" stroke-width="${t * 0.08}"/>`;
      });
      return petalas.join("") + `<circle cx="${x}" cy="${y}" r="${t * 0.3}" fill="${pedra === PEDRAS.clara ? "url(#metal)" : pedra}"/>`;
    }
    case "pedra":
      return `<circle cx="${x}" cy="${y}" r="${t * 0.62}" fill="url(#metal)"/><circle cx="${x}" cy="${y}" r="${t * 0.46}" fill="${pedra === PEDRAS.clara ? "url(#pedra)" : pedra}"/><path d="M${x - t * 0.18} ${y - t * 0.2} l${t * 0.12} ${t * 0.08}" stroke="#fff" stroke-width="${t * 0.08}" stroke-linecap="round" opacity="0.9"/>`;
    case "liso":
      return `<circle cx="${x}" cy="${y}" r="${t * 0.55}" fill="url(#metal)"/>`;
  }
}

function corrente(d: string, largura = 7): string {
  return `<path d="${d}" fill="none" stroke="url(#metal)" stroke-width="${largura}" stroke-linecap="round" stroke-dasharray="1 9"/><path d="${d}" fill="none" stroke="url(#metal)" stroke-width="${largura * 0.4}" opacity="0.8"/>`;
}

// Distância do centro ao topo de cada motivo, em múltiplos do tamanho: é onde o gancho ou o fio encosta.
const TOPO: Record<Motivo, number> = { coracao: 0.75, gota: 1, perola: 0.75, estrela: 1, lua: 0.95, flor: 0.97, pedra: 0.62, liso: 0.55 };

// Desenha o motivo pendurado: o topo dele encosta em (x, y).
function pendurado(m: Motivo, x: number, y: number, t: number, pedra: string, cravejado: boolean): string {
  return motivo(m, x, y + t * TOPO[m], t, pedra, cravejado);
}

type Ponto = [number, number];

// Fio em curva (Bézier quadrática): devolve o caminho SVG, um ponto ao longo dele e o ponto mais baixo.
function fio(inicio: Ponto, controle: Ponto, fim: Ponto) {
  const em = (tt: number): Ponto => [
    (1 - tt) ** 2 * inicio[0] + 2 * (1 - tt) * tt * controle[0] + tt ** 2 * fim[0],
    (1 - tt) ** 2 * inicio[1] + 2 * (1 - tt) * tt * controle[1] + tt ** 2 * fim[1],
  ];
  return { d: `M${inicio[0]} ${inicio[1]} Q${controle[0]} ${controle[1]} ${fim[0]} ${fim[1]}`, em, base: em(0.5) };
}

function peca(p: Produto): string {
  const nome = normalizar(p.nome);
  const m = motivoDa(p);
  const pedra = pedraDa(p);
  const cravejado = /craveja|riviera|zirconia|halo|alianca|ponto de luz/.test(nome);
  const c = LADO / 2;

  switch (tipoDa(p)) {
    case "brinco":
      return [-110, 110]
        .map(
          (dx) =>
            `<circle cx="${c + dx}" cy="${c - 130}" r="16" fill="url(#metal)"/><path d="M${c + dx} ${c - 114} v44" stroke="url(#fio)" stroke-width="6"/>${pendurado(m === "liso" ? "gota" : m, c + dx, c - 72, 78, pedra, cravejado)}`,
        )
        .join("");
    case "argola": {
      const r = nome.includes("grande") ? 150 : nome.includes("pequena") || nome.includes("2 cm") ? 95 : 120;
      const espessura = nome.includes("larga") || nome.includes("tubo") ? 22 : nome.includes("fina") ? 7 : 13;
      return [-130, 130]
        .map((dx) => {
          const x = c + dx;
          let s = `<ellipse cx="${x}" cy="${c}" rx="${r * 0.72}" ry="${r}" fill="none" stroke="url(#metal)" stroke-width="${espessura}"/>`;
          if (nome.includes("dupla"))
            s += `<ellipse cx="${x + 14}" cy="${c + 10}" rx="${r * 0.62}" ry="${r * 0.9}" fill="none" stroke="url(#metal)" stroke-width="${espessura * 0.7}"/>`;
          if (nome.includes("torcida"))
            s += `<ellipse cx="${x}" cy="${c}" rx="${r * 0.72}" ry="${r}" fill="none" stroke="#fff" stroke-opacity="0.45" stroke-width="${espessura * 0.4}" stroke-dasharray="10 12"/>`;
          if (cravejado)
            s += `<ellipse cx="${x}" cy="${c}" rx="${r * 0.72}" ry="${r}" fill="none" stroke="url(#pedra)" stroke-width="${espessura * 0.6}" stroke-dasharray="3 9"/>`;
          if (m !== "liso") s += motivo(m, x, c + r + 30, 34, pedra, cravejado);
          return s;
        })
        .join("");
    }
    case "colar": {
      const curva = fio([200, 230], [c, 640], [600, 230]);
      const [bx, by] = curva.base;
      if (nome.includes("riviera"))
        return (
          corrente(curva.d) +
          pontos(
            Array.from({ length: 15 }, (_, i) => curva.em((i + 3) / 20)),
            13,
            "url(#pedra)",
          )
        );
      const elo = `<path d="M${bx} ${by} v20" stroke="url(#fio)" stroke-width="5"/>`;
      if (nome.includes("medalha"))
        return (
          corrente(curva.d) +
          elo +
          `<circle cx="${bx}" cy="${by + 82}" r="62" fill="url(#metal)"/>` +
          motivo("estrela", bx, by + 82, 34, pedra, true)
        );
      return corrente(curva.d) + elo + pendurado(m === "liso" ? "pedra" : m, bx, by + 18, 72, pedra, cravejado);
    }
    case "anel": {
      let s = `<ellipse cx="${c}" cy="${c + 60}" rx="150" ry="62" fill="none" stroke="url(#metal)" stroke-width="${nome.includes("trama") ? 26 : 18}"/>`;
      if (nome.includes("trama") || nome.includes("tricolor"))
        s += `<ellipse cx="${c}" cy="${c + 60}" rx="150" ry="62" fill="none" stroke="#fff" stroke-opacity="0.4" stroke-width="8" stroke-dasharray="14 10"/>`;
      if (nome.includes("alianca") || nome.includes("aparador")) {
        if (cravejado)
          s += `<path d="M${c - 120} ${c + 98} Q${c} ${c + 150} ${c + 120} ${c + 98}" fill="none" stroke="url(#pedra)" stroke-width="12" stroke-dasharray="4 10" stroke-linecap="round"/>`;
        return s;
      }
      return s + motivo(m === "liso" ? "pedra" : m, c, c - 25, 66, pedra, cravejado);
    }
    case "pulseira": {
      let s = `<ellipse cx="${c}" cy="${c}" rx="220" ry="130" fill="none" stroke="url(#metal)" stroke-width="${nome.includes("bracelete") ? 24 : 8}" ${nome.includes("aberto") ? 'stroke-dasharray="1200 180"' : ""}/>`;
      if (nome.includes("elos"))
        s += `<ellipse cx="${c}" cy="${c}" rx="220" ry="130" fill="none" stroke="url(#metal)" stroke-width="16" stroke-dasharray="18 10" opacity="0.7"/>`;
      if (cravejado)
        s += `<ellipse cx="${c}" cy="${c}" rx="220" ry="130" fill="none" stroke="url(#pedra)" stroke-width="${nome.includes("bracelete") ? 12 : 16}" stroke-dasharray="4 14"/>`;
      if (m === "perola")
        return (
          s +
          pontos(
            Array.from({ length: 14 }, (_, i) => {
              const a = (Math.PI * 2 * i) / 14;
              return [c + 220 * Math.cos(a), c + 130 * Math.sin(a)] as [number, number];
            }),
            17,
            "url(#perola)",
          )
        );
      if (m !== "liso")
        s += `<path d="M${c} ${c + 130} v24" stroke="url(#fio)" stroke-width="5"/>` + motivo(m, c, c + 190, 42, pedra, cravejado);
      return s;
    }
    case "conjunto": {
      const curva = fio([230, 190], [c, 500], [570, 190]);
      const [bx, by] = curva.base;
      const pingente = m === "liso" ? "pedra" : m;
      const brincos = [-160, 160]
        .map(
          (dx) =>
            `<circle cx="${c + dx}" cy="${c + 150}" r="11" fill="url(#metal)"/>${pendurado(pingente, c + dx, c + 158, 40, pedra, cravejado)}`,
        )
        .join("");
      return (
        corrente(curva.d, 5) +
        `<path d="M${bx} ${by} v16" stroke="url(#fio)" stroke-width="4"/>` +
        pendurado(pingente, bx, by + 14, 56, pedra, cravejado) +
        brincos
      );
    }
  }
}

function svg(p: Produto, vista: number): string {
  const [claro, medio, escuro] = p.categoria === "prata" || normalizar(p.nome).includes("prata") ? METAIS.prata : METAIS.dourado;
  const s = semente(p.ref);
  const giro = ((s % 13) - 6) * (vista === 1 ? 0.6 : 1.4);
  const escuroFundo = vista === 2;
  const fundo = escuroFundo
    ? `<radialGradient id="fundo" cx="50%" cy="40%" r="75%"><stop offset="0" stop-color="#33476a"/><stop offset="1" stop-color="#141b27"/></radialGradient>`
    : `<linearGradient id="fundo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6f2eb"/><stop offset="1" stop-color="#e7dfd1"/></linearGradient>`;
  // Gerador pseudoaleatório simples (LCG): espalha os brilhos sem formar fileiras.
  let estado = s;
  const sorteio = () => (estado = (estado * 1103515245 + 12345) % 2147483648) / 2147483648;
  const brilhos = escuroFundo
    ? Array.from({ length: 7 }, () => {
        const x = Math.round(60 + sorteio() * 680);
        const y = Math.round(60 + sorteio() * 680);
        const r = Math.round(5 + sorteio() * 6);
        return `<path d="M${x} ${y - r} L${x + 2} ${y - 2} L${x + r} ${y} L${x + 2} ${y + 2} L${x} ${y + r} L${x - 2} ${y + 2} L${x - r} ${y} L${x - 2} ${y - 2}Z" fill="#f6e3b0" opacity="0.5"/>`;
      }).join("")
    : "";
  const escala = vista === 2 ? 1.4 : 1.3;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${LADO} ${LADO}" width="${LADO}" height="${LADO}" role="img">
<title>${escaparXml(p.nome)} (ilustração)</title>
<defs>
${fundo}
<linearGradient id="metal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${claro}"/><stop offset="0.45" stop-color="${medio}"/><stop offset="1" stop-color="${escuro}"/></linearGradient>
<!-- Linha reta vertical tem caixa de largura zero: com gradiente relativo ela some. O fio usa coordenadas absolutas. -->
<linearGradient id="fio" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${LADO}" y2="0"><stop offset="0" stop-color="${escuro}"/><stop offset="0.5" stop-color="${medio}"/><stop offset="1" stop-color="${escuro}"/></linearGradient>
<radialGradient id="pedra" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#ffffff"/><stop offset="0.6" stop-color="#e3ecfa"/><stop offset="1" stop-color="#a9b9d6"/></radialGradient>
<radialGradient id="perola" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#fffdf7"/><stop offset="0.7" stop-color="#efe4cf"/><stop offset="1" stop-color="#c9b896"/></radialGradient>
<filter id="sombra" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="14" stdDeviation="14" flood-color="#000" flood-opacity="${escuroFundo ? 0.45 : 0.16}"/></filter>
</defs>
<rect width="${LADO}" height="${LADO}" fill="url(#fundo)"/>
${brilhos}
<g filter="url(#sombra)" transform="translate(${LADO / 2} ${LADO / 2}) rotate(${giro.toFixed(1)}) scale(${escala}) translate(${-LADO / 2} ${-LADO / 2})">${peca(p)}</g>
</svg>
`;
}

mkdirSync(PASTA, { recursive: true });
const esperados = new Set<string>();
for (const p of produtos) {
  p.fotos.forEach((foto, i) => {
    const arquivo = foto.replace(/^\/pecas\//, "");
    esperados.add(arquivo);
    writeFileSync(join(PASTA, arquivo), svg(p, i + 1));
  });
}
// Apaga ilustração de peça que saiu do catálogo.
for (const arquivo of readdirSync(PASTA)) if (!esperados.has(arquivo)) rmSync(join(PASTA, arquivo));
console.log(`${esperados.size} ilustrações em public/pecas/`);
