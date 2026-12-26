# CLAUDE.md

Este repositório segue um único fluxo, descrito em [`AGENTS.md`](AGENTS.md).
Leia-o primeiro e siga-o à risca: orquestrador, agentes em `agents/`,
subagentes em `subagents/`, skills em `skills/*/SKILL.md`, tokens em
`design-system/`.

Resumo para começar rápido:

1. Briefing com dados reais (`templates/briefing-cliente.md`) — nunca invente dado.
2. Referências dissecadas → tokens → site a partir de `templates/site-base/`.
3. Regras anti-IA em `design-system/regras-anti-ia.md` são inegociáveis:
   visual rico premium (champagne/dourado é o padrão), nada de gradiente
   roxo→azul nem hero genérico.
4. CTA principal = WhatsApp com mensagem predefinida.
5. Entrega só após `docs/checklist-entrega.md` conferido.

Skills no formato Claude Code: copie `skills/<nome>/` para `.claude/skills/`
do projeto do cliente para invocá-las nativamente.
