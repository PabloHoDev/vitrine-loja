# CLAUDE.md: vitrine-loja

Vitrine online com carrinho e pedido pelo WhatsApp, em Next.js exportado como site estático. Demonstração de
portfólio com a marca fictícia **Luzir Semijoias**: nome, contatos, peças, preços e imagens são inventados.

Onde estamos, etapas e decisões: `docs/ROADMAP.md`. **Leia antes de começar.**

Responda sempre em português do Brasil.

## Comandos

- `npm run dev`: servidor local em http://localhost:3000
- `npm run verificar`: formatação + typecheck + testes + build. **Rodar antes de dar uma etapa por pronta.**
- `npm run formatar`: formata o código com o Prettier (a CI confere com `npm run formatar:checar`)
- `npm run e2e`: testes de ponta a ponta e de acessibilidade (Playwright e axe) contra o `out/` (rodar depois do build).
  Na primeira vez: `npx playwright install chromium`.
- `npm run servir`: serve o `out/` em http://localhost:4321, como a hospedagem (gzip, 404, tipos)
- `URL_TESTE=<endereço> npm run e2e`: roda os testes contra o site no ar, incluindo cabeçalhos de segurança.
  Deploy, rollback e conferência: `docs/deploy.md`.
- `npm run ilustracoes`: regera as imagens das peças em `public/pecas/` a partir do catálogo
- `npm run build`: gera o site estático em `out/`

## Como o código é organizado

- `src/app/`: páginas (App Router, exportação estática) e `globals.css` com os tokens de cor e o movimento.
- `src/components/`: componentes visuais. Server Component por padrão; `"use client"` só onde há interação.
- `src/config/site.ts`: dados da loja (nome e artigo, contatos, prefixo das referências, regras de pagamento) e
  as chaves do modo demonstração (`demonstracao`, `indexar`, `instagram`, ver ADR 0006).
  **Trocar de loja é editar este arquivo, os tokens em `globals.css` e o catálogo.**
- `src/data/`: departamentos, categorias, produtos e dicas.
- `src/lib/`: regras puras, cada uma com o seu teste: carrinho, moeda, busca, WhatsApp e conferência do pedido.
- `scripts/gerar-ilustracoes.mts`: desenha as peças em SVG a partir da categoria e do nome.
- `src/og/`: arte das imagens geradas no build (compartilhamento do site e de cada peça, ícone da Apple), com as
  fontes TTF e as licenças OFL em `src/og/fontes/`. Texto que entra num SVG gerado passa por `escaparXml`.

## Regras técnicas

- Site estático, sem backend e sem coleta de dados pessoais. O WhatsApp é o checkout.
- **Regra de negócio fica em `src/lib`, com teste.** Componente só exibe.
- Todo link de WhatsApp sai de `src/lib/whatsapp.ts`; de Instagram, de `src/lib/instagram.ts`; de peça, de
  `linkPeca` (`src/data/produtos.ts`). O link de conferência leva só referência e quantidade e
  aponta sempre para `site.url`.
- `next/link` sempre com `prefetch={false}`: em site estático o pré-carregamento gera 404.
- Movimento só em CSS, e nada pode esconder conteúdo de quem está sem JavaScript ou pediu "reduzir movimento".
- Contraste WCAG AA: `destaque` e `linha` são decorativos; texto usa `tinta` ou `destaque-texto`.
- Tela nova ou fluxo novo ganha teste em `e2e/` e entra na varredura de acessibilidade (`e2e/acessibilidade.spec.ts`).
- Cabeçalhos de segurança em `vercel.json`. Recurso externo novo (script, imagem, fonte) exige ajuste na CSP.
- Biblioteca nova ou mudança de estrutura só com o "ok" do Pablo.
- Decisão de arquitetura nova vira ADR em `docs/adr/` (modelo no `README` da pasta), no mesmo PR.

## Regras de conteúdo

- Nada de dado real de loja, cliente ou fornecedor: nomes, telefones, e-mails, valores e fotos são fictícios.
- Nenhum nome de marca de terceiros em produto (o teste do catálogo confere).

## Regras de trabalho

- Uma etapa por branch (`etapa/<nome>`, `ajuste/<nome>`, `correcao/<nome>`), com PR e CI verde.
  **O merge é sempre do Pablo.**
- Combinar antes de commitar e de fazer push.
- Cada etapa fecha com relatório (✅ concluído · ⏳ pendente · 🚧 decisões · ⚠️ riscos · ➡️ próximos passos) e
  `docs/ROADMAP.md` atualizado.
- Deploy, domínio e tudo o que vai para o ar só com autorização explícita.
