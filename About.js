/* =====================================================================
   About.js - Aboutus.html only.
   Load order:  Data.js -> Script.js -> About.js -> Header-Footer.js
   Content comes from Data.js (templeHistoryData, templeFamiliesList,
   otherVillageFamiliesList). Language follows the site toggle (Script.js
   changes <html lang>, we re-render when it changes).
   ===================================================================== */
(function () {
  "use strict";

  /* WhatsApp number for "send us your family name", with country code and no +
     (example: "919876543210"). Left empty, WhatsApp opens and the visitor picks the contact. */
  const WA_NUMBER = "";
  const FIRST_PAGE = 12; // families shown before "see more" (Oor Naicker card included)

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasIO = "IntersectionObserver" in window;

  let lang = (function () {
    try { return localStorage.getItem("templeLang") === "en" ? "en" : "ta"; } catch (e) { return "ta"; }
  })();
  const T = (en, ta) => (lang === "en" ? en : ta);

  /* ---------- reveal on scroll ---------- */
  const revealIO = hasIO && !reduce
    ? new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("in");
          revealIO.unobserve(e.target);
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" })
    : null;

  function observeReveals(root) {
    $$(".ab-rev:not(.in)", root || document).forEach((el) => {
      if (revealIO) revealIO.observe(el);
      else el.classList.add("in");
    });
  }

  /* =====================================================================
     TIMELINE
     ===================================================================== */
  const ICONS = ["🕉️", "🤝", "💬", "🏗️", "🔔", "🪔", "📅", "🌐", "🙏"];
  const DIYA = '<svg viewBox="0 0 32 32" aria-hidden="true"><path class="ab-flame" d="M16 4c3.4 4.4 4.4 8 0 12.4-4.4-4.400-3.400-8 0-12.400z" fill="#ffd98a"/><path d="M5 19h22c0 5.400-4.800 8.600-11 8.600S5 24.400 5 19z" fill="#e8c26b"/></svg>';

  let tlFresh = true; // first paint uses the scroll reveal; re-paints (language) show instantly

  function renderTimeline() {
    const box = $("#abTLSteps");
    if (!box || typeof templeHistoryData === "undefined") return;
    box.innerHTML = templeHistoryData.map((s, i) => {
      const title = lang === "en" ? s.titleEn : s.titleTa;
      const paras = (lang === "en" ? s.paragraphsEn : s.paragraphsTa) || [];
      const ym = title.match(/20\d\d/);
      const clean = title.replace(/\s*[–-]\s*20\d\d\s*$/, "");
      const rest = paras.slice(1);
      const more = rest.length
        ? `<div class="ab-more" id="abMore${i}"><div>${rest.map((p) => `<p>${esc(p)}</p>`).join("")}</div></div>
           <button class="ab-more-btn" type="button" aria-expanded="false" aria-controls="abMore${i}" data-more="${i}">${T("Read more ▾", "மேலும் படிக்க ▾")}</button>`
        : "";
      return `
      <article class="ab-step ab-rev${tlFresh ? "" : " in"}">
        <span class="ab-node" aria-hidden="true">${DIYA}</span>
        <div class="ab-card">
          <div class="ab-card-top">
            <span class="ab-ico" aria-hidden="true">${ICONS[i] || "🪔"}</span>
            ${ym ? `<span class="ab-year">${ym[0]}</span>` : ""}
            <span class="ab-stepno" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span>
          </div>
          <h3>${esc(clean)}</h3>
          <p>${esc(paras[0] || "")}</p>
          ${more}
        </div>
      </article>`;
    }).join("");
    if (tlFresh) observeReveals(box);
    tlFresh = false;
    updateTimeline();
  }

  function updateTimeline() {
    const tl = $("#abTL");
    if (!tl) return;
    const nodes = $$(".ab-node", tl);
    if (reduce) {
      tl.style.setProperty("--p", "1");
      nodes.forEach((n) => n.classList.add("lit"));
      return;
    }
    const mark = window.innerHeight * 0.62;
    const r = tl.getBoundingClientRect();
    const p = Math.max(0, Math.min(1, (mark - r.top) / r.height));
    tl.style.setProperty("--p", p.toFixed(4));
    nodes.forEach((n) => {
      const nr = n.getBoundingClientRect();
      n.classList.toggle("lit", nr.top + nr.height / 2 < mark);
    });
  }

  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { ticking = false; updateTimeline(); });
  }

  /* =====================================================================
     FAMILIES
     ===================================================================== */
  const seg = typeof Intl !== "undefined" && Intl.Segmenter ? new Intl.Segmenter(undefined, { granularity: "grapheme" }) : null;
  function firstChar(s) {
    s = s.trim();
    if (seg) for (const x of seg.segment(s)) return x.segment;
    return Array.from(s)[0] || "";
  }
  const normQ = (s) => String(s).toLowerCase().replace(/[.\s()]/g, "");

  function prep(list) {
    return (list || []).map((f, i) => ({
      i, en: f.en, ta: f.ta,
      head: /oor naicker/i.test(f.en),
      key: normQ(f.en + f.ta),
    }));
  }
  const temple = typeof templeFamiliesList === "undefined" ? [] : prep(templeFamiliesList);
  const village = typeof otherVillageFamiliesList === "undefined" ? [] : prep(otherVillageFamiliesList);

  function view(it) {
    let name = it[lang].replace(/\s*(Family|குடும்பம்)\s*$/i, "").trim();
    let role = "";
    const m = name.match(/\s*\(([^)]+)\)\s*/);
    if (m) { role = m[1]; name = name.replace(m[0], " ").trim(); }
    return { name, role, initial: firstChar(name).toUpperCase() };
  }

  function hl(text, qn) {
    if (!qn) return esc(text);
    const map = [];
    let norm = "";
    for (let i = 0; i < text.length; i++) {
      if (/[.\s()]/.test(text[i])) continue;
      norm += text[i].toLowerCase();
      map.push(i);
    }
    const at = norm.indexOf(qn);
    if (at < 0) return esc(text);
    const s = map[at], e = map[at + qn.length - 1] + 1;
    return esc(text.slice(0, s)) + "<mark>" + esc(text.slice(s, e)) + "</mark>" + esc(text.slice(e));
  }

  const CROWN = '<svg class="fam-crown" viewBox="0 0 64 48" aria-hidden="true"><defs><linearGradient id="abCr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe7a8"/><stop offset="1" stop-color="#c9993f"/></linearGradient></defs><path fill="url(#abCr)" d="M6 38 2 12l14 12L32 4l16 20L62 12 58 38z"/><rect x="6" y="40" width="52" height="6" rx="3" fill="url(#abCr)"/><circle cx="2" cy="12" r="3" fill="#ffe7a8"/><circle cx="32" cy="4" r="3.500" fill="#ffe7a8"/><circle cx="62" cy="12" r="3" fill="#ffe7a8"/></svg>';

  function cardHTML(it, qn, cls, delay) {
    const v = view(it);
    const style = delay ? ` style="--d:${delay}ms"` : "";
    const sub = T("Family", "குடும்பம்");
    if (it.head) {
      return `<div class="fam fam-head ${cls}"${style}>${CROWN}
        <span class="fam-av" aria-hidden="true"><span>${esc(v.initial)}</span></span>
        ${v.role ? `<span class="fam-role">${esc(v.role)}</span>` : ""}
        <span class="fam-name">${hl(v.name, qn)}</span><span class="fam-sub">${sub}</span></div>`;
    }
    return `<div class="fam ${cls}"${style}>
      <span class="fam-av" aria-hidden="true"><span>${esc(v.initial)}</span></span>
      <span class="fam-txt"><span class="fam-name">${hl(v.name, qn)}</span><span class="fam-sub">${sub}</span></span></div>`;
  }

  const st = { q: "", qn: "", letter: "", shown: FIRST_PAGE, countDone: false };

  function waLink(text) {
    const p = [];
    if (WA_NUMBER) p.push("phone=" + WA_NUMBER);
    p.push("text=" + encodeURIComponent(text));
    return "https://api.whatsapp.com/send?" + p.join("&");
  }
  function waText() {
    return "வணக்கம். ஸ்ரீ ரேணுகா அக்கம்மாள் திருக்கோவில் இணையதளத்தில் எங்கள் குடும்பப் பெயர் இல்லை.\n\nகுடும்பப் பெயர்: " + st.q.trim() + "\nஊர்: \nதொடர்பு எண்: ";
  }

  function renderLetters() {
    const box = $("#abLetters");
    if (!box) return;
    const counts = new Map();
    temple.forEach((it) => { const c = view(it).initial; counts.set(c, (counts.get(c) || 0) + 1); });
    const letters = Array.from(counts.keys()).sort((a, b) => a.localeCompare(b, lang === "ta" ? "ta" : "en"));
    if (st.letter && !counts.has(st.letter)) st.letter = "";
    const all = `<button type="button" class="ab-chip-f${st.letter ? "" : " on"}" data-letter="" aria-pressed="${!st.letter}">${T("All", "அனைத்தும்")}</button>`;
    box.innerHTML = all + letters.map((c) =>
      `<button type="button" class="ab-chip-f${st.letter === c ? " on" : ""}" data-letter="${esc(c)}" aria-pressed="${st.letter === c}">${esc(c)}<small>${counts.get(c)}</small></button>`
    ).join("");
  }

  /* mode: "io" first paint (scroll reveal) | "fade" filter change | "keep" language switch */
  function renderFamilies(mode) {
    const grid = $("#abGrid"), feat = $("#abFeatured");
    if (!grid || !feat) return;
    const filtered = !!(st.qn || st.letter);
    const list = temple.filter((it) =>
      (!st.letter || view(it).initial === st.letter) && (!st.qn || it.key.indexOf(st.qn) > -1));
    const head = list.find((it) => it.head);
    const rest = list.filter((it) => !it.head);
    const limit = filtered ? rest.length : Math.max(0, st.shown - (head ? 1 : 0));
    const visible = rest.slice(0, limit);
    const cls = mode === "io" ? "ab-rev" : mode === "fade" ? "ab-fade" : "";

    feat.innerHTML = head ? cardHTML(head, st.qn, cls, 0) : "";
    grid.innerHTML = visible.map((it, i) => cardHTML(it, st.qn, cls, mode === "io" ? (i % 4) * 70 : 0)).join("");
    if (mode === "io") { observeReveals(feat); observeReveals(grid); }

    const more = $("#abMoreBox"), moreBtn = $("#abLoadMore");
    const remaining = filtered ? 0 : list.length - (visible.length + (head ? 1 : 0));
    more.hidden = remaining <= 0;
    moreBtn.textContent = T(`See more (${remaining})`, `இன்னும் பார் (${remaining})`);

    const empty = $("#abEmpty");
    empty.hidden = list.length > 0;
    if (!list.length) {
      empty.innerHTML = `<p>${T("No matching family found.", "பொருத்தமான குடும்பம் இல்லை.")}</p>
        <a class="ab-btn-wa" href="${waLink(waText())}" target="_blank" rel="noopener noreferrer">${T("Send your family name on WhatsApp", "குடும்பப் பெயரை வாட்ஸ்அப்பில் அனுப்புங்கள்")}</a>`;
    }

    const status = $("#abStatus");
    status.textContent = filtered && list.length
      ? T(`${list.length} of ${temple.length} families`, `${temple.length} குடும்பங்களில் ${list.length} பொருத்தம்`)
      : "";

    // search also checks the village list (that section is not filtered, only highlighted)
    const note = $("#abOtherNote");
    const vMatches = st.qn ? village.filter((it) => it.key.indexOf(st.qn) > -1).length : 0;
    if (vMatches) {
      note.hidden = false;
      note.innerHTML = `${T(`${vMatches} match(es) also in other village families`, `பிற ஊர் குடும்பங்களிலும் ${vMatches} பொருத்தம் உள்ளது`)} – <a href="#otherFamilies">${T("view ↓", "பார் ↓")}</a>`;
    } else note.hidden = true;

    const wa = $("#abWaBtn");
    if (wa) wa.href = waLink(waText());
    $("#abClear").hidden = !st.q;
    renderVillage(mode === "io" ? "io" : "keep");
  }

  function renderVillage(mode) {
    const grid = $("#abOtherGrid");
    if (!grid) return;
    const io = mode === "io" && !grid.children.length;
    grid.innerHTML = village.map((it, i) => cardHTML(it, st.qn, io ? "ab-rev" : "", io ? (i % 4) * 70 : 0)).join("");
    if (io) observeReveals(grid);
  }

  function renderCounts() {
    const lbl = T("families", "குடும்பம்");
    const a = $("#abCountLbl"), b = $("#abOtherLbl");
    if (a) a.textContent = lbl;
    if (b) b.textContent = lbl;
    if (st.countDone) {
      $("#abCountNum").textContent = temple.length;
      $("#abOtherNum").textContent = village.length;
    }
  }

  function countUp(el, to) {
    if (reduce) { el.textContent = to; return; }
    const t0 = performance.now(), dur = 1100;
    (function step(now) {
      const p = Math.min(1, (now - t0) / dur);
      el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  }
  function initCounts() {
    const targets = [["#abCountNum", temple.length], ["#abOtherNum", village.length]];
    targets.forEach(([sel, n]) => {
      const el = $(sel);
      if (!el) return;
      if (!hasIO) { el.textContent = n; return; }
      const io = new IntersectionObserver((es) => {
        if (!es[0].isIntersecting) return;
        io.disconnect();
        st.countDone = true;
        countUp(el, n);
      }, { threshold: 0.6 });
      io.observe(el);
    });
  }

  /* =====================================================================
     DAY / NIGHT SLIDER
     ===================================================================== */
  function initSlider() {
    const box = $("#abSlider");
    if (!box) return;
    const handle = $(".ab-handle", box);
    let pos = 50, dragging = false, tween = 0;

    function set(p) {
      pos = Math.max(0, Math.min(100, p));
      box.style.setProperty("--pos", pos + "%");
      handle.setAttribute("aria-valuenow", String(Math.round(pos)));
      handle.setAttribute("aria-valuetext", pos >= 50 ? T("Day view", "பகல் தோற்றம்") : T("Night view", "இரவு தோற்றம்"));
    }
    const fromEvent = (e) => {
      const r = box.getBoundingClientRect();
      set(((e.clientX - r.left) / r.width) * 100);
    };
    const stopTween = () => { if (tween) { cancelAnimationFrame(tween); tween = 0; } };

    box.addEventListener("pointerdown", (e) => {
      stopTween();
      dragging = true;
      box.classList.add("drag");
      try { box.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
      fromEvent(e);
    });
    box.addEventListener("pointermove", (e) => { if (dragging) fromEvent(e); });
    const end = () => { dragging = false; box.classList.remove("drag"); };
    box.addEventListener("pointerup", end);
    box.addEventListener("pointercancel", end);
    handle.addEventListener("keydown", (e) => {
      const k = e.key;
      if (k === "ArrowLeft" || k === "ArrowDown") set(pos - 5);
      else if (k === "ArrowRight" || k === "ArrowUp") set(pos + 5);
      else if (k === "Home") set(0);
      else if (k === "End") set(100);
      else return;
      stopTween();
      e.preventDefault();
    });

    // one gentle sweep the first time it is seen, so people know it moves
    if (hasIO && !reduce) {
      const io = new IntersectionObserver((es) => {
        if (!es[0].isIntersecting) return;
        io.disconnect();
        const stops = [50, 24, 76, 50], per = 520, t0 = performance.now();
        (function go(now) {
          if (dragging) return;
          const t = (now - t0) / per, i = Math.min(stops.length - 2, Math.floor(t));
          const f = Math.min(1, t - i), ease = f * f * (3 - 2 * f);
          set(stops[i] + (stops[i + 1] - stops[i]) * ease);
          tween = t < stops.length - 1 ? requestAnimationFrame(go) : 0;
        })(t0);
      }, { threshold: 0.55 });
      io.observe(box);
    }
    set(pos);
    box._refresh = () => set(pos);
  }

  /* =====================================================================
     HERO sparks pause when off screen
     ===================================================================== */
  function initHeroFx() {
    const fx = $(".ab-hero .pj-hero-fx");
    if (!fx || !hasIO) return;
    new IntersectionObserver((es) => fx.classList.toggle("is-paused", !es[0].isIntersecting)).observe(fx);
  }

  /* =====================================================================
     events
     ===================================================================== */
  document.addEventListener("click", (e) => {
    const t = e.target;
    if (!(t instanceof Element)) return;

    const moreBtn = t.closest(".ab-more-btn");
    if (moreBtn) {
      const panel = document.getElementById(moreBtn.getAttribute("aria-controls"));
      const open = !panel.classList.contains("open");
      panel.classList.toggle("open", open);
      moreBtn.setAttribute("aria-expanded", String(open));
      moreBtn.textContent = open ? T("Show less ▴", "குறைவாகக் காட்டு ▴") : T("Read more ▾", "மேலும் படிக்க ▾");
      setTimeout(updateTimeline, 420);
      return;
    }

    const chip = t.closest(".ab-chip-f");
    if (chip) {
      st.letter = chip.getAttribute("data-letter") || "";
      renderLetters();
      renderFamilies("fade");
      return;
    }

    if (t.closest("#abLoadMore")) {
      const grid = $("#abGrid");
      const before = grid.children.length;
      st.shown = temple.length;
      renderFamilies("keep");
      // only the newly added cards fade up one by one
      $$(".fam", grid).slice(before).forEach((el, i) => {
        el.style.setProperty("--d", i * 55 + "ms");
        el.classList.add("ab-pop");
      });
      return;
    }

    if (t.closest("#abClear")) {
      const input = $("#abSearch");
      input.value = "";
      setQuery("");
      input.focus();
    }
  });

  function setQuery(v) {
    st.q = v;
    st.qn = normQ(v);
    renderFamilies("fade");
  }

  function bindSearch() {
    const input = $("#abSearch");
    if (!input) return;
    input.addEventListener("input", () => setQuery(input.value));
    input.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && input.value) { input.value = ""; setQuery(""); }
    });
  }

  /* =====================================================================
     language + boot
     ===================================================================== */
  function renderAll(mode) {
    renderTimeline();
    renderLetters();
    renderFamilies(mode);
    renderCounts();
    const sl = $("#abSlider");
    if (sl && sl._refresh) sl._refresh();
  }

  new MutationObserver(() => {
    const now = document.documentElement.lang === "en" ? "en" : "ta";
    if (now === lang) return;
    lang = now;
    renderAll("keep");
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

  function boot() {
    if (revealIO) document.documentElement.classList.add("ab-js");
    renderAll("io");
    bindSearch();
    initSlider();
    initCounts();
    initHeroFx();
    observeReveals(document);
    updateTimeline();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
