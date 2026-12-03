(function initDiplomaticAnimations() {
  if (window.__dlAnimInitialized) return;
  window.__dlAnimInitialized = true;

  // 1. Yuqoridagi o'qish chizig'i (Scroll Progress Bar)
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

  // 2. Bosqichma-bosqich ochilish (Stagger Scroll Reveal)
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -30px 0px" });

  const revealSelectors = [
    "section h2",
    "section .section-header",
    "section .section-title",
    ".principle-card",
    ".program-card",
    ".ministry-card",
    ".team-card",
    ".partner-card",
    ".stat-card",
    ".hero-card",
    "[class*='card']:not(.dl-no-anim)"
  ].join(",");

  const attachReveals = () => {
    document.querySelectorAll(revealSelectors).forEach((el) => {
      if (el.dataset.dlRevealBound) return;
      el.dataset.dlRevealBound = "1";
      el.classList.add("dl-reveal");

      const parent = el.parentElement;
      if (parent) {
        const siblings = Array.from(parent.children).filter((c) => c.matches(revealSelectors));
        const idx = siblings.indexOf(el);
        if (idx > 0) {
          el.style.transitionDelay = Math.min(idx * 85, 425) + "ms";
        }
      }
      revealObserver.observe(el);
    });
  };

  // 3. Kursor harakatiga mos 3D Tilt va tilla nur effekti (faqat kompyuter sichqonchasi uchun)
  const hasFinePointer = window.matchMedia("(pointer: fine)").matches;
  const attachTilt = () => {
    if (!hasFinePointer) return;
    const tiltTargets = document.querySelectorAll(
      ".principle-card, .program-card, .ministry-card, .team-card, .partner-card, .hero-card, .emblem-card, [class*='card']"
    );

    tiltTargets.forEach((card) => {
      if (card.dataset.dlTiltBound) return;
      card.dataset.dlTiltBound = "1";
      card.classList.add("dl-tilt-card");

      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const px = (x / rect.width) * 100;
        const py = (y / rect.height) * 100;
        const rotateY = ((x / rect.width) - 0.5) * 6;
        const rotateX = (0.5 - (y / rect.height)) * 6;

        card.style.setProperty("--mx", px.toFixed(1) + "%");
        card.style.setProperty("--my", py.toFixed(1) + "%");
        card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-3px)`;
      });

      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  };

  // 4. Statistika raqamlarini noldan silliq sanab chiqish
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      counterObserver.unobserve(el);

      const raw = el.textContent.trim();
      const match = raw.match(/^([^\d]*)(\d+)([^\d]*)$/);
      if (!match) return;

      const [, prefix, numStr, suffix] = match;
      const target = parseInt(numStr, 10);
      if (isNaN(target) || target <= 1 || target > 1900) return;

      const duration = 1200;
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = prefix + Math.round(eased * target) + suffix;
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.4 });

  const attachCounters = () => {
    document.querySelectorAll(
      ".stat-number, .metric-value, [class*='stat'] strong, [class*='stat'] h3, [class*='metric'] strong"
    ).forEach((el) => {
      if (!el.dataset.dlCounterBound) {
        el.dataset.dlCounterBound = "1";
        counterObserver.observe(el);
      }
    });
  };

  const refreshAll = () => {
    attachReveals();
    attachTilt();
    attachCounters();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", refreshAll);
  } else {
    refreshAll();
  }

  // Til almashganda (UZ/EN) yoki filtr bosilganda yangi kartochkalarga ham ulash
  let debounceTimer;
  const mutObs = new MutationObserver(() => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(refreshAll, 120);
  });
  mutObs.observe(document.body, { childList: true, subtree: true });
})();
