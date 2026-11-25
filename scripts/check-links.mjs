#!/usr/bin/env node
/**
 * Check every internal link and asset reference in the built site.
 *
 * Pages are published as `<route>/index.html`, so a page link must end in a
 * trailing slash: `/why/`, not `/why` (which only works through a server
 * redirect) and not `/why.html`. Anything else counts as a broken reference.
 * External links, anchors, mailto: and tel: are ignored.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const PUBLIC = path.join(ROOT, "public");

if (!fs.existsSync(PUBLIC)) {
  console.error("check-links: public/ does not exist — run `npm run build` first");
  process.exit(1);
}

function walk(dir) {
  const found = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const entryPath = path.join(dir, entry.name);
    if (entry.isDirectory()) found.push(...walk(entryPath));
    else if (entry.name.endsWith(".html")) found.push(entryPath);
  }
  return found;
}

/* Paths that belong to the running application, not to this static site.
   Upstream documentation links to them, and there is no page to build. */
const APP_PATHS = [/^\/(login|logout|apps\/|index\.php\/|ocs\/)/];

const stat = (target) => {
  try {
    return fs.statSync(path.join(PUBLIC, target));
  } catch {
    return null;
  }
};

const verdict = (target) => {
  let clean;
  try {
    clean = decodeURIComponent(target.split("#")[0].split("?")[0]);
  } catch {
    return "malformed";
  }
  if (!clean.startsWith("/")) return "ok";
  if (APP_PATHS.some((pattern) => pattern.test(clean))) return "ok";

  const rel = clean.slice(1);
  if (rel && stat(rel)?.isFile()) return "ok";
  if (!rel && stat("index.html")?.isFile()) return "ok";

  if (rel && stat(rel)?.isDirectory() && stat(path.join(rel, "index.html"))?.isFile())
    return clean.endsWith("/") ? "ok" : "missing-trailing-slash";

  return "missing";
};

const pages = walk(PUBLIC);
const broken = [];
let checked = 0;

for (const page of pages) {
  const html = fs.readFileSync(page, "utf8");
  const relative = path.relative(PUBLIC, page);
  for (const match of html.matchAll(/(?:href|src)=(?:"([^"]+)"|'([^']+)'|([^\s>]+))/g)) {
    const target = match[1] ?? match[2] ?? match[3];
    if (!target.startsWith("/") || target.startsWith("//")) continue;
    checked += 1;
    const result = verdict(target);
    if (result !== "ok") broken.push({ page: relative, target, result });
  }
}

for (const { page, target, result } of broken.slice(0, 60)) {
  console.error(`  ${page} → ${target} (${result})`);
}

if (broken.length) {
  console.error(`check-links: ${broken.length} broken internal reference(s) across ${pages.length} page(s)`);
  process.exit(1);
}

console.log(`check-links: ${checked} internal references across ${pages.length} page(s), all resolved`);
