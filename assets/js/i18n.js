(function () {
  var STORAGE_KEY = "ezzo_site_lang";

  function detectInitialLang() {
    try {
      var saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "ja" || saved === "en") return saved;
    } catch (e) {}
    var navLang = (navigator.language || navigator.userLanguage || "en").toLowerCase();
    return navLang.indexOf("ja") === 0 ? "ja" : "en";
  }

  function applyLang(lang) {
    var normalized = lang === "ja" ? "ja" : "en";
    document.documentElement.setAttribute("lang", normalized);
    document.documentElement.setAttribute("data-lang", normalized);
    try {
      window.localStorage.setItem(STORAGE_KEY, normalized);
    } catch (e) {}
    var btns = document.querySelectorAll("[data-lang-toggle]");
    for (var i = 0; i < btns.length; i++) {
      btns[i].textContent = normalized === "ja" ? "EN" : "日本語";
      btns[i].setAttribute(
        "aria-label",
        normalized === "ja" ? "Switch language to English" : "日本語に切り替え"
      );
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    applyLang(detectInitialLang());
    var btns = document.querySelectorAll("[data-lang-toggle]");
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener("click", function () {
        var current = document.documentElement.getAttribute("data-lang") || "en";
        applyLang(current === "ja" ? "en" : "ja");
      });
    }
  });

  // Prevent flash before DOMContentLoaded
  document.documentElement.setAttribute("data-lang", detectInitialLang());
})();
