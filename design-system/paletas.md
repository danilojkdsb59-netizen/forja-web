# Paletas — 8 skins FORJA

Troque **só os tokens de cor** no `:root`; o layout rico permanece. Cada paleta
tem nome e intenção — nunca "azul corporativo". Confira contraste texto/fundo
≥ 4.5:1 (texto normal) antes de fechar.

## 1. Premium Noturno Champagne (padrão da casa)
Clínicas premium, agência, serviços de alto ticket.
```css
--bg:#0B0C0E; --surface:#17181C; --surface-2:#101114;
--ink:#F5F3EF; --ink-2:#99999F; --line:#292A2F;
--accent:#D9B58A; --accent-2:#C9A86A; --accent-deep:#A9824F; --on-accent:#1A140B;
--cream:#FAF6EF; --beige:#F0D9BD; --coffee:#2B2118;
```

## 2. Vinho & Ouro — pizzaria, restaurante, adega
```css
--bg:#1A0E10; --surface:#261418; --surface-2:#12090B;
--ink:#F7EFE3; --ink-2:#C4AFA4; --line:#3D2229;
--accent:#C9A86A; --accent-2:#D9B58A; --accent-deep:#A9824F; --on-accent:#1A0E10;
--cream:#F7EFE3; --beige:#EAD9BE; --coffee:#5C1A24; /* vinho p/ seção escura */
```

## 3. Editorial Claro — clínica, odonto, advocacia clara
```css
--bg:#FAF6EF; --surface:#FFFFFF; --surface-2:#F3EBDC;
--ink:#211A12; --ink-2:#6E6252; --line:#E5D9C4;
--accent:#A9824F; --accent-2:#C9A86A; --accent-deep:#8A6A3E; --on-accent:#FAF6EF;
--cream:#FAF6EF; --beige:#F0D9BD; --coffee:#2B2118; /* seção escura de contraste */
```

## 4. Verde Botânico — estética, spa, bem-estar
```css
--bg:#0E1512; --surface:#16211B; --surface-2:#0A100D;
--ink:#F2F0E6; --ink-2:#A8B5A6; --line:#24352A;
--accent:#9DBE9C; --accent-2:#B7D3B0; --accent-deep:#6E9370; --on-accent:#0E1512;
--cream:#F2F0E6; --beige:#E3E7D2; --coffee:#1C2B20;
```

## 5. Terracota Solar — barbearia, café, hamburgueria artesanal
```css
--bg:#17100B; --surface:#221810; --surface-2:#120B07;
--ink:#F6EAD9; --ink-2:#C2A98F; --line:#38271A;
--accent:#D98E5F; --accent-2:#E5A878; --accent-deep:#B56E42; --on-accent:#17100B;
--cream:#F6EAD9; --beige:#EFD3B4; --coffee:#2E1D12;
```

## 6. Azul Petróleo Profundo — odonto, tech, clínica moderna
(Não é o azul corporativo genérico: fundo quase preto esverdeado, acento turquesa contido.)
```css
--bg:#071418; --surface:#0D2027; --surface-2:#050E11;
--ink:#EDF4F3; --ink-2:#9AB5B2; --line:#1A333B;
--accent:#5FB8B0; --accent-2:#7FCBC3; --accent-deep:#3E8A83; --on-accent:#071418;
--cream:#EDF4F3; --beige:#CBE3DF; --coffee:#0A232B;
```

## 7. Rosa Blush Premium — beleza, estética feminina, confeitaria fina
```css
--bg:#1B1116; --surface:#26181F; --surface-2:#140C10;
--ink:#FBF3F0; --ink-2:#C9ABB4; --line:#3A2530;
--accent:#E3B7C4; --accent-2:#EFCBD5; --accent-deep:#C08CA0; --on-accent:#1B1116;
--cream:#FBF3F0; --beige:#F3DDE3; --coffee:#2C1A21;
```

## 8. Preto & Vermelho — barbearia urbana, academia, tattoo
```css
--bg:#0D0D0F; --surface:#17171A; --surface-2:#0A0A0C;
--ink:#F4F1EC; --ink-2:#A3A0A8; --line:#26262B;
--accent:#D64541; --accent-2:#E86A64; --accent-deep:#B23330; --on-accent:#FFFFFF;
--cream:#F4F1EC; --beige:#E8DCD2; --coffee:#1E1214;
```

## Regras de uso
- `--accent` é para CTA, assinatura e detalhes — não pinte fundos grandes com ele,
  salvo a faixa rolante.
- Seção escura de contraste usa `--coffee` (ou `--surface-2`) com texto `--cream`.
- Nunca gradiente roxo→azul. Gradiente, se existir, é dentro da mesma família
  (accent → accent-deep) e sutil.
- Paleta nova só nasce de referência dissecada (hex amostrados), com nome e intenção.
