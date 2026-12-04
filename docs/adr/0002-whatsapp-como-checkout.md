# 0002. O WhatsApp é o checkout

- Status: Aceito
- Data: 30/11/2026

## Contexto

A loja já atende, combina entrega e recebe pagamento pelo WhatsApp. As clientes chegam pelo Instagram e pelo
WhatsApp, no celular, e não querem criar conta para comprar uma peça.

## Decisão

O carrinho fica só no navegador da cliente (`localStorage`, lido com validação em `lerSalvo`) e, ao finalizar,
vira uma mensagem pronta no WhatsApp com as peças, os totais e o link de conferência. Todo link de WhatsApp
sai de `src/lib/whatsapp.ts`. O site não recebe, não envia e não guarda dado pessoal.

## Alternativas consideradas

- **Checkout com pagamento no site:** exigiria servidor, gateway, LGPD de dados de pagamento e mudaria o jeito
  de a loja vender, sem pedido dela.
- **Formulário de pedido por e-mail:** a loja não atende por e-mail, e um formulário traria spam e dado pessoal
  para guardar.

## Consequências

- Sem cadastro, sem login e sem dado pessoal no site: menos risco e menos obrigação legal.
- A confirmação de disponibilidade, entrega e pagamento acontece na conversa, como a loja já faz.
- O texto da mensagem pode ser editado pela cliente antes de enviar. Isso é tratado no ADR
  [0003](0003-conferencia-pelo-catalogo.md).
