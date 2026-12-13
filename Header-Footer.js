window.templeActiveLang =
  localStorage.getItem("templeLang") === "en" ? "en" : "ta";

function getTempleLang() {
  return window.templeActiveLang === "en" ? "en" : "ta";
}

function normalizePageName(rawPath) {
  const clean = decodeURIComponent((rawPath || "").split("?")[0].split("#")[0])
    .replace(/\/+$/, "")
    .toLowerCase();

  if (!clean) return "index";
  const lastSegment = clean.split("/").pop() || "index";
  const baseName = lastSegment.replace(/\.html?$/, "") || "index";

  if (baseName === "gallery" || baseName === "gallary") return "gallery";
  if (baseName === "contactus" || baseName === "contact") return "contact";
  if (baseName === "aboutus" || baseName === "about") return "about";
  if (baseName === "poojai" || baseName === "poojais") return "poojai";
  if (baseName === "index" || baseName === "home") return "index";

  return baseName;
}

function setActiveHeaderLink() {
  const links = document.querySelectorAll("#navLinks a, #instaBottomNav a");
  if (!links.length) return;

  const currentPage = normalizePageName(window.location.pathname);

  links.forEach((link) => {
    const href = (link.getAttribute("href") || "").trim();
    if (!href || href.startsWith("#") || href.startsWith("http")) {
      link.classList.remove("active");
      return;
    }

    const linkPage = normalizePageName(href);
    link.classList.toggle("active", linkPage === currentPage);
  });
}

function injectHtml(placeholderId, html, onLoaded) {
  const target = document.getElementById(placeholderId);
  if (!target) return;
  target.innerHTML = html;
  if (typeof onLoaded === "function") onLoaded();
}

function loadPartial(urls, placeholderId, onLoaded) {
  const list = Array.isArray(urls) ? urls : [urls];
  const cacheBust = Date.now();

  function tryNext(index) {
    if (index >= list.length) {
      console.error("All paths failed for", placeholderId, list);
      return;
    }

    const baseUrl = list[index];
    const separator = baseUrl.includes("?") ? "&" : "?";
    const finalUrl = `${baseUrl}${separator}t=${cacheBust}`;

    fetch(finalUrl, { cache: "no-store" })
      .then((res) => {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.text();
      })
      .then((html) => {
        injectHtml(placeholderId, html, onLoaded);
      })
      .catch(() => {
        tryNext(index + 1);
      });
  }

  tryNext(0);
}

function refreshDynamicComponents() {
  if (typeof initSlider === "function") initSlider();
  if (typeof renderUpcomingPoojais === "function") renderUpcomingPoojais();
  if (typeof renderPoojaiPageContent === "function") renderPoojaiPageContent();
}

document.addEventListener("DOMContentLoaded", () => {
  const startLang = getTempleLang();

  loadPartial(
    ["Header.html", "header.html", "./Header.html", "./header.html"],
    "header-placeholder",
    () => {
      setActiveHeaderLink();
      applyLanguage(getTempleLang());
    },
  );

  loadPartial(
    ["Footer.html", "footer.html", "./Footer.html", "./footer.html"],
    "footer-placeholder",
    () => {
      applyLanguage(getTempleLang());
    },
  );

  applyLanguage(startLang);
  refreshDynamicComponents();
});

window.addEventListener("load", () => {
  setActiveHeaderLink();
  applyLanguage(getTempleLang());
});

window.addEventListener("popstate", () => {
  setActiveHeaderLink();
  applyLanguage(getTempleLang());
});

function toggleLanguage() {
  const nextLang = getTempleLang() === "en" ? "ta" : "en";
  window.templeActiveLang = nextLang;
  localStorage.setItem("templeLang", nextLang);
  applyLanguage(nextLang);
  refreshDynamicComponents();
}

function applyLanguage(lang) {
  const activeLang = lang === "en" ? "en" : "ta";
  window.templeActiveLang = activeLang;
  document.documentElement.lang = activeLang;

  const elements = document.querySelectorAll("[data-en][data-ta]");
  elements.forEach((el) => {
    const val = el.getAttribute(`data-${activeLang}`);
    if (val !== null) {
      const labelTarget = el.classList.contains("insta-nav-item")
        ? el.querySelector("span")
        : el;
      if (labelTarget) {
        labelTarget.textContent = val;
      }
    }
  });

  const langBtn = document.getElementById("langToggle");
  if (langBtn) {
    langBtn.textContent = activeLang === "ta" ? "English" : "தமிழ்";
    langBtn.setAttribute(
      "aria-label",
      activeLang === "ta" ? "Switch to English" : "தமிழுக்கு மாற்றவும்",
    );
  }
}

function toggleMobileMenu() {
  const nav = document.getElementById("navLinks");
  if (nav) nav.classList.toggle("open");
}
