# Three.js / WebGL — vida de verdade, sem travar o celular

Use quando **eleva a marca**, não por enfeite: objeto do segmento girando no
hero, fundo com partículas na cor da marca, forma cromada/dourada reagindo ao
mouse. Cena pronta em `cena-exemplo.js` (forma escultural dourada).

## Como plugar
```html
<canvas id="gl" aria-hidden="true"></canvas>
<script type="importmap">
{"imports":{"three":"https://unpkg.com/three@0.160.0/build/three.module.js"}}
</script>
<script type="module" src="cena-exemplo.js"></script>
```
O canvas precisa de tamanho via CSS (ex.: `width:100%;height:520px;display:block`).

## Regras de performance e acessibilidade
- `pixelRatio` limitado a 2 (a cena já faz).
- Pausar o loop fora da tela (IntersectionObserver — já na cena).
- `prefers-reduced-motion`: renderizar **um frame estático** e parar.
- Fallback: se WebGL falhar, esconder o canvas e manter foto/gradiente da
  paleta — o site nunca pode ficar quebrado por causa do 3D.
- Canvas é decorativo: `aria-hidden="true"`, sem capturar clique/scroll.
- Testar em celular intermediário; se cair de ~30fps, reduzir geometria.

## Variações rápidas por segmento
- **Clínica/odonto**: esfera deformada suave ou torus cromado champagne.
- **Pizzaria/restaurante**: partículas douradas subindo (brasas) atrás do hero.
- **Barbearia**: forma geométrica escura com rim light na cor accent.
- **Fundo vivo**: `InstancedMesh` em onda ou `THREE.Points` na cor `--accent`.

Modelagem: gerar em código (geometrias, extrusão da forma do logo) antes de
baixar modelo externo; modelo externo só com licença livre clara e crédito.
