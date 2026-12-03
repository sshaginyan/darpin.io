#!/usr/bin/env node
/**
 * Post-build verification for darpin.io.
 *
 *   npm run build && npm run verify
 *
 * Checks the generated site in ./dist for:
 *   1. Broken internal links
 *   2. Banned marketing phrases
 *   3. Fabricated-credential and placeholder text
 *   4. Basic SEO and accessibility invariants per page
 *
 * Exits non-zero on any failure so it can gate a deploy.
 */
import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { join, relative } from "node:path";

const DIST = new URL("../dist/", import.meta.url).pathname;

const BANNED_PHRASES = [
  "cutting-edge",
  "cutting edge",
  "unlocking the power",
  "revolutioniz",
  "seamless",
  "unparalleled",
  "world-class",
  "best-in-class",
  "game-changing",
  "next-generation",
  "synerg",
  "leverage our",
];

// Text that must never appear in rendered output while credentials are unverified.
const PLACEHOLDER_PATTERNS = [
  /\bpending\b/i,
  /\bTBD\b/,
  /to be determined/i,
  /lorem ipsum/i,
  /replace this/i,
  /\bplaceholder\b/i,
  /\bTODO\b/,
];

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...walk(p));
    else out.push(p);
  }
  return out;
}

const htmlFiles = walk(DIST).filter((f) => f.endsWith(".html"));
const errors = [];
const fail = (file, msg) => errors.push(`${relative(DIST, file)}: ${msg}`);

/** Resolve a site-relative href to a file that must exist in dist. */
function targetExists(href) {
  const clean = href.split("#")[0].split("?")[0];
  if (clean === "" || clean === "/") return true;
  const path = clean.replace(/^\//, "");
  return (
    existsSync(join(DIST, path)) && !statSync(join(DIST, path)).isDirectory()
      ? true
      : existsSync(join(DIST, path, "index.html")) || existsSync(join(DIST, `${path}.html`))
  );
}

/** Strip scripts, styles, and JSON-LD so we only inspect visible copy. */
function visibleText(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ");
}

for (const file of htmlFiles) {
  const html = readFileSync(file, "utf8");
  const text = visibleText(html);
  const lower = text.toLowerCase();
  const is404 = file.endsWith("404.html");

  // 1. Internal links
  for (const m of html.matchAll(/<a\s[^>]*href="([^"]+)"/gi)) {
    const href = m[1];
    if (/^(https?:|mailto:|tel:|#)/.test(href)) continue;
    if (!targetExists(href)) fail(file, `broken internal link -> ${href}`);
  }

  // 2. Banned phrases
  for (const phrase of BANNED_PHRASES) {
    if (lower.includes(phrase)) fail(file, `banned phrase "${phrase}"`);
  }

  // 3. Placeholder text
  for (const re of PLACEHOLDER_PATTERNS) {
    if (re.test(text)) fail(file, `placeholder/unfinished text matches ${re}`);
  }

  // 4. SEO + a11y invariants
  if (!/<title>[^<]{5,}<\/title>/.test(html)) fail(file, "missing or empty <title>");
  if (!/<meta name="description" content="[^"]{20,}"/.test(html))
    fail(file, "missing or short meta description");
  if (!is404 && !/<link rel="canonical"/.test(html)) fail(file, "missing canonical link");
  if (!/<html lang="en"/.test(html)) fail(file, "missing html lang");
  if (!/property="og:title"/.test(html)) fail(file, "missing og:title");
  if (!/type="application\/ld\+json"/.test(html)) fail(file, "missing JSON-LD");
  if (!/id="main"/.test(html)) fail(file, "missing #main landmark");
  if (!/class="skip-link"/.test(html)) fail(file, "missing skip link");

  const h1s = [...html.matchAll(/<h1[\s>]/g)].length;
  if (h1s !== 1) fail(file, `expected exactly 1 <h1>, found ${h1s}`);

  for (const m of html.matchAll(/<img\b[^>]*>/gi)) {
    if (!/\balt=/.test(m[0])) fail(file, "<img> without alt");
  }
  // External links that open a new tab must be noopener.
  for (const m of html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/gi)) {
    if (!/rel="[^"]*noopener/.test(m[0])) fail(file, "target=_blank without rel=noopener");
  }
}

// Required top-level files
for (const f of ["robots.txt", "sitemap-index.xml", "favicon.svg", "og-image.png", "_headers", "404.html"]) {
  if (!existsSync(join(DIST, f))) errors.push(`dist/${f}: required file is missing`);
}

console.log(`Checked ${htmlFiles.length} HTML pages.`);
if (errors.length) {
  console.error(`\n${errors.length} problem(s):\n`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log("All checks passed.");
