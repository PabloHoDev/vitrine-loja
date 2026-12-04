# 0006. Modo demonstração: aviso, sem indexação e sem perfil social

- Status: Aceito
- Data: 03/12/2026

## Contexto

O site é público, mas a loja é fictícia: o WhatsApp `(11) 90000-0000` não pertence a ninguém. Um visitante pode
achar que é uma loja real, um buscador pode colocá-la ao lado de lojas reais, e um perfil social inventado
(`@atelielume.demo`) poderia ser registrado por terceiros e receber "clientes".

## Decisão

Três chaves em `src/config/site.ts`, que uma loja real configura de outra forma:

- `demonstracao`: liga a faixa de aviso (`AvisoDemonstracao`) em todas as páginas, com link para o código.
  Numa loja real, `null`.
- `indexar: false`: `robots.txt` com `Disallow: /` e `noindex` em todas as páginas. O `sitemap.xml`, os endereços
  canônicos e os dados estruturados (schema.org `Product`) continuam sendo gerados, prontos para quando a chave
  for ligada.
- `instagram: null`: o perfil é opcional e, sem ele, os links somem. Todo link de Instagram sai de
  `src/lib/instagram.ts`.

As imagens de compartilhamento também levam "Loja fictícia · projeto de portfólio".

## Alternativas consideradas

- **Indexar a demonstração:** ajudaria a achar o portfólio, mas uma loja fictícia disputando busca com lojas
  reais engana quem procura semijoias. O portfólio é encontrado pelo GitHub e pelo site da CrowStack.
- **Manter um perfil inventado:** risco de alguém registrá-lo e usar a vitrine para enganar.

## Consequências

- Ninguém confunde a demonstração com uma loja de verdade, e ela não aparece em busca.
- O SEO técnico fica demonstrável no código e no HTML gerado, sem efeito nos buscadores.
- Uma loja real liga a indexação e define o Instagram editando só `site.ts`.
