// Serve a pasta out/ (o site estático) como a hospedagem faria: index.html por pasta, 404.html quando não acha,
// imagens geradas sem extensão como PNG e texto comprimido com gzip (as medições de desempenho dependem disso).
// Usado pelos testes de ponta a ponta. Uso: npm run servir.
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, join, normalize, sep } from "node:path";
import { createGzip } from "node:zlib";

const RAIZ = join(import.meta.dirname, "..", "out");
const PORTA = Number(process.env.PORTA ?? 4321);

const TIPOS: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml",
  ".webmanifest": "application/manifest+json",
};

// Imagens geradas pelo Next (opengraph-image, apple-icon) saem sem extensão: o vercel.json as declara como PNG.
function tipo(arquivo: string): string {
  if (/(opengraph-image|apple-icon)$/.test(arquivo)) return "image/png";
  return TIPOS[extname(arquivo)] ?? "application/octet-stream";
}

async function existeArquivo(caminho: string): Promise<boolean> {
  try {
    return (await stat(caminho)).isFile();
  } catch {
    return false;
  }
}

// Resolve o endereço para um arquivo dentro de out/. Nunca sai da pasta (bloqueia "../").
async function resolver(url: string): Promise<string | null> {
  let caminho: string;
  try {
    caminho = decodeURIComponent(new URL(url, "http://local").pathname);
  } catch {
    return null;
  }
  const alvo = normalize(join(RAIZ, caminho));
  if (alvo !== RAIZ && !alvo.startsWith(RAIZ + sep)) return null;
  for (const candidato of [alvo, join(alvo, "index.html"), `${alvo}.html`]) {
    if (await existeArquivo(candidato)) return candidato;
  }
  return null;
}

createServer(async (req, res) => {
  const arquivo = await resolver(req.url ?? "/");
  const encontrado = arquivo ?? join(RAIZ, "404.html");
  const conteudo = tipo(encontrado);
  // Comprime texto (HTML, JS, CSS, SVG, JSON, XML) quando o navegador aceita, como as hospedagens fazem.
  const comprimir =
    /gzip/.test(String(req.headers["accept-encoding"] ?? "")) && /^(text\/|application\/(json|xml|manifest)|image\/svg)/.test(conteudo);
  res.writeHead(arquivo ? 200 : 404, {
    "Content-Type": conteudo,
    Vary: "Accept-Encoding",
    ...(comprimir ? { "Content-Encoding": "gzip" } : {}),
  });
  const leitura = createReadStream(encontrado);
  if (comprimir) leitura.pipe(createGzip()).pipe(res);
  else leitura.pipe(res);
}).listen(PORTA, () => console.log(`Site estático em http://localhost:${PORTA}`));
