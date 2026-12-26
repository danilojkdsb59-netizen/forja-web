# Movimento — vida com propósito

Movimento em **toda seção**, sempre com easing suave dos tokens
(`--ease-out` / `--ease-spring`). Animação que não guia o olho é ruído.

## Catálogo (código em `motion.css` / `motion.js`)
- **Reveal por máscara** (`.mask > span`): título sobe de dentro da caixa.
  Uso: h1/h2. Duração `--dur-slow`.
- **Reveal com stagger** (`.reveal[data-delay]`): cards e parágrafos sobem
  28px com fade, atraso de 80ms entre irmãos.
- **Marquee infinito**: faixa de serviços, 28s linear, pausa no hover.
- **Botão magnético** (`.magnetic`): segue o mouse de leve (18%/28% do
  deslocamento), volta suave ao sair. Só desktop com ponteiro fino.
- **Selo girando**: 14s linear, sobre a foto do hero.
- **Parallax leve** (`[data-parallax]`): deslocamento máximo de ~40px,
  via `requestAnimationFrame`, nunca em texto corrido.
- **Contadores**: números reais do briefing (avaliações, anos) contando ao
  entrar na tela — só número real, nunca inventado.

## Regras
- `prefers-reduced-motion: reduce` desliga tudo e mostra o conteúdo final
  (já embutido em `motion.css` e `motion.js`).
- Animar só `transform` e `opacity` (60fps, sem layout thrash).
- Reveal dispara uma vez (`unobserve` após entrar) — nada de piscar ao rolar.
- Hover não pode ser o único caminho para informação (mobile não tem hover).
- Sem cursor customizado salvo quando combina com a marca e há fallback.
