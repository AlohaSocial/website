// Release downloads on /clients (layouts/clients.html). GitHub names each
// desktop file after its version (AlohaSocial-1.0.0-windows-x86_64-setup.exe),
// so a fixed link goes stale. This asks the GitHub API for the newest release
// of the repo in data-release-repo and points every [data-release-asset] link
// at the file whose name ends with its suffix. The links start as the releases
// page and stay there when the request fails. The Linux button with
// data-download-dialog opens the format picker.

const releaseDownloads = () => {
  const holder = document.querySelector("[data-release-repo]");
  if (!holder) return;
  const links = [...document.querySelectorAll("[data-release-asset]")];
  if (!links.length) return;

  const repo = holder.dataset.releaseRepo;
  const cacheKey = `aloha-release:${repo}`;
  const maxAge = 10 * 60 * 1000;

  const readCache = () => {
    try {
      const cached = JSON.parse(sessionStorage.getItem(cacheKey));
      if (cached && Date.now() - cached.time < maxAge && Array.isArray(cached.assets)) {
        return cached.assets;
      }
    } catch {
      /* ignore a broken cache */
    }
    return null;
  };

  const writeCache = (assets) => {
    try {
      sessionStorage.setItem(cacheKey, JSON.stringify({ time: Date.now(), assets }));
    } catch {
      /* storage may be unavailable */
    }
  };

  const load = async () => {
    const cached = readCache();
    if (cached) return cached;
    const response = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, {
      headers: { Accept: "application/vnd.github+json" },
    });
    if (!response.ok) throw new Error(`GitHub API answered ${response.status}`);
    const release = await response.json();
    const assets = (release.assets || [])
      .filter((asset) => asset && asset.name && asset.browser_download_url)
      .map((asset) => ({ name: asset.name, url: asset.browser_download_url }));
    writeCache(assets);
    return assets;
  };

  const apply = (assets) => {
    links.forEach((link) => {
      const suffix = link.dataset.releaseAsset;
      const asset = assets.find((candidate) => candidate.name.endsWith(suffix));
      if (asset) link.href = asset.url;
    });
  };

  load().then(apply).catch(() => {
    /* keep the releases page links */
  });
};

// A click on a [data-download-dialog] button opens the <dialog> with that id.
// Without JavaScript, the button is a plain link to the releases page.
const downloadDialogs = () => {
  document.querySelectorAll("[data-download-dialog]").forEach((trigger) => {
    const dialog = document.getElementById(trigger.dataset.downloadDialog);
    if (!dialog || typeof dialog.showModal !== "function") return;
    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      dialog.showModal();
    });
    dialog.querySelectorAll("[data-download-close]").forEach((button) =>
      button.addEventListener("click", () => dialog.close()),
    );
    dialog.querySelectorAll("[data-release-asset]").forEach((link) =>
      link.addEventListener("click", () => dialog.close()),
    );
    // A click on the backdrop targets the dialog itself; its content sits in
    // .download-dialog-body, so such a click closes it.
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
  });
};

releaseDownloads();
downloadDialogs();
