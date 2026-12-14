/* =====================================================================
   Script.js - Sri Renuga Akkammal Temple
   Load order on every page:  Data.js (if needed) -> Script.js -> Header-Footer.js
   ===================================================================== */
(function () {
  "use strict";

  /* ---------- tiny helpers ---------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const store = {
    get(key) {
      try { return localStorage.getItem(key); } catch (e) { return null; }
    },
    set(key, value) {
      try { localStorage.setItem(key, value); } catch (e) { /* storage blocked */ }
    },
  };

  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* =====================================================================
     1. LANGUAGE  (single source of truth: currentLang)
     ===================================================================== */
  let currentLang = store.get("templeLang") === "en" ? "en" : "ta";

  function applyLanguage(lang) {
    if (lang) currentLang = lang === "en" ? "en" : "ta";
    document.documentElement.lang = currentLang;

    $$("[data-en]").forEach((el) => {
      const text = currentLang === "ta" ? el.getAttribute("data-ta") ?? el.getAttribute("data-en") : el.getAttribute("data-en");
      if (text === null) return;
      if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") el.placeholder = text;
      else el.textContent = text;
    });

    const langBtn = $("#langToggle");
    if (langBtn) {
      langBtn.textContent = currentLang === "en" ? "தமிழ்" : "English";
      langBtn.setAttribute("aria-label", currentLang === "en" ? "Switch to Tamil" : "Switch to English");
    }
    syncCounterLanguage();
  }

  function setLanguage(lang) {
    currentLang = lang === "en" ? "en" : "ta";
    store.set("templeLang", currentLang);
    applyLanguage(currentLang);
    renderAll(); // dynamic blocks (poojais, about, gallery captions)
  }

  function toggleLanguage() {
    setLanguage(currentLang === "en" ? "ta" : "en");
  }

  /* highlight current page in header + bottom nav */
  function setActiveHeaderLink() {
    const links = $$("#navLinks a, #bottomNav a");
    if (!links.length) return;
    const normalize = (path) => {
      let name = "";
      try {
        name = decodeURIComponent((path || "").split("?")[0].split("#")[0]);
      } catch (e) { name = path || ""; }
      name = name.split("/").filter(Boolean).pop() || "";
      name = name.toLowerCase().replace(/\.html?$/, "");
      return name === "" || name === "home" ? "index" : name;
    };
    const current = normalize(window.location.pathname);
    links.forEach((link) => {
      const active = normalize(link.getAttribute("href")) === current;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }

  /* =====================================================================
     2. HERO SLIDER  (autoplay, pause on hover/touch/hidden tab, swipe)
     ===================================================================== */
  let slideIndex = 0;
  let sliderTimer = null;

  function goToSlide(index) {
    const slides = $$(".slide");
    if (!slides.length) return;
    slideIndex = ((index % slides.length) + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle("active", i === slideIndex));
    $$(".slider-dots .dot").forEach((d, i) => {
      d.classList.toggle("active", i === slideIndex);
      d.setAttribute("aria-current", i === slideIndex ? "true" : "false");
    });
  }

  const changeSlide = (step) => goToSlide(slideIndex + step);
  const stopSlider = () => { clearInterval(sliderTimer); sliderTimer = null; };
  function startSlider() {
    stopSlider();
    if (reduceMotion || document.hidden || $$(".slide").length < 2) return;
    sliderTimer = setInterval(() => changeSlide(1), 5500);
  }

  function initSlider() {
    const slider = $("#heroSlider");
    const slides = $$(".slide");
    if (!slider || !slides.length) return;

    const dots = $("#sliderDots");
    if (dots) {
      dots.innerHTML = "";
      slides.forEach((_, i) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "dot";
        dot.setAttribute("aria-label", "Slide " + (i + 1));
        dot.addEventListener("click", () => { goToSlide(i); startSlider(); });
        dots.appendChild(dot);
      });
    }
    goToSlide(0);
    startSlider();

    slider.addEventListener("mouseenter", stopSlider);
    slider.addEventListener("mouseleave", startSlider);
    slider.addEventListener("focusin", stopSlider);
    slider.addEventListener("focusout", startSlider);
    document.addEventListener("visibilitychange", () => (document.hidden ? stopSlider() : startSlider()));

    // touch swipe
    let startX = 0, startY = 0;
    slider.addEventListener("touchstart", (e) => {
      startX = e.touches[0].clientX; startY = e.touches[0].clientY; stopSlider();
    }, { passive: true });
    slider.addEventListener("touchend", (e) => {
      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) changeSlide(dx < 0 ? 1 : -1);
      startSlider();
    }, { passive: true });
  }

  /* =====================================================================
     3. STAT COUNTERS
     ===================================================================== */
  function formatCounter(el, value) {
    const suffixEn = el.getAttribute("data-suffix-en") || "";
    const suffixTa = el.getAttribute("data-suffix-ta") || suffixEn;
    el.textContent = value + (currentLang === "ta" ? suffixTa : suffixEn);
  }

  function animateCounter(el, duration = 1250) {
    if (el.dataset.counted === "true") return;
    el.dataset.counted = "true";
    const target = parseInt(el.getAttribute("data-count"), 10) || 0;
    if (reduceMotion) { formatCounter(el, target); return; }
    const t0 = performance.now();
    (function tick(now) {
      const p = Math.min((now - t0) / duration, 1);
      formatCounter(el, Math.round((1 - Math.pow(1 - p, 3)) * target));
      if (p < 1) requestAnimationFrame(tick);
    })(t0);
  }

  function syncCounterLanguage() {
    $$("[data-count]").forEach((el) => {
      const target = parseInt(el.getAttribute("data-count"), 10) || 0;
      formatCounter(el, el.dataset.counted === "true" ? target : 0);
    });
  }

  function initStats() {
    const cards = $$(".stat-anim");
    if (!cards.length) return;
    const reveal = (card) => {
      card.classList.add("is-visible");
      const counter = $("[data-count]", card);
      if (counter) animateCounter(counter);
    };
    if (!("IntersectionObserver" in window)) { cards.forEach(reveal); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { reveal(entry.target); io.unobserve(entry.target); }
      });
    }, { threshold: 0.15 });
    cards.forEach((c) => io.observe(c));
  }

  /* =====================================================================
     4. POOJAI CARDS  (home preview + Poojai page)
     ===================================================================== */
  let activeFilter = "all";
  let searchQuery = "";
  let pjUid = 0;

  /* ---- search helpers (poojai page) ---- */
  // lower-case, unify Tamil spelling variants, turn "R.Veerappanaicker" into "r veerappanaicker"
  function normText(str) {
    return String(str || "")
      .normalize("NFC")
      .toLowerCase()
      .replace(/பவுர்ணமி/g, "பௌர்ணமி")
      .replace(/[.,;:_\-\/()]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  // everything a visitor could type to find a poojai (both languages, always)
  function poojaiSearchText(item) {
    const d = parseLocalDate(item.date);
    return normText([
      item.titleEn, item.titleTa,
      item.urumaiyalargal, item.urumaiyalargalTa,
      item.dayEn, item.dayTa,
      item.dateTa, item.time,
      d.toLocaleString("en-US", { month: "long" }),
    ].join(" ")) + " " + formatEnglishDate(item.date); // full date kept as dd.mm.yyyy
  }

  // split the typed text into words; a full date (19.02.2027, 19/2/2027, 2027-02-19) stays one word
  function searchTokens(raw) {
    const tokens = [];
    let rest = String(raw || "");
    const pad = (n) => String(n).padStart(2, "0");
    rest = rest.replace(/\b(\d{4})-(\d{1,2})-(\d{1,2})\b|\b(\d{1,2})[./-](\d{1,2})[./-](\d{4})\b/g,
      (m, y1, m1, d1, d2, m2, y2) => {
        tokens.push(y1 ? `${pad(d1)}.${pad(m1)}.${y1}` : `${pad(d2)}.${pad(m2)}.${y2}`);
        return " ";
      });
    const q = normText(rest);
    return q ? tokens.concat(q.split(" ")) : tokens;
  }

  function matchesSearch(item, tokens) {
    if (!tokens.length) return true;
    const text = poojaiSearchText(item);
    return tokens.every((t) => text.includes(t));
  }

  function parseLocalDate(str) {
    if (!str) return new Date(0);
    const [y, m, d] = str.split("-").map(Number);
    return new Date(y, m - 1, d);
  }
  function formatEnglishDate(str) {
    if (!str) return "";
    const d = parseLocalDate(str);
    return String(d.getDate()).padStart(2, "0") + "." + String(d.getMonth() + 1).padStart(2, "0") + "." + d.getFullYear();
  }
  function todayStart() {
    const t = new Date(); t.setHours(0, 0, 0, 0); return t;
  }

  const PJ_STROKE =
  'fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"';

const PJ_SVG = {
  cal: (c) =>
    `<svg viewBox="0 0 24 24" ${PJ_STROKE} stroke="${c}"><rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M8 3v4M16 3v4M3.5 10h17"/><path d="M8.5 14.2h.01M12 14.2h.01M15.5 14.2h.01M8.5 17.2h.01M12 17.2h.01"/></svg>`,
  sun: () =>
    `<svg viewBox="0 0 24 24" ${PJ_STROKE} stroke="#f2b84b"><circle cx="12" cy="12" r="4.2" fill="#f2b84b" fill-opacity=".35"/><path d="M12 2.5v2.6M12 18.9v2.6M2.5 12h2.6M18.9 12h2.6M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/></svg>`,
  clock: () =>
    `<svg viewBox="0 0 24 24" ${PJ_STROKE} stroke="#e8c26b"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.2V12l3.2 2"/></svg>`,
  check: () =>
    `<svg viewBox="0 0 24 24" ${PJ_STROKE} stroke="#d6bb92"><circle cx="12" cy="12" r="8.5"/><path d="M8.2 12.4l2.5 2.5 5-5.4"/></svg>`,
  diyaSmall: () =>
    `<svg viewBox="0 0 24 24"><path d="M12 2.6c1.9 2.4 2.8 4 2.3 5.6a2.5 2.5 0 0 1-4.6 0C9.2 6.6 10.1 5 12 2.6z" fill="#ffb347"/><path d="M3.5 12.5h17c-.4 4.4-3.9 7.2-8.5 7.2s-8.1-2.8-8.5-7.2z" fill="#e8c26b" stroke="#a9772c" stroke-width="1"/></svg>`,
  diya: () => {
    const id = ++pjUid;
    return `<svg viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="pjf${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6c2"/><stop offset=".55" stop-color="#ffc24a"/><stop offset="1" stop-color="#ff7a1a"/></linearGradient>
        <linearGradient id="pjb${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe7a8"/><stop offset=".55" stop-color="#e0a93f"/><stop offset="1" stop-color="#9a6420"/></linearGradient>
      </defs>
      <g class="flame"><path d="M32 4c5.5 8 9.5 13.5 6.4 22.4-1 2.9-3.5 4.8-6.4 4.8s-5.4-1.9-6.4-4.8C22.5 17.5 26.5 12 32 4z" fill="url(#pjf${id})"/><path d="M32 17c2.6 3.6 4 6 2.6 9.2a3 3 0 0 1-5.2 0C28 23 29.4 20.6 32 17z" fill="#fff3b8" opacity=".9"/></g>
      <path d="M9 35h46c-.6 11.6-10.2 20-23 20S9.6 46.6 9 35z" fill="url(#pjb${id})" stroke="#8a5a1c" stroke-width="1.2"/>
      <ellipse cx="32" cy="35" rx="23" ry="3.4" fill="#f6d27e" stroke="#8a5a1c" stroke-width="1"/>
      <path d="M23 55h18l-2.4 5.2H25.4z" fill="#b57a28"/>
    </svg>`;
  },
  lotus: () =>
    `<svg class="pj-ornament" viewBox="0 0 70 56" fill="none" stroke="#e8c26b" stroke-width="1.1" stroke-linecap="round" aria-hidden="true"><path d="M64 50C51 50 44 41 44 30"/><path d="M64 50c-9-8-7-19 3-26"/><path d="M44 30c-4-6-2-12 4-14 2 6 0 11-4 14z"/><path d="M53 45c-4-6-2-12 4-14 2 6 0 11-4 14z"/><path d="M36 50c-6 0-10-4-12-10"/><circle cx="64" cy="50" r="2"/></svg>`,
};

  function getPoojaiLabels(lang) {
  return lang === "en"
    ? {
        date: "Poojai Date",
        tamilDate: "Tamil Date",
        day: "Poojai Day",
        time: "Poojai Time",
        owners: "Urumaiyalargal",
        upcoming: "Upcoming",
        next: "Next Poojai",
        done: "Completed",
      }
    : {
        date: "பூஜை தேதி",
        tamilDate: "தமிழ் தேதி",
        day: "பூஜை கிழமை",
        time: "பூஜை நேரம்",
        owners: "உரிமையாளர்கள்",
        upcoming: "வரவிருக்கும்",
        next: "அடுத்த பூஜை",
        done: "நிறைவடைந்தது",
      };
}

  function owners(item, lang) {
    const raw = (lang === "ta" && item.urumaiyalargalTa && item.urumaiyalargalTa.trim()) || item.urumaiyalargal || "";
    if (!raw.trim()) {
      return `<span class="urumai-chip urumai-empty">${lang === "en" ? "Temple Common" : "கோவில் பொது"}</span>`;
    }
    if (item.isNote) return `<span class="urumai-chip urumai-note">${esc(raw.trim())}</span>`;
    return raw.split(",").map((n) => n.trim()).filter(Boolean)
      .map((n) => `<span class="urumai-chip">🙏 ${esc(n)}</span>`).join("");
  }

  function buildPoojaiCardHTML(item, lang, opts = {}) {
    const { isUpcoming = true, featured = false, link = false } = opts;
    const L = getPoojaiLabels(lang);
    const title = lang === "en" ? item.titleEn : item.titleTa;
    const day = lang === "en" ? item.dayEn : item.dayTa;
    const engDate = formatEnglishDate(item.date);
    const ribbonText = !isUpcoming ? L.done : featured ? L.next : L.upcoming;
    const ribbonIcon = isUpcoming ? PJ_SVG.diyaSmall() : PJ_SVG.check();
    const cls = ["poojai-card", "pj-card", isUpcoming ? "" : "pj-done", featured ? "pj-featured" : "", link ? "is-link" : ""]
      .filter(Boolean).join(" ");
    const tag = link ? "a" : "article";
    const href = link ? ' href="Poojai.html"' : "";

    return `
    <${tag} class="${cls}"${href}>
      <span class="pj-ribbon">${ribbonIcon}${ribbonText}</span>
      <span class="pj-date-pill">${PJ_SVG.cal("#4a1810")}${engDate}</span>

      <div class="pj-title-row">
        <h4 class="pj-title">${esc(title)}</h4>
        <span class="pj-diya">${PJ_SVG.diya()}</span>
      </div>

      <div class="pj-info-bar">
        <span class="pj-info-item">${PJ_SVG.cal("#e8c26b")}<span class="pj-info-text"><span class="pj-info-label">${L.date}:</span> <b class="nw">${engDate}</b></span></span>
        <i class="pj-sep">•</i>
        <span class="pj-info-item">${PJ_SVG.sun()}<span class="pj-info-text"><span class="pj-info-label">${L.tamilDate}:</span> <b>${esc(item.dateTa || "")}</b></span></span>
      </div>

      <div class="pj-tiles">
        <div class="pj-tile">
          <span class="pj-tile-icon">${PJ_SVG.cal("#e8c26b")}</span>
          <span class="pj-tile-text"><b>${esc(day)}</b><small>${L.day}</small></span>
        </div>
        <div class="pj-tile">
          <span class="pj-tile-icon">${PJ_SVG.clock()}</span>
          <span class="pj-tile-text"><b>${esc(item.time)}</b><small>${L.time}</small></span>
        </div>
      </div>

      <div class="pj-owners">
        <span class="pj-owners-label">${L.owners}:</span>
        <div class="urumai-chips-wrap">${owners(item, lang)}</div>
      </div>

      ${PJ_SVG.lotus()}
    </${tag}>`;
  }

  function renderPoojais() {
    if (typeof poojaisData === "undefined") return;
    const homeBox = $("#upcomingPoojaiContainer");
    const featuredBox = $("#featuredUpcomingPoojai");
    const gridBox = $("#allPoojaiCardsContainer");
    if (!homeBox && !featuredBox && !gridBox) return;

    const lang = currentLang;
    const today = todayStart();
    const sorted = [...poojaisData].sort((a, b) => parseLocalDate(a.date) - parseLocalDate(b.date));
    const isUp = (item) => parseLocalDate(item.date) >= today;
    const upcoming = sorted.filter(isUp);

    if (homeBox) {
      const list = upcoming.slice(0, 3);
      homeBox.innerHTML = list.length
        ? list.map((item, i) => buildPoojaiCardHTML(item, lang, { isUpcoming: true, featured: i === 0, link: true })).join("")
        : `<p class="empty-poojai-msg">${lang === "en" ? "No upcoming poojais scheduled right now." : "தற்போது வரவிருக்கும் பூஜைகள் எதுவும் இல்லை."}</p>`;
    }

    if (featuredBox) {
      const next = upcoming[0] || sorted[sorted.length - 1]; // after the last date, show the most recent one
      if (next) featuredBox.innerHTML = buildPoojaiCardHTML(next, lang, { isUpcoming: isUp(next), featured: true });
    }

    if (gridBox) {
      const tokens = searchTokens(searchQuery);
      const q = tokens.length > 0;
      const found = sorted.filter((item) => matchesSearch(item, tokens));
      const filtered = found.filter((item) =>
        activeFilter === "upcoming" ? isUp(item) : activeFilter === "completed" ? !isUp(item) : true);

      // counts on the filter buttons follow the current search
      const counts = { all: found.length, upcoming: found.filter(isUp).length, completed: found.filter((i) => !isUp(i)).length };
      $$(".filter-btn[data-filter]").forEach((b) => {
        const c = $(".filter-count", b);
        if (c) c.textContent = counts[b.getAttribute("data-filter")] ?? "";
      });

      const info = $("#poojaiResultCount");
      if (info) {
        const n = filtered.length;
        info.textContent = q
          ? lang === "en" ? `${n} poojai${n === 1 ? "" : "s"} found` : `${n} பூஜை விபரங்கள் கண்டறியப்பட்டன`
          : "";
      }

      gridBox.innerHTML = filtered.length
        ? filtered.map((item) => buildPoojaiCardHTML(item, lang, { isUpcoming: isUp(item) })).join("")
        : `<p class="empty-poojai-msg">${
            q
              ? lang === "en"
                ? `No poojais found for “${esc(searchQuery.trim())}”. Try another name.`
                : `“${esc(searchQuery.trim())}” க்கான பூஜைகள் எதுவும் இல்லை. வேறு பெயரில் தேடுங்கள்.`
              : lang === "en" ? "No poojais found for this filter." : "இந்த தேர்வில் பூஜைகள் எதுவும் இல்லை."
          }</p>`;
    }
  }

  function setPoojaiSearch(value) {
    searchQuery = value || "";
    const input = $("#poojaiSearch");
    if (input && input.value !== searchQuery) input.value = searchQuery;
    const clear = $("#poojaiSearchClear");
    if (clear) clear.hidden = !searchQuery;
    renderPoojais();
  }

  function setPoojaiFilter(btn) {
    activeFilter = btn.getAttribute("data-filter") || "all";
    $$(".filter-btn").forEach((b) => {
      const on = b === btn;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    renderPoojais();
  }

  /* =====================================================================
     5. ABOUT PAGE
     ===================================================================== */
  function renderAbout() {
    const historyBox = $("#templeHistoryContainer");
    const lang = currentLang;

    if (historyBox && typeof templeHistoryData !== "undefined") {
      historyBox.innerHTML = templeHistoryData.map((sec, i) => {
        const title = lang === "en" ? sec.titleEn : sec.titleTa;
        const paras = lang === "en" ? sec.paragraphsEn : sec.paragraphsTa;
        return `
        <article class="history-block">
          <div class="history-step-num" aria-hidden="true">${String(i + 1).padStart(2, "0")}</div>
          <div class="history-content">
            <h3>${esc(title)}</h3>
            ${paras.map((p) => `<p>${esc(p)}</p>`).join("")}
          </div>
        </article>`;
      }).join("");
    }

    const familyCards = (id, list, icon) => {
      const box = document.getElementById(id);
      if (!box || typeof list === "undefined") return;
      box.innerHTML = list.map((f, i) => `
        <div class="family-line-card">
          <span class="family-index">${String(i + 1).padStart(2, "0")}</span>
          <span class="family-icon" aria-hidden="true">${icon}</span>
          <span class="family-name">${esc(lang === "en" ? f.en : f.ta)}</span>
        </div>`).join("");
    };
    familyCards("templeFamiliesContainer", typeof templeFamiliesList === "undefined" ? undefined : templeFamiliesList, "🏛️");
    familyCards("otherVillageFamiliesContainer", typeof otherVillageFamiliesList === "undefined" ? undefined : otherVillageFamiliesList, "🏡");
  }

  /* =====================================================================
     6. GALLERY  (filter + lightbox)
     ===================================================================== */
  let galleryFilter = "all";
  let lastFocus = null;

  /* if "gallary/x.jpg" is missing try "images/x.jpg" (and the other way round) once */
  function imageFallback(img) {
    if (img.dataset.retried) return false;
    img.dataset.retried = "1";
    const src = img.getAttribute("src");
    const alt = src.startsWith("gallary/") ? src.replace("gallary/", "images/") : src.replace("images/", "gallary/");
    if (alt === src) return false;
    img.src = alt;
    return true;
  }

  function renderGallery() {
    const grid = $("#galleryPhotosGrid");
    if (!grid || typeof GALLERY_PHOTOS === "undefined") return;
    const list = galleryFilter === "all" ? GALLERY_PHOTOS : GALLERY_PHOTOS.filter((p) => p.category === galleryFilter);
    grid.innerHTML = "";
    list.forEach((p) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "gallery-photo-item";
      btn.setAttribute("aria-label", "Open photo: " + (p.alt || "temple photo"));
      const img = document.createElement("img");
      img.src = p.src;
      img.alt = p.alt || "";
      img.loading = "lazy";
      img.decoding = "async";
      img.addEventListener("error", () => { if (!imageFallback(img)) btn.hidden = true; });
      btn.appendChild(img);
      btn.addEventListener("click", () => openGalleryPhoto(img.currentSrc || img.src, img.alt, btn));
      grid.appendChild(btn);
    });
  }

  function openGalleryPhoto(src, alt, opener) {
    const modal = $("#galleryModal");
    const img = $("#galleryModalImg");
    if (!modal || !img) return;
    lastFocus = opener || document.activeElement;
    img.src = src;
    img.alt = alt || "";
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
    const close = $("#galleryModalClose");
    if (close) close.focus();
  }

  function closeGalleryPhoto() {
    const modal = $("#galleryModal");
    if (!modal || !modal.classList.contains("open")) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  /* =====================================================================
     7. BUS-CHART MODAL  (Contact page)
     ===================================================================== */
  function openBusChart(src, title) {
    const modal = $("#busChartModal");
    const img = $("#busChartModalImg");
    if (!modal || !img) return;
    lastFocus = document.activeElement;
    img.src = src;
    const heading = $("#busChartModalTitle");
    if (heading && title) heading.textContent = title;
    modal.classList.add("open");
    document.body.classList.add("no-scroll");
    const close = $(".close-chart-btn", modal);
    if (close) close.focus();
  }

  function closeBusChart() {
    const modal = $("#busChartModal");
    if (!modal || !modal.classList.contains("open")) return;
    modal.classList.remove("open");
    document.body.classList.remove("no-scroll");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function initBusImages() {
    $$(".bus-timing-img").forEach((img) => {
      const showFallback = () => {
        img.hidden = true;
        const fb = img.nextElementSibling;
        if (fb && fb.classList.contains("bus-img-fallback")) fb.classList.add("show");
      };
      img.addEventListener("error", showFallback);
      if (img.complete && img.naturalWidth === 0) showFallback();
    });
  }

  /* =====================================================================
     8. EVENTS + BOOT
     ===================================================================== */
  function renderAll() {
    renderPoojais();
    renderAbout();
    // gallery captions have no language text, nothing to redo there
  }

  document.addEventListener("click", (e) => {
    const t = e.target;
    if (!(t instanceof Element)) return;

    if (t.closest("#langToggle")) { toggleLanguage(); return; }

    const arrow = t.closest("[data-slide]");
    if (arrow) { changeSlide(parseInt(arrow.getAttribute("data-slide"), 10) || 1); startSlider(); return; }

    const pj = t.closest(".filter-btn[data-filter]");
    if (pj) { setPoojaiFilter(pj); return; }

    if (t.closest("#poojaiSearchClear")) {
      setPoojaiSearch("");
      const box = $("#poojaiSearch");
      if (box) box.focus();
      return;
    }

    const gf = t.closest(".gallery-filter-btn");
    if (gf) {
      galleryFilter = gf.getAttribute("data-filter") || "all";
      $$(".gallery-filter-btn").forEach((b) => {
        const on = b === gf;
        b.classList.toggle("active", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
      renderGallery();
      return;
    }

    if (t.closest("#galleryModalClose") || t.id === "galleryModalBg") { closeGalleryPhoto(); return; }

    const chart = t.closest("[data-chart-src]");
    if (chart) { openBusChart(chart.getAttribute("data-chart-src"), chart.getAttribute("data-chart-title")); return; }

    if (t.closest(".close-chart-btn") || t.id === "busChartModal") closeBusChart();
  });

  document.addEventListener("input", (e) => {
    const t = e.target;
    if (t instanceof Element && t.id === "poojaiSearch") setPoojaiSearch(t.value);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      const box = $("#poojaiSearch");
      if (box && document.activeElement === box && box.value) { setPoojaiSearch(""); return; }
      closeGalleryPhoto(); closeBusChart();
    }
  });

  function boot() {
    applyLanguage(currentLang);
    initSlider();
    initStats();
    initBusImages();
    renderAll();
    renderGallery();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();

  /* used by Header-Footer.js after Header.html / Footer.html are injected */
  window.Temple = { applyLanguage: () => applyLanguage(currentLang), setActiveHeaderLink };
})();




/* =========================================
   INSTAGRAM STYLE HORIZONTAL PAGE SWIPE
   Sri Renuga Akkammal Temple
========================================= */

(function () {
    "use strict";

    // Website navigation order
    const pages = [
        "/",
        "/Aboutus",
        "/Poojai",
        "/Gallary",
        "/Contactus"
    ];

    // Settings
    const mobileWidth = 768;
    const minSwipeDistance = 75;
    const maxSwipeTime = 1000;

    let startX = 0;
    let startY = 0;
    let startTime = 0;
    let tracking = false;
    let startTarget = null;

    // Detect current page using URL
    function getCurrentPageIndex() {
        let path = window.location.pathname
            .replace(/\/+$/, "")
            .toLowerCase();

        if (path === "") path = "/";

        return pages.findIndex(function (page) {
            return page.toLowerCase() === path;
        });
    }

    // Navigate to next or previous page
    function navigatePage(direction) {
        const currentIndex = getCurrentPageIndex();

        if (currentIndex === -1) return;

        const nextIndex = currentIndex + direction;

        if (nextIndex < 0 || nextIndex >= pages.length) {
            return;
        }

        window.location.href = pages[nextIndex];
    }

    // Ignore interactive elements and sliders
    function shouldIgnoreSwipe(target) {
        if (!(target instanceof Element)) return true;

        return !!target.closest(
            'button, input, textarea, select, ' +
            '[contenteditable="true"], iframe, video, audio, ' +
            '[data-no-page-swipe], .swiper, .carousel, .slider'
        );
    }

    // Detect horizontal scrolling containers
    function insideHorizontalScroller(target) {
        let element = target;

        while (element && element !== document.body) {
            if (
                element.hasAttribute("data-horizontal-scroll") ||
                element.classList.contains("horizontal-scroll")
            ) {
                return true;
            }

            const style = window.getComputedStyle(element);

            if (
                (style.overflowX === "auto" ||
                 style.overflowX === "scroll") &&
                element.scrollWidth > element.clientWidth + 5
            ) {
                return true;
            }

            element = element.parentElement;
        }

        return false;
    }

    // Touch start
    document.addEventListener("touchstart", function (event) {

        if (window.innerWidth > mobileWidth) return;

        if (event.touches.length !== 1) {
            tracking = false;
            return;
        }

        const target = event.target;

        if (shouldIgnoreSwipe(target)) return;
        if (insideHorizontalScroller(target)) return;

        const touch = event.touches[0];

        startX = touch.clientX;
        startY = touch.clientY;
        startTime = Date.now();
        startTarget = target;

        tracking = true;

    }, { passive: true });

    // Touch end
    document.addEventListener("touchend", function (event) {

        if (!tracking) return;

        tracking = false;

        if (window.innerWidth > mobileWidth) return;

        if (!event.changedTouches.length) return;

        const touch = event.changedTouches[0];

        const diffX = touch.clientX - startX;
        const diffY = touch.clientY - startY;
        const elapsed = Date.now() - startTime;

        // Ignore vertical movement
        if (Math.abs(diffY) > Math.abs(diffX)) return;

        // Minimum swipe distance
        if (Math.abs(diffX) < minSwipeDistance) return;

        // Ignore slow movement
        if (elapsed > maxSwipeTime) return;

        // Ignore if swipe started in an excluded area
        if (shouldIgnoreSwipe(startTarget)) return;

        // Left swipe = Next page
        if (diffX < 0) {
            navigatePage(1);
        }

        // Right swipe = Previous page
        else {
            navigatePage(-1);
        }

    }, { passive: true });

    // Reset touch tracking
    document.addEventListener("touchcancel", function () {
        tracking = false;
    }, { passive: true });

})();
