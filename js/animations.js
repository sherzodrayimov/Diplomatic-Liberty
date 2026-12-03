/* === DIPLOMATIC LIBERTY — ANIMATSIYALAR === */
(function () {
  if (window.__dlAnimReady) return;
  window.__dlAnimReady = true;

  function isInViewport(el) {
    const r = el.getBoundingClientRect();
    return r.top < (window.innerHeight || document.documentElement.clientHeight) - 16 && r.bottom > 0;
  }

  function init() {
    try {
      document.documentElement.classList.add("dl-anim-ready");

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
      }, { threshold: 0.05 });

      const revealSelector = ".section-header, .principle-card, .program-card, .ministry-card, .team-card, .partner-card, .hierarchy-box, .form-card, .side-panel";
      const hasFinePointer = window.matchMedia("(pointer: fine)").matches;

      const bindCards = () => {
        document.querySelectorAll(revealSelector).forEach((el) => {
          if (el.dataset.dlReveal) return;
          el.dataset.dlReveal = "1";
          el.classList.add("dl-reveal");
          if (isInViewport(el)) {
            requestAnimationFrame(() => el.classList.add("is-visible"));
          } else {
            revealObserver.observe(el);
          }
        });

        document.querySelectorAll(".principle-card, .program-card, .ministry-card, .team-card, .partner-card, .emblem-card").forEach((card) => {
          if (card.dataset.dlTilt) return;
          card.dataset.dlTilt = "1";
          card.classList.add("dl-card-fx");

          if (!hasFinePointer) return;
          card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty("--mx", ((x / rect.width) * 100).toFixed(1) + "%");
            card.style.setProperty("--my", ((y / rect.height) * 100).toFixed(1) + "%");
            card.style.setProperty("--dl-ry", (((x / rect.width) - 0.5) * 5).toFixed(2) + "deg");
            card.style.setProperty("--dl-rx", ((0.5 - (y / rect.height)) * 5).toFixed(2) + "deg");
          });

          card.addEventListener("mouseleave", () => {
            card.style.setProperty("--dl-rx", "0deg");
            card.style.setProperty("--dl-ry", "0deg");
          });
        });
      };

      bindCards();

      let timer;
      const obs = new MutationObserver((mutations) => {
        if (!mutations.some((m) => m.addedNodes && m.addedNodes.length > 0)) return;
        clearTimeout(timer);
        timer = setTimeout(bindCards, 60);
      });
      obs.observe(document.body, { childList: true, subtree: true });

      setTimeout(() => {
        document.querySelectorAll(".dl-reveal:not(.is-visible)").forEach((el) => el.classList.add("is-visible"));
      }, 1100);

      const sections = Array.from(document.querySelectorAll("section[id]"));
      const navLinks = Array.from(document.querySelectorAll(".nav__link[href^='#']"));
      if (sections.length && navLinks.length) {
        const spy = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = "#" + entry.target.id;
            navLinks.forEach((l) => l.classList.toggle("dl-active", l.getAttribute("href") === id));
          });
        }, { rootMargin: "-35% 0px -55% 0px" });
        sections.forEach((s) => spy.observe(s));
      }
    } catch (e) {
      document.documentElement.classList.remove("dl-anim-ready");
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
