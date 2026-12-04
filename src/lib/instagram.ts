// Todo link de Instagram sai daqui. O perfil vem de site.instagram, sem o @.
export function linkInstagram(perfil: string): string {
  return `https://www.instagram.com/${encodeURIComponent(perfil.replace(/^@/, ""))}/`;
}
