import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { pages as enPages } from "./src/content/en.mjs";
import { pages as arPages } from "./src/content/ar.mjs";
import { pageHref, renderPage, renderRoot, resolveLinks, sectionText } from "./src/render.mjs";

const root = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(root, "dist");

function assertSameShape(en, ar) {
  if (en.length !== ar.length) {
    throw new Error(`Page count differs: en ${en.length}, ar ${ar.length}`);
  }
  for (let i = 0; i < en.length; i += 1) {
    if (en[i].slug !== ar[i].slug) {
      throw new Error(`Slug mismatch at ${i}: ${en[i].slug} vs ${ar[i].slug}`);
    }
    const enIds = en[i].sections.map((section) => section.id).join(",");
    const arIds = ar[i].sections.map((section) => section.id).join(",");
    if (enIds !== arIds) {
      throw new Error(`Section ids differ for ${en[i].slug}\n  en: ${enIds}\n  ar: ${arIds}`);
    }
  }
}

function walk(dir, files = []) {
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) walk(full, files);
    else files.push(full);
  }
  return files;
}

function localPath(url) {
  const clean = url.split("#")[0].split("?")[0];
  if (!clean.startsWith("/")) return null;
  const rel = clean.replace(/^\//, "");
  if (rel.endsWith("/") || rel === "") return path.join(dist, rel, "index.html");
  return path.join(dist, rel);
}

assertSameShape(enPages, arPages);

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });
cpSync(path.join(root, "public"), dist, { recursive: true });
mkdirSync(path.join(dist, "assets"), { recursive: true });
cpSync(path.join(root, "src/site.css"), path.join(dist, "assets/site.css"));
cpSync(path.join(root, "src/site.js"), path.join(dist, "assets/site.js"));

const index = [];
const written = [];

for (const [lang, pages] of [
  ["en", enPages],
  ["ar", arPages],
]) {
  for (const page of pages) {
    const html = renderPage({ lang, page, pages });
    const outDir = path.join(dist, lang, page.slug);
    mkdirSync(outDir, { recursive: true });
    const outFile = path.join(outDir, "index.html");
    writeFileSync(outFile, html);
    written.push(outFile);

    index.push({
      lang,
      url: pageHref(lang, page.slug),
      title: page.title,
      section: "",
      text: resolveLinks(`${page.title}. ${page.lede}`, lang),
    });
    for (const section of page.sections) {
      index.push({
        lang,
        url: pageHref(lang, page.slug, section.id),
        title: page.title,
        section: section.title,
        text: resolveLinks(sectionText(section), lang),
      });
    }
  }
}

writeFileSync(path.join(dist, "index.html"), renderRoot());
writeFileSync(path.join(dist, "search-index.json"), JSON.stringify(index));

const urls = ["/", ...index.map((item) => item.url.split("#")[0])];
const unique = [...new Set(urls)].sort();
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${unique
  .map((url) => `  <url><loc>https://support.rafaah.ai${url === "/" ? "/en/" : url}</loc></url>`)
  .join("\n")}
</urlset>
`;
writeFileSync(path.join(dist, "sitemap.xml"), sitemap);

writeFileSync(
  path.join(dist, "404.html"),
  `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Page not found · RAFAAH.ai</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="/assets/site.css">
</head>
<body>
  <main class="shell">
    <div>
      <h1>Page not found</h1>
      <p><a href="/en/">English help</a> · <a href="/ar/">الدليل بالعربية</a> · <a href="https://app.rafaah.ai">app.rafaah.ai</a></p>
    </div>
  </main>
</body>
</html>
`,
);

const problems = [];
const hrefRe = /(?:href|src)="([^"]+)"/g;
const htmlFiles = walk(dist).filter((file) => file.endsWith(".html"));

for (const file of htmlFiles) {
  const html = readFileSync(file, "utf8");
  const rel = path.relative(dist, file);

  if (html.includes("{{")) problems.push(`${rel} has an unresolved link token`);
  if (/Mohammad|Admin Dashboard|Stripe Admin|AED 110K|110K/i.test(html)) {
    problems.push(`${rel} contains disallowed personal or staff content`);
  }
  if (/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(html)) {
    problems.push(`${rel} contains an email address`);
  }

  if (rel !== "index.html" && rel !== "404.html") {
    const isAr = rel.startsWith(`ar${path.sep}`) || rel.startsWith("ar/");
    if (isAr && !html.includes('dir="rtl"')) problems.push(`${rel} is missing dir=rtl`);
    if (!isAr && !html.includes('dir="ltr"')) problems.push(`${rel} is missing dir=ltr`);
    if (!html.includes("https://app.rafaah.ai")) problems.push(`${rel} is missing the app link`);
    if (!html.includes('href="/en/') && !html.includes('href="/en"')) problems.push(`${rel} has no English link`);
    if (!html.includes("/ar/")) problems.push(`${rel} has no Arabic link`);
  }

  for (const match of html.matchAll(hrefRe)) {
    const url = match[1];
    if (url.startsWith("https://") || url.startsWith("http://") || url.startsWith("mailto:")) continue;
    const hash = url.includes("#") ? url.slice(url.indexOf("#") + 1) : "";
    const withoutHash = hash ? url.slice(0, url.indexOf("#")) : url;
    if (!withoutHash || withoutHash.startsWith("#")) {
      if (hash && !html.includes(`id="${hash}"`)) problems.push(`${rel} broken anchor #${hash}`);
      continue;
    }
    const target = localPath(withoutHash);
    if (!target) {
      problems.push(`${rel} unusual url ${url}`);
      continue;
    }
    let targetHtml = "";
    try {
      targetHtml = readFileSync(target, "utf8");
    } catch {
      problems.push(`${rel} broken link ${url}`);
      continue;
    }
    if (hash && !targetHtml.includes(`id="${hash}"`)) problems.push(`${rel} broken anchor ${url}`);
  }
}

for (const item of index) {
  const target = localPath(item.url);
  try {
    statSync(target);
  } catch {
    problems.push(`search index missing ${item.url}`);
  }
  if (!item.text || item.text.includes("{{")) problems.push(`empty or unresolved search text for ${item.url}`);
}

const indexed = new Set(index.map((item) => item.url.split("#")[0]));
for (const page of enPages) {
  for (const lang of ["en", "ar"]) {
    const url = pageHref(lang, page.slug);
    if (!indexed.has(url)) problems.push(`missing search entry ${url}`);
  }
}

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}

console.log(`Built ${written.length} pages, ${index.length} search entries, ${htmlFiles.length} html files.`);
