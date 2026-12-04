# 0001. Site estático, sem servidor e sem banco

- Status: Aceito
- Data: 30/11/2026

## Contexto

A loja vende pelo WhatsApp e pelo Instagram e precisa de uma vitrine rápida no celular, barata de manter e
segura. O catálogo muda pouco (algumas vezes por semana) e não há pagamento nem cadastro no site.

## Decisão

Next.js com `output: "export"`: o `next build` gera uma pasta `out/` só com HTML, CSS, JavaScript e imagens,
que roda em qualquer hospedagem estática. Toda página existe no build (`generateStaticParams` com
`dynamicParams = false`); o catálogo é um arquivo TypeScript versionado (`src/data/produtos.ts`).

## Alternativas consideradas

- **Next.js com servidor (SSR/ISR):** atualizaria o catálogo sem novo build, mas traria custo, superfície de
  ataque e manutenção sem necessidade real para este volume de mudanças.
- **Plataforma de e-commerce pronta:** mensalidade, taxa por venda e checkout que a loja não usa (ela fecha a
  venda na conversa).

## Consequências

- Custo de hospedagem zero, carregamento rápido e nada no servidor para invadir.
- Mudar o catálogo exige um novo build e deploy (minutos). A integração com a gestão (V7) mantém essa regra:
  o catálogo é lido **no build**.
- Recursos que dependem de servidor ficam fora: otimização de imagem do `next/image`, rotas dinâmicas sem
  `generateStaticParams`, cabeçalhos pelo `next.config` (por isso os cabeçalhos de segurança ficam no
  `vercel.json`).
