# Processo — da referência ao site (5 etapas)

Nenhum site nasce do nada: nasce de referência real, vira design system próprio
e ganha vida com movimento e 3D quando fizer sentido.

## 1. Capturar
- Fontes: Awwwards, Godly, Land-book, Dribbble, Behance, Pinterest, sites
  premiados do segmento — ou imagens enviadas pelo cliente.
- 3–5 referências do **mesmo clima**. Misturar DNA de várias; nunca copiar um
  site inteiro nem usar asset protegido de terceiro como próprio.
- Salvar prints/links com data e fonte (skill `captura-de-referencia`).

## 2. Baixar e dissecar
Para cada referência, extrair **por escrito**:
- **Paleta**: dominante, acento, fundo, texto — hex reais amostrados.
- **Tipografia**: display, texto, pesos, caixa, tracking, tamanho relativo.
- **Layout**: grade, assimetria, sobreposições, respiro, onde o olho pousa.
- **Textura/material**: grão, vidro, papel, metal, sombra dura ou suave, bordas.
- **Movimento**: o que mexe, velocidade, easing, reação a scroll/mouse.
- **Assinatura**: o elemento que faz lembrar daquela referência.

Subagentes: `extrator-de-paleta` (cores/contraste) e `tipografo` (dupla/escala).

## 3. Tokenizar
- Variáveis CSS semânticas a partir de `tokens.css`: cores, escala fluida com
  `clamp()`, espaçamentos, raios, sombras, durações e easings.
- Skin do segmento = trocar paleta (`paletas.md`) + dupla (`tipografia.md`).
  O layout rico não muda quando a cor muda.
- Skill: `design-system-builder`. Opcional: página-vitrine do DS em HTML para
  aprovar pelo olhar antes de aplicar.

## 4. Replicar (criar e usar)
- Componentes só com tokens (`componentes.md` / `components.css`), a partir de
  `templates/site-base/`.
- Densidade visual da referência: rico e premium vence limpo e minimalista,
  salvo pedido contrário explícito.
- Personalizar com **dados reais verificados** do briefing. Nunca inventar
  preço, credencial ou depoimento atribuído.
- Movimento (`movimento.md`) e 3D (`threejs.md`) quando elevarem a marca.

## 5. Refinar
- Comparar lado a lado com a referência: hierarquia, contraste, respiro,
  assinatura.
- Testar mobile e desktop, velocidade, acessibilidade e o CTA WhatsApp.
- Rodar `docs/checklist-entrega.md` com o agente `qa-revisor`.
- Ajustar a partir do retorno do cliente; não defender a primeira versão.
