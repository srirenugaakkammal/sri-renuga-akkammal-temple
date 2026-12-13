// 1. Load Header.html and Footer.html dynamically
function setActiveHeaderLink() {
  const links = document.querySelectorAll("#navLinks a, #bottomNav a");
  if (!links.length) return;

  // Normalise: lowercase, drop query/hash, drop ".html", treat index/home/empty as "index"
  const normalize = (path) => {
    let name = decodeURIComponent((path || "").split("?")[0].split("#")[0])
      .split("/")
      .filter(Boolean)
      .pop() || "";
    name = name.toLowerCase().replace(/\.html?$/, "");
    if (name === "" || name === "home") name = "index";
    return name;
  };

  const current = normalize(window.location.pathname);

  links.forEach((link) => {
    link.classList.toggle("active", normalize(link.getAttribute("href")) === current);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  Promise.all([
    fetch("Header.html").then((res) => res.text()),
    fetch("Footer.html").then((res) => res.text()),
  ])
    .then(([headerHTML, footerHTML]) => {
      document.getElementById("header-placeholder").innerHTML = headerHTML;
      document.getElementById("footer-placeholder").innerHTML = footerHTML;
      setActiveHeaderLink();
      applyLanguage(currentLang);
    })
    .catch((err) => console.error("Header/Footer load error:", err));

  initSlider();
  renderUpcomingPoojais();
});







// 2. Language Toggle (Tamil & English)
function toggleLanguage() {
  currentLang = currentLang === "en" ? "ta" : "en";
  localStorage.setItem("templeLang", currentLang);
  applyLanguage(currentLang);
  renderUpcomingPoojais();
}

function applyLanguage(lang) {
  const elements = document.querySelectorAll("[data-en][data-ta]");
  elements.forEach((el) => {
    el.textContent = el.getAttribute(`data-${lang}`);
  });

  const langBtn = document.getElementById("langToggle");
  if (langBtn) {
    langBtn.textContent = lang === "en" ? "தமிழ்" : "English";
  }
}

// Mobile Menu Toggle
function toggleMobileMenu() {
  const nav = document.getElementById("navLinks");
  if (nav) nav.classList.toggle("open");
}
