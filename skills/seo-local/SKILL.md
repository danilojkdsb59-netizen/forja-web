---
name: seo-local
description: SEO local básico e honesto para negócio de bairro/cidade: title, meta description, Open Graph, dados estruturados LocalBusiness e semântica.
---

# SEO local

O site precisa ser encontrado por quem busca o serviço na cidade — sem
truque e sem dado inventado.

## Checklist
- `<title>`: "[Negócio] — [serviço principal] em [cidade]" (≤ 60 caracteres).
- Meta description: serviço + cidade + prova real se houver (≤ 155 caracteres).
- Um único `h1` com serviço + cidade de forma natural; `h2` por seção.
- Open Graph: `og:title`, `og:description`, `og:image` (foto real ou capa),
  `og:type=website`, `og:locale=pt_BR`.
- `lang="pt-BR"`, charset UTF-8, viewport responsivo.
- Dados estruturados JSON-LD `LocalBusiness` (ou subtipo: `Dentist`,
  `Restaurant`, `HairSalon`…) **só com campos reais**: nome, endereço,
  telefone, horários, geo se conhecida. Campo sem dado real = omitir.
- Alt descritivo nas imagens; nomes de arquivo legíveis.
- Link "Como chegar" para o Google Maps com o endereço real.
- Favicon a partir da inicial/logo do negócio.

## Proibido
- Keyword stuffing, texto escondido, avaliação/nota falsa no schema
  (`aggregateRating` só com dado real e verificável).
- Cidade/bairro que o negócio não atende.

## Saída
Head completo + JSON-LD válido + conferência no checklist de entrega.
