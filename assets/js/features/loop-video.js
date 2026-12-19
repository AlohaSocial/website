// The looping screen recordings on /cli (_partials/ui/loop-video.html).
// With JavaScript they lose the browser controls and get one small pause button.
// They play only while on screen. Under reduced motion, on phones and with data
// saver on they stay still (only the poster loads) until someone presses play.
const still =
  window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
  window.matchMedia("(max-width: 639px)").matches ||
  navigator.connection?.saveData === true;

document.querySelectorAll("[data-loop-video]").forEach((box) => {
  const video = box.querySelector("video");
  const button = box.querySelector(".loop-video-toggle");
  if (!video || !button) return;
  video.controls = false;
  button.hidden = false;

  let wanted = !still; // the visitor's choice: play or keep still
  const show = () => {
    const playing = !video.paused;
    box.classList.toggle("is-playing", playing);
    button.setAttribute("aria-label", playing ? button.dataset.labelPause : button.dataset.labelPlay);
  };
  const play = () => {
    video.preload = "auto";
    video.play().catch(() => {}).finally(show);
  };
  video.addEventListener("play", show);
  video.addEventListener("pause", show);

  button.addEventListener("click", () => {
    wanted = video.paused;
    if (wanted) play();
    else video.pause();
  });

  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting && wanted) play();
        else if (!e.isIntersecting && !video.paused) video.pause();
      }
    }, { threshold: 0.25 }).observe(video);
  } else if (wanted) {
    play();
  }
  show();
});

export {};
