import { site } from "@/config/site";
import { linkPeca, type Produto } from "@/data/produtos";

// Dados estruturados (schema.org) da página da peça: buscadores e redes leem nome, imagem e preço.
// Preço de referência é o do cartão, o mesmo que aparece em destaque na página.
export function jsonLdPeca(peca: Produto) {
  const url = `${site.url}${linkPeca(peca)}`;
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: peca.nome,
    sku: peca.ref,
    url,
    image: peca.fotos.map((foto) => `${site.url}${foto}`),
    brand: { "@type": "Brand", name: site.nome },
    offers: {
      "@type": "Offer",
      url,
      price: peca.preco.toFixed(2),
      priceCurrency: "BRL",
      availability: peca.disponivel ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
    },
  };
}

// Serializa para dentro de <script type="application/ld+json">. JSON.stringify não protege contra "</script>"
// num texto: troca "<" pelo equivalente unicode, como recomenda a documentação do Next (guia JSON-LD).
export function serializarJsonLd(dados: unknown): string {
  return JSON.stringify(dados).replace(/</g, "\\u003c");
}
