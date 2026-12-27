# Skill — Identidade Express (design system completo antes do site)

Objetivo: melhor resultado no menor tempo. A IA **pensa a identidade
visual e o design system completos primeiro**, escolhe as peças do
`pack/` (50 animações + 100 estilos + 12 presets) e só então monta o
site de uma vez, sem redecidir no meio.

## Quando usar
Sempre, como primeira etapa de qualquer site. É o modo padrão do
repositório; o processo longo de referência (`captura-de-referencia`)
só entra quando o cliente envia imagem ou pede pesquisa.

## Procedimento
1. Ler `pack/catalogo.json`. Segmento com preset → partir dele.
   Sem preset → escolher 1 painel + 1 botão + 3 componentes +
   5 animações (1 hero, 1 scroll, 1 loop, 1 hover, 1 texto).
2. Fechar o blueprint de uma página de `pack/README.md` inteiro:
   conceito, assinatura, paleta 60/30/10 com hex, tipografia, forma,
   painel/botão/componentes/animações por classe, fotografia, voz,
   estrutura (máx. 8 seções) e anti-referência.
3. Só com o blueprint fechado, montar: tokens no `:root`
   (`--brand`, `--ink`, `--paper` + escala), CSS do pack colado,
   seções na ordem, copy real junto, CTA WhatsApp predefinido.
4. QA pelo `docs/checklist-entrega.md`; corrigir só o reprovado.

## Regras duras
- Sem blueprint, sem código. Com blueprint, sem redecisão.
- Escolher do pack vence inventar: componente novo só se o pack não
  tiver, e nasce dos tokens.
- Sem imagem do cliente, sem pesquisa de referência (o pack é a
  referência). Com imagem, ela manda na paleta/tipografia.
- Máx. 5 animações e 1 estilo de painel/botão por site.
- Dado real faltando = `[PREENCHER]`, nunca inventado, nunca trava.
- Orçamento: 10% identidade, 70% montagem, 20% QA.
