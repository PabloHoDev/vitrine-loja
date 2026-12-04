# Como contribuir

Este repositório funciona como numa equipe de software: a `main` está sempre estável, e tudo entra por Pull
Request com CI verde e revisão. Vale para gente e para IA.

## Fluxo

1. Abra (ou escolha) uma issue. Cada PR resolve uma issue: `Closes #N` na descrição.
2. Crie a branch a partir da `main` atualizada, uma por assunto:
   - `etapa/<nome>`: uma etapa do [roadmap](docs/ROADMAP.md)
   - `ajuste/<nome>`: melhoria pequena fora de etapa
   - `correcao/<nome>`: correção de bug
3. Commits em [Conventional Commits](https://www.conventionalcommits.org/pt-br/), em português e no imperativo,
   agrupados por assunto: `feat(carrinho): limita a quantidade por peça`, `fix(busca): ignora acento no código`.
4. Antes de abrir o PR, rode as checagens locais (abaixo).
5. Abra o PR preenchendo o template. O merge é _Squash and merge_, feito pelo dono do repositório, e a branch é
   apagada depois.

Proibido: commit direto na `main`, force-push na `main`, `--no-verify`.

## Checagens locais

```bash
npm run formatar       # formata o código com o Prettier
npm run verificar      # formatação + typecheck + testes de unidade + build
npm run e2e            # ponta a ponta e acessibilidade WCAG 2.1 AA (Playwright + axe), depois do build
npm run ilustracoes    # se o catálogo mudou: regera public/pecas/ (a CI confere)
```

Na primeira vez, instale o navegador dos testes: `npx playwright install chromium`.

A CI roda o mesmo, mais a auditoria de dependências e o Gitleaks. O merge exige os três jobs verdes (build,
ponta a ponta e segredos). O Dependabot abre, toda segunda-feira, PRs agrupados com atualizações de pacotes e de
actions; eles passam pela mesma CI e revisão.

## Regras do código

- Regra de negócio fica em `src/lib`, como função pura, e tem teste. Componente só exibe.
- Tela ou fluxo novo ganha teste de ponta a ponta em `e2e/`, e a varredura de acessibilidade precisa continuar limpa.
- Todo link de WhatsApp sai de `src/lib/whatsapp.ts`.
- Recurso externo novo (script, imagem, fonte) exige ajuste na CSP em `vercel.json`.
- Biblioteca nova: combine na issue antes.
- Formatação é do Prettier (`.prettierrc.json`); não discuta estilo no PR, rode `npm run formatar`.

## Versões

[SemVer](https://semver.org/lang/pt-BR/): `0.x` até a V6, que publica a v1.0.0. Cada marco fechado vira tag com
release notes em [Releases](https://github.com/PabloHoDev/vitrine-loja/releases).

## Dados

Tudo aqui é fictício (marca Luzir Semijoias). **Nunca** versione dado real de loja, cliente ou contato, nem segredos:
`.env*` fica fora do Git.
