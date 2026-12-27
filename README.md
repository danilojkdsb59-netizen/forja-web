# FORJA® — Sistema de Criação de Sites

Repositório completo para criar sites de negócios locais **sem cara de IA**:
design system próprio (FORJA DS), skills reutilizáveis, agentes e subagentes
especialistas, template funcional e exemplos por segmento.

> Regra de ouro: site rico, premium e com assinatura visual. Nunca hero
> centralizado genérico, gradiente roxo→azul, três cards iguais ou minimalismo
> vazio. Dados sempre reais — se faltar um dado, pergunte; não invente.

## Modo rápido + Pack (padrão)

A IA **pensa o design system e a identidade visual completos primeiro**
(blueprint de uma página), **escolhe as peças prontas do pack** e depois
monta de uma vez — melhor resultado no menor tempo, sem redecidir no meio.

- **`pack/`** — **50 animações** (`fx-*`), **100 estilos** (`st-*`: 40
  painéis + 30 botões + 30 componentes), `catalogo.json` com **12 presets
  de identidade** por segmento e `vitrine.html` para ver tudo funcionando.
  Os 100 estilos mudam de identidade trocando só `--brand/--ink/--paper`.
- **Orçamento**: 10% identidade → 70% montagem → 20% QA.
- Detalhe e blueprint: [`pack/README.md`](pack/README.md) · skill
  `identidade-express`.

## O método (5 etapas)

1. **Capturar** — 3–5 referências do mesmo clima (Awwwards, Godly, Land-book,
   Dribbble, Behance, Pinterest) ou imagem enviada pelo cliente.
2. **Baixar / dissecar** — extrair por escrito paleta (hex reais), tipografia,
   layout, textura, movimento e assinatura visual de cada referência.
3. **Tokenizar** — transformar em variáveis CSS (`design-system/tokens.css`).
   Nunca cor solta no código.
4. **Replicar** — montar componentes só com tokens, misturando o DNA de várias
   referências. Nunca copiar um site inteiro nem usar asset protegido.
5. **Refinar** — comparar com a referência, testar mobile, velocidade,
   acessibilidade e o CTA principal (WhatsApp com mensagem predefinida).

Detalhe em [`design-system/processo-referencia.md`](design-system/processo-referencia.md).

## Estrutura

```
.
├── AGENTS.md                  # instruções do orquestrador (Codex e afins)
├── CLAUDE.md                  # entrada para Claude Code (aponta p/ AGENTS.md)
├── design-system/             # tokens, paletas, tipografia, componentes,
│                              # movimento, Three.js, regras anti-IA
├── skills/                    # 10 skills, cada uma com SKILL.md (inclui metamorfose-3d)
│   ├── captura-de-referencia/ ├── design-system-builder/
│   ├── site-builder/          ├── copy-de-conversao/
│   ├── whatsapp-cta/          ├── seo-local/
│   ├── performance-mobile/    ├── qa-visual/
│   └── deploy-gratuito/
├── agents/                    # orquestrador, designer, desenvolvedor,
│                              # copywriter, qa-revisor
├── subagents/                 # extrator-de-paleta, tipografo, motion-designer,
│                              # especialista-threejs, especialista-mobile,
│                              # acessibilidade, revisor-anti-ia
├── templates/
│   ├── briefing-cliente.md    # coleta de dados reais do negócio
│   ├── prompt-mestre.md       # prompt pronto p/ colar em qualquer IA
│   └── site-base/             # index.html + style.css + script.js funcionais
├── examples/                  # clínica, pizzaria, barbearia (briefing + skin)
└── docs/                      # workflow e checklist de entrega
```

## Como usar em qualquer IA

| Ferramenta | Como |
|---|---|
| **Claude Code** | Abra a pasta do repo; ele lê `CLAUDE.md` → `AGENTS.md`. Peça: "crie o site de [negócio] seguindo o workflow". Skills em `skills/*/SKILL.md` podem ser copiadas para `.claude/skills/`. |
| **Codex / agentes que leem AGENTS.md** | Abra a pasta; `AGENTS.md` já traz o fluxo, os agentes e as regras. |
| **Cursor** | Abra a pasta e referencie `@AGENTS.md` e `@design-system/tokens.css` no chat; ou copie as regras de `design-system/regras-anti-ia.md` para `.cursor/rules`. |
| **ChatGPT / Gemini / outra IA de chat** | Cole o conteúdo de `templates/prompt-mestre.md` + os dados reais do negócio (preencha `templates/briefing-cliente.md`). Se tiver imagem de referência, anexe junto. |

## Fluxo de criação de um site

1. Preencha `templates/briefing-cliente.md` com **dados reais verificados**
   (nome, segmento, cidade, nota/avaliações, endereço, horários, Instagram,
   WhatsApp). Sem dado real = campo vazio, nunca inventado.
2. **Designer** captura e disseca referências (skill `captura-de-referencia`),
   aciona `extrator-de-paleta` e `tipografo`, e fecha paleta + dupla tipográfica.
3. **Designer** tokeniza (skill `design-system-builder`) a partir de
   `design-system/tokens.css` trocando só a skin do segmento.
4. **Copywriter** escreve a copy de conversão (skill `copy-de-conversao`) e as
   mensagens do CTA (skill `whatsapp-cta`).
5. **Desenvolvedor** monta o site a partir de `templates/site-base/`
   (skill `site-builder`), com movimento (`design-system/motion.css/js`) e,
   quando elevar a marca, cena 3D (`design-system/cena-exemplo.js`).
6. **QA-Revisor** roda `docs/checklist-entrega.md` com os subagentes
   `revisor-anti-ia`, `especialista-mobile` e `acessibilidade`.
7. **Deploy** gratuito fora de plataformas com faixa no topo
   (skill `deploy-gratuito`: Cloudflare Pages, Netlify ou GitHub Pages).

Quem faz o quê, em detalhe: [`docs/workflow.md`](docs/workflow.md).

## Clonar

```bash
git clone https://github.com/danilojkdsb59-netizen/forja-web.git
cd forja-web
# abrir templates/site-base/index.html no navegador para ver a base funcionando
```

## Princípios inegociáveis

- Visual rico e premium; champagne/dourado é a direção padrão da casa.
- CTA principal abre o WhatsApp com mensagem predefinida
  (`https://wa.me/55DDDNUMERO?text=...`).
- Só dados reais: nada de preço, credencial, depoimento ou número inventado.
- Mobile primeiro no teste: sem rolagem lateral, rápido, `prefers-reduced-motion`
  respeitado.
- Nenhuma credencial neste repositório. Segredos vivem fora do git.
