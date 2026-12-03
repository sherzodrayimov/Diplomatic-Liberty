(function () {
  if (window.__dlAnimReady) return;
  window.__dlAnimReady = true;

  function init() {
    try {
      let progress = document.getElementById("dl-scroll-progress");
      if (!progress) {
        progress = document.createElement("div");
        progress.id = "dl-scroll-progress";
        document.body.prepend(progress);
      }

      const updateProgress = () => {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
        progress.style.width = pct + "%";
      };

      window.addEventListener("scroll", updateProgress, { passive: true });
      window.addEventListener("resize", updateProgress, { passive: true });
      updateProgress();

      const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1, rootMargin: "0px 0px -30px 0px" });

      const revealSelectors =
        "section h2, section .section-header, .principle-card, .program-card, .ministry-card, .team-card, .partner-card, .stat-card, .hero-card";

      const hasFinePointer = window.matchMedia("(pointer: fine)").matches;

      const bindCards = () => {
        document.querySelectorAll(revealSelectors).forEach((el) => {
          if (el.dataset.dlBound) return;
          el.dataset.dlBound = "1";
          el.classList.add("dl-reveal");

          const parent = el.parentElement;
          if (parent) {
            const siblings = Array.from(parent.children).filter((c) => c.matches(revealSelectors));
            const idx = siblings.indexOf(el);
            if (idx > 0) el.style.transitionDelay = Math.min(idx * 85, 425) + "ms";
          }
          revealObserver.observe(el);
        });

        if (!hasFinePointer) return;
        document.querySelectorAll(
          ".principle-card, .program-card, .ministry-card, .team-card, .partner-card, .hero-card, .emblem-card"
        ).forEach((card) => {
          if (card.dataset.dlTilt) return;
          card.dataset.dlTilt = "1";
          card.classList.add("dl-tilt-card");

          card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const rotateY = ((x / rect.width) - 0.5) * 6;
            const rotateX = (0.5 - (y / rect.height)) * 6;
            card.style.setProperty("--mx", ((x / rect.width) * 100).toFixed(1) + "%");
            card.style.setProperty("--my", ((y / rect.height) * 100).toFixed(1) + "%");
            card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-3px)`;
          });

          card.addEventListener("mouseleave", () => {
            card.style.transform = "";
          });
        });
      };

      bindCards();

      let timer;
      const obs = new MutationObserver(() => {
        clearTimeout(timer);
        timer = setTimeout(bindCards, 150);
      });
      const mainEl = document.querySelector("main") || document.body;
      obs.observe(mainEl, { childList: true, subtree: true });
    } catch (e) {
      console.warn("Animations skipped:", e);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();