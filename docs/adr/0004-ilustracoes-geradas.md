# 0004. Imagens das peças geradas por código

- Status: Aceito
- Data: 30/11/2026

## Contexto

Esta é a versão de portfólio de uma vitrine feita para uma loja real. As fotos reais das peças não podem ser
usadas, e o catálogo de demonstração tem 58 peças inventadas que precisam de imagem coerente com o nome.

## Decisão

Um script versionado (`scripts/gerar-ilustracoes.mts`, `npm run ilustracoes`) desenha cada peça em SVG a partir
da categoria e do nome (motivo, cor da pedra, metal dourado ou prateado), com duas vistas por peça. O desenho é
determinístico: o mesmo catálogo gera sempre os mesmos arquivos. A CI confere que `public/pecas/` está em dia
com o catálogo. Todo texto que entra num SVG passa por `escaparXml`.

## Alternativas consideradas

- **Fotos de banco de imagens:** licença de cada foto a conferir e a manter, e dificilmente bateriam com o nome
  inventado da peça.
- **Imagens geradas por IA:** visual realista, mas sem reprodutibilidade, com licença incerta e com risco de
  sugerir que a peça existe.

## Consequências

- Nenhuma imagem de terceiros e nenhuma licença a gerenciar. Os arquivos são leves (cerca de 4 KB cada).
- Visual ilustrado, não fotográfico, o que é coerente com uma loja fictícia.
- Para uma loja real, basta trocar os caminhos em `fotos` por fotos de verdade: o resto do site não muda.
