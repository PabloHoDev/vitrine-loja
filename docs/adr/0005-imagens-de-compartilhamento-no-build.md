# 0005. Imagens de compartilhamento geradas no build

- Status: Aceito
- Data: 03/12/2026

## Contexto

A vitrine vive de links mandados no WhatsApp e no Instagram. Sem imagem de compartilhamento (Open Graph), o link
aparece sem prévia. O site é estático (ADR [0001](0001-site-estatico.md)), então não há servidor para gerar
imagens na hora.

## Decisão

Usar o `ImageResponse` do próprio Next (`next/og`) nos arquivos `opengraph-image.tsx` e `apple-icon.tsx`, com
`dynamic = "force-static"`: as imagens saem prontas no build. Há uma imagem geral do site e uma por peça, com a
ilustração, o nome, os preços e o aviso de loja fictícia. A arte comum fica em `src/og/`.

- As fontes ficam versionadas em `src/og/fontes/` como TTF, com as licenças OFL: o `ImageResponse` não lê woff2.
- O export estático grava essas imagens sem extensão. O `vercel.json` declara `Content-Type: image/png` para elas,
  com e sem barra no final: por causa do `trailingSlash` do Next, a Vercel redireciona `/opengraph-image` para
  `/opengraph-image/` (308), e sem a regra na forma com barra a imagem saía como `application/octet-stream`
  (achado no primeiro deploy, pelos testes de `e2e/producao.spec.ts`).

## Alternativas consideradas

- **Imagens desenhadas à mão, uma por peça:** não acompanham mudanças de preço e não escalam com o catálogo.
- **Serviço externo de geração de imagem:** dependência e custo, além de recurso externo na política de
  conteúdo.

## Consequências

- Sem biblioteca nova e sem serviço externo. O build fica alguns segundos mais lento (57 imagens).
- **Limitação conhecida:** o texto alternativo da imagem de cada peça é genérico. Texto por peça exigiria
  `generateImageMetadata`, que no Next 16 não funciona com `output: "export"` dentro de rota dinâmica (o build
  falha com "incomplete params"). Rever a cada atualização do Next.
