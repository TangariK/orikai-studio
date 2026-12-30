/* Orikai Studio — efeitos de scroll e micro-interações (sem framework) */

(function () {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.addEventListener("DOMContentLoaded", () => {
    // Fecha o FAQ ao abrir outro
    const details = document.querySelectorAll(".faq details");
    details.forEach((d) => {
      d.addEventListener("toggle", () => {
        if (d.open) details.forEach((o) => { if (o !== d) o.open = false; });
      });
    });

    const year = document.getElementById("year");
    if (year) year.textContent = new Date().getFullYear();

    if (reduceMotion) return; // usuário pediu menos movimento: pula animações

    /* ---- 1. Partículas flutuantes no hero (folhas / poeira dourada) ---- */
    const hero = document.querySelector(".hero");
    if (hero) {
      const layer = document.createElement("div");
      layer.className = "hero-particles";
      layer.setAttribute("aria-hidden", "true");
      const N = 26;
      for (let i = 0; i < N; i++) {
        const p = document.createElement("span");
        const gold = Math.random() > 0.5;
        p.className = gold ? "gold" : "leaf";
        const size = 3 + Math.random() * 7;
        p.style.width = p.style.height = size + "px";
        p.style.left = (Math.random() * 100).toFixed(1) + "%";
        p.style.setProperty("--dur", (9 + Math.random() * 12).toFixed(1) + "s");
        p.style.setProperty("--delay", (-Math.random() * 14).toFixed(1) + "s");
        p.style.setProperty("--drift", ((Math.random() - 0.5) * 80).toFixed(0) + "px");
        p.style.setProperty("--op", (0.25 + Math.random() * 0.45).toFixed(2));
        layer.appendChild(p);
      }
      hero.appendChild(layer);

      // Glow de fundo para parallax
      const glow = document.createElement("div");
      glow.className = "hero-bg-glow";
      glow.setAttribute("aria-hidden", "true");
      hero.insertBefore(glow, hero.firstChild);
    }

    /* ---- 2. Reveal ao rolar (IntersectionObserver) ---- */
    const revealEls = document.querySelectorAll("[data-reveal]");
    if (revealEls.length) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("revealed");
              io.unobserve(e.target);
            }
          });
        },
        { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
      );
      revealEls.forEach((el) => io.observe(el));
    }

    /* ---- 3. Barra de progresso de leitura ---- */
    let bar = document.querySelector(".scroll-progress");
    if (!bar) {
      bar = document.createElement("div");
      bar.className = "scroll-progress";
      bar.setAttribute("aria-hidden", "true");
      document.body.appendChild(bar);
    }

    /* ---- 4. Parallax do glow do hero + sombra da nav ---- */
    const nav = document.querySelector(".site-nav");
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const y = window.scrollY;
          const docH = document.documentElement.scrollHeight - window.innerHeight;
          bar.style.width = (docH > 0 ? (y / docH) * 100 : 0) + "%";
          if (nav) nav.classList.toggle("scrolled", y > 24);
          const glow = document.querySelector(".hero-bg-glow");
          if (glow) glow.style.setProperty("--parallax-y", (y * 0.28).toFixed(0) + "px");
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  });
})();
