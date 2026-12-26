---
name: design-system-builder
description: Converter a dissecação de referências em tokens CSS/JSON e skin do segmento (paleta nomeada + dupla tipográfica), a partir dos tokens FORJA.
---

# Design system builder

Transforma referência dissecada em sistema reutilizável.

## Entradas
Dissecação da skill `captura-de-referencia`; `design-system/tokens.css`,
`paletas.md` e `tipografia.md` como base.

## Passo a passo
1. Escolha a skin: uma das 8 paletas nomeadas ou paleta nova amostrada da
   referência (com nome e intenção). Champagne/dourado é o padrão da casa.
2. Escolha a dupla tipográfica com contraste display × texto (5 duplas em
   `tipografia.md`). Defina pesos (máx. 3–4) e tracking do display.
3. Monte o `:root` completo: cores semânticas, escala fluida `clamp()`,
   espaçamentos, raios, sombras, easings e durações. Espelhe em `tokens.json`
   se o projeto usar ferramentas de design.
4. Confira contraste: texto/fundo ≥ 4.5:1; texto grande ≥ 3:1; CTA legível.
5. Opcional (recomendado em projeto novo): página-vitrine em HTML mostrando
   paleta, tipografia, componentes e animações funcionando, para aprovar
   pelo olhar antes de aplicar no site.

## Regras
- Nunca cor solta fora de token. Componente só consome variável.
- Paleta e layout são escolhas separadas: trocar a skin não apaga a riqueza.
- Nada de gradiente roxo→azul nem azul corporativo genérico.
- Token novo precisa de nome semântico (`--accent-deep`), não descritivo
  solto (`--dourado2`).

## Saída
`tokens.css` (e `tokens.json`) da skin + decisão registrada de paleta/dupla.
