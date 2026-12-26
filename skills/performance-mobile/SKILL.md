---
name: performance-mobile
description: Garantir site rápido e usável no celular: imagens otimizadas, fontes enxutas, 3D contido, sem rolagem lateral e alvos de toque corretos.
---

# Performance mobile

A maioria dos clientes chega pelo celular. Site bonito e lento não vende.

## Metas
- Carregamento perceptível rápido em 4G; hero visível sem esperar o 3D.
- Sem rolagem lateral em 360px de largura. Alvos de toque ≥ 44px.
- Layout estável: imagens com `aspect-ratio`/dimensões, sem salto de fonte.

## Práticas
- Imagens: WebP/AVIF quando possível, largura máxima ~1600px no hero,
  `loading="lazy"` fora da primeira dobra, `decoding="async"`.
- Fontes: no máximo 2 famílias e 3–4 pesos, `display=swap`, preconnect.
- JS: vanilla e pequeno; Three.js só onde eleva, `pixelRatio ≤ 2`, pausa
  fora da tela, fallback estático, reduced-motion respeitado.
- CSS: tokens + componentes, sem framework pesado para site institucional.
- Animações só com `transform`/`opacity`.
- Barra de ação fixa mobile sem cobrir conteúdo (padding inferior no body,
  `safe-area-inset-bottom`).

## Teste mínimo
1. Abrir em viewport 360×640 e 390×844: hero, CTA e barra de ação visíveis.
2. Rolar a página inteira: nada corta, nada transborda, reveals disparam.
3. Clicar em todos os CTAs (WhatsApp abre com mensagem certa).
4. Lighthouse mobile ou equivalente: corrigir o que for erro óbvio
   (imagem gigante, fonte bloqueante, contraste).

## Saída
Lista de ajustes feitos + o que foi testado de verdade (sem fingir teste).
