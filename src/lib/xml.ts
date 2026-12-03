// Escapa texto para dentro de XML/SVG. Todo dado que entra num SVG gerado passa por aqui:
// hoje o catálogo é do repositório, mas na integração com a gestão (V7) os nomes virão de fora.
const ENTIDADES: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" };

export function escaparXml(texto: string): string {
  return texto.replace(/[&<>"']/g, (c) => ENTIDADES[c]);
}
