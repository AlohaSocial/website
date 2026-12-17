// 1. Hello: the hero bubble greets visitors in their own language, and the logo
// flower blooms once on a first visit. Without JavaScript the bubble keeps the
// page language's greeting ("Aloha!" / "Hallo!").
const GREETINGS = {
  en: "Aloha!", de: "Hallo!", fr: "Bonjour !", es: "¡Hola!", it: "Ciao!", pt: "Olá!",
  nl: "Hoi!", da: "Hej!", sv: "Hej!", nb: "Hei!", no: "Hei!", fi: "Moi!", is: "Halló!",
  pl: "Cześć!", cs: "Ahoj!", sk: "Ahoj!", sl: "Živjo!", hr: "Bok!", hu: "Szia!",
  ro: "Salut!", el: "Γεια σου!", tr: "Merhaba!", ru: "Привет!", uk: "Привіт!",
  bg: "Здравей!", et: "Tere!", lv: "Sveiki!", lt: "Labas!", ca: "Hola!", eu: "Kaixo!",
  ga: "Dia duit!", cy: "Helo!", ar: "مرحبا!", he: "שלום!", fa: "سلام!", hi: "नमस्ते!",
  ja: "こんにちは!", ko: "안녕하세요!", zh: "你好!", id: "Halo!", ms: "Helo!",
  vi: "Xin chào!", th: "สวัสดี!", sw: "Jambo!", haw: "Aloha!",
};
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const bubble = document.querySelector("[data-hello]");
if (bubble) {
  for (const tag of navigator.languages || [navigator.language || ""]) {
    const code = String(tag).toLowerCase().split("-")[0];
    if (GREETINGS[code]) {
      bubble.textContent = GREETINGS[code];
      bubble.lang = code;
      break;
    }
  }
}

try {
  if (!reduced && !localStorage.getItem("aloha-hello")) {
    document.querySelector(".logo-mark")?.classList.add("logo-bloom");
    localStorage.setItem("aloha-hello", "1");
  }
} catch {
  /* storage may be unavailable: then the flower simply doesn't bloom */
}

export {};
