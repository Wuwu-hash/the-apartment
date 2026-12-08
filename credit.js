/* "by Wuraola" credit, shared by the mini apps. Hidden inside the portfolio's
   cards (iframe or ?embed). Options on the script tag:
   data-tone="light"       light text, for photos and dark scenes
   data-while="<selector>" only show while that element is on screen (a game's start screen)
   data-phone-bottom="62"  sit higher on phones, clear of a bottom toolbar */
(function () {
  if (window.self !== window.top || /[?&]embed\b/.test(location.search)) return;
  var d = (document.currentScript && document.currentScript.dataset) || {};
  var light = d.tone === "light";
  var css =
    ".wo-credit{position:fixed;bottom:calc(env(safe-area-inset-bottom,0px) + 10px);right:calc(env(safe-area-inset-right,0px) + 12px);" +
    "z-index:2147483000;display:inline-flex;align-items:center;gap:3px;padding:6px 8px;border-radius:8px;" +
    "font:inherit;font-size:12px;line-height:1;font-weight:500;letter-spacing:0;text-decoration:none;" +
    "color:" + (light ? "#fff" : "inherit") + ";opacity:.5;transition:opacity .3s ease,visibility .3s;" +
    (light ? "text-shadow:0 1px 6px rgba(0,0,0,.35);" : "") + "-webkit-tap-highlight-color:transparent}" +
    ".wo-credit:hover,.wo-credit:focus-visible{opacity:1}" +
    ".wo-credit:focus-visible{outline:2px solid currentColor;outline-offset:2px}" +
    ".wo-credit.off{opacity:0;visibility:hidden;pointer-events:none}" +
    ".wo-credit svg{width:9px;height:9px}" +
    (d.phoneBottom ? "@media (max-width:640px){.wo-credit{bottom:calc(env(safe-area-inset-bottom,0px) + " + (+d.phoneBottom) + "px)}}" : "") +
    "@media print{.wo-credit{display:none}}";
  function shown(el) {
    if (!el || el.hidden || /\b(out|shut)\b/.test(el.className)) return false;
    var s = getComputedStyle(el);
    return s.display !== "none" && s.visibility !== "hidden" && +s.opacity > 0.05;
  }
  function add() {
    var s = document.createElement("style"); s.textContent = css; document.head.appendChild(s);
    var a = document.createElement("a");
    a.className = "wo-credit"; a.href = "https://www.wuraolaolaibi.com"; a.target = "_blank"; a.rel = "noopener";
    a.setAttribute("aria-label", "Made by Wuraola Olaibi, opens the portfolio in a new tab");
    a.innerHTML = 'by Wuraola<svg viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M3 7l4-4M3.5 3H7v3.5"/></svg>';
    document.body.appendChild(a);
    if (d.while) {
      var tick = function () { a.classList.toggle("off", !shown(document.querySelector(d.while))); };
      tick(); setInterval(tick, 250);
    }
  }
  if (document.body) add(); else document.addEventListener("DOMContentLoaded", add);
})();
