---
name: qa-visual
description: Revisão visual e funcional final: checklist anti-IA, comparação com a referência, mobile, links, dados reais e acessibilidade básica.
---

# QA visual

Última barreira antes da entrega. Quem construiu não é quem aprova sozinho:
o agente `qa-revisor` roda esta skill com os subagentes especialistas.

## Roteiro
1. **Anti-IA**: percorrer `design-system/regras-anti-ia.md` item a item.
   Assinatura visual existe? Hero assimétrico? Paleta nomeada? Densidade rica?
2. **Referência**: comparar lado a lado com a dissecação — hierarquia,
   contraste, respiro e assinatura estão no mesmo nível?
3. **Dados reais**: cada número, nota, horário, endereço e depoimento confere
   com o briefing? Placeholder esquecido (`55DDDNUMERO`, "Lorem") é reprovação.
4. **Links e CTA**: todos os botões clicados; WhatsApp abre com número e
   mensagem certos; Instagram/Maps apontam para o destino real.
5. **Mobile**: 360px e 390px, sem rolagem lateral, barra de ação ok,
   títulos não quebram feio, cards empilham com respiro.
6. **Movimento**: reveals disparam uma vez, marquee roda, reduced-motion
   mostra tudo estático e legível.
7. **Acessibilidade básica**: contraste, foco visível, alt, ordem de títulos,
   alvos ≥ 44px (detalhe no subagente `acessibilidade`).

## Regras
- Achado vira correção ou limitação declarada — nunca silêncio.
- Diga o que foi testado de verdade e o que não foi (ex.: "3D não testado em
  aparelho real").
- Reprovou em item do checklist de entrega? Corrige e retesta só o afetado.

## Saída
Relatório curto: aprovado/reprovado por item + correções aplicadas.
