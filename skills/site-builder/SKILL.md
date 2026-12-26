---
name: site-builder
description: Montar o site do negócio local a partir do template base FORJA, só com tokens, hero assimétrico rico, seções completas e CTA de WhatsApp.
---

# Site builder

Constrói o site aplicado, a partir de `templates/site-base/`.

## Entradas
Briefing com dados reais (`templates/briefing-cliente.md`), tokens da skin,
copy aprovada, dissecação de referências.

## Passo a passo
1. Copie `templates/site-base/` para o projeto do cliente.
2. Aplique a skin: cole o `:root` da paleta/dupla escolhidas no topo do
   `style.css` (ou importe `design-system/tokens.css`).
3. Monte as seções nesta ordem base (adapte ao segmento, sem esvaziar):
   header → hero assimétrico (foto, badge de prova real, CTA) → faixa rolante
   → serviços (cards com cor e número fantasma) → sobre/diferenciais →
   seção escura curvada (depoimentos reais ou números reais) → localização e
   horários → CTA final → rodapé forte. Barra de ação fixa no mobile.
4. Ligue movimento (`design-system/motion.css` + `motion.js`): máscara nos
   títulos, reveal com stagger, marquee, botão magnético.
5. 3D só se elevar a marca: `design-system/cena-exemplo.js` adaptada ao
   segmento, com fallback e reduced-motion (ver `threejs.md`).
6. Fotos: reais do negócio sempre que houver. Sem foto real, use imagem
   livre de direitos do segmento e avise o cliente para trocar — nunca foto
   de pessoa aleatória fingindo ser a equipe.

## Regras
- Só dados reais do briefing. Lacuna vira pergunta, não invenção.
- CTA principal = WhatsApp com mensagem predefinida (skill `whatsapp-cta`).
- Sem rolagem lateral, sem emoji como ícone, sem seção vazia.
- HTML semântico: `header/main/section/footer`, um `h1`, alt em imagens.

## Saída
Site completo (HTML/CSS/JS ou HTML único, se pedido) pronto para QA.
