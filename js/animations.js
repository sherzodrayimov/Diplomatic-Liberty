/* === DIPLOMATIC LIBERTY — BARQAROR ANIMATSIYALAR (V4) === */
(function () {
  if (window.__dlAnimV4Ready) return;
  window.__dlAnimV4Ready = true;

  function isInViewport(el) {
    const rect = el.getBoundingClientRect();
    return rect.top < (window.innerHeight || document.documentElement.clientHeight) - 20 && rect.bottom > 0;
  }

  function init() {
    try {
      document.documentElement.classList.add("dl-anim-ready");

      // 1. O'qish chizig'i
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

      // 2. Scroll Reveal (ekranda ko'rinib turgan elementlar darhol ochiladi, pastdagilar scroll bilan ochiladi)
      const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.05, rootMargin: "0px 0px -10px 0px" });

      const revealSelector = [
        "section:not(#home):not(.hero) h2",
        "section:not(#home):not(.hero) .section-header",
        ".principle-card",
        ".program-card",
        ".ministry-card",
        ".team-card",
        ".partner-card",
        ".stat-card",
        ".card"
      ].join(",");

      const hasFinePointer = window.matchMedia("(pointer: fine)").matches;

      const bindElements = () => {
        document.querySelectorAll(revealSelector).forEach((el) => {
          if (el.dataset.dlBound || el.closest(".modal, [hidden], dialog, header, footer, form")) return;
          el.dataset.dlBound = "1";
          el.classList.add("dl-reveal");

          if (isInViewport(el)) {
            requestAnimationFrame(() => el.classList.add("is-visible"));
          } else {
            const parent = el.parentElement;
            if (parent) {
              const siblings = Array.from(parent.children).filter((c) => c.matches(revealSelector));
              const idx = siblings.indexOf(el);
              if (idx > 0) el.style.transitionDelay = Math.min(idx * 65, 325) + "ms";
            }
            revealObserver.observe(el);
          }
        });

        // 3D Tilt (CSS o'zgaruvchilari orqali — transform hech qachon to'qnashmaydi)
        document.querySelectorAll(
          ".principle-card, .program-card, .ministry-card, .team-card, .partner-card, .emblem-card, .card"
        ).forEach((card) => {
          if (card.dataset.dlTilt || card.closest(".modal, [hidden], dialog, header, footer, form")) return;
          card.dataset.dlTilt = "1";
          card.classList.add("dl-card-fx");

          if (!hasFinePointer) return;
          card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const ry = (((x / rect.width) - 0.5) * 5).toFixed(2) + "deg";
            const rx = ((0.5 - (y / rect.height)) * 5).toFixed(2) + "deg";
            card.style.setProperty("--mx", ((x / rect.width) * 100).toFixed(1) + "%");
            card.style.setProperty("--my", ((y / rect.height) * 100).toFixed(1) + "%");
            card.style.setProperty("--dl-rx", rx);
            card.style.setProperty("--dl-ry", ry);
          });

          card.addEventListener("mouseleave", () => {
            card.style.setProperty("--dl-rx", "0deg");
            card.style.setProperty("--dl-ry", "0deg");
          });
        });
      };

      bindElements();

      // 3. Dinamik kontent (data.js orqali chiziladigan kartochkalar) uchun kuzatuvchi
      let timer;
      const mutObs = new MutationObserver((mutations) => {
        if (!mutations.some((m) => m.addedNodes && m.addedNodes.length > 0)) return;
        clearTimeout(timer);
        timer = setTimeout(bindElements, 80);
      });
      mutObs.observe(document.body, { childList: true, subtree: true });

      // 4. Kafolat (Failsafe): 1.2 soniyadan keyin birorta ham element yashirin qolmasligini ta'minlash
      setTimeout(() => {
        document.querySelectorAll(".dl-reveal:not(.is-visible)").forEach((el) => {
          el.classList.add("is-visible");
        });
      }, 1200);

      // 5. Scroll-Spy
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
      console.warn("Animations fallback:", err);
      document.documentElement.classList.remove("dl-anim-ready");
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
