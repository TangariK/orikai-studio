/* ============================================================
   Orikai Studio — efeitos avançados (vanilla JS, sem framework)
   Efeitos: cursor glow, tilt 3D, parallax por profundidade,
   cor de fundo por seção, scroll suave com inércia.
   Uso: <script src="assets/js/effects.js" defer></script>
   ------------------------------------------------------------
   Todos os efeitos respeitam prefers-reduced-motion: se o usuário
   pedir menos movimento, nenhum efeito (exceto o funcional) roda.
   ============================================================ */

(function () {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.addEventListener("DOMContentLoaded", init);

  function init() {
    // Fins de tela que a gente cria via JS (não estão no HTML):
    createCursorLayers();

    if (reduce) return; // Pula todos os efeitos que envolvem movimento.

    cursorGlow();
    // tiltCards(); // removido por parecer "cara de IA"
    parallax();
    sectionBackground();
    // smoothInertialScroll(); // descomente para ativar
  }

  /* ------------------------------------------------------------
     1. CURSOR GLOW — "fogueira de luz"
     ------------------------------------------------------------ */
  function createCursorLayers() {
    if (document.querySelector(".cursor-glow")) return;
    const glow = document.createElement("div");
    glow.className = "cursor-glow";
    glow.setAttribute("aria-hidden", "true");
    document.body.appendChild(glow);

    const dot = document.createElement("div");
    dot.className = "cursor-dot";
    dot.setAttribute("aria-hidden", "true");
    document.body.appendChild(dot);
  }

  function cursorGlow() {
    const glow = document.querySelector(".cursor-glow");
    const dot = document.querySelector(".cursor-dot");
    if (!glow || !dot) return;

    let tx = -1000, ty = -1000; // alvo (mouse real)
    let gx = -1000, gy = -1000; // posição atual do glow (com inércia)
    let dx = -1000, dy = -1000; // posição atual do dot (leve)
    let running = false;

    window.addEventListener("mousemove", (e) => {
      tx = e.clientX; ty = e.clientY;
      document.body.classList.add("cursor-active");
      if (!running) { running = true; requestAnimationFrame(tick); }
    });

    window.addEventListener("mouseleave", () => {
      document.body.classList.remove("cursor-active");
    });

    // Fator de lerp: 0.08 = "fogueira" bem lenta; 0.10 = dot mais vivo.
    // Menor = mais inércia / mais "suave". Use 0.05–0.15.
    const GLOW_LERP = 0.08;
    const DOT_LERP = 0.22;

    function tick() {
      // Lerp com correção de frame-rate (rAF pode rodar a 120/144Hz)
      // dt em ms; k = 1 - (1-lerp)^(dt/16.67) é o fator por frame.
      tick.lastTs = tick.lastTs || performance.now();
      const dt = performance.now() - tick.lastTs;
      tick.lastTs = performance.now();
      const kg = 1 - Math.pow(1 - GLOW_LERP, dt / 16.67);
      const kd = 1 - Math.pow(1 - DOT_LERP, dt / 16.67);

      gx += (tx - gx) * kg;
      gy += (ty - gy) * kg;
      dx += (tx - dx) * kd;
      dy += (ty - dy) * kd;

      glow.style.setProperty("--cx", gx.toFixed(2) + "px");
      glow.style.setProperty("--cy", gy.toFixed(2) + "px");
      dot.style.setProperty("--dx", dx.toFixed(2) + "px");
      dot.style.setProperty("--dy", dy.toFixed(2) + "px");

      requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  /* ------------------------------------------------------------
     2. TILT 3D NOS CARDS
     ------------------------------------------------------------ */
  function tiltCards() {
    const cards = document.querySelectorAll("[data-tilt]");
    if (!cards.length) return;
    const MAX = 8; // graus máximos de inclinação

    cards.forEach((card) => {
      let raf = null;

      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const xRatio = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
        const yRatio = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
        // -yRatio: mouse em cima inclina o topo para trás (efeito "físico").
        const rX = (-yRatio * MAX).toFixed(2);
        const rY = (xRatio * MAX).toFixed(2);

        if (!raf) {
          raf = requestAnimationFrame(() => {
            card.style.setProperty("--tilt-x", rX + "deg");
            card.style.setProperty("--tilt-y", rY + "deg");
            card.style.setProperty("--mx", ((e.clientX - rect.left) / rect.width * 100).toFixed(1) + "%");
            card.style.setProperty("--my", ((e.clientY - rect.top) / rect.height * 100).toFixed(1) + "%");
            raf = null;
          });
        }
      });

      card.addEventListener("mouseleave", () => {
        // Deixa o transition CSS (0.25s) voltar com suavidade.
        card.style.setProperty("--tilt-x", "0deg");
        card.style.setProperty("--tilt-y", "0deg");
      });
    });
  }

  /* ------------------------------------------------------------
     3. PARALLAX POR PROFUNDIDADE
     ------------------------------------------------------------ */
  function parallax() {
    // Garante que o glow do hero (criado pelo main.js) tenha o atributo,
    // para funcionar junto do scroll nativo. speed 0.7 = "fundo" mais devagar.
    document.querySelectorAll(".hero-bg-glow").forEach((el) => {
      el.dataset.parallaxSpeed = el.dataset.parallaxSpeed || "0.7";
    });

    const items = document.querySelectorAll("[data-parallax-speed]");
    if (!items.length) return;

    let raf = null;

    function apply() {
      raf = null;
      const scrollY = window.scrollY;
      items.forEach((el) => {
        const speed = parseFloat(el.dataset.parallaxSpeed) || 1;
        // speed=1 → acompanha a rolagem (0 deslocamento).
        // speed<1 → desce menos que a página ("fundo").
        // speed>1 → desce mais ("frente").
        const offset = scrollY * (1 - speed);
        el.style.transform = "translate3d(0, " + offset.toFixed(1) + "px, 0)";
      });
    }

    window.addEventListener("scroll", () => {
      if (!raf) raf = requestAnimationFrame(apply);
    }, { passive: true });
    apply(); // posição inicial
  }

  /* ------------------------------------------------------------
     5. FUNDO REAGINDO À SEÇÃO VISÍVEL
     ------------------------------------------------------------ */
  function sectionBackground() {
    // Define a paleta de glow de fundo de cada seção.
    // Chave: id da seção (home = hero). Val: trio (gold, leaf, lagoon).
    const themes = {
      home:     { gold: "rgba(232,179,75,0.28)", leaf: "rgba(53,194,110,0.22)", lagoon: "rgba(58,168,255,0.10)" },
      jogos:    { gold: "rgba(232,179,75,0.40)", leaf: "rgba(53,194,110,0.14)", lagoon: "rgba(58,168,255,0.06)" },
      estudio:  { gold: "rgba(232,179,75,0.14)", leaf: "rgba(53,194,110,0.36)", lagoon: "rgba(58,168,255,0.08)" },
      faq:      { gold: "rgba(232,179,75,0.10)", leaf: "rgba(53,194,110,0.10)", lagoon: "rgba(58,168,255,0.30)" },
    };

    // Seções: [chave, seletor]. "home" usa o header.hero.
    const sections = [
      ["home",    "header.hero"],
      ["jogos",   "#jogos"],
      ["estudio", "#estudio"],
      ["faq",     "#faq"],
    ];

    // Cria a camada de fundo que muda de cor.
    const layer = document.createElement("div");
    layer.className = "section-bg-fx";
    layer.setAttribute("aria-hidden", "true");
    document.body.appendChild(layer);
    document.body.classList.add("fx-bg-on");

    function setTheme(name) {
      const t = themes[name] || themes.home;
      const root = document.documentElement;
      root.style.setProperty("--fx-gold", t.gold);
      root.style.setProperty("--fx-leaf", t.leaf);
      root.style.setProperty("--fx-lagoon", t.lagoon);
      // A .section-bg-fx usa essas vars; a transição CSS (1.2s) faz o resto.
    }

    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const found = sections.find((s) => e.target.matches(s[1]));
        setTheme(found ? found[0] : "home");
      });
    }, { threshold: 0.5 });

    sections.forEach(([, sel]) => {
      const el = document.querySelector(sel);
      if (el) io.observe(el);
    });

    setTheme("home");
  }

  /* ------------------------------------------------------------
     6. SMOOTH SCROLL COM INÉRCIA (estilo Lenis)
     ------------------------------------------------------------
     Usamos a ABORDA A: rolagem nativa + lerp num virtualY que
     movimenta um wrapper. Isso preserva âncoras, scroll restoration,
     teclado e touch (o navegador continua sendo a fonte da verdade).

     Para ativar, descomente smoothInertialScroll() e faça o body
     ter overflow: hidden enquanto o wrapper (que englobe todo o
     conteúdo) fica position: fixed.

     Se quiser só "suavizar as transições" sem mudar o scroll real,
     deixe a ABORDA A desativada e dependa do parallax (item 3) +
     cursor glow (item 1), que dão a mesma sensação de inércia.
     ------------------------------------------------------------ */
  function smoothInertialScroll() {
    const wrap = document.querySelector("#smooth-wrapper");
    if (!wrap) return;

    let target = 0;   // scrollY real (o navegador controla)
    let smooth = 0;   // valor lerpado (o wrapper acompanha)
    let lastTs = performance.now();
    const EASE = 0.1; // 0.05 lento / 0.10 médio / 0.15 rápido

    document.body.style.overflow = "hidden";
    wrap.style.cssText += " position:fixed; top:0; left:0; width:100%; will-change:transform;";

    function step(ts) {
      const dt = Math.min(ts - lastTs, 100); lastTs = ts;
      target = window.scrollY;
      const k = 1 - Math.pow(1 - EASE, dt / 16.67);
      smooth += (target - smooth) * k;
      if (Math.abs(target - smooth) < 0.05) smooth = target;
      wrap.style.transform = "translate3d(0, " + (-smooth).toFixed(2) + "px, 0)";
      requestAnimationFrame(step);
    }

    // Mantém o body com a altura certa para o scroll nativo existir.
    function fixBodyHeight() { document.body.style.height = wrap.scrollHeight + "px"; }
    fixBodyHeight();
    new ResizeObserver(fixBodyHeight).observe(wrap);

    requestAnimationFrame(step);
  }
})();
