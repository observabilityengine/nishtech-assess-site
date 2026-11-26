// NISHTECH assessment site — interactive demonstration tabs. Vanilla JS.

(function () {
  var tabs = document.querySelectorAll(".demo-tab");
  var panels = document.querySelectorAll(".demo-panel");

  function activate(tab) {
    tabs.forEach(function (t) {
      t.classList.toggle("is-active", t === tab);
      t.setAttribute("aria-selected", t === tab ? "true" : "false");
    });
    panels.forEach(function (p) {
      var show = p.id === tab.getAttribute("data-panel");
      p.classList.toggle("is-active", show);
      if (show) {
        p.removeAttribute("hidden");
      } else {
        p.setAttribute("hidden", "");
      }
    });
  }

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      activate(tab);
    });
  });
})();
