#!/usr/bin/env node
// Static checks for the site pages (index.html, art.html, 404.html).
// Run: node scripts/check-site-pages.mjs  (exits 1 on any failure)
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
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
    if ("data-en-alt" in a && !("data-ua-alt" in a)) fail(page, `<${t.name}> data-en-alt="${a["data-en-alt"]}" has no data-ua-alt`);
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

  // The x-dc runtime drops a static hidden attribute, so closed things are hidden with CSS state instead.
  for (const t of all) if ("hidden" in t.attrs) fail(page, `<${t.name}${t.attrs.id ? " #" + t.attrs.id : ""}> uses a static hidden attribute`);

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

// Selected Work (point 5, H1-H3, G3, G6): 14 rows on laptop and on phones, all reachable by keyboard.
{
  const page = "index.html";
  const all = tags(readFileSync(path.join(root, page), "utf8"));
  const ids = new Set(all.map((t) => t.attrs.id).filter(Boolean));
  const lapRows = all.filter((t) => "data-work" in t.attrs && (t.attrs["aria-labelledby"] || "").startsWith("vf-wt-"));
  if (lapRows.length !== 14) fail(page, `laptop work list has ${lapRows.length} rows, expected 14`);
  for (const r of lapRows) {
    if (r.name === "a" && !r.attrs.href) fail(page, `laptop row ${r.attrs["aria-labelledby"]} is a link without href`);
    if (r.name !== "a" && r.attrs.tabindex !== "0") fail(page, `laptop row ${r.attrs["aria-labelledby"]} without a case is not focusable`);
    for (const ref of `${r.attrs["aria-labelledby"]} ${r.attrs["aria-describedby"] || ""}`.trim().split(/\s+/)) {
      if (!ids.has(ref)) fail(page, `laptop row points to missing id #${ref}`);
    }
  }
  const heads = all.filter((t) => "data-wbtn" in t.attrs);
  if (heads.length !== 14) fail(page, `phone work list has ${heads.length} row buttons, expected 14`);
  for (const h of heads) {
    if (h.name !== "button" || h.attrs["aria-expanded"] !== "false") fail(page, `phone row ${h.attrs["aria-controls"]} must start as a closed <button aria-expanded="false">`);
    if (!ids.has(h.attrs["aria-controls"])) fail(page, `phone row controls missing #${h.attrs["aria-controls"]}`);
  }
  const reads = all.filter((t) => (t.attrs["data-en-aria"] || "").startsWith("Read the story: "));
  if (reads.length !== 11) fail(page, `${reads.length} "Read the story" links have a project name, expected 11 (rows 01-11)`);
  for (const r of reads) if (!(r.attrs["data-ua-aria"] || "").startsWith("Читати історію: ")) fail(page, `"${r.attrs["data-en-aria"]}" has no Ukrainian name`);
}

// Hero (points 11, 12, 19, B4, C1, C2).
{
  const page = "index.html";
  const html = readFileSync(path.join(root, page), "utf8");
  const all = tags(html);
  const byId = (id) => all.find((t) => t.attrs.id === id);

  // Laptop: the hero grows with its text instead of filling the screen at a fixed height.
  const top = byId("top");
  if (!top || !/min-height:760px/.test(top.attrs.style || "") || /(^|[;\s])height:/.test(top.attrs.style || "")) fail(page, "#top must have min-height:760px and no fixed height (the page script sets what APPROACH needs)");

  // Laptop: the hint sits in a bar under the hero, ink pill with cream text, no magenta, no pulsing, with a close button.
  if (/#E5009C|#ffd0ee|vfHintBob|vfHintPulse/i.test(html)) fail(page, "old magenta pulsing hint is still there");
  const barAt = html.indexOf('id="vf-hero-bar"'), topEnd = html.indexOf("</section>", html.indexOf('id="top"'));
  if (barAt < 0 || barAt < topEnd) fail(page, "#vf-hero-bar must come after the hero section");
  const close = byId("vf-hint-close");
  if (!close || close.name !== "button" || close.attrs["data-en-aria"] !== "Hide the hint" || close.attrs["data-ua-aria"] !== "Сховати підказку") fail(page, "#vf-hint-close must be a button named Hide the hint / Сховати підказку");
  if (html.indexOf('id="vf-hint-pill"') < barAt) fail(page, "#vf-hint-pill must sit inside the hint bar");

  // Laptop: service numbers at full opacity.
  for (const n of ["01", "02", "03", "04"]) {
    const m = html.match(new RegExp(`letter-spacing:0\\.12em;([^"]*)">${n}</span>`));
    if (m && /opacity/.test(m[1])) fail(page, `hero service number ${n} is faded`);
  }

  // Phone: 03 (black) bottom left, 04 (yellow) bottom right, DOM order unchanged.
  const tiles = all.filter((t) => "data-mh-svc" in t.attrs);
  const t3 = tiles.find((t) => t.attrs["data-n"] === "03"), t4 = tiles.find((t) => t.attrs["data-n"] === "04");
  if (!t3 || !/grid-column:1; grid-row:4; background:#14110B/.test(t3.attrs.style)) fail(page, "phone tile 03 must be black at column 1, row 4");
  if (!t4 || !/grid-column:2; grid-row:4; background:var\(--yellow\)/.test(t4.attrs.style)) fail(page, "phone tile 04 must be yellow at column 2, row 4");

  // Phone: the tilt chip says when a tap is still needed, in both languages.
  for (const s of ["↻ Tap, then tilt", "↻ Натисни і нахиляй", "Tilt on ✓", "Нахил увімкнено ✓"]) if (!html.includes(s)) fail(page, `tilt chip text "${s}" is missing`);
}

// More about me (points 7, 8, 18, J3, B10, B11, C7).
{
  const page = "index.html";
  const html = readFileSync(path.join(root, page), "utf8");
  const all = tags(html);
  const byId = (id) => all.find((t) => t.attrs.id === id);

  // The panel opens to its real height and is inert while closed (no magic max-height).
  if (/#vf-about-panel\{[^}]*max-height/.test(html) || /#vf-about-panel\{\s*max-height/.test(html) || html.includes("max-height:4400px")) fail(page, "About panel still uses a fixed max-height");
  if (!html.includes('<div id="vf-about-panel">\n      <div data-about-inner="">')) fail(page, "About panel needs one [data-about-inner] wrapper for the grid-rows animation");
  if (!html.includes("aboutPanel.inert = !open")) fail(page, "closed About panel must be inert");

  // Cat: one toggle button named by its caption; the photo has an empty alt.
  const cat = byId("vf-cat-btn"), img = byId("vf-cat"), cap = byId("vf-cat-cap");
  if (!cat || cat.name !== "button" || cat.attrs["aria-pressed"] !== "false" || "aria-label" in cat.attrs) fail(page, "#vf-cat-btn must be a <button aria-pressed> without aria-label");
  if (!img || img.attrs.alt !== "") fail(page, "#vf-cat must have alt=\"\" (the caption names the button)");
  if (!cap || cap.attrs["data-en"] !== "My cat can smile. Pet him." || cap.attrs["data-ua"] !== "Мій кіт вміє усміхатися. Погладь його.") fail(page, "#vf-cat-cap must read My cat can smile. Pet him. / Мій кіт вміє усміхатися. Погладь його.");
  if (/hover or tap|tap to see it|наведи|торкнись, щоб побачити/.test(html)) fail(page, "old device-specific cat caption is still there");
  const catAt = html.indexOf('id="vf-cat-btn"');
  if (html.indexOf('id="vf-cat"') < catAt || html.indexOf('id="vf-cat-cap"') < catAt) fail(page, "cat photo and caption must sit inside #vf-cat-btn");

  // Pronunciation pill: line icon, no emoji; distance line waits for a distance.
  if (html.includes("🔊")) fail(page, "pronunciation pill still uses the 🔊 emoji");
  if (!/id="vf-pron"[^>]*>\s*<span>[^<]*<\/span>\s*<svg aria-hidden="true"/.test(html)) fail(page, "#vf-pron must show a line speaker icon (svg, aria-hidden)");
  for (const k of ["data-dist-line", "data-dist-note"]) if (!all.some((t) => k in t.attrs)) fail(page, `[${k}] is missing (hidden until a distance is known)`);
  if (/data-dist-note=""[^>]*opacity/.test(html)) fail(page, "distance footnote is faded");

  // Charts: no faded text; NOW SHOWING on a solid strip.
  if (/opacity:\.55;">—:—:—/.test(html) || /\[data-ev\]:not\(\[data-on\]\)\{\s*opacity/.test(html)) fail(page, "chart text is still faded with opacity");
  const now = all.find((t) => t.attrs["data-en"] === "NOW SHOWING");
  if (!now || !/background:#14110B/.test(now.attrs.style) || /opacity/.test(now.attrs.style)) fail(page, "NOW SHOWING must sit on a solid ink strip");

  // Habits: phone accordion, first open; laptop keeps five columns.
  const hb = all.filter((t) => "data-hbtn" in t.attrs);
  if (hb.length !== 5) fail(page, `${hb.length} habit buttons, expected 5`);
  hb.forEach((b, i) => {
    if (b.name !== "button" || b.attrs["aria-expanded"] !== (i === 0 ? "true" : "false") || !byId(b.attrs["aria-controls"])) fail(page, `habit button ${i + 1} must be a <button aria-expanded aria-controls> (first open)`);
  });
  if (!byId("vf-habits-l")) fail(page, "laptop habit columns #vf-habits-l are missing");

  // Fundraising buttons are 44 px pills.
  const fund = all.filter((t) => t.name === "a" && /eventmaster\.ie|u24\.gov\.ua/.test(t.attrs.href || "") && /fundraising|UNITED24/.test(t.attrs["data-en"] || ""));
  if (fund.length !== 2) fail(page, `${fund.length} fundraising buttons, expected 2`);
  for (const a of fund) if (!/border-radius:44px/.test(a.attrs.style) || !/min-height:44px/.test(a.attrs.style)) fail(page, `fundraising button "${a.attrs["data-en"].slice(0, 20)}" must be a 44 px pill`);
}

// Let's Talk (points 6, 13, B9, E26, G1).
{
  const page = "index.html";
  const html = readFileSync(path.join(root, page), "utf8");
  const all = tags(html);
  const byId = (id) => all.find((t) => t.attrs.id === id);
  const has = (id, en, ua) => {
    const t = byId(id) || all.find((x) => x.attrs["data-en"] === en);
    if (!t || t.attrs["data-en"] !== en || t.attrs["data-ua"] !== ua) fail(page, `Let's Talk: "${en}" / "${ua}" is missing${id ? ` on #${id}` : ""}`);
  };

  const modal = byId("vf-modal");
  if (!modal || modal.attrs["data-en-aria"] !== "Start a project" || modal.attrs["data-ua-aria"] !== "Почати проєкт") fail(page, "#vf-modal must be named Start a project / Почати проєкт");
  const close = byId("vf-modal-close");
  if (!close || close.attrs.type !== "button" || close.attrs["data-ua-aria"] !== "Закрити") fail(page, "#vf-modal-close must be a button named Close / Закрити");

  // Step pill and labels.
  has("vf-step-ind", "STEP 1 OF 2", "КРОК 1 З 2");
  for (const s of ["'STEP 2 OF 2', 'КРОК 2 З 2'", "'LAST STEP', 'ОСТАННІЙ КРОК'"]) if (!html.includes(s)) fail(page, `Let's Talk step pill text ${s} is missing`);
  if (/1 \/ 2 STEPS|'SENT'/.test(html)) fail(page, "old step pill text (1 / 2 STEPS, SENT) is still used");
  for (const [en, ua] of [["YOUR NAME *", "ТВОЄ ІМ’Я *"], ["EMAIL *", "EMAIL *"], ["COMPANY", "КОМПАНІЯ"], ["PROJECT IDEA *", "ІДЕЯ ПРОЄКТУ *"], ["Dublin, Ireland", "Дублін, Ірландія"]]) has(null, en, ua);

  // Fields: autocomplete, required, keyboard hints (G1).
  const want = { "vf-f-name": ["name", true], "vf-f-email": ["email", true], "vf-f-company": ["organization", false] };
  for (const [id, [ac, req]] of Object.entries(want)) {
    const t = byId(id);
    if (!t || t.attrs.autocomplete !== ac || ("required" in t.attrs) !== req || !t.attrs.enterkeyhint) fail(page, `#${id} needs autocomplete="${ac}"${req ? ", required" : ""} and enterkeyhint`);
  }
  if (byId("vf-f-email")?.attrs.type !== "email") fail(page, "#vf-f-email must be type=email");
  if (!("required" in (byId("vf-f-idea")?.attrs || {}))) fail(page, "#vf-f-idea must be required");

  // Errors: one per field, "!" hidden from screen readers, linked by aria-describedby from the script.
  for (const [id, en, ua] of [["vf-err-name", "Enter your name", "Вкажи ім’я"], ["vf-err-email", "Enter a valid email", "Вкажи правильний email"], ["vf-err-idea", "Add a few words about the project", "Додай кілька слів про проєкт"]]) {
    if (!byId(id) || !("data-err" in byId(id).attrs)) fail(page, `#${id} error line is missing`);
    has(null, en, ua);
  }
  if (!/<span aria-hidden="true"[^>]*>!<\/span>/.test(html)) fail(page, "error lines need an aria-hidden ! mark");
  for (const s of ["setAttribute('aria-invalid', 'true')", "setAttribute('aria-describedby', errId)"]) if (!html.includes(s)) fail(page, `Let's Talk script must ${s}`);
  if (/id="vf-err1"|id="vf-err2"/.test(html)) fail(page, "old shared error lines #vf-err1 / #vf-err2 are still there");

  // Budget chips are 44 px toggle buttons.
  const chips = all.filter((t) => "data-budget" in t.attrs);
  if (chips.length !== 4) fail(page, `${chips.length} budget chips, expected 4`);
  for (const c of chips) if (c.attrs.type !== "button" || c.attrs["aria-pressed"] !== "false" || !/min-height:44px/.test(c.attrs.style)) fail(page, `budget chip "${c.attrs["data-budget"]}" must be a 44 px <button type="button" aria-pressed="false">`);

  // Last step: open again, copy, WhatsApp; nothing claims the message was sent.
  has("vf-mail-again", "Open the email again", "Відкрити лист ще раз");
  has("vf-copy", "Copy the message", "Скопіювати текст");
  if (byId("vf-copy")?.attrs.type !== "button") fail(page, "#vf-copy must be a button");
  const wa = byId("vf-wa");
  if (!wa || !/^https:\/\/wa\.me\//.test(wa.attrs.href || "") || !(wa.attrs["data-en"] || "").startsWith("Or write on WhatsApp") || !(wa.attrs["data-ua"] || "").startsWith("Або напиши у WhatsApp")) fail(page, "#vf-wa must link to wa.me: Or write on WhatsApp / Або напиши у WhatsApp");
  if (byId("vf-copy-status")?.attrs.role !== "status") fail(page, "#vf-copy-status must be a role=status line");
  for (const s of ["'Copied ✓', 'Скопійовано ✓'"]) if (!html.includes(s)) fail(page, `copy confirmation ${s} is missing`);

  // Steps follow a state attribute; the mail text has no long dashes and names the real domain.
  if (/data-step="[^"]*" style="[^"]*display:none/.test(html)) fail(page, "Let's Talk steps must be shown with [data-on], not inline display:none");
  if (/enquiry —|sent from vladfilon\.design|co \|\| '—'|budget \|\| '—'/.test(html)) fail(page, "mail text still uses long dashes or the old domain");

  // Phone: a full-screen sheet with the actions at the bottom (point 6, E26).
  if (!/#vf-modal \[data-modal-panel\]\{ width:100% !important; height:100% !important;/.test(html)) fail(page, "Let's Talk must be a full-screen sheet on phones");
  if (!/#vf-modal #vf-next\{ margin-top:auto;/.test(html) || !/#vf-modal \[data-done-actions\]\{[^}]*margin-top:auto/.test(html)) fail(page, "Let's Talk actions must sit at the bottom of the sheet on phones");
}

// Privacy, footer, recommendations, FAQ (points 14, 15, 16, J9, C5, C6, K4).
{
  const page = "index.html";
  const html = readFileSync(path.join(root, page), "utf8");
  const all = tags(html);
  const byId = (id) => all.find((t) => t.attrs.id === id);

  // Privacy: named by its visible label, LOCATION row, November 2026, no FONTS row; phones get a full-screen sheet.
  const pv = byId("vf-privacy");
  if (!pv || pv.attrs["aria-labelledby"] !== "vf-privacy-title" || "aria-label" in pv.attrs) fail(page, "#vf-privacy must be named by #vf-privacy-title (PRIVACY / ПРИВАТНІСТЬ)");
  const pvt = byId("vf-privacy-title");
  if (!pvt || pvt.attrs["data-en"] !== "PRIVACY" || pvt.attrs["data-ua"] !== "ПРИВАТНІСТЬ") fail(page, "#vf-privacy-title must read PRIVACY / ПРИВАТНІСТЬ");
  if (!all.some((t) => t.attrs["data-en"] === "LOCATION" && t.attrs["data-ua"] === "МІСЦЕ")) fail(page, "Privacy LOCATION / МІСЦЕ row is missing");
  if (!html.includes("for an approximate location based on your IP address. The site only uses it to work out the distance and does not store it.")) fail(page, "Privacy LOCATION text differs from the board");
  if (!html.includes('data-en="Based in Dublin, Ireland · Last updated November 2026" data-ua="Дублін, Ірландія · Оновлено: листопад 2026"')) fail(page, "Privacy must say Last updated November 2026 / листопад 2026");
  if (/Google Fonts/.test(html.slice(html.indexOf('id="vf-privacy"')))) fail(page, "Privacy must not have the FONTS row (K4)");
  if (byId("vf-privacy-close")?.attrs.type !== "button") fail(page, "#vf-privacy-close must be a button");
  for (const re of [/#vf-privacy \[data-pv-panel\]\{ width:100% !important; height:100% !important;/, /#vf-privacy \[data-pv-bar\]\{ position:sticky;/, /#vf-privacy #vf-privacy-close\{[^}]*width:44px !important; height:44px !important;/]) if (!re.test(html)) fail(page, `Privacy phone sheet rule ${re} is missing`);

  // Footer: ink WhatsApp pill (no green), full width on phones with the QR and its line hidden; Privacy underlined, 44 px.
  const wa = byId("vf-wa-foot");
  if (!wa || /#1E7A4D/i.test(wa.attrs.style) || !/background:var\(--ink\); color:var\(--paper\)/.test(wa.attrs.style)) fail(page, "#vf-wa-foot must be ink with paper text (J9)");
  if (!/#vf-root #vf-wa-foot\{ display:flex !important; width:100%; min-height:48px;/.test(html) || !/#vf-root \[data-wa-note\]\{ display:none !important; \}/.test(html)) fail(page, "phone footer: full-width 48 px WhatsApp pill, scan line hidden");
  const po = byId("vf-privacy-open");
  if (!po || po.attrs.type !== "button" || !/min-height:44px/.test(po.attrs.style) || !/text-decoration:underline; text-decoration-thickness:1\.5px; text-underline-offset:4px/.test(po.attrs.style)) fail(page, "footer Privacy must be an underlined 44 px button (C5)");

  // Recommendations: pager on phones, Pause pill on laptops, new hint, no English-only names, no fold.
  const pager = byId("vf-testi-pager");
  if (!pager || pager.attrs.role !== "group" || pager.attrs["data-ua-aria"] !== "Рекомендації") fail(page, "#vf-testi-pager must be a group named Recommendations / Рекомендації");
  for (const [id, ua] of [["vf-testi-prev", "Попередня рекомендація"], ["vf-testi-next", "Наступна рекомендація"]]) {
    const b = byId(id);
    if (!b || b.name !== "button" || b.attrs["data-ua-aria"] !== ua || !/width:44px; height:44px/.test(b.attrs.style)) fail(page, `#${id} must be a 44 px button named in both languages`);
  }
  if (byId("vf-testi-count")?.attrs["aria-live"] !== "polite") fail(page, "#vf-testi-count must be a polite live region");
  const pause = byId("vf-testi-pause");
  if (!pause || "aria-pressed" in pause.attrs || !/min-height:44px/.test(pause.attrs.style) || !(pause.attrs["data-ua"] || "").endsWith(" Пауза")) fail(page, "#vf-testi-pause must be a 44 px pill named by its label Pause / Пауза, without aria-pressed");
  if (/pauseBtn\.setAttribute\('aria-pressed'/.test(html)) fail(page, "the Pause pill must not get aria-pressed from the script");
  for (const s of ["> Play'", "> Далі'"]) if (!html.includes(s)) fail(page, `Pause pill must switch to ${s}`);
  if (!all.some((t) => t.attrs["data-en"] === "CLICK A BLOCK TO READ" && t.attrs["data-ua"] === "НАТИСНИ НА БЛОК, ЩОБ ПРОЧИТАТИ")) fail(page, "hint must read CLICK A BLOCK TO READ / НАТИСНИ НА БЛОК, ЩОБ ПРОЧИТАТИ");
  if (/HOVER TO PAUSE/.test(html)) fail(page, "old hint HOVER TO PAUSE is still there");
  if (/aria-label="Recommendation from /.test(html)) fail(page, "recommendation blocks still have English-only names");
  if (/data-tmore|-webkit-line-clamp:6/.test(html)) fail(page, "phone recommendations still fold quotes to six lines");
  if (!/#vf-root #vf-testi \[data-t\]:not\(\[data-cur\]\)\{ display:none !important; \}/.test(html)) fail(page, "phones must show one recommendation at a time");

  // FAQ: answers open to their real height and are hidden while closed (same rule as point 8).
  if (/#vf-faq \[data-faq-a\]\{[^}]*max-height/.test(html) || /max-height:1000px/.test(html)) fail(page, "FAQ answers still use a max-height cap");
  if (!/#vf-faq \[data-faq-a\] > div\{ min-height:0; overflow:hidden; visibility:hidden; \}/.test(html)) fail(page, "closed FAQ answers must be visibility:hidden");
}

// Paintings (point 17, J4, J15, E27).
{
  const page = "art.html";
  const html = readFileSync(path.join(root, page), "utf8");
  const all = tags(html);
  const byId = (id) => all.find((t) => t.attrs.id === id);

  // The viewer is named by the painting title; prev, counter and next sit in one row under the painting.
  const lb = byId("na-lightbox");
  if (!lb || lb.attrs["aria-labelledby"] !== "na-lb-title" || "aria-label" in lb.attrs) fail(page, "#na-lightbox must be named by #na-lb-title");
  const nav = html.indexOf('id="na-lb-nav"'), img = html.indexOf('id="na-lb-img"'), cap = html.indexOf("<figcaption", nav);
  const inNav = (id) => { const at = html.indexOf(`id="${id}"`); return at > nav && at < cap; };
  if (nav < 0 || nav < img || !["na-lb-prev", "na-lb-counter", "na-lb-next"].every(inNav)) fail(page, "prev, counter and next must sit in #na-lb-nav after the painting");
  for (const [id, ua] of [["na-lb-prev", "Попередня картина"], ["na-lb-next", "Наступна картина"]]) {
    const b = byId(id);
    if (!b || b.attrs.type !== "button" || b.attrs["data-ua-aria"] !== ua || !/width:52px; height:52px/.test(b.attrs.style)) fail(page, `#${id} must be a 52 px button named in both languages`);
  }
  if (!/@media \(max-width:900px\)\{\n\s+#na-lb-prev, #na-lb-next \{ position:static;/.test(html)) fail(page, "phone viewer arrows must leave the painting (position:static under 900 px)");
  if (byId("na-lb-close")?.attrs.type !== "button") fail(page, "#na-lb-close must be a button");
  if (!html.includes("lbClose && lbClose.focus()") || !html.includes("opener.focus(")) fail(page, "viewer must move focus in on open and back to the card on close");

  // Cards are named by what they show (VIEW + title + medium); the picture inside has an empty alt.
  if (/aria-label="Open: /.test(html)) fail(page, "painting cards still have English-only names");
  const cardImgs = all.filter((t) => t.name === "img" && t.attrs.class === "na-img");
  if (cardImgs.length !== 10 || cardImgs.some((t) => t.attrs.alt !== "")) fail(page, "the 10 card pictures must have alt=\"\"");

  // Footer home link: 24 px on laptops, 44 px on phones (J15).
  const home = all.find((t) => "data-foot-home" in t.attrs);
  if (!home || !/min-height:24px/.test(home.attrs.style) || !/#na-root \[data-foot-home\] \{ min-height:44px !important; \}/.test(html)) fail(page, "footer VLAD FILON link must be 24 px tall on laptops and 44 px on phones");
}

// 404 (B13).
{
  const page = "404.html";
  const html = readFileSync(path.join(root, page), "utf8");
  const all = tags(html);
  const byId = (id) => all.find((t) => t.attrs.id === id);
  if (!/<h1 [^>]*>404<\/h1>/.test(html)) fail(page, "\"404\" must be the page's h1");
  const want = { t1: "КОМПОЗИЦІЮ ПОРУШЕНО", t2: "Ця сторінка випала з сітки. Рівновагу ще можна відновити." };
  for (const [id, ua] of Object.entries(want)) if (byId(id)?.attrs["data-ua"] !== ua) fail(page, `#${id} must have the Ukrainian text «${ua}»`);
  const btn = byId("restore");
  if (!btn || btn.attrs.type !== "button" || !(btn.attrs["data-ua"] || "").endsWith(" Відновити рівновагу") || !/min-height:44px/.test(btn.attrs.style)) fail(page, "#restore must be a 44 px button, ← Відновити рівновагу in Ukrainian");
  if (!/'Fixel Text'/.test(byId("t2")?.attrs.style || "") || !/'Fixel Text'/.test(btn?.attrs.style || "")) fail(page, "Ukrainian body text and button must fall back to Fixel Text, not Fixel Display");
  if (!html.includes("/^uk\\b/i.test(")) fail(page, "404 must switch to Ukrainian when the browser's first language is Ukrainian");
  for (const b of ["b1", "b2", "b3", "b4"]) if (byId(b)?.attrs["aria-hidden"] !== "true") fail(page, `decorative block #${b} must be aria-hidden`);
}

// Answers to the part B questions (sections A–C): titles, hidden names and alts in both languages, album captions, 404.
{
  const want = {
    "index.html": { title: "Vlad Filon · Experience Designer", og: "Vlad Filon · Experience Designer", tw: "Vlad Filon · Experience Designer" },
    "art.html": { title: "Not Art · Paintings · Vlad Filon", og: "Not Art · Paintings · Vlad Filon" },
    "404.html": { title: "404 · Vlad Filon" },
  };
  // Alts and names that are only names of people, projects, events or apps stay the same in both languages.
  const sameInBoth = new Set(["Vlad Filon", "Oceanman Lago d’Orta", "Volodymyr Perelyhin", "Oleh Taranenko", "Andrii Maglovanyi", "Olexandr Zyerov", "Anatolii Tverdokhlib"]);
  // These names are set by the page script in the page language (theme and language buttons).
  const setByScript = new Set(["vf-theme", "vf-lang", "vf-mobile-theme", "vf-mobile-lang", "na-theme", "na-lang"]);
  for (const page of pages) {
    const html = readFileSync(path.join(root, page), "utf8");
    const all = tags(html);
    const w = want[page];
    const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1];
    if (title !== w.title) fail(page, `<title> must be "${w.title}" (is "${title}")`);
    const og = all.find((t) => t.name === "meta" && t.attrs.property === "og:title")?.attrs.content;
    const tw = all.find((t) => t.name === "meta" && t.attrs.name === "twitter:title")?.attrs.content;
    if ((w.og || og) && og !== w.title) fail(page, `og:title must equal the <title> (is "${og}")`);
    if ((w.tw || tw) && tw !== w.title) fail(page, `twitter:title must equal the <title> (is "${tw}")`);
    // No long dash in a hidden name or an image description (painting titles live in data-title-*, not here).
    for (const t of all) for (const k of ["aria-label", "data-en-aria", "data-ua-aria", "data-aria-en", "data-aria-ua", "alt", "data-en-alt", "data-ua-alt"]) {
      if ((t.attrs[k] || "").includes("—")) fail(page, `<${t.name}> ${k}="${t.attrs[k].slice(0, 60)}" has a long dash`);
    }
    // Every image description and hidden name has its Ukrainian pair, apart from plain names and script-set names.
    for (const t of all) {
      const a = t.attrs;
      if (a.alt && !("data-ua-alt" in a) && !sameInBoth.has(a.alt)) fail(page, `<${t.name}> alt="${a.alt.slice(0, 50)}" has no data-ua-alt`);
      if (a["aria-label"] && !("data-ua-aria" in a || "data-aria-ua" in a) && !setByScript.has(a.id) && !sameInBoth.has(a["aria-label"])) fail(page, `<${t.name}> aria-label="${a["aria-label"].slice(0, 50)}" has no Ukrainian pair`);
    }
  }
  const index = readFileSync(path.join(root, "index.html"), "utf8");
  if (!index.includes("root.querySelectorAll('[data-en-alt]')")) fail("index.html", "alt texts must switch with the page language ([data-en-alt] / [data-ua-alt])");
  if (!index.includes('content="Vlad Filon — Experience Designer (UX and product) based in Dublin, Ireland.')) fail("index.html", "meta description must stay as it was");
  for (const [en, ua] of [["From the island to the mainland, with my wife.", "З острова на материк разом із дружиною."], ["Retrospective in progress.", "Ретроспектива ще триває."]]) {
    if (!index.includes(`data-en="${en}" data-ua="${ua}"`)) fail("index.html", `album caption must read "${en}" / «${ua}»`);
  }
  if (!index.includes("Заплив відбувся за розкладом.")) fail("index.html", "album caption must read «Заплив відбувся за розкладом.»");
  for (const kept of ["Естафета — це командна робота із секундоміром.", "Друге місце — першокласне озеро."]) if (!index.includes(kept)) fail("index.html", `album caption «${kept}» must keep its dash`);
  if (/Dublin · Ireland|Дублін · Ірландія/.test(index)) fail("index.html", "the city is written with a comma: Dublin, Ireland / Дублін, Ірландія");
  // Marathons not run yet: the "—:—:—" stays on screen but is hidden from screen readers, which hear "not run yet" / «ще не пробіг».
  const dashes = [...index.matchAll(/<span([^>]*)>—:—:—<\/span>(<span[^>]*>[^<]*<\/span>)?/g)];
  if (dashes.length !== 4) fail("index.html", `expected 4 "—:—:—" placeholders (Tokyo, Boston, Berlin, New York), found ${dashes.length}`);
  for (const m of dashes) {
    if (!/aria-hidden="true"/.test(m[1])) fail("index.html", "a \"—:—:—\" placeholder is not aria-hidden");
    const sr = m[2] || "";
    if (!/data-en="not run yet" data-ua="ще не пробіг"/.test(sr) || !/position:absolute; width:1px; height:1px;[^"]*clip:rect\(0 0 0 0\)/.test(sr)) fail("index.html", "a \"—:—:—\" placeholder must be followed by visually hidden \"not run yet\" / «ще не пробіг»");
  }
  const nf = readFileSync(path.join(root, "404.html"), "utf8");
  for (const s of ["'РІВНОВАГУ ВІДНОВЛЕНО'", "'Повертаю тебе до композиції…'"]) if (!nf.includes(s)) fail("404.html", `after-click text ${s} is missing`);
}

// Link preview image (I4): the home page points og:image and twitter:image at a 1200 × 630 PNG that exists.
{
  const page = "index.html";
  const html = readFileSync(path.join(root, page), "utf8");
  const url = "https://www.vladfilon.com/assets/meta/og-image.png";
  for (const tag of [`<meta property="og:image" content="${url}">`, `<meta name="twitter:image" content="${url}">`, '<meta property="og:image:width" content="1200">', '<meta property="og:image:height" content="630">', '<meta name="twitter:card" content="summary_large_image">']) {
    if (!html.includes(tag)) fail(page, `missing ${tag}`);
  }
  let png;
  try { png = readFileSync(path.join(root, "assets/meta/og-image.png")); } catch { png = null; }
  const isPng = png && png.subarray(1, 4).toString("latin1") === "PNG" && png.subarray(12, 16).toString("latin1") === "IHDR";
  if (!isPng || png.readUInt32BE(16) !== 1200 || png.readUInt32BE(20) !== 630) fail(page, "assets/meta/og-image.png must be a 1200 × 630 PNG");

  // Every page shares this card: no page points to the old og-cover.png, every og:image is og-image.png.
  for (const f of readdirSync(root).filter((n) => n.endsWith(".html"))) {
    const h = readFileSync(path.join(root, f), "utf8");
    if (h.includes("og-cover.png")) fail(f, "still points to the old og-cover.png");
    for (const m of h.matchAll(/<meta (?:property="og:image"|name="twitter:image") content="([^"]*)">/g)) if (m[1] !== url) fail(f, `preview image is ${m[1]}, expected ${url}`);
  }
}

// React comes from the site itself (section D): support.js points to assets/js/vendor/, the files match the SRI hashes it carries.
{
  const page = "assets/js/support.js";
  const js = readFileSync(path.join(root, page), "utf8");
  for (const [urlVar, sriVar] of [["REACT_URL", "REACT_SRI"], ["REACT_DOM_URL", "REACT_DOM_SRI"]]) {
    const url = (js.match(new RegExp(`var ${urlVar} = "([^"]*)";`)) || [])[1] || "";
    const sri = (js.match(new RegExp(`var ${sriVar} = "([^"]*)";`)) || [])[1] || "";
    if (!url.startsWith("./assets/js/vendor/")) { fail(page, `${urlVar} must point to ./assets/js/vendor/ (is "${url}")`); continue; }
    const file = path.join(root, url);
    if (!existsSync(file)) { fail(page, `${url} is missing`); continue; }
    const hash = "sha384-" + createHash("sha384").update(readFileSync(file)).digest("base64");
    if (hash !== sri) fail(page, `${url} does not match ${sriVar}`);
  }
  if (/unpkg\.com\/react/.test(js)) fail(page, "React must not be loaded from unpkg.com");
  if (!existsSync(path.join(root, "assets/js/vendor/LICENSE-react.txt"))) fail(page, "React's MIT licence must sit next to the vendor files");
}

// favicon.ico in the site root, so pages without an icon link do not get a 404: one icon with 16, 32 and 48 px images.
{
  const page = "favicon.ico";
  let ico = null;
  try { ico = readFileSync(path.join(root, page)); } catch { ico = null; }
  if (!ico || ico.readUInt16LE(0) !== 0 || ico.readUInt16LE(2) !== 1) fail(page, "favicon.ico must exist in the site root and be an icon file");
  else {
    const sizes = [];
    for (let i = 0; i < ico.readUInt16LE(4); i++) sizes.push(ico[6 + 16 * i] || 256);
    if (sizes.sort((a, b) => a - b).join(",") !== "16,32,48") fail(page, `favicon.ico must hold 16, 32 and 48 px images (has ${sizes.join(", ")})`);
  }
}

if (failures.length) {
  console.error(failures.join("\n"));
  console.error(`\n${failures.length} problem(s) in the site pages.`);
  process.exit(1);
}
console.log(`Site page checks passed: ${pages.join(", ")}.`);
