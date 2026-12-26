# Exemplo — Pizzaria / Restaurante

## Briefing (modelo — preencher com dados reais)
- Nome: [pizzaria] · Cidade/bairro: [real] · Horários: [reais]
- Nota/avaliações: [real] · Instagram: [URL] · WhatsApp de pedidos: [real]
- Cardápio real com preços (só publicar preço confirmado), área de entrega,
  formas de pagamento.

## Skin aplicada
- **Paleta**: Vinho & Ouro (`paletas.md` nº 2) — fundo vinho profundo,
  dourado no CTA, creme no texto.
- **Tipografia**: Fraunces + Sora (capa premium) com itálico nos sabores.
- **Assinatura**: foto grande de pizza invadindo a seção, faixa rolante com
  sabores, cards de destaque com cor, seção de pedido clara.
- **3D/movimento**: partículas douradas (brasas) atrás do hero, opcional.

## Pedido pelo WhatsApp (regra da casa)
Escolher itens e clicar em pedir abre **direto** o WhatsApp da pizzaria com a
mensagem pronta — nunca só copiar o pedido:
```
Olá! Quero pedir:
• 1× Pizza grande — [sabor]
• 1× Refrigerante 2L
Nome:
Endereço:
Pagamento:
```
Montar a mensagem em JS com `encodeURIComponent` e abrir
`https://wa.me/55DDDNUMERO?text=...`.

## Copy (direção)
- Dor: pedido perdido no direct, cliente que não acha cardápio/preço.
- Título exemplo: "Pizza de forno a lenha, *pedida em 1 clique*."
- CTA: "Pedir pelo WhatsApp".

## Cuidados
- Preço e taxa de entrega só reais e atualizados; foto real das pizzas
  sempre que possível. JSON-LD `@type: Restaurant` só com dado real.
