// FORJA DS — cena Three.js de exemplo: forma escultural dourada que reage ao
// mouse. Requer importmap apontando "three" (ver threejs.md) e um
// <canvas id="gl"> com tamanho definido via CSS.
import * as THREE from "three";

const canvas = document.getElementById("gl");
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

try {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.z = 6;

  // Troque a geometria pelo segmento: TorusGeometry, IcosahedronGeometry, etc.
  const geo = new THREE.TorusKnotGeometry(1.35, 0.42, 220, 36);
  const mat = new THREE.MeshPhysicalMaterial({
    color: 0xd9b58a, metalness: 1, roughness: 0.22, clearcoat: 0.6,
  });
  const mesh = new THREE.Mesh(geo, mat);
  scene.add(mesh);

  scene.add(new THREE.AmbientLight(0xffffff, 0.35));
  const key = new THREE.DirectionalLight(0xfff2dd, 2.2);
  key.position.set(4, 5, 6);
  scene.add(key);
  const rim = new THREE.PointLight(0xd9b58a, 18);
  rim.position.set(-5, -2, 3);
  scene.add(rim);

  let mx = 0, my = 0, visible = true;
  window.addEventListener("pointermove", (e) => {
    mx = e.clientX / window.innerWidth - 0.5;
    my = e.clientY / window.innerHeight - 0.5;
  }, { passive: true });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(canvas);

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  window.addEventListener("resize", resize);
  resize();

  if (reduced) {
    mesh.rotation.set(0.4, 0.8, 0);
    renderer.render(scene, camera); // um frame estático e para
  } else {
    const clock = new THREE.Clock();
    (function loop() {
      requestAnimationFrame(loop);
      if (!visible) return; // pausa fora da tela
      const t = clock.getElapsedTime();
      mesh.rotation.y = t * 0.35 + mx * 1.2;
      mesh.rotation.x = Math.sin(t * 0.5) * 0.25 + my * 0.8;
      mesh.position.y = Math.sin(t * 1.1) * 0.12;
      renderer.render(scene, camera);
    })();
  }
} catch (err) {
  // Fallback: sem WebGL, o canvas some e o layout segue com foto/paleta.
  if (canvas) canvas.style.display = "none";
}
