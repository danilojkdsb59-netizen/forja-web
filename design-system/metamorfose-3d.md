# Metamorfose 3D — receitas Three.js

Companheiro da skill `skills/metamorfose-3d`. Aqui ficam as receitas técnicas; lá, o processo e os limites.

## Receita A — Cubos que se montam no objeto (instâncias)

- `InstancedMesh` com 300–900 cubos de vidro/metal (mobile: metade).
- Estado inicial: posições aleatórias em nuvem, flutuação com ruído senoidal, rotação lenta.
- Estado final: posições amostradas da superfície/volume do objeto-herói (ou de uma grade que desenha a forma).
- Transição: progresso 0→1 por scroll (GSAP ScrollTrigger scrub) ou tempo; cada instância interpola com atraso próprio (`stagger` por distância ao centro) e easing `power3.inOut`. Matrizes atualizadas via `setMatrixAt` + `instanceMatrix.needsUpdate`.
- Luz dentro dos cubos: material emissivo parcial + bloom sutil = o brilho das referências.

## Receita B — Morph de partículas entre modelos

- Amostre N pontos da superfície de cada modelo (ex.: `MeshSurfaceSampler`).
- BufferGeometry com `position` (estado A), atributo `aTarget` (estado B) e `aRandom`.
- Shader: `pos = mix(position, aTarget, smoothstep(0.,1., uProgress + aRandom*0.2))` + deslocamento por ruído no meio da transição (as partículas "voam" em vez de deslizar).
- Ponto redondo com textura gerada em canvas, tamanho atenuado pela distância, cor da paleta com variação.

## Receita C — Orbe de shader atrás do título

- Esfera de alta resolução + `ShaderMaterial`: fresnel para a borda luminosa, ruído 3D (simplex) deformando a superfície no vertex shader, gradiente de 2–3 cores da paleta no fragment.
- Pulso lento, reação leve ao mouse. Custo quase zero, impacto de referência premiada.
- Variação: anel/toro de partículas orbitando o orbe.

## Receita D — Prédio/casa subindo por blocos (imobiliária)

- Grade de blocos (andares) que sobem um a um com bounce suave; janelas acendem em sequência (emissivo por instância).
- Câmera orbita devagar conforme o scroll; no fim, a estrutura vira silhueta e os cards de imóveis entram por cima.
- Alternativa realista: modelo .glb de prédio/casa com máscara de revelação por altura no shader (clip por `worldPosition.y < uProgress * altura`).

## Carregamento e otimização

```js
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { KTX2Loader } from 'three/addons/loaders/KTX2Loader.js';
// Draco/Meshopt para a geometria, KTX2 para as texturas.
// Mostre o hero (texto + CTA) antes; o modelo entra com fade quando pronto.
```

- Pipeline fora do navegador: gltf-transform / Blender para decimate, Draco e KTX2 antes de subir o arquivo.
- LOD: versão leve para mobile trocada por `matchMedia` + `devicePixelRatio`/memória quando disponível.

## Checklist rápido

- [ ] Um objeto-herói, conceito em 3–5 estados
- [ ] Modelo com licença verificada, ≤ 2 MB comprimido, hospedado junto do site
- [ ] Cor da cena = paleta da marca (efeito da referência, não a cor dela)
- [ ] Scroll scrub sem travar a rolagem; mouse com lerp
- [ ] Mobile: metade das instâncias, sem bloom pesado, FPS testado
- [ ] `prefers-reduced-motion` e fallback estático funcionando
- [ ] Texto e CTA legíveis e clicáveis por cima da cena o tempo todo
