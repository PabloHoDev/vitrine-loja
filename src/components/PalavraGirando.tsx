"use client";

import { useEffect, useState } from "react";

const PALAVRAS = ["semijoias", "brincos", "colares", "anéis", "argolas", "semijoias"];
const INTERVALO_MS = 2200;

// Dá uma volta e para em "semijoias". Leitores de tela recebem só a frase fixa, no h1.
export function PalavraGirando() {
  const [indice, setIndice] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const relogio = window.setInterval(() => {
      setIndice((atual) => {
        if (atual + 1 >= PALAVRAS.length - 1) window.clearInterval(relogio);
        return Math.min(atual + 1, PALAVRAS.length - 1);
      });
    }, INTERVALO_MS);
    return () => window.clearInterval(relogio);
  }, []);

  return (
    <em key={indice} className="palavra-giro text-destaque-texto">
      {PALAVRAS[indice]}
    </em>
  );
}
