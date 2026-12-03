# Roadmap: vitrine-loja

Atualizado em 03/12/2026.

## Onde estamos

V1 concluída. Ajuste **A1 · Abertura pública** em revisão: o repositório abre como projeto em construção, com
histórico novo (sem o plano interno), README final, documentos padrão e Gitleaks na CI. Próximo passo: V2.

## Etapas

Cada etapa é uma branch `etapa/…`, com PR, CI verde e merge feito pelo dono do repositório.

| # | Etapa | Status |
|---|---|---|
| V1 | Base limpa: código, marca fictícia, catálogo de demonstração, ilustrações, CI e licença | ✅ |
| A1 | Abertura pública: varredura, histórico novo, README "em construção", CONTRIBUTING, SECURITY, templates, Gitleaks e actions por SHA | 🔄 em revisão |
| C1 | Endurecimento pós-auditoria: nome da peça escapado no SVG, `next` mínimo 16.4.6 | 🔄 em revisão |
| V2 | Identidade visual: refinar ilustrações e monograma, ícones (Apple, manifest), imagem de compartilhamento | 🔄 em revisão |
| V3 | Conteúdo e SEO: aviso de loja fictícia, textos, metadados, `robots`/`sitemap` para quando estiver no ar | ⏳ |
| V4 | Qualidade: testes de ponta a ponta (carrinho → WhatsApp → conferência), acessibilidade automatizada, Lighthouse | ⏳ |
| V5 | Deploy na Vercel com os cabeçalhos de segurança ⚠️ ação em produção | ⏳ |
| V6 | README final com prints e nova varredura antes da v1.0.0 | ⏳ |
| V7 | Integração com a gestão: o catálogo vem da API pública da [`gestao-comercio`](https://github.com/PabloHoDev/gestao-comercio) no build | ⏳ |

### V1 · Base limpa

- [x] Código da vitrine sem dados reais, com histórico começando do zero
- [x] Marca fictícia **Ateliê Lume** em `src/config/site.ts`: nome e artigo, contatos fictícios, prefixo `LU-`,
      regras de pagamento (até 4x sem juros a partir de R$ 200; frete grátis a partir de R$ 200)
- [x] Tokens de cor com nomes semânticos (`fundo`, `superficie`, `tinta`, `destaque`…) e paleta nova, conferida
      em contraste AA; fontes Fraunces e Manrope
- [x] Monograma vetorial (`Monograma.tsx`) e favicon `icon.svg`
- [x] Catálogo de demonstração: 56 peças visíveis (8 por categoria), mais uma esgotada e uma sem foto, para
      exercitar as regras
- [x] Ilustrações SVG geradas por script (`npm run ilustracoes`), duas vistas por peça
- [x] Conferência do pedido com o prefixo vindo da configuração
- [x] Testes atualizados (40) e `npm run verificar` verde
- [x] CI no GitHub Actions: auditoria, typecheck, testes, ilustrações em dia e build
- [x] Licença MIT, `CLAUDE.md` e este roadmap

### A1 · Abertura pública

- [x] Varredura do histórico inteiro: Gitleaks e busca pelos identificadores da loja de origem (nome, contatos,
      cidade, regras de pagamento, catálogo e prefixo). Código e catálogo limpos; o vazamento estava só no plano
      interno, presente em todos os commits e no PR da V1
- [x] Plano interno fora do repositório; repositório recriado com histórico novo (o anterior fica privado, como
      arquivo)
- [x] `README.md` final com selo "em construção", exemplos com o prefixo `LU-` e a integração marcada como planejada
- [x] `CONTRIBUTING.md`, `SECURITY.md`, template de PR e de issue
- [x] CI: job do Gitleaks e actions fixadas por SHA

### C1 · Endurecimento pós-auditoria

Auditoria de segurança de 03/12/2026: nenhum achado crítico, alto ou médio. Correções dos reforços de código:

- [x] `escaparXml` (`src/lib/xml.ts`, com teste) no `<title>` das ilustrações: na V7 os nomes virão da API da gestão
- [x] `next` com mínimo `^16.4.6` no `package.json` (o lockfile já estava na 16.4.6)
- [x] `.gitattributes` com fim de linha LF: acaba com o diff falso das ilustrações no Windows
- [ ] V3: faixa de loja fictícia e link do Instagram sem perfil de terceiros
- [ ] V5: hashes no lugar de `'unsafe-inline'` na CSP e conferência do HSTS no ar

### V2 · Identidade visual

- [x] Ilustrações: colares e conjuntos dentro do quadro, pingentes maiores e pendurados no ponto certo do fio;
      gancho dos brincos visível (gradiente próprio para linhas verticais)
- [x] Imagem de compartilhamento do site e uma por peça (ilustração, nome, preços e aviso de loja fictícia),
      geradas no build com `ImageResponse` (`src/og/`)
- [x] Fontes Fraunces e Manrope em TTF, com as licenças OFL, em `src/og/fontes/`
- [x] Ícone da Apple (180 px) e `manifest.webmanifest` para adicionar à tela inicial
- [x] `metadataBase` e Open Graph no layout; `Content-Type: image/png` no `vercel.json` para as imagens geradas,
      que saem sem extensão no export estático

## Determinado

| Decisão | Data |
|---|---|
| Marca fictícia **Ateliê Lume**, a mesma da gestão; prefixo de referência `LU-` | 30/11/2026 |
| Imagens das peças: ilustrações SVG geradas por código (sem licença de terceiros) | 30/11/2026 |
| Licença MIT | 30/11/2026 |
| Repositório público desde já, como projeto em construção, depois da varredura da A1 | 03/12/2026 |
| Histórico recriado do zero: o plano interno estava em todos os commits e no PR da V1 | 03/12/2026 |
| Imagens de compartilhamento geradas no build, sem biblioteca nova (`next/og`); fontes versionadas com licença OFL | 03/12/2026 |
| `next` atualizado para 16.4.6 (avisos de segurança até a 16.4.4) | 30/11/2026 |

## A determinar

- **Biblioteca de testes de ponta a ponta (V4).** Recomendação: Playwright, padrão de mercado e com bom suporte a
  celular. Biblioteca nova: precisa de ok.
- **Endereço da vitrine (V5).** Hoje `site.url` aponta para `vitrine-loja.vercel.app`, a confirmar no deploy.

## Riscos

- **Contatos fictícios.** O WhatsApp `(11) 90000-0000` e o Instagram `@atelielume.demo` não pertencem à loja.
  Conferir na V3 se o perfil do Instagram existe e, se existir, trocar.
- **Fontes do Google no build.** `next/font` baixa as fontes durante o build, que precisa de internet (a CI tem).
