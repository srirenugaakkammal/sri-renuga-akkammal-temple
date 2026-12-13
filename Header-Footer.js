/* =====================================================================
   Header-Footer.js - injects Header.html / Footer.html into every page.
   Must be loaded AFTER Script.js.
   ===================================================================== */
(function () {
  "use strict";

  async function loadPartial(url, targetId) {
    const target = document.getElementById(targetId);
    if (!target) return;
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(url + " -> HTTP " + res.status);
      target.innerHTML = await res.text();
    } catch (err) {
      console.error("Could not load " + url, err);
    }
  }

  async function init() {
    await Promise.all([
      loadPartial("Header.html", "header-placeholder"),
      loadPartial("Footer.html", "footer-placeholder"),
    ]);
    if (window.Temple) {
      window.Temple.setActiveHeaderLink();
      window.Temple.applyLanguage(); // translate the freshly injected header + footer
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
