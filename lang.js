(function () {
  var STORAGE_KEY = "slim-lang";
  var root = document.documentElement;
  var storageAvailable = true;

  function normalize(raw) {
    if (!raw) return null;
    var val = String(raw).trim().toLowerCase();
    if (val === "zh" || val.indexOf("zh-") === 0 || val.indexOf("zh_") === 0) {
      return "zh";
    }
    if (val === "en" || val.indexOf("en-") === 0 || val.indexOf("en_") === 0) {
      return "en";
    }
    return null;
  }

  function getQueryLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      return normalize(params.get("lang"));
    } catch (_) {
      return null;
    }
  }

  function getStoredLang() {
    try {
      return normalize(window.localStorage.getItem(STORAGE_KEY));
    } catch (_) {
      storageAvailable = false;
      return null;
    }
  }

  function setStoredLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
      return true;
    } catch (_) {
      storageAvailable = false;
      return false;
    }
  }

  function detectBrowserLang() {
    var primary =
      navigator.language ||
      (Array.isArray(navigator.languages) && navigator.languages[0]) ||
      "en";
    return normalize(primary) === "zh" ? "zh" : "en";
  }

  function updateHeadMeta(lang) {
    var title = lang === "zh" ? root.dataset.titleZh : root.dataset.titleEn;
    if (title) {
      document.title = title;
    }
    var desc = lang === "zh" ? root.dataset.descZh : root.dataset.descEn;
    var metaDesc = document.querySelector('meta[name="description"]');
    if (desc && metaDesc) {
      metaDesc.setAttribute("content", desc);
    }
  }

  function syncControls(lang) {
    var buttons = document.querySelectorAll("[data-set-lang]");
    for (var i = 0; i < buttons.length; i++) {
      var btn = buttons[i];
      var active = btn.getAttribute("data-set-lang") === lang;
      btn.setAttribute("aria-pressed", active ? "true" : "false");
      btn.classList.toggle("is-active", active);
    }
  }

  function syncInternalLinks(lang, keepQuery) {
    var shouldPropagate = keepQuery || !storageAvailable;
    if (!shouldPropagate) return;

    var links = document.querySelectorAll("a[href]");
    for (var i = 0; i < links.length; i++) {
      var a = links[i];
      var base = a.getAttribute("data-base-href") || a.getAttribute("href");
      if (
        !base ||
        base.indexOf("mailto:") === 0 ||
        base.indexOf("http:") === 0 ||
        base.indexOf("https:") === 0 ||
        base.indexOf("#") === 0
      ) {
        continue;
      }
      if (!a.getAttribute("data-base-href")) {
        a.setAttribute("data-base-href", base);
      }
      var hashIndex = base.indexOf("#");
      var pathAndQuery = hashIndex >= 0 ? base.slice(0, hashIndex) : base;
      var hashPart = hashIndex >= 0 ? base.slice(hashIndex) : "";
      var queryIndex = pathAndQuery.indexOf("?");
      var pathPart = queryIndex >= 0 ? pathAndQuery.slice(0, queryIndex) : pathAndQuery;
      a.setAttribute("href", pathPart + "?lang=" + lang + hashPart);
    }
  }

  function applyLang(lang, options) {
    var resolved = lang === "zh" ? "zh" : "en";
    root.dataset.lang = resolved;
    root.lang = resolved === "zh" ? "zh-Hans" : "en";
    updateHeadMeta(resolved);
    syncControls(resolved);

    if (options && options.persist) {
      setStoredLang(resolved);
    }
    if (options && options.syncUrl) {
      try {
        var url = new URL(window.location.href);
        if (url.searchParams.has("lang")) {
          url.searchParams.set("lang", resolved);
          window.history.replaceState(null, "", url.toString());
        }
      } catch (_) {}
    }
    syncInternalLinks(resolved, Boolean(options && options.explicitQuery));
  }

  var initialQuery = getQueryLang();
  var initialLang = initialQuery || getStoredLang() || detectBrowserLang();
  applyLang(initialLang, {
    persist: false,
    syncUrl: false,
    explicitQuery: initialQuery !== null,
  });

  document.addEventListener("DOMContentLoaded", function () {
    var current = root.dataset.lang === "zh" ? "zh" : "en";
    updateHeadMeta(current);
    syncControls(current);
    syncInternalLinks(current, initialQuery !== null);

    var buttons = document.querySelectorAll("[data-set-lang]");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function () {
        var target = this.getAttribute("data-set-lang");
        applyLang(target, {
          persist: true,
          syncUrl: true,
          explicitQuery: getQueryLang() !== null,
        });
      });
    }
  });
})();
