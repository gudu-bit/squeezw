(function () {
  "use strict";
  var languages = [
    ["en", "English"], ["es", "Español"], ["pt", "Português"],
    ["fr", "Français"], ["de", "Deutsch"], ["hi", "हिन्दी"],
    ["ar", "العربية"], ["ja", "日本語"], ["ko", "한국어"],
    ["zh-cn", "简体中文"], ["id", "Bahasa Indonesia"]
  ];
  var supported = languages.map(function (item) { return item[0]; });
  var path = window.location.pathname;
  var page = path.indexOf("image-compressor") !== -1 ? "image-compressor/" :
    path.indexOf("pdf-compressor") !== -1 ? "pdf-compressor/" :
    (path.indexOf("ai-writer") !== -1 || path.indexOf("ai-text-humanizer") !== -1) ? "ai-text-humanizer/" : "";
  var isEnglishLanding = path === "/" || path === "/index.html" ||
    path === "/image-compressor.html" || path === "/pdf-compressor.html" ||
    path === "/ai-writer.html";
  function normalize(code) {
    code = (code || "").toLowerCase();
    if (code.indexOf("zh") === 0) return "zh-cn";
    var shortCode = code.split("-")[0];
    return supported.indexOf(shortCode) !== -1 ? shortCode : null;
  }
  function browserLanguage() {
    // navigator.language is the browser's primary language; use the preference
    // list only when the primary language is unavailable or unsupported.
    var primary = normalize(navigator.language);
    if (primary) return primary;
    var choices = navigator.languages || [];
    for (var i = 0; i < choices.length; i++) {
      var candidate = normalize(choices[i]);
      if (candidate) return candidate;
    }
    return "en";
  }
  var saved = null;
  try { saved = localStorage.getItem("novalyti-language"); } catch (e) {}
  var current = saved && supported.indexOf(saved) !== -1 ? saved : browserLanguage();

  // Automatically open the matching translated landing page for the browser's
  // primary language. Visitors can still override it with the language selector.
  if (isEnglishLanding && current !== "en" && !new URLSearchParams(window.location.search).has("tool")) {
    var destination = "/" + current + "/" + page;
    if (window.location.pathname !== destination) {
      window.location.replace(destination);
      return;
    }
  }

  var wrap = document.createElement("div");
  wrap.style.cssText = "position:fixed;z-index:99999;top:12px;right:12px;background:#fff;padding:6px;border:1px solid #dce7f5;border-radius:10px;box-shadow:0 2px 12px #0001";
  var select = document.createElement("select");
  select.setAttribute("aria-label", "Choose website language");
  select.title = "Choose website language";
  select.style.cssText = "border:0;background:white;padding:6px;max-width:140px;font:inherit";
  languages.forEach(function (item) {
    var option = document.createElement("option");
    option.value = item[0];
    option.textContent = item[1];
    option.selected = item[0] === current;
    select.appendChild(option);
  });
  select.addEventListener("change", function () {
    var code = select.value;
    try { localStorage.setItem("novalyti-language", code); } catch (e) {}
    var target = code === "en"
      ? (page === "image-compressor/" ? "/image-compressor.html" : page === "pdf-compressor/" ? "/pdf-compressor.html" : page === "ai-text-humanizer/" ? "/ai-writer.html" : "/")
      : "/" + code + "/" + page;
    window.location.href = target;
  });
  wrap.appendChild(select);
  if (document.body) document.body.appendChild(wrap);
  else document.addEventListener("DOMContentLoaded", function () { document.body.appendChild(wrap); });
})();