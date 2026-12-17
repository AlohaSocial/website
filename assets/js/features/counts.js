// 5. The counts demo: the switch works without JavaScript (CSS :has); this only
// lets the numbers count up when they appear.
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const fmt = new Intl.NumberFormat(document.documentElement.lang || "en");

document.querySelectorAll("[data-counts]").forEach((demo) => {
  const toggle = demo.querySelector("[data-counts-toggle]");
  const nums = [...demo.querySelectorAll(".counts-num")];
  nums.forEach((n) => (n.textContent = fmt.format(Number(n.dataset.to))));
  toggle?.addEventListener("change", () => {
    if (!toggle.checked || reduced) return;
    const start = performance.now();
    const step = (t) => {
      const k = Math.min(1, (t - start) / 700);
      const ease = 1 - (1 - k) ** 3;
      nums.forEach((n) => (n.textContent = fmt.format(Math.round(Number(n.dataset.to) * ease))));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
});

export {};
