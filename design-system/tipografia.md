# Tipografia — 5 duplas com contraste

Regra: **display com personalidade + texto neutro preciso**. Fonte única em tudo
é cara de IA. Título com tracking apertado (`-0.02em`), texto de apoio pequeno,
cor `--ink-2`, largura máxima de `60ch`.

| # | Display | Texto | Clima | Segmentos |
|---|---|---|---|---|
| 1 | **Fraunces** | Sora | editorial premium | clínica, agência, serviços premium |
| 2 | **Playfair Display** | Manrope | clássico luxo | odonto, advocacia, joalheria |
| 3 | **Clash Display** (Fontshare) | Inter | moderno afiado | tech, arquitetura, studio |
| 4 | **Bebas Neue** | Archivo | impacto urbano | barbearia, academia, tattoo |
| 5 | **Instrument Serif** | Instrument Sans | contemporâneo elegante | beleza, café, portfólio |

## Carregamento (Google Fonts, exemplo da dupla 1)
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600;9..144,700&family=Sora:wght@400;500;600;700&display=swap" rel="stylesheet">
```
Clash Display vem da Fontshare:
`https://api.fontshare.com/v2/css?f[]=clash-display@500,600,700&display=swap`

## Escala fluida (tokens)
```css
--fs-hero:clamp(3rem,9vw,7.5rem);   /* título do hero, hierarquia brutal */
--fs-h2:clamp(2rem,5vw,3.8rem);
--fs-h3:clamp(1.25rem,2.4vw,1.7rem);
--fs-body:clamp(1rem,1.15vw,1.125rem);
--fs-small:.85rem;
```

## Regras
- Eyebrow (rótulo acima do título): caixa alta, `letter-spacing:.18em`,
  `--fs-small`, cor `--accent`. É assinatura, não enfeite.
- Itálico da display em **uma palavra** do título cria o gesto editorial.
- Número gigante fantasma (01, 02 / nota / ano) em display, opacidade baixa,
  como textura de fundo.
- Bebas Neue é só caixa alta e pede títulos curtos; corpo nunca em Bebas.
- No máximo 2 famílias e 3–4 pesos por site (performance mobile).
- `font-display:swap` sempre; fallback serif/sans nos tokens.
