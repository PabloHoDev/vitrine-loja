# 0007. Testes de ponta a ponta e de acessibilidade com Playwright e axe

- Status: Aceito
- Data: 03/12/2026

## Contexto

As regras do site (carrinho, preços, conferência, busca) já têm testes de unidade em `src/lib`. Faltava provar que
as telas ligam essas regras do jeito certo: o botão adiciona a peça, a mensagem do WhatsApp sai com o link de
conferência, e a conferência mostra os valores do catálogo. Faltava também garantir acessibilidade (WCAG 2.1 AA)
a cada mudança, e não só numa revisão manual.

## Decisão

- **Playwright** (`@playwright/test`) para os testes de ponta a ponta, em `e2e/`, rodando contra o site estático
  já gerado (`out/`), em dois aparelhos: celular de 360 px com toque e computador.
- **axe-core** (`@axe-core/playwright`) para a varredura automática WCAG 2.1 A/AA, mais a ordem dos títulos, em
  todas as páginas e com o carrinho e a busca abertos.
- Um servidor estático mínimo próprio (`scripts/servir.mts`, só com `node:http` e `node:zlib`) serve o `out/` como
  a hospedagem: `index.html` por pasta, página 404, PNG nas imagens sem extensão e gzip.
- Os testes leem a configuração e o catálogo do próprio código (`e2e/apoio.ts`): mudar um preço não quebra teste.
- Um job da CI roda tudo a cada PR, dentro da **imagem oficial do Playwright** (fixada por digest), e guarda o
  relatório quando algo falha. A imagem já traz o navegador e as dependências do sistema.

## Alternativas consideradas

- **Cypress:** sem suporte nativo a vários navegadores e aparelhos no mesmo projeto, e mais pesado na CI.
- **Testes de componente (Testing Library):** não pegariam o que só aparece no site gerado (export estático,
  metatags, roteamento, cabeçalho de tipo das imagens).
- **Pacote `serve` para o servidor:** mais uma dependência para algo que cabe em 60 linhas sem biblioteca.

## Consequências

- Duas dependências de desenvolvimento novas, que não vão para o site publicado.
- O job de ponta a ponta leva cerca de 1 minuto. Na primeira versão ele instalava as dependências do sistema
  pelo `apt` do runner, e um espelho lento levou 13 minutos (perto do limite de 15). A imagem oficial elimina
  esse passo.
- `@playwright/test` fica fixado na versão exata, igual à da imagem. Atualizar um exige atualizar o outro no mesmo
  PR; a CI confere e falha com mensagem clara se divergirem.
- Na primeira rodada, a varredura pegou dois defeitos de acessibilidade: um link cujo nome acessível não continha
  o texto visível (WCAG 2.5.3) e títulos pulando de `h1` para `h3`.
- Lighthouse fica como medição pontual (sem dependência). Medir sempre com compressão: sem ela, o JavaScript
  pesa três vezes mais e o resultado de desempenho fica distorcido.
