# Registros de decisão de arquitetura (ADR)

Cada arquivo registra uma decisão que molda o projeto: o contexto, o que foi decidido, as alternativas
consideradas e as consequências. Decisão aceita não é reescrita. Se mudar, um ADR novo a substitui, e o antigo
passa a "Substituído por".

| # | Decisão | Status |
|---|---|---|
| [0001](0001-site-estatico.md) | Site estático, sem servidor e sem banco | Aceito |
| [0002](0002-whatsapp-como-checkout.md) | O WhatsApp é o checkout | Aceito |
| [0003](0003-conferencia-pelo-catalogo.md) | Conferência do pedido recalculada pelo catálogo | Aceito |
| [0004](0004-ilustracoes-geradas.md) | Imagens das peças geradas por código | Aceito |
| [0005](0005-imagens-de-compartilhamento-no-build.md) | Imagens de compartilhamento geradas no build | Aceito |
| [0006](0006-demonstracao-sem-indexacao.md) | Modo demonstração: aviso, sem indexação e sem perfil social | Aceito |
| [0007](0007-testes-de-ponta-a-ponta.md) | Testes de ponta a ponta e de acessibilidade com Playwright e axe | Aceito |

## Modelo

```markdown
# NNNN. Título curto, no imperativo ou como afirmação

- Status: Proposto | Aceito | Substituído por NNNN
- Data: DD/MM/AAAA

## Contexto
O problema e as restrições.

## Decisão
O que foi decidido.

## Alternativas consideradas
O que mais foi avaliado e por que ficou de fora.

## Consequências
O que melhora, o que piora e o que passa a ser obrigatório.
```
