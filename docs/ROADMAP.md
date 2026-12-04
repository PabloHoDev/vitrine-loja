# Roadmap: vitrine-loja

Atualizado em 04/12/2026.

## Onde estamos

Versão **v0.5.0** publicada (V1 a V5): o site está no ar em https://vitrine-loja-crowstack.vercel.app, com os
cabeçalhos de segurança conferidos e a suíte completa verde contra o endereço oficial.

Ajustes da auditoria de 04/12/2026 (nenhum achado crítico, alto ou médio de segurança): documentação e versão (A3)
concluídas; Dependabot (A4) e Prettier (A5) na `main`. Ficam pendentes:

- ligar secret scanning, push protection e alertas do Dependabot, e exigir o job de ponta a ponta no merge (A4,
  configuração do repositório feita pelo dono);
- lint com ESLint, bloqueado pela versão do TypeScript (A5, ver Riscos);
- o workflow Produção não dispara sozinho depois dos deploys; à mão ele roda e passa (V5, ver Riscos).

Próximas etapas: V6 (README com prints e v1.0.0) e V7 (integração com a gestão).

## Etapas

Cada etapa é uma branch `etapa/…`, com PR, CI verde e merge feito pelo dono do repositório.

| # | Etapa | Status |
|---|---|---|
| V1 | Base limpa: código, marca fictícia, catálogo de demonstração, ilustrações, CI e licença | ✅ |
| A1 | Abertura pública: varredura, histórico novo, README "em construção", CONTRIBUTING, SECURITY, templates, Gitleaks e actions por SHA | ✅ |
| C1 | Endurecimento pós-auditoria: nome da peça escapado no SVG, `next` mínimo 16.4.6 | ✅ |
| V2 | Identidade visual: refinar ilustrações e monograma, ícones (Apple, manifest), imagem de compartilhamento | ✅ |
| V3 | Conteúdo, SEO e documentação: aviso de loja fictícia, Instagram opcional, canônicos, `robots`/`sitemap`, JSON-LD e ADRs | ✅ |
| V4 | Qualidade: testes de ponta a ponta (carrinho → WhatsApp → conferência), acessibilidade automatizada, Lighthouse | ✅ |
| A2 | Marca e endereço: "Ateliê Lume" (nome já em uso) vira **Luzir Semijoias**; endereço oficial `vitrine-loja-crowstack.vercel.app` | ✅ |
| V5 | Deploy na Vercel com os cabeçalhos de segurança ⚠️ ação em produção | ✅ (gatilho automático pendente) |
| A3 | Pós-auditoria: README e roadmap em dia com o site no ar, versão `0.5.0` e tag `v0.5.0` | ✅ |
| A4 | Pós-auditoria: Dependabot, e2e como check obrigatório, secret scanning e push protection | 🔄 Dependabot ✅; configuração do repositório pendente |
| A5 | Pós-auditoria: lint (ESLint) e formatação (Prettier) na CI | 🔄 Prettier ✅; ESLint bloqueado |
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
- [x] V3: faixa de loja fictícia e link do Instagram sem perfil de terceiros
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

### V3 · Conteúdo, SEO e documentação

- [x] Faixa de demonstração em todas as páginas, com link para o código (`site.demonstracao`)
- [x] Instagram opcional (`site.instagram: null` na demo); todo link sai de `src/lib/instagram.ts`, com teste
- [x] Indexação controlada por `site.indexar`: `robots.txt`, meta robots e `sitemap.xml` (65 endereços) gerados no build
- [x] Endereço canônico em todas as páginas públicas e `twitter:card` grande
- [x] Dados estruturados schema.org `Product` na página da peça, com escape contra XSS e teste
- [x] `linkPeca`: endereço da peça num só lugar (componentes, sitemap, JSON-LD)
- [x] ADRs 0001 a 0006 em `docs/adr/`, README com recursos, decisões e segurança atualizados
- [ ] Texto alternativo próprio na imagem de compartilhamento de cada peça: bloqueado pelo Next 16 com
      `output: "export"` (ver ADR 0005)

### V4 · Qualidade

- [x] Playwright com 40 testes de ponta a ponta em dois aparelhos (celular 360 px e computador): pedido completo
      até a conferência, link adulterado, carrinho salvo, busca, menu, teclado, 404, site sem JavaScript e SEO
- [x] axe-core: WCAG 2.1 A/AA e ordem dos títulos em todas as páginas, com carrinho e busca abertos
- [x] Correções de acessibilidade achadas pelos testes: link "ou pedir pelo WhatsApp" (WCAG 2.5.3), imagem
      redundante nos cartões e títulos pulando de `h1` para `h3` na categoria
- [x] Link "Pular para o conteúdo" como primeiro item focável
- [x] Servidor estático de teste próprio (`scripts/servir.mts`), com gzip e os tipos da hospedagem
- [x] Job de ponta a ponta na CI, com o relatório guardado quando falha
- [x] ADR 0007; README, CONTRIBUTING, `CLAUDE.md` e template de PR atualizados

Lighthouse (celular, 4G simulado, servidor com gzip, 03/12/2026):

| Página | Desempenho | Acessibilidade | Boas práticas | SEO | LCP | CLS |
|---|---|---|---|---|---|---|
| Início | 93 | 100 | 100 | 69* | 3,3 s | 0 |
| Categoria | 95 | 100 | 100 | 69* | 3,0 s | 0 |
| Peça | 95 | 100 | 100 | 69* | 3,0 s | 0 |

\* SEO 69 só pelo `noindex` proposital da demonstração (ADR 0006).

### V5 · Deploy

- [x] Runbook [`docs/deploy.md`](deploy.md): primeiro deploy, conferência, rollback, troca de domínio e falhas
- [x] Testes de hospedagem (`e2e/producao.spec.ts`): cabeçalhos de segurança e HSTS em todas as páginas, imagens
      geradas como PNG e 404; rodam com `URL_TESTE`
- [x] Workflow **Produção**: depois de cada deploy de produção (ou à mão), roda ponta a ponta, acessibilidade e
      cabeçalhos contra o site no ar
- [x] Projeto `vitrine-loja-crowstack` criado na Vercel e primeiro deploy no ar (04/12/2026)
- [x] Cabeçalhos de segurança conferidos no ar: CSP, HSTS com `preload`, X-Frame-Options, nosniff,
      Referrer-Policy e Permissions-Policy
- [x] Suíte completa contra o site no ar: achou as imagens geradas saindo como `application/octet-stream` depois
      do redirecionamento para a forma com barra; corrigido no `vercel.json` (ADR 0005)
- [x] Suíte completa verde no ar depois da correção: 46 de 46, celular (360 px) e computador, sem rolagem lateral
- [x] Gatilho do workflow Produção trocado para `repository_dispatch` (`vercel.deployment.success`, só `production`):
      a Vercel não envia `deployment_status` para este projeto
- [x] Workflow Produção verde disparado à mão contra o site no ar (04/12/2026)
- [ ] Workflow Produção disparado sozinho por um deploy: nenhum dos deploys de 04/12/2026 o acionou (ver Riscos)
- [x] Prévia do link no WhatsApp conferida no celular pelo dono do projeto (04/12/2026)

Lighthouse no site no ar (celular, 4G simulado, 04/12/2026; peça é a mediana de quatro rodadas):

| Página | Desempenho | Acessibilidade | Boas práticas | SEO | LCP | CLS |
|---|---|---|---|---|---|---|
| Início | 95 | 100 | 100 | 69* | 2,5 s | 0 |
| Categoria | 96 | 100 | 100 | 69* | 2,5 s | 0 |
| Peça | 96 | 100 | 100 | 69* | 2,5 s | 0 |

### A3 · Documentação e versão

- [x] README com o link do site no ar, sem a frase "faltam o site no ar"
- [x] "Onde estamos" coerente com a seção V5
- [x] Versão `0.5.0` no `package.json` (a v1.0.0 fica para a V6)
- [x] Tag e release [`v0.5.0`](https://github.com/PabloHoDev/vitrine-loja/releases/tag/v0.5.0) com release notes
- [x] Documentação revisada depois da A4 e da A5: README, CONTRIBUTING, `CLAUDE.md`, `deploy.md` e template de PR

### A4 · Dependabot e checks

- [x] `.github/dependabot.yml`: npm e GitHub Actions, semanal (segunda-feira), agrupado; `@playwright/test` fora,
      porque sobe junto com a imagem fixada nos workflows
- [x] Primeiros PRs do Dependabot (#17 e #18) com CI verde e merge
- [ ] Secret scanning, push protection, alertas e atualizações de segurança do Dependabot ligados (dono)
- [ ] Job "Ponta a ponta e acessibilidade (Playwright)" como check obrigatório da `main` (dono)

### A5 · Lint e formatação

- [x] Prettier (`printWidth` 140) com `npm run formatar` e `npm run formatar:checar`; markdown e gerados de fora
- [x] Checagem de formatação na CI, antes do typecheck, e dentro do `npm run verificar`
- [x] Catálogo mantido com uma peça por linha (`prettier-ignore`)
- [ ] ESLint: o `eslint-config-next` 16.5 exige TypeScript abaixo de 6.1, e o projeto usa o 7 (ver A determinar)

## Determinado

| Decisão | Data |
|---|---|
| Marca fictícia **Ateliê Lume**, a mesma da gestão; prefixo de referência `LU-` (substituída em 04/12/2026) | 30/11/2026 |
| Marca renomeada para **Luzir Semijoias**: "Ateliê Lume" já era usado por um site de arquitetura. Prefixo `LU-`, monograma e ilustrações mantidos | 04/12/2026 |
| Endereço oficial `vitrine-loja-crowstack.vercel.app`: `vitrine-loja.vercel.app` já pertence a outro site | 04/12/2026 |
| Imagens das peças: ilustrações SVG geradas por código (sem licença de terceiros) | 30/11/2026 |
| Licença MIT | 30/11/2026 |
| Repositório público desde já, como projeto em construção, depois da varredura da A1 | 03/12/2026 |
| Histórico recriado do zero: o plano interno estava em todos os commits e no PR da V1 | 03/12/2026 |
| Imagens de compartilhamento geradas no build, sem biblioteca nova (`next/og`); fontes versionadas com licença OFL | 03/12/2026 |
| Demonstração não indexada, com faixa de aviso e sem perfil social (ADR 0006) | 03/12/2026 |
| Decisões de arquitetura registradas como ADR em `docs/adr/` | 03/12/2026 |
| Site no ar conferido pelo workflow Produção depois dos deploys de produção (disparo automático pendente) | 04/12/2026 |
| Versionamento SemVer: `0.x` até a V6, que publica a v1.0.0; cada marco vira tag com release notes | 04/12/2026 |
| Formatação com Prettier conferida na CI; atualizações por Dependabot, semanais e agrupadas | 04/12/2026 |
| Testes de ponta a ponta com Playwright e axe-core, só como dependências de desenvolvimento (ADR 0007) | 03/12/2026 |
| `next` atualizado para 16.4.6 (avisos de segurança até a 16.4.4) | 30/11/2026 |

## A determinar

- **Lint:** esperar o typescript-eslint aceitar o TypeScript 7 ou trocar por um linter sem essa dependência
  (Biome ou oxlint). Biblioteca nova: decisão do dono.
- **Marca da gestão (V7):** a gestão fictícia passar a ser a da Luzir, para as duas partes contarem a mesma
  história no portfólio. A `gestao-comercio` ainda usa a marca antiga (Ateliê Lume).


## Riscos

- **LCP no limite do "bom" (2,5 s no site no ar).** O local media ~3 s; com CDN e brotli caiu para 2,5 s, sem
  mudança de código. Se uma mudança futura passar disso, investigar primeiro a troca de fonte no primeiro texto.

- **Contato fictício.** O WhatsApp `(11) 90000-0000` não pertence a ninguém; a faixa de demonstração avisa.
  O Instagram inventado foi retirado na V3 (ADR 0006).
- **Gatilho do workflow Produção.** O evento `vercel.deployment.success` não chegou ao GitHub em nenhum deploy de
  04/12/2026. Enquanto isso, a conferência do site no ar é disparada à mão (Actions → Produção → Run workflow).
- **Sem lint.** A CI confere formatação, tipos, testes, build, ponta a ponta e segredos, mas não regras de lint,
  até o ESLint aceitar o TypeScript 7.
- **Fontes do Google no build.** `next/font` baixa as fontes durante o build, que precisa de internet (a CI tem).
