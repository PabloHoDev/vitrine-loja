# Deploy

A vitrine é um site estático (ADR [0001](adr/0001-site-estatico.md)) publicado na **Vercel**.

| Item | Valor |
|---|---|
| Projeto na Vercel | `vitrine-loja-crowstack` |
| Endereço oficial | https://vitrine-loja-crowstack.vercel.app (o mesmo de `site.url` em `src/config/site.ts`) |
| Produção | cada merge na `main` |
| Pré-visualização | cada PR ganha um endereço próprio, protegido por login da Vercel |
| Cabeçalhos de segurança | `vercel.json` (CSP, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy) |
| Imagens geradas | `vercel.json` declara `image/png`, com e sem barra no final (a Vercel redireciona para a forma com barra) |
| Conferência depois do deploy | workflow **Produção** (`.github/workflows/producao.yml`). Deveria disparar pelo evento `vercel.deployment.success` da Vercel (só produção), mas o evento ainda não chega: por enquanto, dispare à mão |

## Primeiro deploy

1. Em vercel.com: **Add New → Project** e importe o repositório `PabloHoDev/vitrine-loja`.
2. Em **Project Name**, use exatamente `vitrine-loja-crowstack`: é o nome que gera o endereço oficial.
3. **Framework Preset:** Next.js (detectado). Build e saída ficam no padrão: o `next build` com `output: "export"`
   gera o site estático.
4. Em **Settings → Build and Deployment → Node.js Version**, escolha **24.x** (o projeto exige Node 24).
5. **Deploy.** Ao terminar, rode o workflow **Produção** à mão (abaixo) para conferir o site no ar.

## Conferir o site no ar

O workflow **Produção** se dispara à mão em **Actions → Produção → Run workflow** (ou
`gh workflow run producao.yml`). O disparo automático pelo aviso da Vercel está configurado, mas o evento ainda não
chega ao GitHub (ver Riscos no [roadmap](ROADMAP.md)). Ele roda contra o endereço oficial:

- os testes de ponta a ponta e de acessibilidade de sempre (`e2e/`);
- os testes só de hospedagem (`e2e/producao.spec.ts`): cabeçalhos de segurança em todas as páginas, HSTS, imagens
  geradas servidas como PNG e a página 404.

Na sua máquina:

```bash
URL_TESTE=https://vitrine-loja-crowstack.vercel.app npm run e2e
```

Conferências manuais, uma vez por mudança de visual ou de metadados:

- prévia do link no WhatsApp (mande o endereço de uma peça para você mesmo);
- Lighthouse no celular (DevTools → Lighthouse → Mobile), comparando com a tabela do roadmap.

## Voltar atrás (rollback)

O site anterior continua guardado na Vercel. Em **Deployments**, abra o último deploy bom e use **Instant Rollback**
(ou **Promote to Production**). A volta é imediata, sem novo build. Depois, corrija o problema por PR, como
sempre: o próximo merge na `main` volta a publicar normalmente.

## Trocar de endereço ou usar domínio próprio

1. Adicione o domínio em **Settings → Domains** na Vercel (ela mostra o registro de DNS a criar).
2. Troque `site.url` em `src/config/site.ts` e o endereço padrão em `.github/workflows/producao.yml`.
3. Abra um PR: links de conferência, canônicos, sitemap e prévias passam a usar o endereço novo no próximo deploy.

Pedidos já enviados pelo WhatsApp continuam com o link antigo. Mantenha o endereço antigo apontando para o site
até eles deixarem de importar.

## Se o deploy falhar

- **Build falhou na Vercel:** rode `npm run verificar` na mesma versão da `main`. A CI do PR já roda o mesmo
  build, então a falha costuma ser de configuração na Vercel (versão do Node, por exemplo).
- **Workflow Produção falhou:** o relatório do Playwright fica em **Actions → execução → Artifacts**
  (`relatorio-producao`). Se for regressão real, faça o rollback acima e abra um PR de correção.
