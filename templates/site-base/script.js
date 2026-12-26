/* FORJA site-base — movimento (reveal, magnético, parallax, contadores).
   CTA de WhatsApp é link direto no HTML: wa.me/55DDDNUMERO?text=... */
// FORJA DS — movimento: reveals, botão magnético, parallax leve, contadores.
(function () {
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Reveal ao entrar na tela (uma vez)
  var targets = document.querySelectorAll(".reveal, .mask-wrap");
  if (reduced || !("IntersectionObserver" in window)) {
    targets.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.18 });
    targets.forEach(function (el) { io.observe(el); });
  }

  // Contadores de números reais: <span data-count="77">0</span>
  document.querySelectorAll("[data-count]").forEach(function (el) {
    var end = parseFloat(el.getAttribute("data-count")) || 0;
    if (reduced) { el.textContent = end; return; }
    var cio = new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting) return;
      cio.disconnect();
      var t0 = performance.now(), dur = 1200;
      (function tick(t) {
        var p = Math.min((t - t0) / dur, 1);
        el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(tick);
      })(t0);
    }, { threshold: 0.4 });
    cio.observe(el);
  });

  if (reduced) return;

  // Botão magnético (só ponteiro fino)
  if (window.matchMedia("(pointer: fine)").matches) {
    document.querySelectorAll(".magnetic").forEach(function (btn) {
      btn.addEventListener("mousemove", function (e) {
        var r = btn.getBoundingClientRect();
        btn.style.transform = "translate(" +
          (e.clientX - r.left - r.width / 2) * 0.18 + "px," +
          (e.clientY - r.top - r.height / 2) * 0.28 + "px)";
      });
      btn.addEventListener("mouseleave", function () { btn.style.transform = ""; });
    });
  }

  // Parallax leve: [data-parallax="0.06"] (fração do scroll, máx. ~40px)
  var layers = document.querySelectorAll("[data-parallax]");
  if (layers.length) {
    var ticking = false;
    window.addEventListener("scroll", function () {
      if (ticking) return; ticking = true;
      requestAnimationFrame(function () {
        layers.forEach(function (el) {
          var f = parseFloat(el.getAttribute("data-parallax")) || 0.05;
          var r = el.getBoundingClientRect();
          var offset = (r.top + r.height / 2 - window.innerHeight / 2) * -f;
          el.style.transform = "translateY(" + Math.max(-40, Math.min(40, offset)) + "px)";
        });
        ticking = false;
      });
    }, { passive: true });
  }
})();
