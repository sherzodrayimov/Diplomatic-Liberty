/* === DIPLOMATIC LIBERTY — ASOSIY INTERAKTIV FUNKSIYALAR === */
(function () {
  const DL_LOGO_SVG = "data:image/svg+xml;utf8," + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">' +
    '<circle cx="60" cy="60" r="56" fill="#0B1F3A" stroke="#C5A059" stroke-width="4"/>' +
    '<circle cx="60" cy="54" r="26" fill="none" stroke="#FFFFFF" stroke-width="2.2"/>' +
    '<ellipse cx="60" cy="54" rx="13" ry="26" fill="none" stroke="#C5A059" stroke-width="1.8"/>' +
    '<line x1="34" y1="54" x2="86" y2="54" stroke="#FFFFFF" stroke-width="1.8"/>' +
    '<path d="M32 82 Q60 72 88 82 L84 90 Q60 81 36 90 Z" fill="#6E1D2F" stroke="#C5A059" stroke-width="1.5"/>' +
    '</svg>'
  );

  function partnerFallbackSvg(label) {
    const initials = (label || "DL").split(/\s+/).slice(0, 3).map(w => w[0] || "").join("").toUpperCase();
    return "data:image/svg+xml;utf8," + encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 90">
        <rect x="4" y="4" width="212" height="82" rx="12" fill="#F6F8FB" stroke="#CBD5E1" stroke-width="2"/>
        <circle cx="48" cy="45" r="24" fill="#0B1F3A"/>
        <text x="48" y="51" text-anchor="middle" fill="#C5A059" font-family="Georgia,serif" font-weight="bold" font-size="16">${initials}</text>
        <text x="86" y="49" fill="#0B1F3A" font-family="sans-serif" font-weight="bold" font-size="13">${(label || "Partner").slice(0, 22)}</text>
      </svg>`
    );
  }

  window.__dlFallbackLogo = function (img, label) {
    img.onerror = null;
    img.src = label ? partnerFallbackSvg(label) : DL_LOGO_SVG;
  };

  let currentLang = "uz";
  let currentFilter = "all";

  function applyTranslations() {
    const dict = window.DL_DATA.i18n[currentLang];
    document.documentElement.lang = currentLang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!dict[key]) return;
      if (key === "heroTitle") {
        el.innerHTML = dict[key];
      } else {
        el.textContent = dict[key];
      }
    });
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === currentLang);
    });
  }

  function renderPrinciples() {
    const wrap = document.getElementById("principlesGrid");
    if (!wrap) return;
    wrap.innerHTML = window.DL_DATA.principles.map((p) => `
      <article class="principle-card">
        <div>
          <span class="principle-card__num">${p.num}</span>
          <h3 class="card-title">${p.title[currentLang]}</h3>
          <p class="card-text">${p.text[currentLang]}</p>
        </div>
      </article>
    `).join("");
  }

  function renderPrograms() {
    const wrap = document.getElementById("programsGrid");
    if (!wrap) return;
    const list = window.DL_DATA.programs.filter((item) => currentFilter === "all" || item.cat === currentFilter);
    wrap.innerHTML = list.map((item) => `
      <article class="program-card">
        <div>
          <span class="badge-tag">${item.tag[currentLang]}</span>
          <h3 class="card-title">${item.title[currentLang]}</h3>
          <p class="card-text">${item.text[currentLang]}</p>
        </div>
      </article>
    `).join("");
  }

  function renderMinistries() {
    const wrap = document.getElementById("ministriesGrid");
    if (!wrap) return;
    const joinText = window.DL_DATA.i18n[currentLang].minJoinBtn;
    wrap.innerHTML = window.DL_DATA.ministries.map((m) => `
      <article class="ministry-card">
        <div>
          <span class="badge-tag">${m.tag[currentLang]}</span>
          <h3 class="card-title">${m.title[currentLang]}</h3>
          <ul class="ministry-card__list">
            ${m.tasks[currentLang].map((t) => `<li>${t}</li>`).join("")}
          </ul>
        </div>
        <button type="button" class="btn btn--outline btn--sm js-select-ministry" data-ministry="${m.id}">
          ${joinText}
        </button>
      </article>
    `).join("");

    wrap.querySelectorAll(".js-select-ministry").forEach((btn) => {
      btn.addEventListener("click", () => {
        const select = document.getElementById("volMinistry");
        if (select) select.value = btn.dataset.ministry;
        const volSection = document.getElementById("volunteer");
        if (volSection) volSection.scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  function renderTeam() {
    const wrap = document.getElementById("teamGrid");
    if (!wrap) return;
    wrap.innerHTML = window.DL_DATA.team.map((member) => `
      <article class="team-card ${member.lead ? "team-card--lead" : ""}">
        <div class="team-card__photo-wrap">
          <img class="team-card__photo" src="${member.photo}" alt="${member.role[currentLang]}" onerror="this.onerror=null;this.src='assets/team/demo-profile.svg';">
        </div>
        <div class="team-card__body">
          <span class="team-card__role">${member.role[currentLang]}</span>
          <h3 class="team-card__name">${member.name[currentLang]}</h3>
          <p class="card-text">${member.bio[currentLang]}</p>
        </div>
      </article>
    `).join("");
  }

  function renderPartners() {
    const wrap = document.getElementById("partnersGrid");
    if (!wrap) return;
    wrap.innerHTML = window.DL_DATA.partners.map((p) => `
      <article class="partner-card">
        <div>
          <div class="partner-card__logo-wrap">
            <img class="partner-card__logo" src="${p.logo}" alt="${p.name[currentLang]}" onerror="window.__dlFallbackLogo(this, '${p.name.en.replace(/'/g, "")}')">
          </div>
          <span class="badge-tag">${p.tag[currentLang]}</span>
          <h3 class="card-title">${p.name[currentLang]}</h3>
          <p class="card-text">${p.description[currentLang]}</p>
        </div>
      </article>
    `).join("");
  }

  function renderAll() {
    applyTranslations();
    renderPrinciples();
    renderPrograms();
    renderMinistries();
    renderTeam();
    renderPartners();
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderAll();

    const header = document.querySelector(".header");
    window.addEventListener("scroll", () => {
      if (header) header.classList.toggle("is-scrolled", window.scrollY > 12);
    }, { passive: true });

    const menuBtn = document.getElementById("menuToggle");
    const nav = document.getElementById("mainNav");
    if (menuBtn && nav) {
      menuBtn.addEventListener("click", () => nav.classList.toggle("open"));
      nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => nav.classList.remove("open")));
    }

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentLang = btn.dataset.lang;
        renderAll();
      });
    });

    document.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentFilter = btn.dataset.filter;
        document.querySelectorAll(".filter-btn").forEach((b) => b.classList.toggle("active", b === btn));
        renderPrograms();
      });
    });

    const volForm = document.getElementById("volunteerForm");
    const volSuccess = document.getElementById("volunteerSuccess");
    if (volForm && volSuccess) {
      volForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const gfUrl = localStorage.getItem("dl_google_form_url");
        if (gfUrl && gfUrl.startsWith("https://docs.google.com/forms")) {
          window.open(gfUrl, "_blank", "noopener");
        }
        volSuccess.classList.add("show");
        volForm.reset();
      });
    }

    const gfInput = document.getElementById("googleFormUrlInput");
    const gfBtn = document.getElementById("saveGoogleFormBtn");
    const gfStatus = document.getElementById("googleFormStatus");
    if (gfInput && gfBtn) {
      const saved = localStorage.getItem("dl_google_form_url");
      if (saved) gfInput.value = saved;
      gfBtn.addEventListener("click", () => {
        const val = gfInput.value.trim();
        localStorage.setItem("dl_google_form_url", val);
        if (gfStatus) {
          gfStatus.textContent = val ? "✓ Havola saqlandi." : "Havola tozalandi.";
        }
      });
    }
  });
})();
