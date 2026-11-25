/* Theme choice, mobile navigation and the scroll-reveal entrance.
   Everything here is an enhancement: without JavaScript the page still works. */
(function () {
  var root = document.documentElement;

  /* ---------------------------------------------------------- theme */
  function applyTheme(theme) {
    root.dataset.theme = theme === "dark" ? "dark" : "light";
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", root.dataset.theme === "dark" ? "#0d2029" : "#fbf4ea");
  }

  try {
    var stored = localStorage.getItem("theme");
    applyTheme(stored === "dark" || stored === "light"
      ? stored
      : (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
  } catch (error) {
    applyTheme("light");
  }

  document.querySelectorAll("[data-theme-toggle]").forEach(function (button) {
    button.addEventListener("click", function () {
      var next = root.dataset.theme === "dark" ? "light" : "dark";
      applyTheme(next);
      try { localStorage.setItem("theme", next); } catch (error) { /* storage may be unavailable */ }
    });
  });

  /* ----------------------------------------------------------- menu */
  var menuButton = document.querySelector("[data-menu-toggle]");
  var menu = document.getElementById("mobile-navigation");
  if (menuButton && menu) {
    var setMenu = function (open) {
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      menu.dataset.open = open ? "true" : "false";
      menu.hidden = !open;
    };
    setMenu(false);
    menuButton.addEventListener("click", function () {
      setMenu(menuButton.getAttribute("aria-expanded") !== "true");
    });
  }

  /* --------------------------------------------------------- reveal */
  try {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    root.classList.add("has-io");
    var start = function () {
      var io = new IntersectionObserver(function (entries) {
        for (var i = 0; i < entries.length; i++) {
          if (entries[i].isIntersecting) {
            entries[i].target.classList.add("is-in");
            io.unobserve(entries[i].target);
          }
        }
      }, { rootMargin: "0px 0px -6% 0px", threshold: 0.05 });
      var elements = document.querySelectorAll("[data-reveal], [data-stagger]");
      for (var j = 0; j < elements.length; j++) io.observe(elements[j]);
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
    else start();
  } catch (error) {
    root.classList.remove("has-io");
  }
})();
