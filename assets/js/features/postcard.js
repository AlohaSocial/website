// 6. The postcard's boats sail with SVG animation; under reduced motion they stay
// put halfway along their routes.
if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.querySelectorAll("[data-postcard]").forEach((svg) => {
    svg.pauseAnimations?.();
    svg.setCurrentTime?.(2.5);
  });
}

export {};
