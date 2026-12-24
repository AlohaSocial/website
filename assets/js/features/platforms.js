// Platform picker on /clients (layouts/clients.html): the download tiles are
// grouped by platform (Web app, Android, Apple, Desktop, Terminal). The tabs
// are hidden in the HTML and every group is visible, so without JavaScript
// all tiles stay on the page. With JavaScript the tabs appear and only the
// tiles of the chosen platform are shown.

const platformPickers = () => {
  document.querySelectorAll("[data-platform-picker]").forEach((picker) => {
    const tabs = picker.querySelector("[data-platform-tabs]");
    const buttons = [...picker.querySelectorAll("[data-platform-tab]")];
    const panels = [...picker.querySelectorAll("[data-platform-panel]")];
    if (!tabs || !buttons.length || !panels.length) return;

    const select = (id, focus = false) => {
      buttons.forEach((button) => {
        const active = button.dataset.platformTab === id;
        button.setAttribute("aria-selected", String(active));
        button.tabIndex = active ? 0 : -1;
        if (active && focus) button.focus();
      });
      panels.forEach((panel) => {
        panel.hidden = panel.dataset.platformPanel !== id;
      });
    };

    const initial = buttons.find((button) => button.getAttribute("aria-selected") === "true") || buttons[0];
    select(initial.dataset.platformTab);
    tabs.hidden = false;
    picker.dataset.platformPickerReady = "";

    buttons.forEach((button, index) => {
      button.addEventListener("click", () => select(button.dataset.platformTab));
      button.addEventListener("keydown", (event) => {
        let next = null;
        if (event.key === "ArrowRight") next = buttons[(index + 1) % buttons.length];
        else if (event.key === "ArrowLeft") next = buttons[(index - 1 + buttons.length) % buttons.length];
        else if (event.key === "Home") next = buttons[0];
        else if (event.key === "End") next = buttons[buttons.length - 1];
        if (!next) return;
        event.preventDefault();
        select(next.dataset.platformTab, true);
      });
    });
  });
};

platformPickers();
