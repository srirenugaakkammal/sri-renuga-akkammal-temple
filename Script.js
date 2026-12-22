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
  let calMonth = null;                                      // month shown in the mini calendar
  let firstGridRender = true;                               // scroll-reveal only on the first paint
  let searchTimer = 0;
  let cdTimer = 0;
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

  /* ---- poojai page extras: highlight, dates, countdown, calendar, share ---- */
  const TEMPLE_PLACE = "Sri Renuga Akkammal Temple, Kondamanayakkanpatti, Dindigul";

  // wrap the searched words in <mark> (text is escaped first, so it is safe)
  function hl(text, tokens) {
    const raw = String(text == null ? "" : text);
    const words = (tokens || []).filter((t) => t.length > 1 && !/^\d{2}\.\d{2}\.\d{4}$/.test(t));
    if (!words.length) return esc(raw);
    const re = new RegExp("(" + words.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")", "gi");
    let out = "", last = 0, m;
    while ((m = re.exec(raw))) {
      if (!m[0]) { re.lastIndex++; continue; }
      out += esc(raw.slice(last, m.index)) + '<mark class="pj-hl">' + esc(m[0]) + "</mark>";
      last = m.index + m[0].length;
    }
    return out + esc(raw.slice(last));
  }

  const isoOf = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const monthKey = (item) => item.date.slice(0, 7);
  const isPournami = (item) => /pournami|பௌர்ணமி|பவுர்ணமி/i.test(`${item.titleEn} ${item.titleTa}`);

  function monthName(key, lang, withYear, long) {
    const [y, m] = key.split("-").map(Number);
    try {
      return new Date(y, m - 1, 1).toLocaleString(lang === "en" ? "en-IN" : "ta-IN",
        { month: long ? "long" : "short", ...(withYear ? { year: "numeric" } : {}) });
    } catch (e) { return key; }
  }

  // poojai start time as a real moment (temple time is IST, UTC+5:30)
  function poojaiStart(item) {
    const m = /(\d{1,2})[.:](\d{2})\s*(AM|PM)/i.exec(item.time || "");
    let h = 19, min = 0;
    if (m) { h = (Number(m[1]) % 12) + (m[3].toUpperCase() === "PM" ? 12 : 0); min = Number(m[2]); }
    const [y, mo, d] = item.date.split("-").map(Number);
    return Date.UTC(y, mo - 1, d, h, min) - 330 * 60000;
  }

  function countdownParts(ms) {
    const s = Math.max(0, Math.floor(ms / 1000));
    return { d: String(Math.floor(s / 86400)), h: String(Math.floor((s % 86400) / 3600)).padStart(2, "0"),
             m: String(Math.floor((s % 3600) / 60)).padStart(2, "0"), s: String(s % 60).padStart(2, "0") };
  }

  function startCountdown() {
    clearInterval(cdTimer);
    const box = $(".pj-countdown");
    if (!box) return;
    const ts = Number(box.dataset.ts);
    const nodes = { d: $('[data-u="d"]', box), h: $('[data-u="h"]', box), m: $('[data-u="m"]', box), s: $('[data-u="s"]', box) };
    const tick = () => {
      if (document.hidden) return;                 // no work while the tab is in the background
      const diff = ts - Date.now();
      if (diff <= 0) {
        const hoursAfter = -diff / 3600000;
        box.innerHTML = `<p class="pj-cd-live">${hoursAfter < 4
          ? (currentLang === "en" ? "🙏 Today's poojai is being held" : "🙏 இன்றைய பூஜை நடைபெறுகிறது")
          : (currentLang === "en" ? "🙏 Today's poojai is complete. Thank you!" : "🙏 இன்றைய பூஜை நிறைவடைந்தது. நன்றி!")}</p>`;
        clearInterval(cdTimer);
        return;
      }
      const p = countdownParts(diff);
      for (const k in nodes) if (nodes[k] && nodes[k].textContent !== p[k]) nodes[k].textContent = p[k];
    };
    tick();
    cdTimer = setInterval(tick, 1000);
  }

  function pjToast(msg) {
    let t = $("#pjToast");
    if (!t) {
      t = document.createElement("div");
      t.id = "pjToast";
      t.className = "pj-toast";
      t.setAttribute("role", "status");
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._h);
    t._h = setTimeout(() => t.classList.remove("show"), 2800);
  }

  function ownerNames(item, lang) {
    const raw = (lang === "ta" && item.urumaiyalargalTa && item.urumaiyalargalTa.trim()) || item.urumaiyalargal || "";
    return item.isNote ? [] : raw.split(",").map((n) => n.trim()).filter(Boolean);
  }

  /* ---- WhatsApp group message (always Tamil) ----
     wording follows how far away the poojai is:
       2+ days  -> வருகின்ற    tomorrow -> நாளை    same day -> இன்று */
  function waWhen(item) {
    const days = Math.round((parseLocalDate(item.date) - todayStart()) / 86400000);
    return days >= 2 ? "வருகின்ற" : days === 1 ? "நாளை" : "இன்று";
  }

  function waTimeTa(time) {
    const m = /(\d{1,2})[.:](\d{2})\s*(AM|PM)/i.exec(time || "");
    if (!m) return "இரவு 7.00";
    const h12 = Number(m[1]);
    const h24 = (h12 % 12) + (m[3].toUpperCase() === "PM" ? 12 : 0);
    const part = h24 < 4 ? "இரவு" : h24 < 12 ? "காலை" : h24 < 15 ? "மதியம்" : h24 < 18 ? "மாலை" : "இரவு";
    return `${part} ${h12}.${m[2]}`;
  }

  // "பெரிய கும்பிடு பூஜை" -> "தை பெரிய கும்பிடு" (month added when the title has none, trailing "பூஜை" removed)
  function poojaiNameTa(item) {
    let title = String(item.titleTa || "").trim();
    const month = String(item.dateTa || "").trim().split(/\s+/)[0];
    if (month && !title.includes(month)) title = month + " " + title;
    return title.replace(/\s*பூஜை$/, "");
  }

  function waMessage(item) {
    const base = poojaiNameTa(item);
    const d = parseLocalDate(item.date);
    const slash = String(d.getDate()).padStart(2, "0") + "/" + String(d.getMonth() + 1).padStart(2, "0") + "/" + d.getFullYear();
    return [
      "அன்பான காலியார் குலதாயாதிகளுக்கு வணக்கம்,",
      "",
      `${waWhen(item)} ${slash} ${item.dayTa} அன்று ${waTimeTa(item.time)} மணியளவில் ஶ்ரீ ரேணுகா அக்கம்மாள் கோவிலில் ${base} பூஜை நடைபெறவுள்ளது.`,
      "",
      `தேதி: ${formatEnglishDate(item.date)}`,
      `பூஜை: ${base}`,
      "",
      "எனவே, இப்பூஜையில் அனைத்து தாயாதிகளும் குடும்பத்துடன் தவறாமல் கலந்து கொண்டு அருள் பெறுமாறு அன்புடன் கேட்டுக்கொள்கிறோம்.",
    ].join("\n");
  }

  function shareURL(item) {
    return "https://api.whatsapp.com/send?text=" + encodeURIComponent(waMessage(item));
  }

  /* scroll a poojai card into view (clears any filter that hides it) and flash it */
  function goToPoojai(date) {
    let el = document.getElementById("pj-" + date);
    if (!el) {
      searchQuery = ""; activeFilter = "all";
      const input = $("#poojaiSearch"); if (input) input.value = "";
      const clear = $("#poojaiSearchClear"); if (clear) clear.hidden = true;
      $$(".filter-btn[data-filter]").forEach((b) => {
        const on = b.getAttribute("data-filter") === "all";
        b.classList.toggle("active", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
      renderPoojais();
      el = document.getElementById("pj-" + date);
    }
    if (!el) return;
    el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
    el.classList.remove("pj-flash");
    void el.offsetWidth;
    el.classList.add("pj-flash");
    setTimeout(() => el.classList.remove("pj-flash"), 1800);
  }

  /* cards fade up once, the first time the list is painted */
  function observeReveals(root) {
    const els = $$(".pj-reveal", root);
    const done = (el) => {
      const clean = (ev) => {
        if (ev.propertyName !== "opacity") return;
        el.classList.remove("pj-reveal", "in");
        el.style.removeProperty("--d");
        el.removeEventListener("transitionend", clean);
      };
      el.addEventListener("transitionend", clean);
      el.classList.add("in");
    };
    if (!("IntersectionObserver" in window)) { els.forEach(done); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { done(en.target); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.06 });
    els.forEach((el) => io.observe(el));
  }

  /* ---- mini calendar ---- */
  function shiftMonth(key, n) {
    const [y, m] = key.split("-").map(Number);
    const d = new Date(y, m - 1 + n, 1);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
  }

  function renderCalendar() {
    const box = $("#pjCal");
    if (!box || typeof poojaisData === "undefined" || !poojaisData.length) return;
    const lang = currentLang;
    const keys = [...new Set(poojaisData.map(monthKey))].sort();
    const todayIso = isoOf(todayStart());
    if (!calMonth) calMonth = keys.find((k) => k >= todayIso.slice(0, 7)) || keys[keys.length - 1];
    const [y, m] = calMonth.split("-").map(Number);
    const lead = new Date(y, m - 1, 1).getDay();
    const total = new Date(y, m, 0).getDate();
    const byDate = {};
    poojaisData.forEach((i) => { (byDate[i.date] = byDate[i.date] || []).push(i); });
    const week = lang === "en" ? ["S", "M", "T", "W", "T", "F", "S"] : ["ஞா", "தி", "செ", "பு", "வி", "வெ", "ச"];

    let cells = "";
    for (let i = 0; i < lead; i++) cells += '<span class="pj-cal-day is-blank"></span>';
    for (let d = 1; d <= total; d++) {
      const iso = `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
      const list = byDate[iso];
      const cls = ["pj-cal-day", list ? "has" : "", iso < todayIso ? "past" : "", iso === todayIso ? "is-today" : ""].filter(Boolean).join(" ");
      if (list) {
        const label = list.map((i) => (lang === "en" ? i.titleEn : i.titleTa)).join(", ");
        cells += `<button type="button" class="${cls}" data-go="${iso}" title="${esc(label)}" aria-label="${esc(d + " - " + label)}"><span>${d}</span><i></i></button>`;
      } else cells += `<span class="${cls}"><span>${d}</span></span>`;
    }

    box.innerHTML = `
      <div class="pj-cal-head">
        <button type="button" class="pj-cal-nav" data-cal="-1" aria-label="${lang === "en" ? "Previous month" : "முந்தைய மாதம்"}"${calMonth <= keys[0] ? " disabled" : ""}>‹</button>
        <b>${esc(monthName(calMonth, lang, true, true))}</b>
        <button type="button" class="pj-cal-nav" data-cal="1" aria-label="${lang === "en" ? "Next month" : "அடுத்த மாதம்"}"${calMonth >= keys[keys.length - 1] ? " disabled" : ""}>›</button>
      </div>
      <div class="pj-cal-week">${week.map((w) => `<span>${w}</span>`).join("")}</div>
      <div class="pj-cal-days">${cells}</div>
      <p class="pj-cal-legend"><i></i>${lang === "en" ? "Poojai day — tap to jump to the card" : "பூஜை நாள் — தொட்டால் அந்த அட்டைக்குச் செல்லும்"}</p>`;
  }

  function toggleCalendar() {
    const panel = $("#pjCalPanel");
    const btn = $("#pjCalToggle");
    if (!panel) return;
    const open = panel.getAttribute("data-open") !== "true";
    panel.setAttribute("data-open", open ? "true" : "false");
    if (btn) { btn.setAttribute("aria-expanded", open ? "true" : "false"); btn.classList.toggle("active", open); }
    if (open) renderCalendar();
  }

  function navCalendar(n) {
    if (!calMonth || typeof poojaisData === "undefined") return;
    const keys = [...new Set(poojaisData.map(monthKey))].sort();
    const next = shiftMonth(calMonth, n);
    if (next < keys[0] || next > keys[keys.length - 1]) return;
    calMonth = next;
    renderCalendar();
  }

  /* ---- "your poojai" banner when the search matches an owner name ---- */
  function renderOwnerResult(sorted, tokens, lang, isUp) {
    const box = $("#poojaiOwnerResult");
    if (!box) return;
    const words = tokens.filter((t) => !/^\d{2}\.\d{2}\.\d{4}$/.test(t));
    const rows = [];
    if (words.length && words.join("").length >= 3) {
      const today = todayStart();
      sorted.forEach((item) => {
        ownerNames(item, lang).forEach((n) => {
          const nn = normText(n);
          if (!words.every((w) => nn.includes(w))) return;
          const days = Math.round((parseLocalDate(item.date) - today) / 86400000);
          const left = !isUp(item) ? (lang === "en" ? "Completed" : "நிறைவடைந்தது")
            : days === 0 ? (lang === "en" ? "Today" : "இன்று")
            : days === 1 ? (lang === "en" ? "Tomorrow" : "நாளை")
            : (lang === "en" ? `in ${days} days` : `${days} நாட்களில்`);
          rows.push(`<li><button type="button" class="pj-or-row${isUp(item) ? "" : " is-done"}" data-go="${item.date}">
            <span class="pj-or-name">🙏 ${hl(n, words)}</span>
            <span class="pj-or-detail">${esc(lang === "en" ? item.titleEn : item.titleTa)} • ${esc(formatEnglishDate(item.date))} • ${esc(lang === "en" ? item.dayEn : item.dayTa)} • ${esc(item.time)}</span>
            <span class="pj-or-left">${left}</span></button></li>`);
        });
      });
    }
    if (!rows.length || rows.length > 6) { box.hidden = true; box.innerHTML = ""; return; }
    box.innerHTML = `<p class="pj-or-head">${lang === "en" ? "Your poojai" : "உங்கள் பூஜை"}</p><ul>${rows.join("")}</ul>`;
    box.hidden = false;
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

  function owners(item, lang, tokens) {
    const raw = (lang === "ta" && item.urumaiyalargalTa && item.urumaiyalargalTa.trim()) || item.urumaiyalargal || "";
    if (!raw.trim()) {
      return `<span class="urumai-chip urumai-empty">${lang === "en" ? "Temple Common" : "கோவில் பொது"}</span>`;
    }
    if (item.isNote) return `<span class="urumai-chip urumai-note">${hl(raw.trim(), tokens)}</span>`;
    return raw.split(",").map((n) => n.trim()).filter(Boolean)
      .map((n) => `<span class="urumai-chip">🙏 ${hl(n, tokens)}</span>`).join("");
  }

  const PJ_MOON = () => {
    const id = ++pjUid;
    return `<svg viewBox="0 0 24 24" aria-hidden="true"><defs><radialGradient id="pjm${id}" cx="38%" cy="36%" r="70%"><stop offset="0" stop-color="#fffdf2"/><stop offset=".65" stop-color="#ffe9a8"/><stop offset="1" stop-color="#e2b559"/></radialGradient></defs><circle cx="12" cy="12" r="8.4" fill="url(#pjm${id})"/><circle cx="9.2" cy="10" r="1.5" fill="#c99a3d" opacity=".3"/><circle cx="14.6" cy="14.2" r="2" fill="#c99a3d" opacity=".26"/><circle cx="14.2" cy="8.6" r="1" fill="#c99a3d" opacity=".3"/></svg>`;
  };
  const PJ_STAR = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.2 6.3 6.3 2.2-6.3 2.2L12 19.5l-2.2-6.3-6.3-2.2 6.3-2.2z" fill="#ffe08a" stroke="#c99a3d" stroke-width="1" stroke-linejoin="round"/><path d="M19 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z" fill="#ffe08a" opacity=".8"/></svg>`;
  const PJ_WA = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 8.4c.3 3 2.6 5.5 5.9 6.4l1.3-1.6-2-1-1 .8a5 5 0 0 1-2.2-2.2l.8-1-1-2z" fill="currentColor"/></svg>`;

  function buildPoojaiCardHTML(item, lang, opts = {}) {
    const { isUpcoming = true, featured = false, link = false, spec = false, tokens = [], domId = "", reveal = false, delay = 0 } = opts;
    const L = getPoojaiLabels(lang);
    const title = lang === "en" ? item.titleEn : item.titleTa;
    const day = lang === "en" ? item.dayEn : item.dayTa;
    const engDate = formatEnglishDate(item.date);
    const ribbonText = !isUpcoming ? L.done : featured ? L.next : L.upcoming;
    const ribbonIcon = isUpcoming ? PJ_SVG.diyaSmall() : PJ_SVG.check();
    const cls = ["poojai-card", "pj-card", isUpcoming ? "" : "pj-done", featured ? "pj-featured" : "", spec ? "pj-spec" : "",
                 link ? "is-link" : "", reveal ? "pj-reveal" : ""].filter(Boolean).join(" ");
    const tag = link ? "a" : "article";
    const attrs = (link ? ' href="Poojai.html"' : "") + (domId ? ` id="${domId}"` : "") + (reveal ? ` style="--d:${delay}ms"` : "");

    // extras only on the Poojai page (home page cards stay exactly as they were)
    const rich = opts.rich !== undefined ? opts.rich : !link;
    const badge = rich
      ? isPournami(item)
        ? `<span class="pj-badge pj-badge-moon">${PJ_MOON()}${lang === "en" ? "Full Moon Poojai" : "பௌர்ணமி பூஜை"}</span>`
        : `<span class="pj-badge pj-badge-special">${PJ_STAR}${lang === "en" ? "Special Poojai" : "சிறப்பு பூஜை"}</span>`
      : "";

    let countdown = "";
    if (spec && isUpcoming && !item.isNote) {
      const ts = poojaiStart(item);
      const p = countdownParts(ts - Date.now());
      const lbl = lang === "en" ? ["Days", "Hours", "Min", "Sec"] : ["நாள்", "மணி", "நிமி", "வினாடி"];
      countdown = `<div class="pj-countdown" data-ts="${ts}" role="timer" aria-label="${lang === "en" ? "Time left for the poojai" : "பூஜைக்கு மீதமுள்ள நேரம்"}">`
        + ["d", "h", "m", "s"].map((k, i) => `<div class="pj-cd-box"><b data-u="${k}">${p[k]}</b><small>${lbl[i]}</small></div>`).join("") + "</div>";
    }

    const canAct = rich && isUpcoming && !item.isNote;
    const actions = canAct
      ? `<div class="pj-actions">
          <a class="pj-act pj-act-wa" data-pj-wa="${poojaisData.indexOf(item)}" href="${esc(shareURL(item))}" target="_blank" rel="noopener noreferrer" aria-label="${lang === "en" ? "Share on WhatsApp" : "WhatsApp-ல் பகிர்"}">${PJ_WA}<span>${lang === "en" ? "Share on WhatsApp" : "WhatsApp-ல் பகிர்"}</span></a>
        </div>`
      : "";

    const sparks = spec ? '<i class="pj-spark" style="--x:-7px;--dl:0s"></i><i class="pj-spark" style="--x:3px;--dl:.9s"></i><i class="pj-spark" style="--x:11px;--dl:1.6s"></i>' : "";
    const fx = spec ? '<span class="pj-glow" aria-hidden="true"></span><span class="pj-shine" aria-hidden="true"><i></i></span>' : "";

    return `
    <${tag} class="${cls}"${attrs}>
      ${fx}
      <span class="pj-ribbon">${ribbonIcon}${ribbonText}</span>
      <span class="pj-date-pill">${PJ_SVG.cal("#4a1810")}${engDate}</span>

      <div class="pj-title-row">
        <h4 class="pj-title">${hl(title, tokens)}</h4>
        <span class="pj-diya">${PJ_SVG.diya()}${sparks}</span>
      </div>
      ${badge}
      ${countdown}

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
        <div class="urumai-chips-wrap">${owners(item, lang, tokens)}</div>
      </div>
      ${actions}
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
      // the very next poojai is the big featured card (see featuredBox below); the grid shows the two after it
      const list = featuredBox ? upcoming.slice(1, 3) : upcoming.slice(0, 3);
      homeBox.classList.toggle("is-pair", !!featuredBox);
      homeBox.hidden = !!featuredBox && !list.length;
      homeBox.innerHTML = list.length
        ? list.map((item) => buildPoojaiCardHTML(item, lang, { isUpcoming: true, featured: false, rich: true })).join("")
        : featuredBox && upcoming.length
          ? ""
          : `<p class="empty-poojai-msg">${lang === "en" ? "No upcoming poojais scheduled right now." : "தற்போது வரவிருக்கும் பூஜைகள் எதுவும் இல்லை."}</p>`;
    }

    if (featuredBox) {
      const next = upcoming[0] || sorted[sorted.length - 1]; // after the last date, show the most recent one
      if (next) featuredBox.innerHTML = buildPoojaiCardHTML(next, lang, { isUpcoming: isUp(next), featured: true, spec: true });
      startCountdown();
    }

    if (gridBox) {
      const tokens = searchTokens(searchQuery);
      const q = tokens.length > 0;
      const statusPass = (item) => (activeFilter === "upcoming" ? isUp(item) : activeFilter === "completed" ? !isUp(item) : true);
      const bySearch = sorted.filter((item) => matchesSearch(item, tokens));
      const filtered = bySearch.filter(statusPass);

      // counts on the status buttons follow the search
      const counts = { all: bySearch.length, upcoming: bySearch.filter(isUp).length, completed: bySearch.filter((i) => !isUp(i)).length };
      $$(".filter-btn[data-filter]").forEach((b) => {
        const c = $(".filter-count", b);
        if (c) c.textContent = counts[b.getAttribute("data-filter")] ?? "";
      });
      renderOwnerResult(sorted, tokens, lang, isUp);

      const hint = $("#poojaiHint");
      if (hint) hint.hidden = q;

      const info = $("#poojaiResultCount");
      if (info) {
        const n = filtered.length;
        info.textContent = q
          ? lang === "en" ? `${n} poojai${n === 1 ? "" : "s"} found` : `${n} பூஜை விபரங்கள் கண்டறியப்பட்டன`
          : "";
      }

      const reveal = firstGridRender && filtered.length > 0;
      const optsFor = (item, i) => ({ isUpcoming: isUp(item), tokens, domId: "pj-" + item.date, reveal, delay: (i % 3) * 90 });

      gridBox.innerHTML = !filtered.length
        ? `<p class="empty-poojai-msg">${
            q
              ? lang === "en"
                ? `No poojais found for “${esc(searchQuery.trim())}”. Try another name.`
                : `“${esc(searchQuery.trim())}” க்கான பூஜைகள் எதுவும் இல்லை. வேறு பெயரில் தேடுங்கள்.`
              : lang === "en" ? "No poojais found for this filter." : "இந்த தேர்வில் பூஜைகள் எதுவும் இல்லை."
          }</p>`
        : filtered.map((item, i) => buildPoojaiCardHTML(item, lang, optsFor(item, i))).join("");

      if (reveal) { firstGridRender = false; observeReveals(gridBox); }

      const panel = $("#pjCalPanel");
      if (panel && panel.getAttribute("data-open") === "true") renderCalendar();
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

  /* particles + featured-card animations pause while they are off screen */
  function initPoojaiFx() {
    if (!("IntersectionObserver" in window)) return;
    const watch = (target, host) => {
      if (!target || !host) return;
      new IntersectionObserver(([en]) => host.classList.toggle("is-paused", !en.isIntersecting)).observe(target);
    };
    const fx = $(".pj-hero-fx");
    if (fx) watch(fx.parentElement, fx);
    const feat = $("#featuredUpcomingPoojai");
    if (feat) watch(feat, feat);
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
    modal.classList.remove("open", "has-nav");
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
  /* =====================================================================
     HOME PAGE EXTRAS: next-poojai chip, today's-poojai strip, scroll reveal,
     photo lightbox (previous / next / swipe)
     ===================================================================== */
  function renderWelcomeNext() {
    const chip = $("#welcomeNextPoojai");
    if (!chip || typeof poojaisData === "undefined") return;
    const today = todayStart();
    // a poojai that finished tonight is skipped, so the chip moves on to the next one
    const next = [...poojaisData].filter((p) => !p.isNote && parseLocalDate(p.date) >= today && poojaiStart(p) + 4 * 3600000 > Date.now())
      .sort((a, b) => parseLocalDate(a.date) - parseLocalDate(b.date))[0];
    if (!next) { chip.hidden = true; return; }
    const days = Math.round((parseLocalDate(next.date) - today) / 86400000);
    const ta = currentLang === "ta";
    const when = ta
      ? (days === 0 ? "இன்று" : days === 1 ? "நாளை" : `இன்னும் ${days} நாள்`)
      : (days === 0 ? "Today" : days === 1 ? "Tomorrow" : `in ${days} days`);
    const name = ta ? `${poojaiNameTa(next)} பூஜை` : next.titleEn;
    chip.innerHTML = `<i class="wl-dot" aria-hidden="true"></i><span><b>${ta ? "அடுத்த பூஜை" : "Next poojai"}:</b> ${esc(name)} · ${formatEnglishDate(next.date)} · <em>${when}</em></span>`;
    chip.hidden = false;
  }

  function renderTodayStrip() {
    if (!$(".welcome-section") || typeof poojaisData === "undefined") return;
    let strip = $("#todayPoojaiStrip");
    const now = Date.now();
    const item = poojaisData.find((p) => !p.isNote && p.date === isoOf(new Date()));
    if (!item) { if (strip) strip.remove(); return; }
    const ta = currentLang === "ta";
    const diff = poojaiStart(item) - now;
    const name = ta ? `${poojaiNameTa(item)} பூஜை` : item.titleEn;
    let msg;
    if (diff > 0) msg = ta ? `இன்று ${name} — ${waTimeTa(item.time)} மணிக்கு` : `Today: ${name} at ${item.time}`;
    else if (diff > -4 * 3600000) msg = ta ? `இப்போது ${name} நடைபெறுகிறது` : `${name} is being held now`;
    else msg = ta ? `இன்றைய ${name} நிறைவடைந்தது. நன்றி!` : `Today's ${name} is complete. Thank you!`;
    if (!strip) {
      strip = document.createElement("a");
      strip.id = "todayPoojaiStrip";
      strip.className = "today-strip";
      strip.href = "Poojai.html";
      const main = $("#main") || $("main");
      if (!main) return;
      main.insertBefore(strip, main.firstChild);
    }
    strip.innerHTML = `<span class="ts-in"><i class="ts-dot" aria-hidden="true"></i><span class="ts-msg">🙏 ${esc(msg)}</span><span class="ts-go">${ta ? "விவரம்" : "Details"} →</span></span>`;
  }

  /* sections fade up once as they scroll into view (home page only) */
  function initHomeReveal() {
    if (!$(".welcome-section") || reduceMotion || !("IntersectionObserver" in window)) return;
    const els = $$("main > section:not(.welcome-section):not(.slides-section):not(.stats-section) > .container > *");
    if (!els.length) return;
    document.documentElement.classList.add("sx-on");
    const finish = (el) => {
      const clean = () => { el.classList.remove("sx-reveal", "in"); el.style.removeProperty("--sd"); };
      el.addEventListener("transitionend", (ev) => { if (ev.propertyName === "opacity") clean(); }, { once: true });
      setTimeout(clean, 1600);
      el.classList.add("in");
    };
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { finish(en.target); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.04 });
    els.forEach((el, k) => { el.classList.add("sx-reveal"); el.style.setProperty("--sd", (k % 3) * 80 + "ms"); io.observe(el); });
  }

  let hgList = [], hgIdx = 0;
  function hgShow(n) {
    if (!hgList.length) return;
    hgIdx = (n + hgList.length) % hgList.length;
    const it = hgList[hgIdx];
    const img = $("#galleryModalImg");
    if (img) { img.src = it.src; img.alt = it.alt; }
    const cap = $("#galleryModalCap");
    if (cap) cap.textContent = `${it.cap}  ·  ${hgIdx + 1} / ${hgList.length}`;
  }
  function openHomeGallery(anchor) {
    const items = $$(".gallery-grid .gallery-item");
    hgList = items.map((a) => {
      const im = $("img", a), sp = $(".gallery-overlay span", a);
      return { src: im ? (im.currentSrc || im.src) : "", alt: im ? im.alt : "", cap: sp ? sp.textContent.trim() : "" };
    });
    openGalleryPhoto("", "", anchor);
    const modal = $("#galleryModal");
    if (modal) modal.classList.add("has-nav");
    hgShow(Math.max(0, items.indexOf(anchor)));
  }
  function initHomeLightbox() {
    const modal = $("#galleryModal");
    if (!modal || !$(".gallery-grid .gallery-item")) return;
    let x0 = null;
    modal.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    modal.addEventListener("touchend", (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 50) hgShow(hgIdx + (dx < 0 ? 1 : -1));
    }, { passive: true });
  }

  function renderAll() {
    renderPoojais();
    renderAbout();
    renderWelcomeNext();
    renderTodayStrip();
    // gallery captions have no language text, nothing to redo there
  }

  document.addEventListener("click", (e) => {
    const t = e.target;
    if (!(t instanceof Element)) return;

    if (t.closest("#langToggle")) { toggleLanguage(); return; }

    // home page gallery: open the photo in a lightbox instead of leaving the page
    const gi = t.closest(".gallery-grid .gallery-item");
    if (gi && $("#galleryModal")) { e.preventDefault(); openHomeGallery(gi); return; }
    const gm = t.closest("[data-gm]");
    if (gm) { hgShow(hgIdx + (parseInt(gm.getAttribute("data-gm"), 10) || 1)); return; }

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

    if (t.closest("#pjCalToggle")) { toggleCalendar(); return; }

    const cn = t.closest("[data-cal]");
    if (cn) { navCalendar(parseInt(cn.getAttribute("data-cal"), 10) || 0); return; }

    const go = t.closest("[data-go]");
    if (go) { goToPoojai(go.getAttribute("data-go")); return; }

    // WhatsApp: rebuild the message at click time so "வருகின்ற / நாளை / இன்று" is always right
    const wa = t.closest("[data-pj-wa]");
    if (wa) {
      const item = typeof poojaisData !== "undefined" ? poojaisData[parseInt(wa.getAttribute("data-pj-wa"), 10)] : null;
      if (item) wa.href = shareURL(item);
      return; // let the link open normally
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
    if (t instanceof Element && t.id === "poojaiSearch") {
      const v = t.value;
      const clear = $("#poojaiSearchClear");
      if (clear) clear.hidden = !v;
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => setPoojaiSearch(v), 90); // wait a beat so typing stays smooth
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      const box = $("#poojaiSearch");
      if (box && document.activeElement === box && box.value) { setPoojaiSearch(""); return; }
      closeGalleryPhoto(); closeBusChart();
    }
    const gmOpen = $("#galleryModal.open.has-nav");
    if (gmOpen && (e.key === "ArrowRight" || e.key === "ArrowLeft")) hgShow(hgIdx + (e.key === "ArrowRight" ? 1 : -1));
  });

  function boot() {
    applyLanguage(currentLang);
    initSlider();
    initStats();
    initBusImages();
    renderAll();
    renderGallery();
    initPoojaiFx();
    initHomeReveal();
    initHomeLightbox();
    document.addEventListener("visibilitychange", () => { if (!document.hidden) startCountdown(); });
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

/* =====================================================================
   WELCOME DOORS  (temple-door welcome screen)
   - Shows on the first page a visitor opens (any page).
   - Shows ONLY the visitor's current language (Tamil or English).
   - Touch / click / key / scroll anywhere -> the doors open and it closes.
   - Fully self-contained: its own CSS is injected from here, every
     selector starts with  #rkaw-root  and every class with  rkaw-
     so nothing in Style.css can mix with it.
   ===================================================================== */
(function () {
  "use strict";

  /* true = once per visit (first page only) | false = every page load */
  var ONCE_PER_VISIT = true;

  if (ONCE_PER_VISIT) {
    try {
      if (sessionStorage.getItem("rkawShown") === "1") return;
      sessionStorage.setItem("rkawShown", "1");
    } catch (e) { /* storage blocked: just show it */ }
  }

  var lang = "ta";
  try { lang = localStorage.getItem("templeLang") === "en" ? "en" : "ta"; } catch (e) {}

  var TEXT = {
    ta: {
      kicker: "வரவேற்பு",
      title: "ஸ்ரீ ரேணுகா அக்கம்மாள் திருக்கோவில்",
      msg: "சார்பாக தங்களை அன்புடன் வரவேற்கிறோம்",
      hint: "எங்கு வேண்டுமானாலும் தொடவும்",
      label: "வரவேற்பு"
    },
    en: {
      kicker: "On behalf of",
      title: "Sri Renuga Akkammal Thirukovil",
      msg: "we warmly welcome you",
      hint: "Tap anywhere to enter",
      label: "Welcome"
    }
  }[lang];

  var css = [
    '#rkaw-root{all:initial;position:fixed;top:0;right:0;bottom:0;left:0;z-index:2147483000;display:block;overflow:hidden;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent;color:#fff4dc;font-family:"Noto Sans Tamil","Poppins",sans-serif;}',
    '#rkaw-root *,#rkaw-root *::before,#rkaw-root *::after{box-sizing:border-box;margin:0;padding:0;border:0;background:none;font:inherit;color:inherit;line-height:1.3;letter-spacing:normal;text-transform:none;text-shadow:none;box-shadow:none;animation:none;transition:none;float:none;filter:none;}',

    /* light that spills out of the gap when the doors open */
    '#rkaw-root .rkaw-glow{position:absolute;top:0;right:0;bottom:0;left:0;opacity:0;background:radial-gradient(ellipse at 50% 50%,rgba(255,226,150,1) 0%,rgba(255,176,70,.55) 28%,rgba(255,176,70,0) 62%);}',
    '#rkaw-root.rkaw-open .rkaw-glow{animation:rkawGlow 1.25s ease forwards;}',

    /* the two doors */
    '#rkaw-root .rkaw-door{position:absolute;top:0;bottom:0;width:50.4%;' +
      'background:radial-gradient(circle at center,rgba(255,233,168,.9) 0 1.4px,rgba(201,154,62,.7) 2px,rgba(201,154,62,0) 3.4px) 0 0/40px 40px,' +
      'repeating-linear-gradient(90deg,rgba(0,0,0,.22) 0 2px,rgba(0,0,0,0) 2px 88px),' +
      'linear-gradient(180deg,#6a1428 0%,#450b19 52%,#2b050e 100%);' +
      'box-shadow:0 0 70px rgba(0,0,0,.75);transition:transform 1.05s cubic-bezier(.72,0,.16,1) .14s;}',
    '#rkaw-root .rkaw-door--l{left:0;}',
    '#rkaw-root .rkaw-door--r{right:0;}',
    '#rkaw-root .rkaw-door::before{content:"";position:absolute;top:14px;right:14px;bottom:14px;left:14px;border:2px solid rgba(233,196,106,.75);box-shadow:inset 0 0 0 6px rgba(42,5,14,.9),inset 0 0 0 7px rgba(233,196,106,.35);}',
    '#rkaw-root .rkaw-door::after{content:"";position:absolute;top:34px;right:34px;bottom:34px;left:34px;border:1px dashed rgba(233,196,106,.35);}',
    '#rkaw-root.rkaw-open .rkaw-door--l{transform:translateX(-102%);}',
    '#rkaw-root.rkaw-open .rkaw-door--r{transform:translateX(102%);}',

    /* gold seam between the doors */
    '#rkaw-root .rkaw-seam{position:absolute;top:0;bottom:0;left:50%;width:4px;margin-left:-2px;background:linear-gradient(180deg,#b8862e,#ffe7a8 50%,#b8862e);box-shadow:0 0 18px 3px rgba(255,200,100,.7);}',
    '#rkaw-root.rkaw-open .rkaw-seam{opacity:0;transition:opacity .25s ease;}',

    /* content on the doors */
    '#rkaw-root .rkaw-stage{position:absolute;top:0;right:0;bottom:0;left:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:max(18px,env(safe-area-inset-top)) 22px max(18px,env(safe-area-inset-bottom));}',
    '#rkaw-root .rkaw-stage::before{content:"";position:absolute;top:50%;left:50%;width:min(112vw,640px);height:min(104vh,760px);transform:translate(-50%,-50%);background:radial-gradient(ellipse at center,rgba(28,3,9,.82) 0%,rgba(28,3,9,.6) 45%,rgba(28,3,9,0) 72%);}',
    '#rkaw-root .rkaw-stage > *{position:relative;animation:rkawUp .9s cubic-bezier(.2,.8,.2,1) both;}',
    '#rkaw-root .rkaw-stage > *:nth-child(1){animation-delay:.2s;}',
    '#rkaw-root .rkaw-stage > *:nth-child(2){animation-delay:.45s;}',
    '#rkaw-root .rkaw-stage > *:nth-child(3){animation-delay:.6s;}',
    '#rkaw-root .rkaw-stage > *:nth-child(4){animation-delay:.75s;}',
    '#rkaw-root .rkaw-stage > *:nth-child(5){animation-delay:.9s;}',
    '#rkaw-root .rkaw-stage > *:nth-child(6){animation-delay:1.2s;}',
    '#rkaw-root.rkaw-open .rkaw-stage{animation:rkawStageOut .5s ease forwards;}',

    /* logo medallion */
    '#rkaw-root .rkaw-medal{--d:clamp(128px,27vh,210px);width:var(--d);height:var(--d);margin-bottom:clamp(14px,3vh,26px);}',
    '#rkaw-root .rkaw-medal::before{content:"";position:absolute;top:-14%;right:-14%;bottom:-14%;left:-14%;border-radius:50%;background:radial-gradient(circle,rgba(255,205,110,.55) 0%,rgba(255,205,110,0) 66%);animation:rkawBreath 3.4s ease-in-out infinite;}',
    '#rkaw-root .rkaw-medal svg{position:absolute;top:0;left:0;width:100%;height:100%;overflow:visible;}',
    '#rkaw-root .rkaw-ring-a{animation:rkawSpin 36s linear infinite;}',
    '#rkaw-root .rkaw-ring-b{animation:rkawSpin 60s linear infinite reverse;}',
    '#rkaw-root .rkaw-medal img{position:absolute;top:14%;left:14%;width:72%;height:72%;object-fit:cover;object-position:50% 50%;border-radius:50%;border:2px solid #e9c46a;max-width:none;box-shadow:0 10px 26px rgba(0,0,0,.6);}',

    /* text */
    '#rkaw-root .rkaw-kicker{display:flex;align-items:center;gap:12px;font-size:11.5px;font-weight:600;letter-spacing:.3em;text-transform:uppercase;color:#e9c46a;margin-bottom:clamp(6px,1.4vh,10px);}',
    '#rkaw-root .rkaw--ta .rkaw-kicker{letter-spacing:.08em;font-size:14px;}',
    '#rkaw-root .rkaw-kicker::before,#rkaw-root .rkaw-kicker::after{content:"";width:30px;height:1px;background:linear-gradient(90deg,rgba(233,196,106,0),#e9c46a);}',
    '#rkaw-root .rkaw-kicker::after{transform:scaleX(-1);}',
    '#rkaw-root .rkaw-title{max-width:480px;font-weight:700;font-size:clamp(23px,6.6vw,35px);line-height:1.32;background:linear-gradient(180deg,#fff3c4 0%,#f1cf7a 48%,#c99a3e 100%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;color:#e9c46a;}',
    '#rkaw-root .rkaw--en .rkaw-title{font-family:"Cinzel","Poppins",serif;letter-spacing:.05em;font-size:clamp(21px,6vw,32px);}',
    '#rkaw-root .rkaw-rule{display:flex;align-items:center;gap:7px;margin:clamp(12px,2.4vh,18px) 0;}',
    '#rkaw-root .rkaw-rule i{width:6px;height:6px;transform:rotate(45deg);background:#e9c46a;}',
    '#rkaw-root .rkaw-rule i:nth-child(2){width:10px;height:10px;box-shadow:0 0 0 3px rgba(233,196,106,.25);}',
    '#rkaw-root .rkaw-msg{max-width:420px;font-size:clamp(16px,4.6vw,21px);font-weight:500;line-height:1.6;color:#fff4dc;}',
    '#rkaw-root .rkaw--en .rkaw-msg{font-style:italic;font-weight:400;}',

    /* tap hint */
    '#rkaw-root .rkaw-hint{display:flex;align-items:center;gap:12px;margin-top:clamp(18px,4vh,34px);font-size:12px;font-weight:600;color:#e9c46a;letter-spacing:.14em;text-transform:uppercase;}',
    '#rkaw-root .rkaw--ta .rkaw-hint{letter-spacing:.03em;text-transform:none;font-size:13px;}',
    '#rkaw-root .rkaw-tap{position:relative;width:22px;height:22px;border:1.5px solid #e9c46a;border-radius:50%;animation:rkawBreath 2s ease-in-out infinite;}',
    '#rkaw-root .rkaw-tap::before{content:"";position:absolute;top:50%;left:50%;width:6px;height:6px;margin:-3px 0 0 -3px;border-radius:50%;background:#e9c46a;}',
    '#rkaw-root .rkaw-tap::after{content:"";position:absolute;top:-1.5px;left:-1.5px;right:-1.5px;bottom:-1.5px;border:1.5px solid #e9c46a;border-radius:50%;animation:rkawRipple 2s ease-out infinite;}',

    '@keyframes rkawUp{from{opacity:0;transform:translateY(16px);}to{opacity:1;transform:none;}}',
    '@keyframes rkawSpin{to{transform:rotate(360deg);}}',
    '@keyframes rkawBreath{0%,100%{opacity:.6;transform:scale(.97);}50%{opacity:1;transform:scale(1.04);}}',
    '@keyframes rkawRipple{0%{opacity:.8;transform:scale(1);}100%{opacity:0;transform:scale(2.3);}}',
    '@keyframes rkawStageOut{to{opacity:0;transform:scale(1.06);}}',
    '@keyframes rkawGlow{0%{opacity:0;}30%{opacity:1;}100%{opacity:0;}}',

    '@media (max-height:560px){#rkaw-root .rkaw-medal{--d:92px;margin-bottom:8px;}#rkaw-root .rkaw-hint{margin-top:10px;}}',
    '@media (prefers-reduced-motion:reduce){#rkaw-root .rkaw-door{transition-duration:.01s;}#rkaw-root *,#rkaw-root *::before,#rkaw-root *::after{animation-duration:.01s !important;animation-delay:0s !important;animation-iteration-count:1 !important;}}'
  ].join("\n");

  var styleEl = document.createElement("style");
  styleEl.id = "rkaw-style";
  styleEl.textContent = css;
  document.head.appendChild(styleEl);

  var html =
    '<div class="rkaw-glow"></div>' +
    '<div class="rkaw-door rkaw-door--l"></div>' +
    '<div class="rkaw-door rkaw-door--r"></div>' +
    '<div class="rkaw-seam"></div>' +
    '<div class="rkaw-stage rkaw--' + lang + '">' +
      '<div class="rkaw-medal">' +
        '<svg class="rkaw-ring-a" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="98" fill="none" stroke="#e9c46a" stroke-width="1.6" stroke-dasharray="2 7" stroke-linecap="round"/></svg>' +
        '<svg class="rkaw-ring-b" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="92" fill="none" stroke="#c99a3e" stroke-width="3"/><circle cx="100" cy="100" r="87" fill="none" stroke="#ffe7a8" stroke-width=".8" stroke-opacity=".7"/></svg>' +
        '<img src="images/Sri%20Renuga%20Akkammal%20Logo.png" alt="Sri Renuga Akkammal" decoding="async">' +
      '</div>' +
      '<div class="rkaw-kicker">' + TEXT.kicker + '</div>' +
      '<div class="rkaw-title" role="heading" aria-level="1">' + TEXT.title + '</div>' +
      '<div class="rkaw-rule" aria-hidden="true"><i></i><i></i><i></i></div>' +
      '<div class="rkaw-msg">' + TEXT.msg + '</div>' +
      '<div class="rkaw-hint"><span class="rkaw-tap" aria-hidden="true"></span><span>' + TEXT.hint + '</span></div>' +
    '</div>';

  var root = document.createElement("div");
  root.id = "rkaw-root";
  root.setAttribute("role", "dialog");
  root.setAttribute("aria-modal", "true");
  root.setAttribute("aria-label", TEXT.label);
  root.innerHTML = html;
  document.body.appendChild(root);

  /* medallion needs positioning context */
  var medal = root.querySelector(".rkaw-medal");
  if (medal) medal.style.position = "relative";

  var done = false, armed = false;
  var evs = ["pointerdown", "mousedown", "touchstart", "touchmove", "wheel", "keydown", "click"];

  document.documentElement.style.overflow = "hidden";
  setTimeout(function () { armed = true; }, 250);

  function close(e) {
    if (!armed || done) return;
    done = true;
    if (e && e.type !== "keydown" && e.cancelable) e.preventDefault();
    evs.forEach(function (n) { document.removeEventListener(n, close, true); });
    root.classList.add("rkaw-open");
    document.documentElement.style.overflow = "";
    setTimeout(function () {
      if (root.parentNode) root.parentNode.removeChild(root);
      if (styleEl.parentNode) styleEl.parentNode.removeChild(styleEl);
    }, 1450);
  }

  evs.forEach(function (n) {
    document.addEventListener(n, close, { capture: true, passive: false });
  });
})();
