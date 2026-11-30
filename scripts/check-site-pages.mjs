#!/usr/bin/env node
// Static checks for the site pages (index.html, art.html, 404.html).
// Run: node scripts/check-site-pages.mjs  (exits 1 on any failure)
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pages = ["index.html", "art.html", "404.html"];
const failures = [];
const fail = (page, msg) => failures.push(`${page}: ${msg}`);

// Opening tags with their attributes, decoded enough for these checks.
// Quoted values may hold raw "<p>" (testimonial quotes), so values are matched as whole quoted strings.
const tags = (html) => [...html.matchAll(/<([a-zA-Z][\w-]*)((?:\s+[\w:-]+(?:="[^"]*")?)*)\s*\/?>/g)].map((m) => {
  const attrs = {};
  for (const a of m[2].matchAll(/([\w:-]+)(?:="([^"]*)")?/g)) attrs[a[1]] = a[2] ?? "";
  return { name: m[1].toLowerCase(), attrs };
});

for (const page of pages) {
  const html = readFileSync(path.join(root, page), "utf8");
  const all = tags(html);

  // Text is at least 12 px (spec point 2, C3, J5).
  for (const m of html.matchAll(/font-size:\s*(\d+(?:\.\d+)?)px/g)) {
    if (parseFloat(m[1]) < 12) fail(page, `font-size ${m[1]}px is under 12 px`);
  }

  // Every English text and hidden name has a Ukrainian one (J13).
  for (const t of all) {
    const a = t.attrs;
    if ("data-en" in a && !("data-ua" in a)) fail(page, `<${t.name}> data-en="${a["data-en"].slice(0, 40)}" has no data-ua`);
    if ("data-en-aria" in a && !("data-ua-aria" in a)) fail(page, `<${t.name}> data-en-aria="${a["data-en-aria"]}" has no data-ua-aria`);
    if ("data-aria-en" in a && !("data-aria-ua" in a)) fail(page, `<${t.name}> data-aria-en="${a["data-aria-en"]}" has no data-aria-ua`);
  }

  // Let's Talk is «Поговорімо» in Ukrainian (H4).
  if (html.includes("Зв’язок")) fail(page, "old Ukrainian label «Зв’язок» is still used");

  // Language switch reads EN / УКР (B14).
  for (const t of all) {
    if (/-lang-ua$/.test(t.attrs.id || "")) {
      const m = html.match(new RegExp(`id="${t.attrs.id}"[^>]*>([^<]*)<`));
      if (m && m[1] !== "УКР") fail(page, `#${t.attrs.id} reads "${m[1]}", expected "УКР"`);
    }
  }

  // Arrows in link and button labels are hidden from screen readers (G7).
  for (const t of all) {
    if (t.name !== "a" && t.name !== "button") continue;
    for (const key of ["data-en", "data-ua"]) {
      const v = t.attrs[key];
      if (v == null) continue;
      const bare = v.replace(/&lt;span aria-hidden=&quot;true&quot;&gt;[^&]*&lt;\/span&gt;/g, "");
      if (/[→←↓↗]/.test(bare)) fail(page, `<${t.name}> ${key}="${v.slice(0, 50)}" has an arrow outside an aria-hidden span`);
    }
  }
}

if (failures.length) {
  console.error(failures.join("\n"));
  console.error(`\n${failures.length} problem(s) in the site pages.`);
  process.exit(1);
}
console.log(`Site page checks passed: ${pages.join(", ")}.`);
