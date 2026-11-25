#!/usr/bin/env node
/**
 * Check every internal link and asset reference in the built site.
 *
 * Scans public/**\/*.html for href/src attributes that point inside the site
 * and verifies that a file exists for each of them. External links, anchors,
 * mailto: and tel: are ignored.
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

const exists = (target) => {
  const clean = decodeURIComponent(target.split("#")[0].split("?")[0]);
  if (!clean.startsWith("/")) return true;
  if (APP_PATHS.some((pattern) => pattern.test(clean))) return true;
  const rel = clean.replace(/^\//, "");
  const candidates = rel === ""
    ? ["index.html"]
    : [rel, `${rel}.html`, path.join(rel, "index.html")];
  return candidates.some((candidate) => {
    const file = path.join(PUBLIC, candidate);
    try {
      return fs.statSync(file).isFile();
    } catch {
      return false;
    }
  });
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
    if (!exists(target)) broken.push({ page: relative, target });
  }
}

for (const { page, target } of broken.slice(0, 60)) {
  console.error(`  ${page} → ${target}`);
}

if (broken.length) {
  console.error(`check-links: ${broken.length} broken internal reference(s) across ${pages.length} page(s)`);
  process.exit(1);
}

console.log(`check-links: ${checked} internal references across ${pages.length} page(s), all resolved`);
