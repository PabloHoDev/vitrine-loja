// O template remonta a cada troca de página: é o que dá o efeito de entrada suave.
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="pagina">{children}</div>;
}
