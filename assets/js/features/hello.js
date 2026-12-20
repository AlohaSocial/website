// 1. Hello: the hero bubble says "Aloha!" in every language (set in
// content/_index(.de).md; Frank: never translate it), and the logo flower
// blooms once on a first visit.
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

try {
  if (!reduced && !localStorage.getItem("aloha-hello")) {
    document.querySelector(".logo-mark")?.classList.add("logo-bloom");
    localStorage.setItem("aloha-hello", "1");
  }
} catch {
  /* storage may be unavailable: then the flower simply doesn't bloom */
}

export {};
