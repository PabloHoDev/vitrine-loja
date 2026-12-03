<!--
  README do repositório público da vitrine genérica (plano: plano-portfolio.md, P7 e P8).
  Antes de publicar, trocar os marcadores:
    [NOME DA LOJA]      marca fictícia, a mesma da gestão (P0)
    [USUARIO]           conta do GitHub
    [URL DA VITRINE]    endereço na Vercel (P7)
    docs/prints/*.png   prints do computador e do celular (P7)
  Seções que dependem de etapas futuras: CI e selo (P7, a origem ainda não tem workflow),
  "Catálogo vindo da gestão" (P8). Sem a P8, tirar essa seção e o item dela em "Decisões técnicas".
  Apagar este comentário ao publicar.
-->

# Vitrine online com pedido pelo WhatsApp

[![CI](https://github.com/[USUARIO]/vitrine-loja/actions/workflows/ci.yml/badge.svg)](https://github.com/[USUARIO]/vitrine-loja/actions/workflows/ci.yml)
![Next.js 16](https://img.shields.io/badge/Next.js-16-000000)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6)
![Tailwind 4](https://img.shields.io/badge/Tailwind-4-06B6D4)

> *Online storefront for a small jewelry shop: browse, build a cart and send the order through WhatsApp.
> Static Next.js site, no backend. Documentation in Portuguese.*

Mostruário online para a loja que vende pelo WhatsApp e pelo Instagram. A cliente navega pelas peças, monta o
carrinho e envia o pedido pronto numa mensagem. A loja recebe o pedido com um link que **confere os valores pelo
catálogo**, mesmo que a mensagem tenha sido editada.

Esta é a versão genérica, com a marca fictícia **[NOME DA LOJA]** e produtos inventados, de um site feito para uma
loja real de semijoias. É a parte pública do sistema: a gestão da loja (vendas, estoque, caixa) está em
[`gestao-comercio`](https://github.com/[USUARIO]/gestao-comercio).

**▶ Ver no ar:** [URL DA VITRINE]

| Computador | Celular |
|---|---|
| ![Página inicial no computador](docs/prints/inicio-computador.png) | ![Carrinho no celular](docs/prints/carrinho-celular.png) |

## O que o site faz

| Recurso | Como funciona |
|---|---|
| **Catálogo por categoria** | Brincos, colares, anéis, pulseiras e outras, cada peça com página própria e galeria de fotos |
| **Busca** | Ignora acento e maiúscula, e acha por nome, referência, categoria ou tom (`anel coracao`, `AA-012`, `prata`) |
| **Preço no Pix e no cartão** | O preço do cartão já inclui a taxa; parcelamento sem juros com limite pelo valor da compra |
| **Carrinho** | Fica salvo no aparelho da cliente, sem cadastro e sem login |
| **Pedido pelo WhatsApp** | O carrinho vira uma mensagem pronta, com as peças, os totais e o link de conferência |
| **Conferência do pedido** | A loja abre o link e vê os valores recalculados pelo catálogo, com aviso de peça que saiu de linha |
| **Novas linhas** | Departamentos futuros (maquiagem, roupas, bolsas) ficam cadastrados e aparecem como "próximos capítulos" até serem ativados |
| **Dicas de cuidado** | Página de conteúdo, preparada para virar blog |

## Decisões técnicas

- **Site 100% estático.** `next build` com `output: "export"` gera uma pasta que roda em qualquer hospedagem,
  sem servidor e sem banco. Custo zero, nada para invadir, carregamento rápido no celular.
- **Sem backend de pedidos: o WhatsApp é o checkout.** É onde a loja já atende. O site entrega o pedido montado
  e não guarda dado nenhum da cliente.
- **O link de conferência não confia na mensagem.** A cliente pode editar o texto antes de enviar, então o link
  leva só referência e quantidade (`/conferir/#AA-003x1.AA-014x2`), e o site recalcula tudo pelo catálogo. Link
  alterado, peça inexistente ou quantidade fora do limite são recusados.
- **Privacidade por construção.** O pedido vai depois do `#` no endereço, parte que o navegador nunca envia ao
  servidor. O link não leva nome nem telefone.
- **Link sempre para o endereço oficial.** Uma cópia do site em outro domínio não consegue gerar uma conferência
  que pareça legítima.
- **Regras isoladas e testadas.** Carrinho, preços, parcelamento, busca, conferência e montagem da mensagem são
  funções puras em `src/lib`, cada uma com o seu teste.
- **Catálogo vindo da gestão.** Na hora do build, o site lê o catálogo público da
  [`gestao-comercio`](https://github.com/[USUARIO]/gestao-comercio): o que a loja cadastra lá aparece aqui, com o
  estoque. A leitura é no build porque o site é estático.

## Segurança

Cabeçalhos definidos em `vercel.json`:
- **CSP:** só recursos do próprio site; formulários e incorporação por outros sites bloqueados
  (`form-action 'none'`, `frame-ancestors 'none'`).
- `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff` e `Referrer-Policy` restritiva.
- `Permissions-Policy` desligando câmera, microfone, localização e pagamento.

## Stack

| Camada | Tecnologia |
|---|---|
| Framework | Next.js 16 (App Router, exportação estática), React 19 |
| Linguagem | TypeScript |
| Estilo | Tailwind CSS 4, tokens da marca em `src/app/globals.css` |
| Testes | Vitest |
| Hospedagem | Vercel (funciona em qualquer hospedagem estática) |

## Rodar na sua máquina

Pré-requisito: Node 24.

```bash
npm install
npm run dev          # http://localhost:3000
npm run verificar    # typecheck + testes + build (gera a pasta out/)
```

Nome da loja, WhatsApp, Instagram, regras de parcelamento e a opção de mostrar preços ficam todos em
`src/config/site.ts`. Trocar a loja é editar esse arquivo, as cores em `globals.css` e o catálogo.

## Estrutura

```text
src/
  app/              páginas: início, categoria, peça, conferência, dicas, 404
  components/       cabeçalho, vitrine, cartão e galeria da peça, carrinho, busca
  config/site.ts    dados da loja e regras de pagamento
  data/             departamentos, categorias e produtos
  lib/              regras puras com testes: carrinho, moeda, busca, WhatsApp, conferência
public/             logo e fotos das peças
```

## Como foi feito

Desenvolvido em etapas, com Pull Request e CI (typecheck, testes e build) antes de cada merge. O projeto teve
apoio de IA (Claude Code); as regras do repositório estão no `CLAUDE.md`.

Faz parte do portfólio da [CrowStack](https://crowstack.com.br), junto com a
[gestão da loja](https://github.com/[USUARIO]/gestao-comercio).

## Licença

[MIT](LICENSE)
