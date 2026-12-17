// 2. A few petals drift down when the colour theme changes, with a short sunrise
// (to light) or night (to dark) glow. The switch itself is handled in site.js.
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const rain = () => {
  for (let i = 0; i < 14; i++) {
    const p = document.createElement("span");
    p.className = "petal";
    p.style.left = `${Math.round(Math.random() * 96)}vw`;
    p.style.setProperty("--delay", `${(Math.random() * 0.6).toFixed(2)}s`);
    p.style.setProperty("--fall", `${(2.4 + Math.random() * 1.6).toFixed(2)}s`);
    p.style.setProperty("--drift", `${Math.round(Math.random() * 120 - 60)}px`);
    p.style.setProperty("--spin", `${Math.round(Math.random() * 540 - 270)}deg`);
    p.setAttribute("aria-hidden", "true");
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 4800);
  }
};

document.querySelectorAll("[data-theme-switch]").forEach((button) =>
  button.addEventListener("click", () => setTimeout(() => {
    if (reduced()) return;
    // Imported modules run before site.js's own code, so this listener comes first:
    // wait a tick until site.js has switched the theme.
    const root = document.documentElement;
    const cls = root.dataset.theme === "dark" ? "theme-night" : "theme-sunrise";
    root.classList.remove("theme-night", "theme-sunrise");
    void root.offsetWidth; // restart the glow
    root.classList.add(cls);
    setTimeout(() => root.classList.remove(cls), 1700);
    rain();
  }, 0)),
);

export {};
