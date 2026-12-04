# Vitrine online com pedido pelo WhatsApp

[![CI](https://github.com/PabloHoDev/vitrine-loja/actions/workflows/ci.yml/badge.svg)](https://github.com/PabloHoDev/vitrine-loja/actions/workflows/ci.yml)
![Status: em construção](https://img.shields.io/badge/status-em%20constru%C3%A7%C3%A3o-orange)
![Next.js 16](https://img.shields.io/badge/Next.js-16-000000)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6)
![Tailwind 4](https://img.shields.io/badge/Tailwind-4-06B6D4)

> *Online storefront for a small jewelry shop: browse, build a cart and send the order through WhatsApp.
> Static Next.js site, no backend. Documentation in Portuguese.*

Mostruário online para a loja que vende pelo WhatsApp e pelo Instagram. A cliente navega pelas peças, monta o
carrinho e envia o pedido pronto numa mensagem. A loja recebe o pedido com um link que **confere os valores pelo
catálogo**, mesmo que a mensagem tenha sido editada.

Esta é a versão genérica, com a marca fictícia **Luzir Semijoias** e produtos inventados, de um site feito para uma
loja real de semijoias. É a parte pública do sistema: a gestão da loja (vendas, estoque, caixa) está em
[`gestao-comercio`](https://github.com/PabloHoDev/gestao-comercio).

**No ar:** [vitrine-loja-crowstack.vercel.app](https://vitrine-loja-crowstack.vercel.app) (loja fictícia: os pedidos
não chegam a ninguém). Versão atual: [v0.5.0](https://github.com/PabloHoDev/vitrine-loja/releases/tag/v0.5.0).

> 🚧 **Em construção.** O site, o carrinho, o pedido pelo WhatsApp, a conferência, as imagens de compartilhamento e o
> SEO técnico já funcionam e estão publicados, com testes de unidade, de ponta a ponta e de acessibilidade na CI, e
> conferência dos cabeçalhos de segurança no site no ar. Ainda faltam os prints e a integração com a gestão. O
> andamento de cada etapa está no [roadmap](docs/ROADMAP.md).

## O que o site faz

| Recurso | Como funciona |
|---|---|
| **Catálogo por categoria** | Brincos, colares, anéis, pulseiras e outras, cada peça com página própria e galeria de fotos |
| **Busca** | Ignora acento e maiúscula, e acha por nome, referência, categoria ou tom (`anel coracao`, `LU-012`, `prata`) |
| **Preço no Pix e no cartão** | O preço do cartão já inclui a taxa; parcelamento sem juros com limite pelo valor da compra |
| **Carrinho** | Fica salvo no aparelho da cliente, sem cadastro e sem login |
| **Pedido pelo WhatsApp** | O carrinho vira uma mensagem pronta, com as peças, os totais e o link de conferência |
| **Conferência do pedido** | A loja abre o link e vê os valores recalculados pelo catálogo, com aviso de peça que saiu de linha |
| **Novas linhas** | Departamentos futuros (maquiagem, roupas, bolsas) ficam cadastrados e aparecem como "próximos capítulos" até serem ativados |
| **Dicas de cuidado** | Página de conteúdo, preparada para virar blog |
| **Prévia no WhatsApp e nas redes** | Imagem de compartilhamento do site e de cada peça (ilustração, nome e preços), gerada no build |
| **SEO técnico** | Endereço canônico, `sitemap.xml`, `robots.txt` e dados estruturados schema.org `Product` em cada peça |
| **Modo demonstração** | Faixa de aviso em todas as páginas e indexação desligada, controlados por `src/config/site.ts` |

## Decisões técnicas

Cada decisão de arquitetura tem um registro (ADR) em [`docs/adr/`](docs/adr/README.md), com o contexto, as
alternativas e as consequências. Em resumo:

- **Site 100% estático** ([ADR 0001](docs/adr/0001-site-estatico.md)). `next build` com `output: "export"` gera uma pasta que roda em qualquer hospedagem,
  sem servidor e sem banco. Custo zero, nada para invadir, carregamento rápido no celular.
- **Sem backend de pedidos: o WhatsApp é o checkout** ([ADR 0002](docs/adr/0002-whatsapp-como-checkout.md)). É onde a loja já atende. O site entrega o pedido montado
  e não guarda dado nenhum da cliente.
- **O link de conferência não confia na mensagem** ([ADR 0003](docs/adr/0003-conferencia-pelo-catalogo.md)). A cliente pode editar o texto antes de enviar, então o link
  leva só referência e quantidade (`/conferir/#LU-003x1.LU-014x2`), e o site recalcula tudo pelo catálogo. Link
  alterado, peça inexistente ou quantidade fora do limite são recusados.
- **Privacidade por construção.** O pedido vai depois do `#` no endereço, parte que o navegador nunca envia ao
  servidor. O link não leva nome nem telefone.
- **Link sempre para o endereço oficial.** Uma cópia do site em outro domínio não consegue gerar uma conferência
  que pareça legítima.
- **Regras isoladas e testadas.** Carrinho, preços, parcelamento, busca, conferência, montagem da mensagem, links e
  dados estruturados são funções puras em `src/lib`, cada uma com o seu teste.
- **Imagens geradas por código** ([ADR 0004](docs/adr/0004-ilustracoes-geradas.md) e
  [0005](docs/adr/0005-imagens-de-compartilhamento-no-build.md)). As peças são SVG desenhados por um script
  versionado, e as prévias de compartilhamento saem no build com `next/og`, sem biblioteca nem serviço externo.
- **Demonstração honesta** ([ADR 0006](docs/adr/0006-demonstracao-sem-indexacao.md)). A faixa avisa que a loja é
  fictícia, os buscadores não indexam, e não há perfil social inventado.
- **Catálogo vindo da gestão (planejado, etapa V7).** Na hora do build, o site vai ler o catálogo público da
  [`gestao-comercio`](https://github.com/PabloHoDev/gestao-comercio): o que a loja cadastra lá aparece aqui, com
  o estoque. A leitura é no build porque o site é estático.

## Segurança

Cabeçalhos definidos em `vercel.json`:
- **CSP:** só recursos do próprio site; formulários e incorporação por outros sites bloqueados
  (`form-action 'none'`, `frame-ancestors 'none'`).
- `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff` e `Referrer-Policy` restritiva.
- `Permissions-Policy` desligando câmera, microfone, localização e pagamento.

No código:
- Dados guardados no navegador (carrinho) e o link de conferência são validados antes de usar.
- Texto que entra num SVG gerado é escapado (`escaparXml`), e os dados estruturados escapam `<` (`serializarJsonLd`).
- CI com auditoria de dependências e Gitleaks; Dependabot abre PRs semanais com atualizações de pacotes e de actions
  (fixadas por SHA). Falhas se relatam em particular (ver [`SECURITY.md`](SECURITY.md)).

## Stack

| Camada | Tecnologia |
|---|---|
| Framework | Next.js 16 (App Router, exportação estática), React 19 |
| Linguagem | TypeScript (strict) |
| Estilo | Tailwind CSS 4, tokens da marca em `src/app/globals.css` |
| Testes | Vitest (regras), Playwright (ponta a ponta, celular e computador), axe-core (WCAG 2.1 AA) |
| Qualidade | GitHub Actions: auditoria de dependências, formatação (Prettier), typecheck, testes, build, ponta a ponta, acessibilidade, Gitleaks; Dependabot |
| Hospedagem | Vercel (funciona em qualquer hospedagem estática) |

## Publicação

Hospedado na Vercel; cada merge na `main` publica o site. O workflow **Produção** roda os testes de ponta a ponta,
de acessibilidade e de cabeçalhos de segurança contra o site no ar. Hoje ele é disparado à mão: o aviso automático
da Vercel depois do deploy ainda não chega (ver o [roadmap](docs/ROADMAP.md)). Passo a passo, conferência e
rollback: [`docs/deploy.md`](docs/deploy.md).

## Rodar na sua máquina

Pré-requisito: Node 24.

```bash
npm install
npm run dev          # http://localhost:3000
npm run verificar    # formatação + typecheck + testes de unidade + build (gera a pasta out/)
npm run formatar     # formata o código com o Prettier
npx playwright install chromium   # só na primeira vez
npm run e2e          # ponta a ponta e acessibilidade, contra o out/
```

## Qualidade

- **Testes de unidade** (Vitest) para todas as regras em `src/lib`.
- **Testes de ponta a ponta** (Playwright, [ADR 0007](docs/adr/0007-testes-de-ponta-a-ponta.md)) em celular de
  360 px e computador: pedido completo até a conferência, link adulterado, carrinho salvo, busca, teclado, 404,
  site sem JavaScript, `robots`, `sitemap`, canônico, imagem de compartilhamento e dados estruturados.
- **Acessibilidade** automática (axe-core, WCAG 2.1 A/AA) em todas as páginas, com carrinho e busca abertos.
- **Lighthouse** no celular (4G simulado): desempenho 93 a 95, acessibilidade 100, boas práticas 100 (detalhes no
  [roadmap](docs/ROADMAP.md)).

Nome da loja, WhatsApp, Instagram, regras de parcelamento e a opção de mostrar preços ficam todos em
`src/config/site.ts`. Trocar a loja é editar esse arquivo, as cores em `globals.css` e o catálogo.

## Estrutura

```text
src/
  app/              páginas: início, categoria, peça, conferência, dicas, 404
  components/       cabeçalho, vitrine, cartão e galeria da peça, carrinho, busca
  config/site.ts    dados da loja e regras de pagamento
  data/             departamentos, categorias e produtos
  lib/              regras puras com testes: carrinho, moeda, busca, WhatsApp, Instagram, conferência, JSON-LD
  og/               arte das imagens de compartilhamento e fontes (licença OFL)
scripts/            gerador das ilustrações das peças e servidor local do out/ (testes)
public/pecas/       ilustrações SVG geradas
e2e/                testes de ponta a ponta e de acessibilidade
docs/               roadmap, ADRs e runbook de deploy
```

## Como foi feito

Desenvolvido em etapas, cada uma com issue, Pull Request e CI verde (formatação, typecheck, testes, build, ponta a
ponta, acessibilidade e segredos) antes do merge, e marcos publicados como [releases](https://github.com/PabloHoDev/vitrine-loja/releases); o fluxo está em
[`CONTRIBUTING.md`](CONTRIBUTING.md) e falhas de segurança se relatam como em [`SECURITY.md`](SECURITY.md). O projeto teve
apoio de IA (Claude Code); as regras do repositório estão no `CLAUDE.md`.

Faz parte do portfólio da [CrowStack](https://crowstack.com.br), junto com a
[gestão da loja](https://github.com/PabloHoDev/gestao-comercio).

## Licença

[MIT](LICENSE)
