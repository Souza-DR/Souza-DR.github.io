// Language detection and dynamic switching (EN / PT-BR)
// Loaded in <head> to prevent flash of untranslated content.

let determineLangSetting = () => {
  try {
    let savedLang = localStorage.getItem("lang");
    if (savedLang === "en" || savedLang === "pt") {
      return savedLang;
    }
  } catch (e) {
    // localStorage may be unavailable in restricted contexts
  }

  let browserLangs = navigator.languages ? navigator.languages : [navigator.language || navigator.userLanguage || "en"];
  for (let i = 0; i < browserLangs.length; i++) {
    let code = (browserLangs[i] || "").toLowerCase();
    if (code.startsWith("pt")) {
      return "pt";
    }
    if (code.startsWith("en")) {
      return "en";
    }
  }
  return "en";
};

let updateDomForLang = (lang) => {
  document.querySelectorAll("[data-i18n-en][data-i18n-pt]").forEach((el) => {
    el.textContent = lang === "pt" ? el.getAttribute("data-i18n-pt") : el.getAttribute("data-i18n-en");
  });

  document.querySelectorAll("[data-placeholder-en][data-placeholder-pt]").forEach((el) => {
    el.setAttribute("placeholder", lang === "pt" ? el.getAttribute("data-placeholder-pt") : el.getAttribute("data-placeholder-en"));
  });

  const bibsearch = document.getElementById("bibsearch");
  if (bibsearch) {
    bibsearch.setAttribute("placeholder", lang === "pt" ? "Digite para filtrar" : "Type to filter");
  }

  document.querySelectorAll("[data-title-en][data-title-pt]").forEach((el) => {
    el.setAttribute("title", lang === "pt" ? el.getAttribute("data-title-pt") : el.getAttribute("data-title-en"));
  });

  // Ensure bootstrap-toc only indexes headings from the currently active language
  document.querySelectorAll(".lang-en h1, .lang-en h2, .lang-en h3, .lang-en h4").forEach((h) => {
    if (lang === "pt") {
      h.setAttribute("data-toc-skip", "");
    } else {
      h.removeAttribute("data-toc-skip");
    }
  });
  document.querySelectorAll(".lang-pt h1, .lang-pt h2, .lang-pt h3, .lang-pt h4").forEach((h) => {
    if (lang === "pt") {
      h.removeAttribute("data-toc-skip");
    } else {
      h.setAttribute("data-toc-skip", "");
    }
  });

  if (typeof window.jQuery !== "undefined" && typeof window.Toc !== "undefined") {
    let $toc = window.jQuery("#toc-sidebar");
    if ($toc.length) {
      $toc.empty();
      window.Toc.init($toc);
    }
  }
};

let applyLang = (lang) => {
  document.documentElement.setAttribute("data-lang", lang);
  document.documentElement.setAttribute("lang", lang === "pt" ? "pt-BR" : "en");

  if (document.readyState !== "loading") {
    updateDomForLang(lang);
  }
};

let setLangSetting = (lang) => {
  try {
    localStorage.setItem("lang", lang);
  } catch (e) {
    // ignore storage errors
  }
  applyLang(lang);
};

let toggleLangSetting = () => {
  let current = document.documentElement.getAttribute("data-lang") || determineLangSetting();
  let next = current === "pt" ? "en" : "pt";
  setLangSetting(next);
};

let initLang = () => {
  let lang = determineLangSetting();
  applyLang(lang);

  document.addEventListener("DOMContentLoaded", function () {
    updateDomForLang(document.documentElement.getAttribute("data-lang") || lang);

    const langToggle = document.getElementById("lang-toggle");
    if (langToggle) {
      langToggle.addEventListener("click", function () {
        toggleLangSetting();
      });
    }
  });
};
