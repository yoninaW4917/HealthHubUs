#!/usr/bin/env node
/**
 * Post-build checks for the static export in ./out.
 *
 *   node scripts/verify-export.mjs [basePath]
 *
 * - every internal link, script, stylesheet and image resolves to a file
 * - both assistant links point at the original custom GPTs and launch from the homepage
 * - the former /assistants/ URL forwards to the homepage
 * - every blog article in src/content/blog was exported
 * - removed features (Live Chat, former team profile) are absent
 * - the original logo is byte-identical to the archived original
 * - every founder LinkedIn link uses the current profile URL
 */
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve("out");
const basePath = (process.argv[2] ?? process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");
const errors = [];
const fail = (msg) => errors.push(msg);

const ASSISTANTS = {
  NeuroRisk: "https://chatgpt.com/g/g-67aec1427d8c8191a96986f5527d9398-tumor-detector-h2u",
  MediQuery: "https://chatgpt.com/g/g-680d805043388191b4e35771152e0655-mediquery-h2u",
};
const FOUNDER_LINKEDIN = "https://www.linkedin.com/in/yoninaw";
const LOGO_SHA1 = "d28fdf0a5eb5d71fa2f3061df0c019e5d1085ea6";
const FORBIDDEN = [/live\s*chat/i, /live\s*support/i, /tony\s*yin/i, /wixstatic|wixsite\.com\/healthhubus\/(?!post)/i];

if (!fs.existsSync(root)) {
  console.error("out/ not found — run `npm run build` first.");
  process.exit(1);
}

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    const p = path.join(dir, d.name);
    return d.isDirectory() ? walk(p) : [p];
  });

const files = walk(root);
const htmlFiles = files.filter((f) => f.endsWith(".html"));

function resolveInternal(url) {
  let p = url.split("#")[0].split("?")[0];
  if (!p) return true;
  if (basePath) {
    if (!p.startsWith(basePath)) return false;
    p = p.slice(basePath.length) || "/";
  }
  const target = path.join(root, decodeURIComponent(p));
  return (
    (fs.existsSync(target) && fs.statSync(target).isFile()) ||
    fs.existsSync(path.join(target, "index.html")) ||
    fs.existsSync(`${target}.html`)
  );
}

for (const file of htmlFiles) {
  const rel = path.relative(root, file);
  const html = fs.readFileSync(file, "utf8");
  const visible = html.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<[^>]+>/g, " ");

  for (const re of FORBIDDEN) if (re.test(visible)) fail(`${rel}: contains forbidden content ${re}`);

  for (const [, attr, url] of html.matchAll(/\s(href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|tel:|data:|#)/.test(url)) continue;
    if (!url.startsWith("/")) continue;
    if (!resolveInternal(url)) fail(`${rel}: broken internal ${attr} → ${url}`);
  }
  for (const [url] of html.matchAll(/https?:\/\/(?:[a-z]+\.)?linkedin\.com\/in\/[^"'\s<>\\]*/g)) {
    if (url.replace(/\/$/, "") !== FOUNDER_LINKEDIN) fail(`${rel}: outdated LinkedIn profile URL ${url}`);
  }
  for (const [, url] of html.matchAll(/href="(https:\/\/chatgpt\.com\/[^"]+)"/g)) {
    if (!Object.values(ASSISTANTS).includes(url)) fail(`${rel}: unexpected ChatGPT link ${url}`);
  }
}

// both assistants can be launched straight from the homepage
const homeHtml = fs.readFileSync(path.join(root, "index.html"), "utf8");
for (const [name, url] of Object.entries(ASSISTANTS)) {
  if (!homeHtml.includes(`href="${url}"`)) fail(`homepage: missing launch link for ${name}`);
  if (!homeHtml.includes(`id="${name.toLowerCase()}"`)) fail(`homepage: missing #${name.toLowerCase()} anchor`);
}
if (!/911/.test(homeHtml)) fail("homepage: emergency guidance missing");

// the former /assistants/ URL still resolves and forwards to the homepage
const legacyHtml = fs.readFileSync(path.join(root, "assistants/index.html"), "utf8");
if (
  !legacyHtml.includes(`location.replace(\"${basePath}/\"`) &&
  !legacyHtml.includes(`location.replace("${basePath}/"`)
)
  fail("assistants page: missing redirect to the homepage");

// every article exported
const posts = fs.readdirSync("src/content/blog").filter((f) => /\.mdx?$/.test(f));
for (const f of posts) {
  const src = fs.readFileSync(path.join("src/content/blog", f), "utf8");
  const slug = src.match(/^slug:\s*"?([^"\n]+)"?/m)?.[1] ?? f.replace(/\.mdx?$/, "");
  if (!fs.existsSync(path.join(root, "blog", slug, "index.html"))) fail(`article not exported: ${slug}`);
}

// logo unchanged
const logo = path.join(root, "assets/branding/healthhubus-logo.png");
const sha = createHash("sha1").update(fs.readFileSync(logo)).digest("hex");
if (sha !== LOGO_SHA1) fail(`logo checksum changed (${sha})`);

for (const f of ["404.html", "sitemap.xml", "robots.txt"]) {
  if (!fs.existsSync(path.join(root, f))) fail(`missing ${f}`);
}

if (errors.length) {
  console.error(`✗ ${errors.length} problem(s):\n  ${errors.join("\n  ")}`);
  process.exit(1);
}
console.log(
  `✓ ${htmlFiles.length} pages, ${posts.length} articles, assistant links, logo checksum and removed content verified` +
    (basePath ? ` (base path ${basePath})` : ""),
);
