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
        <rect x="4" y="4" width="212" height="82" rx="12" fill="#F4F6FA" stroke="#CBD5E1" stroke-width="2"/>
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

  function renderEvents() {
    const wrap = document.getElementById("eventsSpotlightWrap");
    const select = document.getElementById("regEventSelect");
    const btnText = window.DL_DATA.i18n[currentLang].eventParticipateBtn;

    if (select) {
      const prevVal = select.value;
      select.innerHTML = window.DL_DATA.events.map((ev) => `
        <option value="${ev.id}">${ev.title[currentLang]}</option>
      `).join("");
      if (prevVal) select.value = prevVal;
    }

    if (!wrap) return;
    wrap.innerHTML = window.DL_DATA.events.map((ev) => `
      <article class="event-spotlight">
        <div class="event-spotlight__visual">
          <span class="event-spotlight__badge">✦ ${ev.date[currentLang]}</span>
          <div>
            <p class="event-spotlight__poster-sub">${ev.posterSub[currentLang]}</p>
            <h3 class="event-spotlight__poster-title">${ev.title[currentLang]}</h3>
          </div>
          <div style="font-size:0.86rem;color:rgba(255,255,255,0.85);">
            📍 ${ev.location[currentLang]}
          </div>
        </div>
        <div class="event-spotlight__body">
          <span class="badge-tag" style="margin-bottom:14px;">${ev.category[currentLang]}</span>
          <h3 class="event-spotlight__title">${ev.title[currentLang]}</h3>
          <p class="event-spotlight__desc">${ev.description[currentLang]}</p>
          <div class="event-meta-pills">
            <span class="event-meta-pill">📍 ${ev.location[currentLang]}</span>
            <span class="event-meta-pill">🗓 ${ev.date[currentLang]}</span>
          </div>
          <div>
            <button type="button" class="btn btn--primary js-participate-event" data-event="${ev.id}">
              ${btnText}
            </button>
          </div>
        </div>
      </article>
    `).join("");

    wrap.querySelectorAll(".js-participate-event").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (select) select.value = btn.dataset.event;
        const regSection = document.getElementById("register");
        if (regSection) regSection.scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  function renderPrograms() {
    const wrap = document.getElementById("programsGrid");
    if (!wrap) return;
    const list = window.DL_DATA.programs.filter((item) => currentFilter === "all" || item.cat === currentFilter);
    wrap.innerHTML = list.map((item) => `
      <article class="program-card">
        <div>
          <div class="program-card__top">
            <span class="badge-tag">${item.tag[currentLang]}</span>
            <span class="program-card__num">${item.num}</span>
          </div>
          <h3 class="card-title">${item.title[currentLang]}</h3>
          <p class="card-text">${item.text[currentLang]}</p>
        </div>
      </article>
    `).join("");
  }

  function renderTeam() {
    const leadWrap = document.getElementById("teamLeadWrap");
    const gridWrap = document.getElementById("teamGrid");
    if (!gridWrap) return;

    const leadMember = window.DL_DATA.team.find((m) => m.lead);
    const otherMembers = window.DL_DATA.team.filter((m) => !m.lead);

    if (leadWrap && leadMember) {
      leadWrap.innerHTML = `
        <article class="team-lead-card">
          <div class="team-card__media">
            <div class="team-card__monogram">${leadMember.initials}</div>
            <img class="team-card__photo" src="${leadMember.photo}" alt="${leadMember.name[currentLang]}" onerror="this.remove()">
          </div>
          <div class="team-card__body">
            <span class="team-card__role">${leadMember.role[currentLang]}</span>
            <h3 class="team-card__name">${leadMember.name[currentLang]}</h3>
            <p class="card-text">${leadMember.bio[currentLang]}</p>
          </div>
        </article>
      `;
    }

    gridWrap.innerHTML = otherMembers.map((member) => `
      <article class="team-card">
        <div class="team-card__media">
          <div class="team-card__monogram">${member.initials}</div>
          <img class="team-card__photo" src="${member.photo}" alt="${member.name[currentLang]}" onerror="this.remove()">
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
          <span class="badge-tag" style="margin-bottom:12px;">${p.tag[currentLang]}</span>
          <h3 class="card-title">${p.name[currentLang]}</h3>
          <p class="card-text">${p.description[currentLang]}</p>
        </div>
      </article>
    `).join("");
  }

  function renderAll() {
    applyTranslations();
    renderEvents();
    renderPrograms();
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

    const regForm = document.getElementById("eventRegForm");
    const regSuccess = document.getElementById("eventRegSuccess");
    if (regForm && regSuccess) {
      regForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const submitBtn = regForm.querySelector('button[type="submit"]');
        const origText = submitBtn ? submitBtn.textContent : "";
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = currentLang === "uz" ? "Yuborilmoqda..." : "Submitting...";
        }

        const payload = {
          event: document.getElementById("regEventSelect").value,
          name: document.getElementById("regName").value.trim(),
          faculty: document.getElementById("regFaculty").value,
          course: document.getElementById("regCourse").value,
          contact: document.getElementById("regContact").value.trim(),
          note: document.getElementById("regNote").value.trim()
        };

        try {
          const webhook = window.DL_DATA && window.DL_DATA.webhookUrl;
          if (webhook) {
            await fetch(webhook, {
              method: "POST",
              mode: "no-cors",
              headers: { "Content-Type": "text/plain;charset=utf-8" },
              body: JSON.stringify(payload)
            });
          }
          regSuccess.classList.add("show");
          regForm.reset();
        } catch (err) {
          alert(currentLang === "uz" ? "Xatolik yuz berdi. Qayta urinib ko'ring." : "An error occurred. Please try again.");
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = origText;
          }
        }
      });
    }
  });
})();
