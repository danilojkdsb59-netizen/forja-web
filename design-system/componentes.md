# Componentes FORJA

Todos montados **só com tokens** (`tokens.css`) + `components.css`. Densidade
rica é requisito: hero com foto, badges, faixa, cards com cor, seção escura,
depoimentos, rodapé forte.

## Hero assimétrico (`.hero`)
Foto grande recortada ou sangrando na lateral, título display sobreposto,
badge flutuante com prova real (ex.: nota e nº de avaliações do briefing —
só se forem reais), barra de ação funcional que abre o WhatsApp preenchido.
Texto encostado num lado; nunca tudo centralizado.

## Faixa rolante (`.marquee-wrap` / `.marquee`)
Serviços separados por símbolo (✦ • ◆), fundo `--accent`, texto `--on-accent`,
velocidade lenta, pausa no hover. Duplicar o conteúdo 2× para loop perfeito.

## Cards de serviço (`.card`)
Cores alternadas da paleta (surface / accent / coffee), número gigante fantasma
(01, 02…), hover que levanta e desloca a sombra. Nada de três cards idênticos
com ícone redondo: varie altura, cor ou largura de pelo menos um.

## Seção escura curvada (`.section-dark`)
`border-radius` grande no topo, fundo `--coffee`, texto `--cream`.
Casa de depoimentos (só reais), números e CTA forte.

## Botão principal (`.btn` / `.btn-whats`)
Pill, `--accent`, texto `--on-accent`, hover magnético (classe `.magnetic`)
com seta que anda. Sempre abre `https://wa.me/55DDDNUMERO?text=...`.
Botão secundário: outline `--line`, texto `--ink`.

## Selo girando (`.seal`)
Texto circular em SVG girando devagar ("AGENDE • AVALIAÇÃO •" adaptado ao
segmento). Assinatura barata e memorável sobre a foto do hero.

## Barra de ação fixa mobile (`.action-bar`)
Fixa embaixo no mobile: WhatsApp (principal) + como chegar / Instagram.
Alvos ≥ 44px, `safe-area-inset-bottom` respeitado.

## Rodapé forte (`.footer`)
Nome gigante em outline, endereço, horários, Instagram, WhatsApp. Nada de
rodapézinho cinza com "© 2025 Todos os direitos reservados" sozinho.

## Badge de prova (`.badge-proof`)
Pílula flutuante sobre a foto: estrela + nota + avaliações. **Só com dado real
do briefing**; sem dado, o badge some — nunca invente nota.
