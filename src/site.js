const body = document.body;
const lang = body.dataset.lang || "en";
const form = document.querySelector(".search");
const input = document.querySelector("#q");
const panel = document.querySelector(".search-panel");
const list = document.querySelector(".search-results");
const toggle = document.querySelector(".nav-toggle");
const sidebar = document.querySelector("#sidebar");
const scrim = document.querySelector(".scrim");

function norm(value) {
  return value
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ؤ/g, "و")
    .replace(/ئ/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/[^\p{L}\p{N}\s]+/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function snippet(text, queryNorm) {
  const clean = text.replace(/\s+/g, " ").trim();
  const hay = norm(clean);
  const term = queryNorm.split(" ").find(Boolean) || "";
  const at = term ? hay.indexOf(term) : 0;
  const start = Math.max(0, at - 40);
  const slice = clean.slice(start, start + 160);
  return (start > 0 ? "… " : "") + slice + (start + 160 < clean.length ? " …" : "");
}

let index = null;
let indexError = false;

async function loadIndex() {
  if (index || indexError) return index;
  try {
    const response = await fetch("/search-index.json");
    if (!response.ok) throw new Error(String(response.status));
    index = await response.json();
  } catch {
    indexError = true;
    index = [];
  }
  return index;
}

function hideResults() {
  panel.hidden = true;
  list.innerHTML = "";
}

function showMessage(text) {
  panel.querySelector(".search-empty")?.remove();
  panel.hidden = false;
  list.innerHTML = "";
  const p = document.createElement("p");
  p.className = "search-empty";
  p.textContent = text;
  panel.append(p);
}

function renderResults(items, queryNorm) {
  panel.querySelector(".search-empty")?.remove();
  list.innerHTML = "";
  if (!items.length) {
    showMessage(body.dataset.noResults || "");
    return;
  }
  panel.hidden = false;
  for (const item of items) {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = item.url;
    const title = document.createElement("strong");
    const badge = document.createElement("span");
    badge.className = "lang-tag";
    badge.textContent = item.lang === "ar" ? "AR" : "EN";
    title.append(badge, document.createTextNode(item.section ? `${item.title} — ${item.section}` : item.title));
    const preview = document.createElement("span");
    preview.textContent = snippet(item.text, queryNorm);
    a.append(title, preview);
    li.append(a);
    list.append(li);
  }
}

async function search() {
  const query = input.value.trim();
  const queryNorm = norm(query);
  if (queryNorm.length < 2) {
    hideResults();
    return;
  }
  await loadIndex();
  if (indexError) {
    showMessage(body.dataset.searchError || "");
    return;
  }
  const terms = queryNorm.split(" ").filter(Boolean);
  const scored = [];
  for (const item of index) {
    const hay = norm(`${item.title} ${item.section} ${item.text}`);
    if (!terms.every((term) => hay.includes(term))) continue;
    let score = item.lang === lang ? 3 : 0;
    const titleHay = norm(`${item.title} ${item.section}`);
    if (terms.every((term) => titleHay.includes(term))) score += 5;
    scored.push({ item, score });
  }
  scored.sort((a, b) => b.score - a.score);
  renderResults(scored.slice(0, 8).map((entry) => entry.item), queryNorm);
}

let timer = 0;
input?.addEventListener("input", () => {
  clearTimeout(timer);
  timer = setTimeout(search, 80);
});
form?.addEventListener("submit", (event) => {
  event.preventDefault();
  search();
});

document.addEventListener("click", (event) => {
  if (!form?.contains(event.target)) hideResults();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "/" && event.target !== input && !event.metaKey && !event.ctrlKey) {
    const tag = event.target?.tagName;
    if (tag !== "INPUT" && tag !== "TEXTAREA") {
      event.preventDefault();
      input?.focus();
    }
  }
  if (event.key === "Escape") {
    hideResults();
    closeMenu();
  }
  if (!panel || panel.hidden) return;
  const links = [...list.querySelectorAll("a")];
  if (event.key === "ArrowDown" && document.activeElement === input) {
    event.preventDefault();
    links[0]?.focus();
    return;
  }
  if (event.key === "ArrowDown" || event.key === "ArrowUp") {
    const current = links.indexOf(document.activeElement);
    if (current === -1) return;
    event.preventDefault();
    const next = event.key === "ArrowDown" ? current + 1 : current - 1;
    if (next < 0) input.focus();
    else links[next]?.focus();
  }
});

function syncDrawerTop() {
  const header = document.querySelector(".site-header");
  if (header && sidebar) sidebar.style.top = `${header.offsetHeight}px`;
}

function closeMenu() {
  sidebar?.classList.remove("is-open");
  toggle?.setAttribute("aria-expanded", "false");
  if (scrim) scrim.hidden = true;
  document.body.style.overflow = "";
}

toggle?.addEventListener("click", () => {
  syncDrawerTop();
  const open = sidebar.classList.toggle("is-open");
  toggle.setAttribute("aria-expanded", open ? "true" : "false");
  scrim.hidden = !open;
  document.body.style.overflow = open ? "hidden" : "";
});
window.addEventListener("resize", syncDrawerTop);
syncDrawerTop();
scrim?.addEventListener("click", closeMenu);
sidebar?.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));

document.querySelectorAll(".langs a, .footer-links a[hreflang]").forEach((link) => {
  link.addEventListener("click", () => {
    if (location.hash) sessionStorage.setItem("rafaah-hash", location.hash);
  });
});

const savedHash = sessionStorage.getItem("rafaah-hash");
if (savedHash && !location.hash) {
  sessionStorage.removeItem("rafaah-hash");
  const target = document.querySelector(savedHash);
  if (target) location.hash = savedHash;
}
