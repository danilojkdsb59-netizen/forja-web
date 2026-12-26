---
name: metamorfose-3d
description: Criar cenas Three.js/WebGL com modelos 3D ultrarrealistas otimizados e animações criativas de metamorfose (partículas/cubos que se montam em objeto, morph por scroll, orbe de shader). Use quando o site pedir impacto 3D premium sem perder performance mobile.
---

# Metamorfose 3D — Three.js com modelos reais e morph criativo

Objetivo: o efeito das referências premiadas — cubos luminosos flutuando que se juntam e viram um objeto, um orbe de energia atrás do título, formas que se transformam conforme o scroll — aplicado ao segmento do cliente, ultrarrealista e leve. 3D que trava no celular não é premium, é prejuízo: performance é parte do efeito.

Leia junto: `design-system/metamorfose-3d.md` (receitas completas) e `design-system/threejs.md`.

## 1. Conceito antes do código

A metamorfose conta a história do negócio em 3–5 estados ligados ao scroll ou ao tempo. Exemplos por segmento:

- **Imobiliária**: partículas/cubos de vidro e luz → planta baixa desenhada em linhas → estrutura de prédio subindo bloco a bloco → casa/chave dourada formada → se dissolve nos cards de imóveis.
- **Clínica**: partículas → sorriso/dente luminoso → escudo de proteção.
- **Pizzaria**: ingredientes flutuando → pizza se montando → fatia com queijo esticando.
- **Barbearia**: lâminas/partículas metálicas → navalha → monograma da marca.

Regra: um objeto-herói só, fundo escuro ou da paleta, título editorial por cima. Nada de cena cheia de objetos competindo com o texto.

## 2. Modelos 3D da internet — ultrarrealistas e otimizados

Fontes com licença clara (verifique a licença de cada modelo e credite quando exigido):

- **Sketchfab** (filtrar: downloadable + licença CC) — maior acervo realista.
- **Poly Pizza** e **Quaternius** — leves, ótimos para web.
- **Kenney** — estilizado e leve, bom para peças de apoio.
- **CGTrader / TurboSquid** (seção free) — realismo alto, exige otimização pesada.
- Sem modelo bom do objeto-herói? Modele em código (geometrias, extrusões, lathe) ou gere o objeto a partir de partículas/instâncias — muitas vezes fica mais leve e mais bonito que um modelo mal otimizado.

Otimização obrigatória antes de publicar:

- Formato **glTF binário (.glb)**, comprimido com **Draco ou Meshopt**.
- Texturas em **KTX2/Basis**, no máximo 1024px (2048 só no objeto-herói desktop).
- **Orçamento**: modelo-herói ≤ 2 MB comprimido e ≤ 150 mil triângulos; cena inteira ≤ 4 MB. Passou disso, simplifique a malha (decimate) antes de pensar em publicar.
- Remova o que a câmera não vê: interiores, peças ocultas, animações não usadas.
- Nunca faça hotlink de modelo de site de terceiro: baixe, otimize e hospede junto do site.

## 3. Técnicas de metamorfose (escolha 1–2, não todas)

1. **Montagem por instâncias**: centenas de cubos/blocos (InstancedMesh) flutuando com ruído; no scroll, voam e se encaixam formando o objeto (interpolação de posição/rotação/escala com easing por instância e atraso escalonado). É o efeito "cubos que viram a marca".
2. **Morph de partículas**: a mesma nuvem de pontos muda de forma entre estados (amostre pontos da superfície de cada modelo e interpole no shader). Transição suave entre planta → prédio → chave.
3. **Morph targets / blend shapes**: quando o modelo já traz estados, anime o `morphTargetInfluences` com scroll.
4. **Orbe de shader**: esfera com shader customizado (fresnel, ruído, gradiente da paleta) pulsando atrás do título — impacto alto, custo baixo, zero modelo.
5. **Dissolução**: objeto se desfaz em partículas na saída da seção (shader com threshold por ruído).
6. **Scroll scrub**: GSAP ScrollTrigger amarrando o progresso da metamorfose ao scroll, com a seção fixada (pin) por 150–250vh. Sem scroll-jacking: a página continua rolando natural.
7. **Mouse**: parallax leve e rotação que segue o cursor com lerp; no toque, giroscópio não — só arraste opcional.

## 4. Realismo (o que faz parecer caro)

- Materiais físicos: `MeshPhysicalMaterial` com vidro (transmission), metal (metalness/roughness reais) e clearcoat quando fizer sentido.
- Ambiente: HDRI leve ou `RoomEnvironment` para reflexos; luz principal + rim light na cor da paleta.
- Pós-processamento com parcimônia: bloom sutil nos pontos de luz, vinheta. Nada de efeito que borre o texto.
- Cor da cena = paleta do design system. Referência azul/roxa vira champagne/dourado se essa é a marca — copie o efeito, não a cor.

## 5. Performance e fallback (inegociável)

- `pixelRatio` limitado a 2 (1,5 no mobile); antialias conforme o aparelho.
- Pausa a renderização fora da tela (IntersectionObserver) e quando a aba some.
- Mobile: metade das instâncias/partículas, sem pós-processamento pesado, modelo em LOD menor. Teste em aparelho real ou emulação com CPU limitada.
- `prefers-reduced-motion`: mostra o estado final parado, sem metamorfose.
- Sem WebGL ou erro de carregamento: imagem estática bonita do objeto-herói no lugar. O site vende igual sem o 3D.
- Carregamento progressivo: o texto e o CTA aparecem antes do modelo; nada de tela branca esperando o .glb.

## 6. Entrega

1. Conceito da metamorfose em 3–5 estados, com o porquê de cada um.
2. Modelo(s) com fonte, licença e tamanho final comprimido declarados.
3. Cena funcionando desktop e mobile, com fallback e reduced-motion testados.
4. Números: peso total da cena, triângulos, FPS aproximado no mobile.
