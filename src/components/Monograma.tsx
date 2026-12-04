// Monograma da Luzir (marca fictícia): um "L" dentro do círculo, com a estrela de luz.
// Vetorial e inline: herda a cor do texto (currentColor) e não depende de arquivo de imagem.
export function Monograma({ className, titulo }: { className?: string; titulo?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      role={titulo ? "img" : undefined}
      aria-hidden={titulo ? undefined : true}
      aria-label={titulo}
    >
      <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="2.5" />
      <path d="M40 27v44h24" fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="square" />
      <path d="M33 27h14" stroke="currentColor" strokeWidth="3" />
      <path d="M66 22c.9 6.3 3.6 9 9.9 9.9-6.3.9-9 3.6-9.9 9.9-.9-6.3-3.6-9-9.9-9.9 6.3-.9 9-3.6 9.9-9.9Z" className="fill-destaque" />
    </svg>
  );
}
