/* === DIPLOMATIC LIBERTY — TO'G'IRLANGAN ANIMATSIYALAR === */
(function () {
  if (window.__dlAnimV3Ready) return;
  window.__dlAnimV3Ready = true;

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
      }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });

      const revealSelector = [
        "main section:not(.hero) h2",
        "main section:not(.hero) .section-header",
        ".principle-card",
        ".program-card",
        ".ministry-card",
        ".team-card",
        ".partner-card",
        ".stat-card"
      ].join(",");

      const hasFinePointer = window.matchMedia("(pointer: fine)").matches;

      const bindInteractiveElements = () => {
        document.querySelectorAll(revealSelector).forEach((el) => {
          if (el.dataset.dlReveal || el.closest(".modal, [hidden], dialog")) return;
          el.dataset.dlReveal = "1";
          el.classList.add("dl-reveal");

          const parent = el.parentElement;
          if (parent) {
            const siblings = Array.from(parent.children).filter((c) => c.matches(revealSelector));
            const idx = siblings.indexOf(el);
            if (idx > 0) {
              el.style.transitionDelay = Math.min(idx * 75, 375) + "ms";
            }
          }
          revealObserver.observe(el);
        });

        if (!hasFinePointer) return;
        document.querySelectorAll(
          ".principle-card, .program-card, .ministry-card, .team-card, .partner-card, .emblem-card"
        ).forEach((card) => {
          if (card.dataset.dlTilt || card.closest(".modal, [hidden], dialog")) return;
          card.dataset.dlTilt = "1";
          card.classList.add("dl-tilt-card");

          card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const rotateY = ((x / rect.width) - 0.5) * 5;
            const rotateX = (0.5 - (y / rect.height)) * 5;
            card.style.setProperty("--mx", ((x / rect.width) * 100).toFixed(1) + "%");
            card.style.setProperty("--my", ((y / rect.height) * 100).toFixed(1) + "%");
            card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-3px)`;
          });

          card.addEventListener("mouseleave", () => {
            card.style.transform = "";
          });
        });
      };

      bindInteractiveElements();

      let timer;
      const mainContainer = document.querySelector("main") || document.body;
      const mutObs = new MutationObserver((mutations) => {
        const hasAddedNodes = mutations.some((m) => m.addedNodes && m.addedNodes.length > 0);
        if (!hasAddedNodes) return;
        clearTimeout(timer);
        timer = setTimeout(bindInteractiveElements, 120);
      });
      mutObs.observe(mainContainer, { childList: true, subtree: true });

      const sections = Array.from(document.querySelectorAll("section[id]"));
      const navLinks = Array.from(document.querySelectorAll("header nav a[href^='#']"));
      if (sections.length && navLinks.length) {
        const spyObserver = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = "#" + entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle("dl-active", link.getAttribute("href") === id);
            });
          });
        }, { rootMargin: "-35% 0px -55% 0px" });

        sections.forEach((sec) => spyObserver.observe(sec));
      }
    } catch (err) {
      console.warn("Diplomatic animations notice:", err);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
