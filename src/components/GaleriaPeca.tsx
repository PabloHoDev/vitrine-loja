"use client";

import Image from "next/image";
import { useState } from "react";

export function GaleriaPeca({ fotos, nome }: { fotos: string[]; nome: string }) {
  const [atual, setAtual] = useState(0);

  return (
    <div>
      <div className="group relative aspect-square overflow-hidden bg-superficie">
        <Image
          key={fotos[atual]}
          src={fotos[atual]}
          alt={fotos.length > 1 ? `${nome}, foto ${atual + 1} de ${fotos.length}` : nome}
          fill
          priority
          sizes="(min-width: 768px) 50vw, 100vw"
          className="foto-entrar object-cover transition-transform duration-700 ease-suave group-hover:scale-105"
        />
      </div>
      {fotos.length > 1 && (
        <ul className="mt-3 flex gap-2">
          {fotos.map((foto, i) => (
            <li key={foto}>
              <button
                type="button"
                aria-label={`Ver foto ${i + 1} de ${fotos.length}`}
                aria-current={i === atual}
                onClick={() => setAtual(i)}
                className={`relative block size-16 overflow-hidden border-2 transition-colors ${i === atual ? "border-tinta" : "border-transparent hover:border-linha"}`}
              >
                <Image src={foto} alt="" fill sizes="64px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
