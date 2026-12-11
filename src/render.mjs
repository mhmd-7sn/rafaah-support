const ORIGIN = "https://support.rafaah.ai";

const ui = {
  en: {
    skip: "Skip to content",
    menu: "Menu",
    close: "Close",
    searchLabel: "Search help articles",
    searchPlaceholder: "Search help",
    onThisPage: "On this page",
    openApp: "Open app",
    topics: "Topics",
    support: "Support",
    footer:
      "Help for RAFAAH.ai. This guide describes the product and does not show anyone’s account data.",
    next: "Next",
    prev: "Previous",
    noResults: "No articles match that search.",
    searchError: "Search could not be loaded.",
    openInApp: "Open this page in the app",
    langLabel: "Language",
  },
  ar: {
    skip: "تخطَّ إلى المحتوى",
    menu: "القائمة",
    close: "إغلاق",
    searchLabel: "ابحث في مقالات الدليل",
    searchPlaceholder: "ابحث في الدليل",
    onThisPage: "في هذه الصفحة",
    openApp: "افتح التطبيق",
    topics: "المواضيع",
    support: "الدعم",
    footer: "دليل استخدام RAFAAH.ai. يشرح هذا الموقع المنتج ولا يعرض بيانات أي حساب.",
    next: "التالي",
    prev: "السابق",
    noResults: "لا توجد مقالات مطابقة.",
    searchError: "تعذّر تحميل البحث.",
    openInApp: "افتح هذه الصفحة في التطبيق",
    langLabel: "اللغة",
  },
};

export function pageHref(lang, slug, hash = "") {
  const base = slug ? `/${lang}/${slug}/` : `/${lang}/`;
  return hash ? `${base}#${hash}` : base;
}

export function resolveLinks(html, lang) {
  return html.replace(/\{\{([^}]+)\}\}/g, (_, token) => {
    if (token.startsWith("app:")) {
      return `https://app.rafaah.ai/${lang}${token.slice(4)}`;
    }
    const hashAt = token.indexOf("#");
    const slug = (hashAt === -1 ? token : token.slice(0, hashAt)).replace(/^\//, "");
    const hash = hashAt === -1 ? "" : token.slice(hashAt + 1);
    return pageHref(lang, slug === "home" ? "" : slug, hash);
  });
}

function blockToHtml(block) {
  switch (block.type) {
    case "p":
      return `<p>${block.html}</p>`;
    case "h3":
      return `<h3>${block.html}</h3>`;
    case "ol":
      return `<ol class="steps">${block.items.map((item) => `<li>${item}</li>`).join("")}</ol>`;
    case "ul":
      return `<ul>${block.items.map((item) => `<li>${item}</li>`).join("")}</ul>`;
    case "note":
      return `<aside class="callout${block.tone === "warn" ? " warn" : ""}">${block.html}</aside>`;
    case "table": {
      const head = block.headers.map((cell) => `<th scope="col">${cell}</th>`).join("");
      const body = block.rows
        .map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`)
        .join("");
      const caption = block.caption ? `<caption>${block.caption}</caption>` : "";
      return `<div class="table-wrap"><table>${caption}<thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
    }
    case "figure":
      return `<figure><img src="${block.src}" alt="${escapeAttr(block.alt)}" width="1920" height="1072" loading="lazy"><figcaption>${block.caption}</figcaption></figure>`;
    case "cards":
      return `<div class="card-grid">${block.items
        .map(
          (item) =>
            `<a class="card-link" href="${item.href}"><strong>${item.title}</strong><span>${item.text}</span></a>`,
        )
        .join("")}</div>`;
    default:
      throw new Error(`Unknown block type: ${block.type}`);
  }
}

function escapeAttr(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;");
}

export const iconLinks = `<link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48">
  <link rel="icon" href="/favicon-32.png" type="image/png" sizes="32x32">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  <link rel="icon" href="/icon-192.png" type="image/png" sizes="192x192">
  <link rel="icon" href="/icon-512.png" type="image/png" sizes="512x512">`;

function logo() {
  return `<img class="mark" src="/assets/logo-128.png" srcset="/assets/logo-128.png 128w, /assets/logo-256.png 256w" sizes="2.05rem" width="128" height="127" alt="RAFAAH.ai">`;
}

export function renderPage({ lang, page, pages }) {
  const t = ui[lang];
  const dir = lang === "ar" ? "rtl" : "ltr";
  const other = lang === "ar" ? "en" : "ar";
  const canonical = `${ORIGIN}${pageHref(lang, page.slug)}`;
  const index = pages.findIndex((item) => item.slug === page.slug);
  const prev = index > 0 ? pages[index - 1] : null;
  const next = index < pages.length - 1 ? pages[index + 1] : null;

  const toc = page.sections
    .map((section) => `<li><a href="#${section.id}">${section.title}</a></li>`)
    .join("");

  const nav = pages
    .map((item) => {
      const current = item.slug === page.slug ? ` aria-current="page"` : "";
      return `<li><a href="${pageHref(lang, item.slug)}"${current}>${item.nav}</a></li>`;
    })
    .join("");

  const sections = page.sections
    .map((section) => {
      const blocks = section.blocks.map(blockToHtml).join("\n");
      return `<section id="${section.id}"><h2>${section.title}</h2>${blocks}</section>`;
    })
    .join("\n");

  const appButton = page.appPath
    ? `<p class="app-jump"><a href="https://app.rafaah.ai/${lang}${page.appPath}">${t.openInApp}</a></p>`
    : "";

  const pager = `<nav class="pager" aria-label="${lang === "ar" ? "صفحات الدليل" : "Guide pages"}">
    ${prev ? `<a class="pager-prev" href="${pageHref(lang, prev.slug)}"><span>${t.prev}</span><strong>${prev.nav}</strong></a>` : `<span></span>`}
    ${next ? `<a class="pager-next" href="${pageHref(lang, next.slug)}"><span>${t.next}</span><strong>${next.nav}</strong></a>` : `<span></span>`}
  </nav>`;

  const html = `<!DOCTYPE html>
<html lang="${lang}" dir="${dir}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeAttr(page.title)} · RAFAAH.ai</title>
  <meta name="description" content="${escapeAttr(page.description)}">
  <link rel="canonical" href="${canonical}">
  <link rel="alternate" hreflang="en" href="${ORIGIN}${pageHref("en", page.slug)}">
  <link rel="alternate" hreflang="ar" href="${ORIGIN}${pageHref("ar", page.slug)}">
  <link rel="alternate" hreflang="x-default" href="${ORIGIN}${pageHref("en", page.slug)}">
  <meta property="og:title" content="${escapeAttr(page.title)} · RAFAAH.ai">
  <meta property="og:description" content="${escapeAttr(page.description)}">
  <meta property="og:locale" content="${lang === "ar" ? "ar" : "en"}">
  <meta property="og:url" content="${canonical}">
  ${iconLinks}
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&amp;family=Fraunces:opsz,wght@9..144,520;9..144,640&amp;family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&amp;family=Source+Sans+3:ital,wght@0,400;0,600;0,700;1,400&amp;display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/assets/site.css">
</head>
<body data-lang="${lang}" data-no-results="${escapeAttr(t.noResults)}" data-search-error="${escapeAttr(t.searchError)}">
  <a class="skip" href="#content">${t.skip}</a>
  <header class="site-header">
    <div class="header-inner">
      <a class="brand" href="${pageHref(lang, "")}">
        ${logo()}
        <span class="brand-text"><span class="brand-name">RAFAAH.ai</span><span class="brand-sub">${t.support}</span></span>
      </a>
      <form class="search" role="search" action="${pageHref(lang, "")}">
        <label class="sr-only" for="q">${t.searchLabel}</label>
        <input id="q" name="q" type="search" placeholder="${escapeAttr(t.searchPlaceholder)}" autocomplete="off" enterkeyhint="search">
        <div class="search-panel" hidden>
          <ul class="search-results" role="list"></ul>
        </div>
      </form>
      <div class="header-actions">
        <nav class="langs" aria-label="${t.langLabel}">
          <a href="${pageHref("en", page.slug)}" hreflang="en" lang="en"${lang === "en" ? ` aria-current="true"` : ""}>EN</a>
          <a href="${pageHref("ar", page.slug)}" hreflang="ar" lang="ar"${lang === "ar" ? ` aria-current="true"` : ""}>العربية</a>
        </nav>
        <a class="app-link" href="https://app.rafaah.ai">${t.openApp}</a>
      </div>
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="sidebar">${t.menu}</button>
    </div>
  </header>
  <div class="scrim" hidden></div>
  <div class="shell">
    <aside class="sidebar" id="sidebar">
      <p class="side-label">${t.topics}</p>
      <ul class="side-nav">${nav}</ul>
    </aside>
    <div class="main-wrap">
      <header class="page-head" id="content">
        <p class="kicker">${page.kicker}</p>
        <h1>${page.title}</h1>
        <p class="lede">${page.lede}</p>
        ${appButton}
      </header>
      <div class="main-grid">
        <nav class="toc" aria-label="${t.onThisPage}">
          <p class="side-label">${t.onThisPage}</p>
          <ol>${toc}</ol>
        </nav>
        <article>
          ${sections}
          ${pager}
        </article>
      </div>
    </div>
  </div>
  <footer class="site-footer">
    <div class="footer-inner">
      <p><strong>RAFAAH.ai</strong> · ${t.support}</p>
      <p>${t.footer}</p>
      <p class="footer-links"><a href="https://app.rafaah.ai">app.rafaah.ai</a> · <a href="${pageHref(other, page.slug)}" hreflang="${other}" lang="${other}">${other === "ar" ? "العربية" : "English"}</a></p>
    </div>
  </footer>
  <script src="/assets/site.js" defer></script>
</body>
</html>`;

  return resolveLinks(html, lang);
}

export function renderRoot() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>RAFAAH.ai Support</title>
  <meta http-equiv="refresh" content="0; url=/en/">
  <link rel="canonical" href="${ORIGIN}/en/">
  ${iconLinks}
  <script>location.replace("/en/");</script>
</head>
<body>
  <p><a href="/en/">English</a> · <a href="/ar/">العربية</a></p>
</body>
</html>`;
}

export function plainText(html) {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

export function sectionText(section) {
  return plainText(section.blocks.map(blockToHtml).join(" "));
}
