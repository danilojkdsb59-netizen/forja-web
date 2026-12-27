# FORJA PACK — identidade completa primeiro, site montado no menor tempo

Regra nova do repositório: **a IA pensa o design system e a identidade
visual completos ANTES de escrever a primeira linha do site, escolhe tudo
deste pack (não inventa do zero) e depois monta de uma vez, sem voltar a
decidir.** Pensar bem uma vez, montar rápido uma vez. Melhor resultado no
menor tempo = decisão concentrada + peças prontas + zero retrabalho.

## O pack

| Arquivo | O que tem |
|---|---|
| `animacoes-50.css` / `.md` | **50 animações** prontas (`fx-*`): entrada, scroll, loop, hover, texto |
| `estilos-100.css` / `.md` | **100 estilos** (`st-*`): 40 painéis/cards + 30 botões + 30 componentes/seções |
| `catalogo.json` | tudo legível por máquina + **12 presets de identidade** por segmento |
| `vitrine.html` | página para ver as 50 animações e os painéis/botões funcionando |

Os 100 estilos usam só 3 tokens: `--brand` (marca), `--ink` (texto),
`--paper` (fundo). Trocar os tokens troca a identidade inteira sem tocar
nos componentes.

## Modo rápido (padrão — sempre nesta ordem)

### Fase 0 — Identidade Express (pensar, ~10% do tempo)
Antes de qualquer código, fechar o **blueprint de uma página** abaixo.
Sem blueprint fechado, não monta. Com blueprint fechado, não redecide.

1. **Preset primeiro**: abrir `catalogo.json` → `presets`. Se o segmento
   tem preset (clínica, pizzaria, barbearia, imobiliária, advocacia,
   academia, salão, pet, loja, tech, café, natureza), partir dele e só
   ajustar paleta/fonte ao negócio. Sem preset: escolher **1 painel +
   1 botão + 3 componentes + 5 animações** do catálogo. Nunca misturar
   10 estilos — coerência vence variedade.
2. **Referência só se houver**: imagem enviada pelo cliente manda (extrair
   paleta/tipografia dela). Sem imagem, **não sair pesquisando** — o pack
   já é a referência. Pesquisa na internet só quando o cliente pedir ou o
   segmento for totalmente novo (máx. 3 referências, dissecação curta).
3. **Fechar o blueprint** (modelo abaixo) em uma passada só.

### Fase 1 — Montar (~70% do tempo)
- Colar `animacoes-50.css` + `estilos-100.css` (ou só as classes
  escolhidas) e os tokens do blueprint no `:root`. Componente novo só se
  o pack não tiver — e aí ele nasce dos tokens, não de cor solta.
- Montar seção por seção na ordem da página, copy junto (nada de
  "lorem" para trocar depois). Dados reais do briefing; faltou dado,
  marca `[PREENCHER]` e segue — não trava a montagem nem inventa.
- Movimento: as 5 animações do blueprint e nada além. 3D/WebGL só se o
  blueprint previu (skill `metamorfose-3d`), com fallback.

### Fase 2 — QA e entrega (~20% do tempo)
- `docs/checklist-entrega.md` item a item, mobile primeiro.
- Corrigir só o que o checklist reprovar. Não redesenhar no QA:
  se a identidade está errada, volta à Fase 0 — uma vez, não em loop.

## Blueprint de identidade (preencher inteiro, uma página)

```text
NEGÓCIO: [nome] · [segmento] · [cidade]
CONCEITO (1 frase): [ex.: "clínica que parece hotel boutique"]
ASSINATURA VISUAL: [o elemento que faz lembrar: selo girando / número
  gigante / arco / faixa rolante / foto invadindo a seção]
PRESET BASE: [id do catalogo.json ou "montado do catálogo"]
PALETA 60/30/10: fundo [hex] · superfície [hex] · marca --brand [hex]
  · texto --ink [hex] · papel --paper [hex] · acento raro [hex]
TIPOGRAFIA: display [fonte + peso] · texto [fonte] · escala hero [clamp]
FORMA: raio [px] · borda [fina/grossa/nenhuma] · sombra [macia/dura/
  colorida] · textura [grão/vidro/papel/nenhuma]
PAINEL: st-panel-[x]   BOTÃO: st-btn-[x]
COMPONENTES: st-cmp-[x], st-cmp-[y], st-cmp-[z]
ANIMAÇÕES (5): hero fx-[x] · scroll fx-[y] · loop fx-[z] · hover fx-[w]
  · texto fx-[v]
FOTOGRAFIA: [direção: luz, enquadramento, tratamento] — foto real do
  negócio primeiro; banco só com licença e marcado para trocar
VOZ/COPY: [tom em 3 palavras] · CTA principal: [texto] → WhatsApp
  com mensagem predefinida
ESTRUTURA: [seções na ordem, máx. 8]
ANTI-REFERÊNCIA: [o que este site NUNCA pode parecer]
```

## Orçamento de tempo (relativo, vale p/ qualquer IA)

| Fase | Fatia | Regra |
|---|---|---|
| 0 Identidade | 10% | uma passada, blueprint fechado |
| 1 Montagem | 70% | peças do pack, sem redecidir |
| 2 QA/entrega | 20% | checklist, corrigir só o reprovado |

Sinais de desperdício (parar na hora): pesquisar referência sem pedido,
inventar componente que o pack já tem, trocar paleta no meio da montagem,
adicionar a 6ª animação, polir pixel antes do checklist.

## Snippet de scroll (para as animações `fx-reveal-*`)

```html
<script>
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('is-in')),{threshold:.18});
document.querySelectorAll('[class*="fx-reveal"],.fx-highlight-sweep').forEach(el=>io.observe(el));
</script>
```
