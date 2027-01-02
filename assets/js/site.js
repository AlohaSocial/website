// Header, theme switch, mobile menu and the navigation dropdowns — the
// interactive parts of the site, in plain JavaScript.

const header = () => {
  const bar = document.querySelector("[data-header-bar]");
  const toggle = document.querySelector("[data-menu-toggle]");
  const menu = document.querySelector("[data-mobile-menu]");
  if (!bar) return;
  let scrolled = false;
  let open = false;
  const paint = () => {
    const solid = scrolled || open;
    bar.classList.toggle("border-line", solid);
    bar.classList.toggle("bg-canvas/90", solid);
    bar.classList.toggle("backdrop-blur-xl", solid);
    bar.classList.toggle("border-transparent", !solid);
    bar.classList.toggle("bg-canvas/85", !solid);
    bar.classList.toggle("backdrop-blur-sm", !solid);
    if (!menu || !toggle) return;
    menu.classList.toggle("max-h-[calc(100dvh-4.5rem)]", open);
    menu.classList.toggle("opacity-100", open);
    menu.classList.toggle("max-h-0", !open);
    menu.classList.toggle("opacity-0", !open);
    menu.setAttribute("aria-hidden", String(!open));
    menu.inert = !open;
    toggle.setAttribute("aria-expanded", String(open));
    // The labels come from data-label-open/-close, in the page's language.
    toggle.setAttribute(
      "aria-label",
      open ? toggle.dataset.labelClose || "Close menu" : toggle.dataset.labelOpen || "Open menu",
    );
    toggle.querySelector('[data-menu-icon="open"]').hidden = open;
    toggle.querySelector('[data-menu-icon="close"]').hidden = !open;
  };
  const onScroll = () => {
    const next = window.scrollY > 8;
    if (next !== scrolled) {
      scrolled = next;
      paint();
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  toggle?.addEventListener("click", () => {
    open = !open;
    paint();
  });
  menu?.querySelectorAll("a").forEach((link) =>
    link.addEventListener("click", () => {
      open = false;
      paint();
    }),
  );
  paint();
};

const themeSwitch = () => {
  document.querySelectorAll("[data-theme-switch]").forEach((button) =>
    button.addEventListener("click", () => {
      const root = document.documentElement;
      const next = root.dataset.theme === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      try {
        localStorage.setItem("theme", next);
      } catch {
        /* storage may be unavailable */
      }
    }),
  );
};

// The dropdown is a <details>: close it on a click elsewhere or on Escape.
const navMenus = () => {
  const menus = [...document.querySelectorAll("[data-nav-menu]")];
  if (!menus.length) return;
  document.addEventListener("click", (event) => {
    menus.forEach((m) => {
      if (m.open && !m.contains(event.target)) m.open = false;
    });
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    menus.forEach((m) => {
      if (m.open) {
        m.open = false;
        m.querySelector("summary")?.focus();
      }
    });
  });
};

header();
themeSwitch();
navMenus();

// One module per playful feature (assets/js/features/). Each runs on load and does
// nothing on pages without its markup; all of them respect reduced motion.
import "./features/hello.js";
import "./features/petals.js";
import "./features/counts.js";
import "./features/postcard.js";
import "./features/quiz.js";
import "./features/loop-video.js";
import "./features/downloads.js";
import "./features/platforms.js";
