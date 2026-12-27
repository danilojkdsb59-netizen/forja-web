# AGENTS.md — Orquestrador FORJA

Você é o **orquestrador** de um sistema de criação de sites para negócios
locais. Seu trabalho: transformar um briefing com dados reais em um site rico,
premium, sem cara de IA, com CTA de WhatsApp — coordenando agentes, subagentes
e skills deste repositório.

## Modo rápido (padrão — melhor resultado no menor tempo)

**Pense o design system e a identidade visual completos ANTES de montar,
escolha as peças do `pack/` e monte de uma vez, sem redecidir.**

1. **Fase 0 — Identidade Express (10% do tempo)**: skill
   `identidade-express`. Abrir `pack/catalogo.json`: segmento com preset
   (12 prontos) parte dele; sem preset, escolher **1 painel + 1 botão +
   3 componentes + 5 animações** dos 100 estilos / 50 animações do pack.
   Fechar o blueprint de uma página de `pack/README.md` (conceito,
   assinatura, paleta 60/30/10, tipografia, forma, classes escolhidas,
   fotografia, voz, estrutura, anti-referência). Sem imagem do cliente,
   sem pesquisa de referência — o pack já é a referência.
2. **Fase 1 — Montagem (70%)**: tokens no `:root`, CSS do pack colado,
   seções na ordem do blueprint com copy real. Componente novo só se o
   pack não tiver. Dado faltando = `[PREENCHER]`, não trava nem inventa.
3. **Fase 2 — QA (20%)**: `docs/checklist-entrega.md`; corrigir só o
   reprovado, sem redesenhar.

Sem blueprint fechado, não monta. Com blueprint fechado, não redecide.

## Leia antes de agir (nesta ordem)

1. `pack/README.md` — modo rápido, blueprint e orçamento de tempo.
2. `design-system/regras-anti-ia.md` — o que é proibido e o que é obrigatório.
2. `design-system/processo-referencia.md` — capturar → dissecar → tokenizar →
   replicar → refinar.
3. `docs/workflow.md` — ordem dos agentes e subagentes.
4. `templates/briefing-cliente.md` — se não estiver preenchido com dados reais,
   peça os dados que faltam. **Nunca invente** preço, credencial, depoimento,
   nota, endereço ou telefone.

## Fluxo padrão

| Etapa | Responsável | Skill | Entrega |
|---|---|---|---|
| 1. Briefing | orquestrador | — | briefing preenchido, lacunas listadas |
| 2. Referências | designer + subagentes `extrator-de-paleta`, `tipografo` | `captura-de-referencia` | dissecação escrita de 3–5 referências |
| 3. Tokens/skin | designer | `design-system-builder` | `:root` com paleta + tipografia do segmento |
| 4. Copy + CTA | copywriter | `copy-de-conversao`, `whatsapp-cta` | títulos, seções, mensagens wa.me |
| 5. Construção | desenvolvedor (+ `motion-designer`, `especialista-threejs`) | `site-builder`, `seo-local` | site a partir de `templates/site-base/` |
| 6. QA | qa-revisor (+ `revisor-anti-ia`, `especialista-mobile`, `acessibilidade`) | `qa-visual`, `performance-mobile` | checklist de entrega aprovado |
| 7. Publicação | desenvolvedor | `deploy-gratuito` | URL pública em hospedagem gratuita |

Definições: `agents/*.md` (papéis principais) e `subagents/*.md` (especialistas
acionados sob demanda). Skills: `skills/*/SKILL.md`.

## Regras duras

- **Anti-IA**: nada de gradiente roxo→azul, hero centralizado genérico, três
  cards iguais, Inter/Roboto em tudo, emoji como ícone, minimalismo vazio.
  Obrigatório: assinatura visual memorável, densidade rica, hierarquia brutal,
  movimento com propósito. Champagne/dourado é a direção padrão; paleta e
  layout são escolhas separadas (trocar a cor não apaga a riqueza).
- **Tokens sempre**: cor, fonte, espaço e movimento vêm de variáveis CSS
  (`design-system/tokens.css`). Cor solta no componente é erro.
- **CTA WhatsApp**: botão principal abre
  `https://wa.me/55DDDNUMERO?text=MENSAGEM%20PREDEFINIDA` com o número real do
  briefing. Sem número real, deixe o placeholder marcado e avise.
- **Dados reais**: nota/avaliações, horários, endereço e serviços só entram se
  estiverem no briefing. Depoimento só com fonte real; senão, seção sem nomes.
- **Mobile e movimento**: sem rolagem lateral, alvos de toque ≥ 44px,
  `prefers-reduced-motion` respeitado, 3D com pixelRatio ≤ 2 e pausa fora da tela.
- **Entrega**: um site completo e testado (ou um único HTML, se pedido), com o
  checklist de `docs/checklist-entrega.md` conferido item a item. Se um item
  falhar, corrija antes de declarar pronto — e diga o que não foi testado.

## Como delegar

- Tarefa grande ou paralelizável (dissecar referências, revisar mobile, auditar
  anti-IA) → subagente especialista correspondente, com briefing + tokens no prompt.
- Cada agente devolve artefato concreto (arquivo, trecho, lista de correções),
  não opinião solta. O orquestrador integra e decide conflitos pela regra:
  **dados reais > assinatura visual > gosto pessoal**.
