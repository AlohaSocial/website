/* Command-palette search. The index is a small JSON file of titles,
   descriptions and headings — the documentation itself is never shipped. */
(function () {
  var dialog = document.getElementById("site-search");
  if (!dialog) return;

  var openers = document.querySelectorAll("[data-search-open]");
  var input = dialog.querySelector("[data-search-input]");
  var list = dialog.querySelector("[data-search-results]");
  var count = dialog.querySelector("[data-search-count]");
  var empty = dialog.querySelector("[data-search-empty]");
  var closeButton = dialog.querySelector("[data-search-close]");
  var restoreFocus = null;
  var entries = null;
  var loading = null;
  var results = [];
  var active = 0;

  var STARTERS = ["/", "/get-started/", "/why/", "/features/", "/docs/", "/servers/", "/clients/", "/install/"];
  var DEFAULT_LIMIT = 8;

  var normalise = function (value) {
    return String(value || "").toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "");
  };

  function fieldScore(field, token) {
    var text = normalise(field);
    if (!text) return 0;
    if (text === token) return 100;
    var at = text.indexOf(token);
    if (at === -1) return 0;
    var wordStart = at === 0 || /[\s/—–-]/.test(text[at - 1]);
    if (wordStart && text.startsWith(token)) return 80;
    if (wordStart) return 60;
    return 35;
  }

  function scoreEntry(entry, tokens) {
    var total = 0;
    for (var i = 0; i < tokens.length; i++) {
      var token = tokens[i];
      var title = fieldScore(entry.title, token);
      var heading = 0;
      (entry.headings || []).forEach(function (item) {
        heading = Math.max(heading, fieldScore(item, token));
      });
      heading *= 0.5;
      var description = fieldScore(entry.description, token) * 0.4;
      var path = fieldScore(entry.path, token) * 0.3;
      var best = Math.max(title, heading, description, path);
      if (best === 0) return 0;
      total += best;
    }
    return total;
  }

  function score(entry, tokens) {
    return scoreEntry(entry, tokens);
  }

  function sectionOf(entry) {
    if (entry.section === "Features") return { id: "features", label: "Features" };
    if (entry.kind === "docs") return { id: "docs", label: entry.section };
    return { id: "site", label: "On this site" };
  }

  function run(query) {
    if (!entries) return [];
    var tokens = normalise(query).split(/\s+/).filter(Boolean);
    if (!tokens.length) {
      var byPath = {};
      entries.forEach(function (entry) { if (!byPath[entry.path]) byPath[entry.path] = entry; });
      return STARTERS.map(function (path) { return byPath[path]; })
        .filter(Boolean)
        .map(function (entry) { return { entry: entry, score: 0 }; });
    }
    return entries
      .map(function (entry) { return { entry: entry, score: score(entry, tokens) }; })
      .filter(function (result) { return result.score > 0; })
      .sort(function (a, b) {
        return b.score - a.score ||
          a.entry.title.length - b.entry.title.length ||
          a.entry.path.localeCompare(b.entry.path);
      })
      .slice(0, DEFAULT_LIMIT);
  }

  function load() {
    if (entries) return Promise.resolve(entries);
    if (!loading) {
      loading = fetch("/search-index.json")
        .then(function (response) { return response.json(); })
        .then(function (data) { entries = data; return entries; })
        .catch(function () { entries = []; return entries; });
    }
    return loading;
  }

  function mark(label, query) {
    var token = (query.trim().split(/\s+/)[0] || "").toLowerCase();
    var wrap = document.createElement("span");
    var at = token ? label.toLowerCase().indexOf(token) : -1;
    if (at === -1) {
      wrap.textContent = label;
      return wrap;
    }
    wrap.appendChild(document.createTextNode(label.slice(0, at)));
    var highlighted = document.createElement("mark");
    highlighted.className = "rounded-sm bg-coral-soft px-0.5 text-coral";
    highlighted.textContent = label.slice(at, at + token.length);
    wrap.appendChild(highlighted);
    wrap.appendChild(document.createTextNode(label.slice(at + token.length)));
    return wrap;
  }

  function render() {
    var query = input.value;
    list.textContent = "";
    empty.hidden = results.length > 0;

    var groups = [];
    results.forEach(function (result, index) {
      var section = sectionOf(result.entry);
      var last = groups[groups.length - 1];
      if (last && last.id === section.id) last.items.push({ result: result, index: index });
      else groups.push({ id: section.id, label: section.label, items: [{ result: result, index: index }] });
    });

    groups.forEach(function (group) {
      var wrapper = document.createElement("div");
      wrapper.setAttribute("role", "group");
      wrapper.setAttribute("aria-label", group.label);
      var heading = document.createElement("p");
      heading.className = "px-4 pt-3 pb-1.5 font-mono text-[11px] tracking-[0.12em] text-muted uppercase";
      heading.textContent = group.label;
      wrapper.appendChild(heading);

      group.items.forEach(function (item) {
        var link = document.createElement("a");
        link.href = item.result.entry.path;
        link.id = "search-result-" + item.index;
        link.dataset.index = String(item.index);
        link.setAttribute("role", "option");
        link.setAttribute("aria-selected", String(item.index === active));
        link.className = "flex items-center gap-3 px-4 py-2.5 text-[14.5px] transition " +
          (item.index === active ? "bg-coral-soft text-ink-strong" : "text-ink");
        link.addEventListener("mouseenter", function () { setActive(item.index); });
        link.addEventListener("click", close);

        var icon = document.createElement("span");
        icon.setAttribute("aria-hidden", "true");
        icon.className = "mt-px grid size-5 shrink-0 place-items-center rounded-full font-mono text-[10px] " +
          (item.index === active ? "bg-coral text-white" : "bg-surface-2 text-muted");
        icon.textContent = item.result.entry.kind === "docs" ? "#" : "·";

        var text = document.createElement("span");
        text.className = "min-w-0 flex-1";
        var title = document.createElement("span");
        title.className = "block truncate font-semibold";
        title.appendChild(mark(item.result.entry.title, query));
        var description = document.createElement("span");
        description.className = "block truncate text-[13px] text-muted";
        description.textContent = item.result.entry.description;
        text.appendChild(title);
        text.appendChild(description);

        link.appendChild(icon);
        link.appendChild(text);
        wrapper.appendChild(link);
      });

      list.appendChild(wrapper);
    });

    count.textContent = query
      ? results.length + " result" + (results.length === 1 ? "" : "s")
      : results.length + " pages to start with";
    input.setAttribute("aria-activedescendant", results[active] ? "search-result-" + active : "");
  }

  function setActive(index) {
    active = index;
    Array.prototype.forEach.call(list.querySelectorAll("[data-index]"), function (node) {
      var isActive = Number(node.dataset.index) === active;
      node.setAttribute("aria-selected", String(isActive));
      node.className = "flex items-center gap-3 px-4 py-2.5 text-[14.5px] transition " +
        (isActive ? "bg-coral-soft text-ink-strong" : "text-ink");
      var badge = node.firstElementChild;
      if (badge) {
        badge.className = "mt-px grid size-5 shrink-0 place-items-center rounded-full font-mono text-[10px] " +
          (isActive ? "bg-coral text-white" : "bg-surface-2 text-muted");
      }
    });
    var current = list.querySelector('[data-index="' + active + '"]');
    if (current && current.scrollIntoView) current.scrollIntoView({ block: "nearest" });
  }

  function update() {
    results = run(input.value);
    if (active >= results.length) active = 0;
    render();
  }

  function open() {
    restoreFocus = document.activeElement;
    dialog.hidden = false;
    dialog.classList.add("is-open");
    document.body.style.overflow = "hidden";
    load().then(function () { update(); input.focus(); input.select(); });
  }

  function close() {
    dialog.hidden = true;
    dialog.classList.remove("is-open");
    document.body.style.overflow = "";
    input.value = "";
    results = [];
    active = 0;
    if (restoreFocus && restoreFocus.focus) restoreFocus.focus();
  }

  openers.forEach(function (button) { button.addEventListener("click", open); });
  if (closeButton) closeButton.addEventListener("click", close);

  dialog.addEventListener("mousedown", function (event) {
    if (event.target === dialog) close();
  });

  input.addEventListener("input", function () {
    active = 0;
    update();
  });

  input.addEventListener("keydown", function (event) {
    if (event.key === "Escape") { event.preventDefault(); close(); return; }
    if (!results.length) return;
    if (event.key === "ArrowDown") { event.preventDefault(); setActive((active + 1) % results.length); }
    else if (event.key === "ArrowUp") { event.preventDefault(); setActive((active - 1 + results.length) % results.length); }
    else if (event.key === "Home") { event.preventDefault(); setActive(0); }
    else if (event.key === "End") { event.preventDefault(); setActive(results.length - 1); }
    else if (event.key === "Enter") {
      event.preventDefault();
      var target = results[active];
      if (target) { close(); window.location.assign(target.entry.path); }
    }
  });

  document.addEventListener("keydown", function (event) {
    var target = event.target;
    var typing = target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable === true);
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      if (dialog.hidden) open(); else close();
      return;
    }
    if (event.key === "/" && !typing && dialog.hidden) {
      event.preventDefault();
      open();
    }
  });

  load();
})();
