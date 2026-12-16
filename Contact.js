/* =========================================================================
   Contact page: directions, copy/share location, how-to-reach tabs,
   next-bus widget, bus timetable (text tables), map overlay card.

   All bus times below were typed in from the chart images in /images.
   The charts have a few AM/PM typos; they are corrected here and marked
   "chart typo" so they are easy to double-check against the originals.
   ========================================================================= */
(function () {
  "use strict";

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const lang = () => (document.documentElement.lang === "en" ? "en" : "ta");
  const T = (en, ta) => (lang() === "en" ? en : ta);

  // Both links point at the exact Google listing used by the embedded map
  // (same feature id as the iframe on this page), not at a name search or raw coordinates.
  const FTID = "0x3baa1b003d9045a5:0x104d8de46a474160";
  const PLACE_PATH = "Sri+Renuga+Akkammal+Kovil+(Galiyar+Kuladeivam)";
  const DIR_URL = `https://www.google.com/maps/dir//${PLACE_PATH}/@10.644207,78.019478,17z/data=!4m8!4m7!1m0!1m5!1m1!1s${FTID}!2m2!1d78.019478!2d10.644207`;
  const PIN_URL = `https://www.google.com/maps/place/${PLACE_PATH}/data=!4m2!3m1!1s${FTID}`;

  /* ---------------- stops ---------------- */
  const STOP = {
    dindigul: { en: "Dindigul", ta: "திண்டுக்கல்" },
    vedasandur: { en: "Vedasandur", ta: "வேடசந்தூர்" },
    koombur: { en: "Koombur", ta: "கூம்பூர்" },
    esanatham: { en: "Esanatham", ta: "ஈசநத்தம்" },
    karur: { en: "Karur", ta: "கரூர்" },
    kondamanayakkanpatti: { en: "Kondamanayakkanpatti", ta: "கொண்டமநாயக்கன்பட்டி" },
    puliampatti: { en: "Puliampatti", ta: "புளியம்பட்டி" },
  };
  const stopName = (id) => STOP[id][lang()];
  const FROM_TA = { dindigul: "திண்டுக்கல்லிலிருந்து", karur: "கரூரிலிருந்து", vedasandur: "வேடசந்தூரிலிருந்து", puliampatti: "புளியம்பட்டியிலிருந்து" };
  const comingFrom = (id) => (lang() === "en" ? `Coming from ${STOP[id].en}` : `${FROM_TA[id]} வருகிறது`);

  /* ---------------- bus data (bus | time per stop, "-" = does not stop) ---------------- */
  const rows = (txt) =>
    txt.trim().split("\n").map((l) => {
      const [bus, ...t] = l.split("|").map((x) => x.trim());
      return { bus, t: t.map((x) => (x === "-" ? null : x)) };
    });

  const DIRS = [
    {
      id: "dgl-krr",
      from: "dindigul", to: "karur",
      stops: ["dindigul", "vedasandur", "esanatham", "karur"],
      koombur: { after: "vedasandur", base: "esanatham", delta: -10 },
      chart: "images/Dindigul to karur Bus Timings.jpeg",
      freq: true,
      trips: rows(`
TOWN BUS|-|-|4.00 AM|5.00 AM
TNSTC|4.15 AM|5.00 AM|5.45 AM|7.00 AM
BT|5.30 AM|6.15 AM|7.00 AM|8.10 AM
TNSTC|-|-|7.15 AM|8.30 AM
ARUNA|6.30 AM|7.15 AM|8.00 AM|9.15 AM
TNSTC|-|-|8.15 AM|9.40 AM
ARUN|7.30 AM|8.00 AM|8.50 AM|10.00 AM
TOWN BUS|-|-|9.15 AM|10.30 AM
MMM|8.00 AM|8.40 AM|9.30 AM|10.50 AM
ARUNA|9.15 AM|9.50 AM|10.30 AM|-
TNSTC|-|-|11.00 AM|12.15 PM
BT|-|10.45 AM|11.30 AM|12.40 PM
MND|10.45 AM|11.30 AM|12.10 PM|1.20 PM
TNSTC|11.30 AM|12.15 PM|1.00 PM|2.00 PM
ARUNA|12.30 PM|1.00 PM|1.45 PM|3.00 PM
TOWN BUS|-|-|2.05 PM|3.25 PM
ARUN|1.30 PM|2.05 PM|2.50 PM|4.00 PM
MMM|2.00 PM|2.35 PM|3.30 PM|4.50 PM
TNSTC|-|-|4.00 PM|5.20 PM
ARUNA|3.05 PM|3.45 PM|4.30 PM|5.45 PM
TOWN BUS|-|-|5.00 PM|6.30 PM
BT|4.00 PM|4.45 PM|5.30 PM|7.00 PM
TNSTC|4.30 PM|5.10 PM|5.50 PM|7.15 PM
MND|5.00 PM|5.40 PM|6.30 PM|7.45 PM
TNSTC|-|-|6.50 PM|8.10 PM
ARUNA|6.10 PM|6.50 PM|7.30 PM|8.50 PM
MMM|7.50 PM|8.30 PM|9.20 PM|10.30 PM`),
      // chart typos fixed: row 1 Karur "5.00 PM" -> AM, row 11 Karur "12.15 AM" -> PM
    },
    {
      id: "krr-dgl",
      from: "karur", to: "dindigul",
      stops: ["karur", "esanatham", "vedasandur", "dindigul"],
      koombur: { after: "esanatham", base: "esanatham", delta: 10, needs: "vedasandur" },
      chart: "images/Karur to Dindigul Bus Timings.jpeg",
      freq: true,
      trips: rows(`
ARUNA|3.45 AM|5.00 AM|5.40 AM|6.10 AM
MMM|4.45 AM|6.15 AM|7.00 AM|7.40 AM
TNSTC|5.30 AM|6.45 AM|-|-
ARUNA|-|7.30 AM|8.20 AM|8.50 AM
TNSTC|7.00 AM|8.15 AM|-|-
MND|7.50 AM|8.50 AM|9.30 AM|10.10 AM
BT|8.30 AM|9.30 AM|10.30 AM|-
TNSTC|8.45 AM|10.00 AM|10.45 AM|11.20 AM
ARUNA|9.30 AM|10.45 AM|11.30 AM|12.00 PM
ARUN|10.30 AM|11.45 AM|12.30 PM|1.00 PM
MMM|11.05 AM|12.15 PM|1.00 PM|1.30 PM
TOWN BUS|11.45 AM|1.15 PM|-|-
ARUNA|-|12.45 PM|1.30 PM|2.00 PM
BT|12.45 PM|1.50 PM|2.30 PM|3.10 PM
TNSTC|1.30 PM|2.45 PM|3.20 PM|4.00 PM
MND|2.00 PM|3.15 PM|3.50 PM|4.30 PM
TNSTC|2.30 PM|3.45 PM|-|-
ARUNA|3.05 PM|4.15 PM|5.00 PM|5.40 PM
TOWN BUS|3.40 PM|4.50 PM|-|-
ARUN|4.10 PM|5.15 PM|6.00 PM|6.40 PM
MMM|5.05 PM|6.05 PM|6.45 PM|7.20 PM
TNSTC|5.30 PM|6.40 PM|-|-
ARUNA|6.20 PM|7.30 PM|-|-
TNSTC|7.15 PM|8.30 PM|9.15 PM|10.00 PM
BT|7.45 PM|9.00 PM|9.30 PM|10.15 PM
TOWN BUS|8.15 PM|9.30 PM|-|-`),
      // chart typos fixed (AM -> PM): Esanatham rows 17 & 18, Vedasandur rows 24 & 25
    },
    {
      id: "ved-pul",
      from: "vedasandur", to: "puliampatti",
      stops: ["vedasandur", "koombur", "kondamanayakkanpatti", "puliampatti"],
      chart: "images/Kondamanayakkanpatti to Vedasandur bus timings .jpg",
      trips: rows(`
TNSTC TOWN|6.20 AM|6.50 AM|7.00 AM|7.30 AM
TNSTC TOWN|11.05 AM|11.40 AM|11.50 AM|12.15 PM
TNSTC TOWN|3.10 PM|3.40 PM|3.50 PM|4.15 PM
TNSTC TOWN|8.00 PM|8.30 PM|8.40 PM|-`),
      // chart typo fixed: Puliampatti "4.15 AM" -> PM
    },
    {
      id: "pul-ved",
      from: "puliampatti", to: "vedasandur",
      stops: ["puliampatti", "kondamanayakkanpatti", "koombur", "vedasandur"],
      chart: "images/Kondamanayakkanpatti to Vedasandur bus timings .jpg",
      trips: rows(`
TNSTC TOWN|7.30 AM|8.00 AM|8.15 AM|9.00 AM
TNSTC TOWN|12.15 PM|12.40 PM|12.50 PM|1.30 PM
TNSTC TOWN|4.15 PM|4.45 PM|4.55 PM|5.30 PM
TNSTC TOWN|-|8.50 PM|9.00 PM|9.30 PM`),
    },
  ];

  /* ---------------- time helpers ---------------- */
  const toMin = (s) => {
    const m = /^(\d{1,2})\.(\d{2})\s*(AM|PM)$/i.exec(s || "");
    if (!m) return null;
    return ((+m[1] % 12) + (m[3].toUpperCase() === "PM" ? 12 : 0)) * 60 + +m[2];
  };
  const fmt = (min) => {
    min = ((min % 1440) + 1440) % 1440;
    let h = Math.floor(min / 60);
    const m = min % 60;
    const ap = h >= 12 ? "PM" : "AM";
    h = h % 12 || 12;
    return `${h}.${String(m).padStart(2, "0")} ${ap}`;
  };
  const nowIST = () => {
    const p = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
    return (+p.find((x) => x.type === "hour").value % 24) * 60 + +p.find((x) => x.type === "minute").value;
  };

  /* add the Koombur column where the chart only shows Esanatham (the page's own +/- 10 minute rule) */
  DIRS.forEach((d) => {
    if (d.koombur) {
      const k = d.koombur;
      const at = d.stops.indexOf(k.after) + 1;
      const baseI = d.stops.indexOf(k.base);
      const needI = d.stops.indexOf(k.needs || "vedasandur");
      d.trips.forEach((tr) => {
        const b = toMin(tr.t[baseI]);
        tr.t.splice(at, 0, tr.t[needI] && b !== null ? fmt(b + k.delta) : null);
      });
      d.cols = d.stops.slice(0, at).concat("koombur", d.stops.slice(at));
      d.derived = true;
    } else {
      d.cols = d.stops.slice();
    }
    d.kIdx = d.cols.indexOf("koombur");
  });
  const DIR = (id) => DIRS.find((d) => d.id === id);

  /* the next buses passing Koombur, in one direction */
  function nextAtKoombur(d, now) {
    const list = d.trips
      .map((tr) => ({ bus: tr.bus, min: toMin(tr.t[d.kIdx]) }))
      .filter((x) => x.min !== null)
      .sort((a, b) => a.min - b.min);
    const ahead = list.filter((x) => x.min >= now);
    if (ahead.length) return { today: true, first: ahead[0], second: ahead[1] || null };
    return { today: false, first: list[0], second: list[1] || null };
  }
  function inText(diff) {
    if (diff <= 0) return T("now", "இப்போது");
    if (diff < 60) return T(`in ${diff} min`, `${diff} நிமிடத்தில்`);
    const h = Math.floor(diff / 60), m = diff % 60;
    return T(`in ${h} h${m ? " " + m + " min" : ""}`, `${h} மணி${m ? " " + m + " நிமிடத்தில்" : " நேரத்தில்"}`);
  }

  /* ---------------- state ---------------- */
  let activeTab = "bus";
  let activeDir = "dgl-krr";

  /* ---------------- 1. quick action buttons ---------------- */
  const addressOf = () => {
    const p = $(".contact-box-card p");
    return p ? p.getAttribute(lang() === "en" ? "data-en" : "data-ta") || p.textContent.trim() : "";
  };
  // the address card already starts with the temple name
  const shareText = () => [addressOf(), "", `${T("Location", "வரைபடம்")}: ${PIN_URL}`].join("\n");

  function renderActions() {
    const box = $("#cxActions");
    if (!box) return;
    box.innerHTML = `
      <a class="cx-btn cx-btn-gold" href="${DIR_URL}" target="_blank" rel="noopener noreferrer">${T("Get Directions", "வழி காட்டு")}</a>
      <button class="cx-btn" type="button" id="cxCopy">${T("Copy Address", "முகவரியை நகலெடு")}</button>
      <a class="cx-btn cx-btn-wa" id="cxShare" href="https://api.whatsapp.com/send?text=${encodeURIComponent(shareText())}" target="_blank" rel="noopener noreferrer">${T("Share Location on WhatsApp", "WhatsApp-ல் இடத்தைப் பகிர்")}</a>`;
  }

  function toast(msg) {
    let t = $("#cxToast");
    if (!t) {
      t = document.createElement("div");
      t.id = "cxToast";
      t.className = "cx-toast";
      t.setAttribute("role", "status");
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => t.classList.remove("show"), 2200);
  }

  async function copyAddress() {
    const text = addressOf();
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.cssText = "position:fixed;opacity:0;top:0;left:0";
      document.body.appendChild(ta);
      ta.select();
      try { ok = document.execCommand("copy"); } catch (_) { ok = false; }
      ta.remove();
    }
    toast(ok ? T("Address copied", "முகவரி நகலெடுக்கப்பட்டது") : T("Could not copy. Please copy it manually.", "நகலெடுக்க முடியவில்லை. கைமுறையாக நகலெடுக்கவும்."));
  }

  /* ---------------- 2. how to reach: tabs ---------------- */
  const TABS = [
    { id: "bus", en: "Bus", ta: "பேருந்து", icon: "🚌" },
    { id: "car", en: "Car", ta: "கார்", icon: "🚗" },
    { id: "train", en: "Train", ta: "ரயில்", icon: "🚆" },
    { id: "air", en: "Airport", ta: "விமான நிலையம்", icon: "✈️" },
  ];

  function stepper(title, steps) {
    return `<div class="cx-card cx-stepper-card">
      <h4>${title}</h4>
      <ol class="cx-stepper">
        ${steps.map((s) => `<li class="cx-step${s.end ? " end" : ""}"><span class="cx-dot" aria-hidden="true">${s.end ? "🪔" : ""}</span><div><b>${s.name}</b>${s.note ? `<small>${s.note}</small>` : ""}</div></li>`).join("")}
      </ol>
    </div>`;
  }

  function nextBusHTML() {
    const now = nowIST();
    const items = [
      { id: "dgl-krr", to: "karur" },
      { id: "krr-dgl", to: "dindigul" },
      { id: "ved-pul", to: "puliampatti" },
      { id: "pul-ved", to: "vedasandur" },
    ];
    const cards = items.map((it) => {
      const d = DIR(it.id);
      const nx = nextAtKoombur(d, now);
      const f = nx.first;
      if (!f) return "";
      const diff = f.min - now;
      const when = nx.today ? inText(diff) : T("tomorrow", "நாளை");
      const second = nx.second ? `<span class="cx-next-2">${T("Then", "அடுத்து")}: <b>${fmt(nx.second.min)}</b> · ${nx.second.bus}</span>` : "";
      return `<div class="cx-next-card${nx.today && diff <= 30 ? " soon" : ""}">
        <span class="cx-next-to">${lang() === "en" ? `Towards <b>${stopName(it.to)}</b>` : `<b>${stopName(it.to)}</b> நோக்கி`}</span>
        <span class="cx-next-from">${comingFrom(d.from)}</span>
        <span class="cx-next-bus">${f.bus}</span>
        <span class="cx-next-time">${fmt(f.min)}</span>
        <span class="cx-next-in">${when}</span>
        ${second}
      </div>`;
    }).join("");
    return `<div class="cx-next">
      <div class="cx-next-head">
        <h4>${T("Next buses at Koombur bus stop", "கூம்பூர் பேருந்து நிறுத்தத்தில் அடுத்த பேருந்துகள்")}</h4>
        <span>${T("Temple is 5 km east of Koombur", "கோவில் கூம்பூரிலிருந்து 5 கி.மீ கிழக்கே")}</span>
      </div>
      <div class="cx-next-grid">${cards}</div>
      <p class="cx-fine">${T("Koombur times on the Dindigul – Karur route are approximate (Esanatham time ± 10 min). Please be at the stop a few minutes early.", "திண்டுக்கல் – கரூர் வழியில் கூம்பூர் நேரம் தோராயமானது (ஈசநத்தம் நேரம் ± 10 நிமிடம்). சில நிமிடங்கள் முன்னதாகவே நிறுத்தத்தில் இருக்கவும்.")}</p>
    </div>`;
  }

  function chips(list) {
    return `<div class="cx-chips">${list.map(([n, km]) => `<span class="cx-chip">${n}<b>${km}</b></span>`).join("")}</div>`;
  }

  function panelHTML() {
    const km = (n) => T(`${n} km`, `${n} கி.மீ`);
    if (activeTab === "bus") {
      return `${nextBusHTML()}
      <div class="cx-step-grid">
        ${stepper(T("From Karur side", "கரூர் வழி"), [
          { name: stopName("karur"), note: km(45) },
          { name: stopName("esanatham"), note: km(10) },
          { name: stopName("koombur"), note: T("Get down at the bus stop", "இங்கு பேருந்தில் இறங்கவும்") },
          { name: T("Sri Renuga Akkammal Temple", "ஸ்ரீ ரேணுகா அக்கம்மாள் கோவில்"), note: T("5 km east of Koombur", "கூம்பூரிலிருந்து கிழக்கே 5 கி.மீ"), end: true },
        ])}
        ${stepper(T("From Dindigul side", "திண்டுக்கல் வழி"), [
          { name: stopName("dindigul"), note: km(40) },
          { name: stopName("vedasandur"), note: km(21) },
          { name: stopName("koombur"), note: T("Get down at the bus stop", "இங்கு பேருந்தில் இறங்கவும்") },
          { name: T("Sri Renuga Akkammal Temple", "ஸ்ரீ ரேணுகா அக்கம்மாள் கோவில்"), note: T("5 km east of Koombur", "கூம்பூரிலிருந்து கிழக்கே 5 கி.மீ"), end: true },
        ])}
        ${stepper(T("Vedasandur – Puliampatti buses", "வேடசந்தூர் – புளியம்பட்டி பேருந்து"), [
          { name: stopName("vedasandur"), note: km(21) },
          { name: stopName("koombur"), note: T("Bus stop", "பேருந்து நிறுத்தம்") },
          { name: stopName("kondamanayakkanpatti"), note: T("Bus stop", "பேருந்து நிறுத்தம்") },
          { name: stopName("puliampatti") },
        ])}
      </div>
      <p class="cx-more"><a href="#cxTimetable" data-cx-scroll>${T("See full bus timetable", "முழு பேருந்து அட்டவணையைப் பார்க்க")} ↓</a></p>`;
    }
    if (activeTab === "car") {
      return `<div class="cx-card cx-info">
        <h4>${T("By car / bike", "கார் / பைக் மூலம்")}</h4>
        <p>${T("Open the route in Google Maps. The temple is 5 km east of Koombur bus stop.", "Google Maps-ல் வழியைத் திறக்கவும். கோவில் கூம்பூர் பேருந்து நிறுத்தத்திலிருந்து 5 கி.மீ கிழக்கே உள்ளது.")}</p>
        <p><a class="cx-btn cx-btn-gold" href="${DIR_URL}" target="_blank" rel="noopener noreferrer">${T("Get Directions", "வழி காட்டு")}</a></p>
        <h5>${T("Distance to the temple", "கோவிலுக்கான தொலைவு")}</h5>
        ${chips([[stopName("esanatham"), km(10)], [T("Guziliamparai", "குஜிலியம்பாறை"), km(16)], [stopName("vedasandur"), km(21)], [T("Pallapatti", "பள்ளபட்டி"), km(23)], [T("Aravakurichi", "அரவக்குறிச்சி"), km(24)], [stopName("dindigul"), km(40)], [stopName("karur"), km(45)], [T("Trichy", "திருச்சி"), km(94)], [T("Madurai", "மதுரை"), km(105)], [T("Coimbatore", "கோயம்புத்தூர்"), km(140)]])}
      </div>`;
    }
    if (activeTab === "train") {
      return `<div class="cx-card cx-info">
        <h4>${T("By train", "ரயில் மூலம்")}</h4>
        <p>${T("The nearest big towns with railway stations are Dindigul and Karur. From there take a bus towards Koombur.", "அருகிலுள்ள பெரிய நகரங்களான திண்டுக்கல் மற்றும் கரூரில் ரயில் நிலையங்கள் உள்ளன. அங்கிருந்து கூம்பூர் வழியாகச் செல்லும் பேருந்தில் வரவும்.")}</p>
        ${chips([[stopName("dindigul"), km(40)], [stopName("karur"), km(45)]])}
        <p><button type="button" class="cx-btn" data-cx-tab="bus">${T("See bus routes", "பேருந்து வழிகளைப் பார்க்க")}</button></p>
      </div>`;
    }
    return `<div class="cx-card cx-info">
      <h4>${T("By air", "விமானம் மூலம்")}</h4>
      <p>${T("Nearby airports are at Trichy, Madurai and Coimbatore. Distances below are to those cities. Continue by train or bus via Karur or Dindigul.", "அருகிலுள்ள விமான நிலையங்கள் திருச்சி, மதுரை, கோயம்புத்தூரில் உள்ளன. கீழே உள்ள தொலைவுகள் அந்த நகரங்களுக்கானவை. அங்கிருந்து கரூர் அல்லது திண்டுக்கல் வழியாக ரயில் / பேருந்தில் வரவும்.")}</p>
      ${chips([[T("Trichy", "திருச்சி"), km(94)], [T("Madurai", "மதுரை"), km(105)], [T("Coimbatore", "கோயம்புத்தூர்"), km(140)]])}
      <p><button type="button" class="cx-btn" data-cx-tab="train">${T("See train info", "ரயில் தகவல்")}</button></p>
    </div>`;
  }

  function renderHow() {
    const box = $("#cxHow");
    if (!box) return;
    box.innerHTML = `
      <div class="cx-head">
        <span class="section-subtitle">${T("HOW TO REACH", "எப்படி வருவது")}</span>
        <h2>${T("Choose how you are coming", "நீங்கள் எப்படி வருகிறீர்கள்?")}</h2>
      </div>
      <div class="cx-tabs" role="tablist">
        ${TABS.map((t) => `<button type="button" role="tab" aria-selected="${t.id === activeTab}" class="cx-tab${t.id === activeTab ? " active" : ""}" data-cx-tab="${t.id}"><span aria-hidden="true">${t.icon}</span> ${T(t.en, t.ta)}</button>`).join("")}
      </div>
      <div class="cx-panel" role="tabpanel">${panelHTML()}</div>`;
  }

  /* ---------------- 3. bus timetable ---------------- */
  function renderTimetable(scrollToNext) {
    const box = $("#cxTimetable");
    if (!box) return;
    const d = DIR(activeDir);
    const now = nowIST();
    const oldWrap = $("#cxTtWrap");
    const keepTop = oldWrap ? oldWrap.scrollTop : 0;
    const keepLeft = oldWrap ? oldWrap.scrollLeft : 0;
    // the next bus is the first row whose Koombur time is still ahead
    let nextRow = -1, best = Infinity;
    d.trips.forEach((tr, i) => {
      const m = toMin(tr.t[d.kIdx]);
      if (m !== null && m >= now && m < best) { best = m; nextRow = i; }
    });
    const head = d.cols.map((c) => `<th class="${c === "koombur" ? "kcol" : ""}">${stopName(c)}${c === "koombur" && d.derived ? " ~" : ""}</th>`).join("");
    const body = d.trips.map((tr, i) => {
      const km = toMin(tr.t[d.kIdx]);
      const cls = i === nextRow ? "next" : km === null || km < now ? "past" : "";
      return `<tr class="${cls}"><th scope="row">${tr.bus}${i === nextRow ? `<em>${T("Next", "அடுத்தது")}</em>` : ""}</th>${tr.t.map((x, c) => `<td class="${d.cols[c] === "koombur" ? "kcol" : ""}">${x || "—"}</td>`).join("")}</tr>`;
    }).join("");
    box.innerHTML = `
      <div class="cx-dirs" role="tablist">
        ${DIRS.map((x) => `<button type="button" class="cx-dir${x.id === activeDir ? " active" : ""}" data-cx-dir="${x.id}">${stopName(x.from)} → ${stopName(x.to)}</button>`).join("")}
      </div>
      ${d.freq ? `<div class="cx-banner">${T("Buses run about once every hour on this route (via Esanatham).", "இந்த வழியில் சுமார் 1 மணி நேரத்திற்கு ஒரு முறை பேருந்துகள் உள்ளன (ஈசநத்தம் வழி).")}</div>` : ""}
      <div class="cx-tt-wrap" id="cxTtWrap">
        <table class="cx-table">
          <thead><tr><th>${T("Bus", "பேருந்து")}</th>${head}</tr></thead>
          <tbody>${body}</tbody>
        </table>
      </div>
      <div class="cx-tt-foot">
        <p class="cx-fine">${d.derived ? T("~ Koombur time is approximate (Esanatham time ± 10 min). ", "~ கூம்பூர் நேரம் தோராயமானது (ஈசநத்தம் நேரம் ± 10 நிமிடம்). ") : ""}${T("Faded rows have already passed Koombur or do not stop at Koombur. ", "மங்கலாக உள்ள வரிசைகள்: கூம்பூரைக் கடந்துவிட்ட அல்லது கூம்பூர் வழி செல்லாத பேருந்துகள். ")}${T("Times are from the temple's bus chart. Please confirm with the bus conductor if needed.", "நேரங்கள் கோவிலின் பேருந்து அட்டவணையிலிருந்து எடுக்கப்பட்டவை. தேவைப்பட்டால் நடத்துநரிடம் உறுதிப்படுத்திக் கொள்ளவும்.")}</p>
        <button type="button" class="zoom-chart-btn" data-chart-src="${d.chart}" data-chart-title="${stopName(d.from)} → ${stopName(d.to)}">${T("Original chart", "மூல அட்டவணை")}</button>
      </div>`;
    if (scrollToNext) {
      const wrap = $("#cxTtWrap"), row = $("tr.next", wrap);
      if (wrap && row) wrap.scrollTop = Math.max(0, row.offsetTop - 60);
      // bring the Koombur column into view on narrow screens
      const kh = wrap && $("thead th.kcol", wrap), first = wrap && $("thead th", wrap);
      if (kh && first && kh.offsetLeft + kh.offsetWidth > wrap.clientWidth) wrap.scrollLeft = kh.offsetLeft - first.offsetWidth - 8;
    } else {
      const wrap = $("#cxTtWrap");
      if (wrap) { wrap.scrollTop = keepTop; wrap.scrollLeft = keepLeft; }
    }
  }

  /* ---------------- 4. map overlay card ---------------- */
  function renderMapPill() {
    const pill = $("#cxMapPill");
    if (!pill) return;
    pill.innerHTML = `
      <span class="cx-pill-ic" aria-hidden="true">🪔</span>
      <span class="cx-pill-tx"><b>${T("Sri Renuga Akkammal Temple", "ஸ்ரீ ரேணுகா அக்கம்மாள் கோவில்")}</b><small>${T("Kondamanayakkanpatti, Dindigul", "கொண்டமநாயக்கன்பட்டி, திண்டுக்கல்")}</small></span>
      <a href="${DIR_URL}" target="_blank" rel="noopener noreferrer">${T("Directions", "வழி")}</a>`;
  }

  /* ---------------- events + boot ---------------- */
  document.addEventListener("click", (e) => {
    const t = e.target;
    if (!(t instanceof Element)) return;
    const tab = t.closest("[data-cx-tab]");
    if (tab) { activeTab = tab.getAttribute("data-cx-tab"); renderHow(); return; }
    const dir = t.closest("[data-cx-dir]");
    if (dir) { activeDir = dir.getAttribute("data-cx-dir"); renderTimetable(true); return; }
    if (t.closest("#cxCopy")) { copyAddress(); return; }
    const sc = t.closest("[data-cx-scroll]");
    if (sc) {
      e.preventDefault();
      const target = $("#cxTimetable");
      if (target) target.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    }
  });

  function renderAll(scrollToNext) {
    renderActions();
    renderHow();
    renderTimetable(scrollToNext);
    renderMapPill();
  }

  function boot() {
    renderAll(true);
    // language switch: Script.js sets <html lang>
    new MutationObserver(() => renderAll(false)).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    // keep "next bus" fresh while the page stays open
    setInterval(() => {
      if (document.hidden) return;
      if (activeTab === "bus") { const n = $(".cx-next"); if (n) n.outerHTML = nextBusHTML(); }
      renderTimetable(false);
    }, 30000);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
