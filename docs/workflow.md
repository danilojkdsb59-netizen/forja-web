# Workflow — quem faz o quê

Ordem padrão de um projeto. Etapas podem ser feitas por uma única IA assumindo
os papéis em sequência, ou por agentes/subagentes separados — a ordem e as
entregas de cada etapa não mudam.

| # | Etapa | Agente | Subagentes | Skill | Entrega que destrava a próxima |
|---|---|---|---|---|---|
| 0 | Identidade Express | designer | — | identidade-express | blueprint de uma página fechado (preset/painel/botão/animações do `pack/`) — **antes de qualquer código** |
| 1 | Briefing | orquestrador | — | — | `briefing-cliente.md` com dados reais + lacunas listadas |
| 2 | Referências | designer | extrator-de-paleta, tipografo | captura-de-referencia | dissecação escrita de 3–5 referências + assinatura escolhida |
| 3 | Tokens/skin | designer | extrator-de-paleta, tipografo | design-system-builder | `:root` da skin (paleta nomeada + dupla) |
| 4 | Copy + CTA | copywriter | — | copy-de-conversao, whatsapp-cta | copy por seção + mensagens wa.me |
| 5 | Construção | desenvolvedor | motion-designer, especialista-threejs | site-builder, seo-local | site montado a partir de `templates/site-base/` |
| 6 | QA | qa-revisor | revisor-anti-ia, especialista-mobile, acessibilidade | qa-visual, performance-mobile | relatório aprovado item a item |
| 7 | Publicação | desenvolvedor | — | deploy-gratuito | URL pública testada |

## Regras de passagem
- Etapa sem entrega concreta não destrava a próxima (dissecação é texto,
  token é código, QA é relatório — opinião solta não conta).
- Lacuna de dado real volta para o orquestrador perguntar; ninguém inventa.
- Conflito entre agentes: dados reais > assinatura visual > performance
  mobile > gosto pessoal. O orquestrador decide e registra.
- QA reprovou → volta ao responsável com achado específico; retesta só o
  afetado + o item do checklist correspondente.
- Cliente pediu ajuste visual → designer decide se é skin (token) ou layout;
  ajuste de token se propaga sem retrabalho de componente.

## Atalho legítimo (projeto pequeno)
Briefing → prompt mestre (`templates/prompt-mestre.md`) numa IA de chat →
QA com `checklist-entrega.md` → deploy. O atalho pula agentes separados,
nunca pula referência, dados reais nem QA.
