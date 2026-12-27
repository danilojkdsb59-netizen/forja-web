# Pack — 50 animações

Uso: `<div class="fx-fade-up">`. Combine no máximo **5 por site** (1 entrada de hero, 1 scroll, 1 loop, 1 hover, 1 texto). Mais que isso vira circo e pesa.

| # | Classe | Categoria | Quando usar |
|---|---|---|---|
| 1 | `fx-fade-up` | entrada | texto e cards subindo ao aparecer |
| 2 | `fx-fade-down` | entrada | nav e títulos descendo |
| 3 | `fx-slide-left` | entrada | foto entrando da esquerda |
| 4 | `fx-slide-right` | entrada | painel entrando da direita |
| 5 | `fx-scale-in` | entrada | card de destaque crescendo |
| 6 | `fx-blur-in` | entrada | hero premium desfocando até focar |
| 7 | `fx-clip-up` | entrada | imagem revelada de baixo p/ cima |
| 8 | `fx-clip-side` | entrada | imagem revelada da esquerda |
| 9 | `fx-mask-circle` | entrada | foto surgindo em círculo |
| 10 | `fx-rotate-in` | entrada | selo/badge girando ao entrar |
| 11 | `fx-flip-in` | entrada | card virando em 3D |
| 12 | `fx-drop-in` | entrada | elemento caindo com quique leve |
| 13 | `fx-zoom-soft` | entrada | fundo de hero aproximando devagar |
| 14 | `fx-rise-lines` | entrada | linhas de título subindo (use em spans) |
| 15 | `fx-stagger` | entrada | filhos entram em cascata (80ms) |
| 16 | `fx-reveal-scroll` | scroll | seção aparece no scroll (com IO) |
| 17 | `fx-reveal-left-scroll` | scroll | bloco lateral no scroll |
| 18 | `fx-reveal-scale-scroll` | scroll | imagem cresce no scroll |
| 19 | `fx-parallax-slow` | scroll | fundo move mais devagar (JS define --py) |
| 20 | `fx-progress-bar` | scroll | barra de leitura no topo (JS define --p) |
| 21 | `fx-counter-pop` | scroll | número contando com pop no fim |
| 22 | `fx-line-grow` | scroll | linha/divisor crescendo |
| 23 | `fx-img-kenburns` | scroll | foto com zoom lento contínuo |
| 24 | `fx-sticky-shrink` | scroll | header encolhe ao rolar (classe .is-scrolled) |
| 25 | `fx-section-wipe` | scroll | seção escura entra com wipe |
| 26 | `fx-marquee` | loop | faixa rolante infinita |
| 27 | `fx-marquee-reverse` | loop | faixa rolante ao contrário |
| 28 | `fx-float` | loop | card/selo flutuando |
| 29 | `fx-float-slow` | loop | orbe/forma de fundo flutuando |
| 30 | `fx-pulse-ring` | loop | anel pulsando no botão WhatsApp |
| 31 | `fx-shimmer` | loop | brilho passando (skeleton/premium) |
| 32 | `fx-gradient-shift` | loop | gradiente vivo se movendo |
| 33 | `fx-spin-slow` | loop | selo circular girando |
| 34 | `fx-orbit` | loop | ponto orbitando um centro |
| 35 | `fx-glow-breathe` | loop | brilho respirando atrás do CTA |
| 36 | `fx-grain-move` | loop | grão de filme se mexendo |
| 37 | `fx-hover-lift` | hover | card sobe no hover |
| 38 | `fx-hover-tilt` | hover | card inclina em 3D no hover |
| 39 | `fx-hover-zoom-img` | hover | foto dá zoom dentro do card |
| 40 | `fx-hover-shine` | hover | brilho varre o botão no hover |
| 41 | `fx-hover-underline` | hover | link com sublinhado animado |
| 42 | `fx-hover-arrow` | hover | seta desliza no hover do botão |
| 43 | `fx-hover-magnetic` | hover | botão magnético (JS move --mx/--my) |
| 44 | `fx-hover-border-draw` | hover | borda se desenha no hover |
| 45 | `fx-press` | hover | botão afunda ao clicar |
| 46 | `fx-wiggle` | hover | ícone balança chamando atenção |
| 47 | `fx-type-caret` | texto | cursor de digitação piscando |
| 48 | `fx-word-swap` | texto | palavra trocando no título (JS alterna) |
| 49 | `fx-text-gradient` | texto | título com gradiente animado |
| 50 | `fx-highlight-sweep` | texto | marca-texto varrendo a palavra |

Scroll: adicione `.is-in` via IntersectionObserver (snippet em `pack/README.md`). `prefers-reduced-motion` já respeitado no CSS.
