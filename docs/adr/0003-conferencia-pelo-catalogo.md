# 0003. Conferência do pedido recalculada pelo catálogo

- Status: Aceito
- Data: 30/11/2026

## Contexto

A mensagem do pedido (ADR [0002](0002-whatsapp-como-checkout.md)) é texto livre: a cliente pode, por engano ou
de propósito, mudar um preço ou uma quantidade antes de enviar. A loja precisa saber o valor certo sem refazer
a conta à mão.

## Decisão

A mensagem termina com um link `/conferir/#LU-003x1.LU-014x2`, que leva **só referência e quantidade**. A página
de conferência recalcula preços e totais pelo catálogo do site (`lerConferencia`, em `src/lib/conferencia.ts`).

- O código vai depois do `#`, parte do endereço que o navegador não envia ao servidor.
- O formato é estrito: prefixo da loja (`site.prefixoRef`), três dígitos, quantidade de 1 a 20, sem repetição.
  Qualquer desvio invalida o link inteiro, e nenhum valor aparece.
- Peça que saiu do site aparece listada à parte, sem valor na conta.
- O link aponta sempre para `site.url`, nunca para o endereço aberto: uma cópia do site em outro domínio não gera
  conferência que pareça oficial.

## Alternativas consideradas

- **Assinar o pedido (HMAC):** exigiria segredo no navegador (seria público) ou um servidor para assinar.
- **Confiar no texto da mensagem:** é exatamente o problema a resolver.

## Consequências

- A loja cobra pelo valor do catálogo, mesmo que a mensagem diga outra coisa (a página diz isso com destaque).
- Os valores mostrados são os de hoje: pedido antigo, de antes de uma mudança de preço, vale o combinado na
  conversa (a página avisa).
- Testes cobrem link adulterado, quantidade fora do limite, peça repetida e prefixo de outra loja.
