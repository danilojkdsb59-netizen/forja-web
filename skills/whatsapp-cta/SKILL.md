---
name: whatsapp-cta
description: Criar CTAs de WhatsApp com mensagem predefinida (wa.me) por contexto: agendar, pedir, orçamento e barra de ação mobile.
---

# WhatsApp CTA

O botão principal de todo site FORJA abre o WhatsApp do negócio com a
mensagem já escrita. Nunca é só "copiar o pedido" nem link pelado.

## Formato
```
https://wa.me/55DDDNUMERO?text=MENSAGEM%20CODIFICADA
```
- Número: código do país (55) + DDD + número, só dígitos, **do briefing real**.
  Sem número real, deixe `55DDDNUMERO` marcado e avise — nunca chute um número.
- Mensagem codificada com `encodeURIComponent` (JS) ou %20 manual.

## Mensagens por contexto (adaptar ao segmento)
- Agendamento: "Olá! Vim pelo site e quero agendar uma avaliação. Quais horários vocês têm?"
- Pedido: montar a partir dos itens escolhidos, ex.:
  "Olá! Quero pedir:\n• 1× Pizza grande\n• 1× Refrigerante 2L\nNome:\nEndereço:"
- Orçamento: "Olá! Vim pelo site e quero um orçamento de [serviço]."
- Dúvida rápida: "Olá! Vim pelo site e tenho uma dúvida sobre [serviço]."

## Regras
- Cada CTA tem mensagem do seu contexto (hero ≠ card de serviço ≠ rodapé).
- `target="_blank" rel="noopener"`.
- Barra de ação fixa no mobile com WhatsApp como ação principal.
- Pedido montado no site abre o WhatsApp direto com itens e total (se houver
  preços reais); nunca só copia para a área de transferência.
- Teste final: clicar em todos os CTAs e conferir número e mensagem.

## Saída
Links wa.me prontos por CTA + mensagens revisadas.
