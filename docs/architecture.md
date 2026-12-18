# Architecture

How vladfilon.com is built. Read this before changing anything; `docs/maintenance.md` covers what runs by itself.

## Principles

1. **Zero third-party code.** No npm dependencies (runtime or dev), no CDN, no framework, no template engine. The build and the tests use only the Node.js standard library. The browser gets plain HTML, CSS and ES modules. The only outside pieces are GitHub's own actions in CI (`checkout`, `setup-node`) and Chrome, which runs the browser tests.
2. **Content is data.** Every English and Ukrainian text lives in `src/data` as `{ en, uk }`. The build fails if a text lacks a language.
3. **HTML first.** All content is readable without JavaScript. Scripts add behaviour to markup that already works.
4. **One language per URL.** English pages keep the historic addresses (`/`, `/art.html`, …). Ukrainian pages have the same file names under `/uk/`. The language switch is a real link.
5. **Only `dist/` is deployed.** README, CHANGELOG, docs, tests and sources are not public.

## Folders

```
build/            the build script and its helpers (Node, standard library only)
  build.mjs       entry point: node build/build.mjs  →  dist/
  serve.mjs       local preview of dist/ with the same headers, redirects and 404 as Vercel
  design-copy.mjs writes design/tokens.json from src/styles/tokens.css (see "Design values")
  lib/            html tag, i18n, image sizes, fingerprints, sitemap, HTML reader, static server, hosting (the copied apps
                  that stay outside the Content-Security-Policy)
src/
  pages/          one module per page: metadata + a render function; cases/ (one module per case page)
  components/     functions (props) → HTML string (the banner, Privacy panel and Privacy control render in the browser too);
                  case/ (the parts every case page shares, and <id>/ for each case)
  data/           all copy as { en, uk }, plus lists (paintings, work rows, navigation); stories/ (one file per phone story),
                  cases/<id>/ (the texts of a case page), apps/ (the four app pages)
  styles/         tokens.css, fonts.css, base.css, components/*.css, pages/*.css, home/*.css (the sections of the home page),
                  stories/*.css (the frame, the shared slides, one file per story), case/*.css (the case pages)
  scripts/        browser code: boot.js, app.js, analytics.js, page-events.js, pages/*.js (one entry per page), features/*.js,
                  navigation/*.js, consent/*.js (answer, banner, Privacy panel), story/ (touch on a slide), case/ (a case page's demos), hero/, about/, talk/ (arithmetic and texts
                  without DOM, unit-tested)
public/           static files copied as they are (fonts, images, audio, video, the CV, favicon) and one finished app,
                  pace-tape/widgetbook/ (the Pace Tape component catalog, a Flutter web build, never edited here)
tests/            quality/, unit/, static/, browser/, pages/, stories/, live/, lib/
docs/             this file and maintenance.md
design/           tokens.json, the copy of the design values for the tools outside the code, and synced.json, the record
                  of when those tools were compared with it (see "Design values"); vf-name/make-font.py, the recipe of
                  the name's font file (see "The name"); not deployed
dist/             build output, git-ignored
```

Since the clean-up of rebuild step 4 (part 3, 8 Dec 2026) nothing of the legacy site is in the repository: every page is built from `src/`, and the old pages, the React runtime, their scripts, styles and fonts, the `.dc.html` drafts, `build/legacy.json` and `tests/legacy/` are gone (Git history keeps them). "The legacy page" in this document, in comments and in tests means the page as it was before the rebuild: the source of a text, a size or a behaviour. One folder is copied and not built: the Pace Tape Widgetbook (`public/pace-tape/widgetbook/`, answered at `/pace-tape/widgetbook/`). It is a finished Flutter web app that compiles WebAssembly, which the site's Content-Security-Policy refuses, so it is the one folder outside that rule (`APPS` in `build/lib/hosting.mjs`; `tests/unit/hosting.test.mjs` keeps `vercel.json` in step, and `tests/lib/references.mjs` counts its files as used once a page links to the folder).

## The build

`node build/build.mjs` (also `npm run build`):

1. Empties `dist/`.
2. Copies `public/` into `dist/`.
3. Publishes the link preview picture under a name with a hash of its content.
4. Checks `src/data`: every `{ en, uk }` value has both languages, non-empty.
5. Bundles CSS: each page lists its style sheets; they are joined in that order, comments and blank lines are dropped, the result is written as `/assets/site/<name>.<hash>.css`.
6. Publishes JavaScript: each page has one entry module in `src/scripts/pages/`. The build follows its `import` statements and `import()` calls, drops whole-line comments, indentation and empty lines, writes every module as `/assets/site/js/<name>.<hash>.js` and rewrites the import paths to the hashed names. A shared `.mjs` module (a component or data the browser renders too) is published as `.js`. Nothing is transpiled or merged: the browser loads real ES modules, with `modulepreload` links for the static imports so they arrive in parallel; a module loaded with `import()` is fetched when it is needed. (The comment stripper never touches a line of code; a static test parses every published script.)
7. Renders every page in every language and writes `dist/<file>` (English) and `dist/uk/<file>` (Ukrainian).
8. Writes `sitemap.xml` (with `hreflang` alternates) and `robots.txt`.

Hashes are the first 10 hex characters of the SHA-256 of the file content, so a file name changes only when its content does and can be cached for a year.

### What each page gets in `<head>`

`<html lang>`, charset, viewport, `<title>`, canonical link, `hreflang` alternates (`en`, `uk`, `x-default` = English), `<meta name="description">`, `<meta name="author">`, Open Graph and X card tags (the title, the description, the 1200 × 630 preview image with its size; the build publishes that picture under a name with a hash of its content, `og-image.<hash>.png`, so a new picture gets a new address and messengers, which keep pictures by address, show the new one; its first address, `/assets/meta/og-image.png`, keeps serving it for posts that already link there, and the legacy pages are given the new address too), the icon (named by a fingerprinted address as well, `favicon.<hash>.png`: browsers keep an icon by its address, so the same address with a changed file can stay stale for weeks; its first address, `/assets/meta/favicon.png`, serves the same file, and `/favicon.ico` stays in the site root), one style sheet, `boot.js`, the page's entry module and its `modulepreload` links. A page that search engines may index must have a description in every language: the build fails without it. The 404 page is `noindex` and has none. A page may give link previews a shorter text of its own (`share` in `layout()`): the home page does, for Open Graph and for the X card (texts approved on 4 Dec 2026, `src/data/home.mjs`).

**Structured data.** The two home pages carry one `<script type="application/ld+json">` in `<head>`: a `ProfilePage` with its `Person`, the `WebSite` and a `FAQPage` (`src/components/home/structured-data.mjs`, built from `src/data`). It is the one block written into a page: data, not a script that runs, so the Content-Security-Policy (which blocks inline scripts) does not apply to it and the browser reports nothing; `<` is written as `\u003c` inside it. It says nothing that is not on the page or in its description: `tests/static/structured-data.test.mjs` parses it and looks every text up on the page. No other page has one, and a soft navigation swaps it with the rest of the head.

Six more tags are settings for the scripts: `<meta name="vf-pages">` lists the addresses soft navigation may swap in (every rebuilt page except the 404); `<meta name="vf-build">` is the build they come from (a fingerprint of the names of all the rebuilt pages' modules); `<meta name="vf-analytics">`, `<meta name="vf-clarity">` and `<meta name="vf-google">` hold the addresses of the three analytics scripts; `<meta name="vf-consent-css">` the style sheet of the banner and the Privacy panel, loaded when one of them is first needed.

`boot.js` is the only classic (non-module) script. It must run before the first paint, and modules are always deferred. It does three things: adds the class `js` to `<html>`; applies the saved theme (`localStorage` key `vf-theme`), so a dark-theme visitor never sees a light flash; and on a page that carries a second language (only the 404 page) sets `<html lang>` to the language to show, and the tab title to that language's title.

## Templates

Templates are plain functions that return strings. `build/lib/html.mjs` exports the one escaping helper:

```js
import { html } from '../../build/lib/html.mjs';

export function badge({ label }) {
  return html`<span class="badge">${label}</span>`;
}
```

- Every `${value}` is HTML-escaped.
- A value that is itself the result of `html\`…\`` is inserted as it is, so components nest.
- Arrays are joined; `null`, `undefined` and `false` print nothing.
- There is no way to print unescaped text except through another `html\`…\``.

A component takes one props object and returns `html\`…\``. A page module exports `{ id, file, styles, script, render(ctx) }`; `ctx` carries `lang`, `t()` (picks the language from a `{ en, uk }` value), `url()` (address of a page in a language) and `asset()` (hashed address of a style sheet or script).

## Content

- `src/data/site.mjs`: origin, navigation, labels shared by all pages (menu, theme, language, music, viewer). The navigation is one list: the laptop header and the phone menu of every page show the same items in the same order (Work, About, FAQ, Paintings).
- `src/data/<page>.mjs`: the copy of one page.
- `src/data/paintings.mjs`: the paintings list.
- `src/data/stories.mjs`: the phone stories in the order of the work list, and the texts of their frame; `src/data/stories/<id>.mjs`: the slides of one story (below, "Phone stories").
- The home page: `home.mjs` (title, descriptions, the person for structured data), `hero.mjs`, `principles.mjs` (the 52 principles of the hero), `work.mjs` with `work-first.mjs` and `work-more.mjs` (the 14 rows), `about.mjs`, `album.mjs`, `faq.mjs`, `recommendations.mjs`, `talk.mjs` (call to action, footer, dialog), `contact.mjs` (links, CV) and `enquiry.mjs` (the address and the letter of the Let's Talk dialog; the one data file the dialog's script imports).

A text is `{ en: '…', uk: '…' }`. Multi-line headings are `{ en: ['line', 'line'], uk: [...] }` and the template puts `<br>` between lines. Arrows and other decoration are added by templates (hidden from screen readers), never stored in the copy.

Texts that scripts need (button states, spoken names) are printed into the HTML by the template, as hidden elements or `data-` attributes. Scripts never carry their own copy.

## CSS

Order: `tokens.css` → `fonts.css` → `base.css` → `components/*.css` → `pages/<page>.css`. A page lists exactly the files it uses. The home page has one style sheet per section instead of one page file: `home/hero.css`, `work.css`, `about.css`, `endurance.css`, `faq.css`, `recommendations.css`, `cta.css` (with the footer), `talk.css`.

**Tokens** (`src/styles/tokens.css`): colours for light and dark, font stacks, type sizes, spacing steps, radii, rule widths, motion. A project's own colours (its phone story's and its case page's, each name with the project's prefix) are in `src/styles/tokens/<id>.css`, which only that project's two pages load, so they never weigh on the other pages (`tests/static/tokens.test.mjs`). Components use tokens for every value that belongs to the system. A size that exists once, for one composition, stays a literal in that component with nothing else depending on it. A colour is never a literal outside `tokens.css` and `tokens/<id>.css` (checked, see "Code quality checks").

**Naming: BEM, plus three small prefixes.**

| Pattern | Meaning | Example |
|---|---|---|
| `.block` | a component | `.painting-card` |
| `.block__element` | a part of it | `.painting-card__title` |
| `.block--modifier` | a variant | `.painting-card--hero` |
| `.t-…` | a type role (font family and width only) | `.t-display`, `.t-label`, `.t-name` (the name VLAD FILON, on top of `.t-display`: see "The name") |
| `.u-…` | a utility with one job | `.u-sr-only`, `.u-js-only` |

- State is never a class. It is an attribute the markup needs anyway: `aria-expanded`, `aria-pressed`, `aria-current`, `open`, `hidden`, or `data-state` / `data-theme`.
- Scripts find elements through `data-js="…"`, never through classes or ids.
- A part that exists for one theme only carries `data-theme-only="light"` or `"dark"` (the two icons and the two spoken names of the theme switch); CSS shows the one that fits.
- Ids exist only for `aria-labelledby`, `aria-controls` and link targets. No rule selects an id.
- No `style=""` attribute in the output. The exceptions are values a script must compute at run time; they are set through `element.style` and listed below.

**Values set by scripts at run time** (the complete list):

| Element | Property | Why |
|---|---|---|
| cursor ring | `transform` | follows the pointer |
| music button label | `width` | animates to the measured width of the current label |
| music button bars | `transform` | the wave follows a formula, 60 times a second |
| hero blocks and the drop preview (home, laptops) | `--col`, `--row`, `--w`, `--h` | the visitor's arrangement; the style sheet turns them into a position (its own values are the default) |
| a hero block being dragged | `--dx`, `--dy`, `z-index` | follows the pointer, above the others |
| the hero (home, laptops) | `height` | at least 760 px, more when the text of APPROACH needs it (measured) |
| the hero grid (home, phones) | `grid-template-columns`, `grid-template-rows` | the tilt, limited by what the photo and the texts need (below, "The phone hero") |
| the hero (home, phones) | `--hero-header` | the measured height of the header's bar (without the open phone menu) |
| the recommendations list | `--panel-width` | an open block's width in pixels, so its text does not reflow while the block grows |
| a recommendation | `--progress` | the time bar of the open block, 0 to 1 |

Everything else is CSS reacting to attributes.

**Focus ring.** `--focus-width` (3 px) solid `--focus-colour`. Its colour follows what it is drawn over: `--focus-on-light` (#1E3FCF) on light surfaces, `--focus-on-dark` (#8FA2FF) on dark ones (the whole dark theme, the painting viewer, the closing band), `--focus-on-red` (the cream #F4F1E8) on red. A component on another surface sets `--focus-colour` for itself.

- Most controls draw the ring `--focus-offset` (3 px) outside themselves.
- Every link and button that fills a header cell or a phone-menu row (home, Back, the navigation links, theme, language, the menu button, Let's Talk, the phone-menu links and controls) draws it inside itself: `--focus-offset: var(--focus-offset-inside)` (−3 px), in the colour of its own background. The menu button is ink, so its ring is light blue in the light theme and blue in the dark one; Let's Talk is red, so its ring is cream. The two thick rules of the header (after the logo cell, before Let's Talk) are shadows in the cells' margins, not borders, so a ring drawn inside a cell lies on the cell's own background, not on the rule.
- The hero painting's ring lies on the rules around it: light blue on the ink rules of the light theme, cream on the grey-brown rules of the dark theme. In the light theme the outer pixel of its ring also lies on the cream text block (2.1:1); the two pixels on the rule (7.9:1) are the 2 px line the rule below asks for.
- The music pill keeps its own ring, 2 px outside the pill.

The rule: each edge of every ring reaches 3:1 against the pixels it is drawn over. `tests/browser/focus-rings.test.mjs` measures it on the rendered page: for every focus stop, both themes, phone menu and viewer open and closed, it takes three screenshots of the ring (as it is, without it, in a marker colour) and compares each ring pixel with the same pixel without the ring. An edge passes when its pixels at 3:1 or more add up to at least a 2 px line along the control's side (the minimum area of WCAG 2.4.13, asked of each edge on its own), so a ring crossing a thin rule or a letter for a few pixels still passes, and an edge lying on a rule of the same lightness does not. Pixels the ring covers only in part (the smoothed edge of a round ring) count for the part they cover. An edge outside the window or under the sticky header is not on screen and is not measured: the hero painting's top edge on laptops (under the header), its right edge on laptops and both side edges on phones (outside the window). The test prints how many edges it left out. With the phone menu open, Tab past its last item closes the menu, so the walk goes on over the page with the menu closed.

**Breakpoints** (from the verified design): phone header and menu below 900 px; music label hidden below 640 px; Paintings hero in one column up to 760 px; wall in 2 columns up to 1000 px and 1 column up to 620 px.

## Design values

`src/styles/tokens.css` is the original of every design value: 92 custom properties. Everything else is a copy.

- **The copy in the repository.** `node build/design-copy.mjs` reads `tokens.css` as text and writes `design/tokens.json`: every token, in the order of `tokens.css`, with its name and its CSS text. A colour has its light and its dark value (the light one when the dark theme does not redefine it), each as a hex colour and an alpha; a `var(--other)` stays a reference to that token. A length in px is a number. A `clamp()` also has the number it resolves to in a 1440 px and in a 390 px wide window. An em value (the letter spacing of labels) also has its percent. A font has its stack and its first family. An easing, a time, a layer and `--radius-round` keep their CSS text only. No value is typed into the program; a value it cannot read as one of these kinds stops it, with the token's name. The same `tokens.css` gives the same file to the last character. `design/` is not deployed.
- **What the tests check.** `tests/static/design-copy.test.mjs` (in CI and in the Vercel build) fails if `design/tokens.json` is not what the program writes, or if a second reader of `tokens.css`, which shares no code with the program (`tests/lib/token-reader.mjs`), disagrees with a value of the copy; it names the token. `tests/browser/design-values.test.mjs` (in CI) is one more reader, the browser: on the home page, in both themes, in a 1440 px and a 390 px wide window, Chrome resolves every colour token and every size token to the value in the copy.
- **The copies outside the repository.** The Figma file "vladfilon.com · Design System" and the Claude design system "Vlad Filon". CI cannot read them (Figma opens variables to programs on the Enterprise plan only). Cowork fills them from `design/tokens.json` and compares them with it. `design/synced.json` records that: the sha256 of `design/tokens.json` at the last comparison and, for each copy, the date and one line on the result. A test fails when `design/tokens.json` has changed since. Then Cowork brings both copies up to date, and `node build/design-copy.mjs --record-sync` writes the new sha256 and the date. The record says what Cowork reported; no program in the repository reads the outside copies.
- **Not copied by a program.** The 46 text styles in Figma. Their sizes come from the components' style sheets; Cowork compared them with the built site on 9 Dec 2026 (62 of 62 values equal).

## The name

The name VLAD FILON has a face of its own, **VF Name**. In FILON the capital I is drawn as a stem and a dot: the dot is as tall as the top arm of the F, and the gap under it equals the gap between the two arms of the F (Vlad, 17 Dec 2026).

- **What it is.** The variable Archivo itself (weight and width), with only the nine characters of the name kept (eight letters and the space, with the kerning between them) and the capital I redrawn in every master. One file, `public/assets/fonts/vf-name/vf-name.woff2` (4.3 KB), with Archivo's licence next to it (SIL Open Font License 1.1; Archivo reserves no font name). `fonts.css` declares one face, with the weight and width lines of the Archivo faces (700 to 900, 125 %) and a `unicode-range` of exactly the nine characters. No preload: the browser asks for the file together with Archivo.
- **Where it is used.** The type role `.t-name`, on top of `.t-display`, puts VF Name before the display stack. Three elements carry it and no other: the `h1` of the home page's first screen (`.hero-name__title`, weight 900), the name in the home page's footer (`.home-footer__name`) and the name in the footer of every other page (`.site-footer__home`), both at weight 800. The link preview picture (`og-image.png` and its copy `og-cover.png`) shows the same name as pixels.
- **The HTML text is unchanged.** "VLAD FILON" stays real text in capital letters, so screen readers, search engines and copy-paste get the same words. Only the drawing of one letter changes. Any character outside the nine falls through to Archivo.
- **The same size with and without the file, on every system.** Everything that says how wide a letter is at each weight and width is Archivo's own data, untouched (the `hmtx` and `HVAR` tables, the kerning and its variations, `avar`, `fvar`). So each system does to VF Name exactly what it does to Archivo, and a file that arrives late, or never, moves nothing: until then the name is drawn in Archivo in the same boxes. A static file per weight could not do that. Weight 800 lies between two masters, and there the systems round differently: at 1000 px Chrome on macOS gives the name 7703.34 px in Archivo (it keeps the fractions) and Chrome on Linux 7705 px (Cowork's measurement), while a static file holds whole numbers only. With the first, static files the footer name was 1/64 px wider than in Archivo on a Mac (115.578 against 115.5625 px) and the year after it moved by that much.
- **A brand asset, not a token.** The face of the name is like a logo, not a design value of the system: `tokens.css`, `design/tokens.json` and `design/synced.json` do not know it, and the copies outside the repository do not carry it as a value. In the Figma file the name is the vector component "Wordmark".
- **A changed font file gets a new file name.** Fonts are cached for 30 days at a fixed address ("Hosting"), so a changed font file never replaces a file under the same name: it gets a new name, and `fonts.css` names it.
- **Tests.** `tests/static/name.test.mjs`: the one face in every page's style sheet, the file by its sha256, the licence, the class on the three elements and nowhere else, the text. `tests/browser/name.test.mjs`, in Chrome on the two home pages and Paintings, in a laptop and a phone window: the face is loaded; every box of the name is the same in VF Name, in Archivo alone and with the file refused (to 0.01 px, less than Chrome's smallest layout step); the i has its dot at 1 and 2 pixels per point; at 1000 px the name is as wide in both faces at weights 700, 750, 800, 850 and 900.
- **The recipe** is `design/vf-name/make-font.py`: it makes the file from the repository's own Archivo file and takes the sides of the new I from Archivo's I and its levels from Archivo's F, master by master, so no number is typed in. It needs Python with fontTools, so it is documentation: the build and the tests never run it (maintenance, "To rebuild VF Name").

## JavaScript

- `src/scripts/pages/<page>.js` is the entry of a page. It exports `features`, the list of the page's features, and calls `mount(features)`.
- `src/scripts/features/<feature>.js` is one feature with one `init({ signal })` export. Features do not know about each other.
- A feature adds every listener with `{ signal }` and stops its loops when `signal.aborted`. Stopping a page is one `abort()`: nothing is left behind, and nothing is added twice.
- `src/scripts/app.js` is the life of a page: `mount()` starts the features of the page the browser loaded, and starts the parts that outlive a page once (analytics, soft navigation). `startPage()` and `stopPage()` are what soft navigation calls.
- `src/scripts/analytics.js` is the one module that knows the analytics services (see "Analytics"); `src/scripts/consent/` asks for the answer and shows it (see "Consent").
- No globals, no inline scripts, no inline event handlers. Size, nesting and the other limits of "Code quality checks" apply.
- A feature that finds none of its elements does nothing.

Page features: `theme` (switch + storage), `menu` (phone menu), `music` (header music button), `viewer` (painting viewer, native `<dialog>`), `cursor-ring` (mouse only), `protect` (no context menu or drag on images), `restore-balance` (404). Started once: `analytics`, the consent watcher, `soft-navigation`.

The home page adds: `hero-arrange` (laptops: drag, drop to swap, resize, arrow keys; `localStorage` `vf-hero-v7`; "Restore balance"), `hero-hint` (the hint under the hero, until the first change or its Close; `vf-hint-seen`), `hero-portrait` (the photo follows the theme and smiles under the pointer), `hero-tilt` and `hero-sheet` (phones: the tilt, and the sheet of a service or of the principles), `work-list` ("All 14 projects", the phone accordion, rows without a case page focusable on laptops), `about` (More about me opens to its real height; closed, it is inert), `album`, `habits`, `pronounce`, `cat`, `distance`, `faq`, `recommendations`, `talk` (the Let's Talk dialog, a native `<dialog>`). Arithmetic without DOM lives beside them and has unit tests: `hero/layout.js` (the 12 × 8 grid), `about/kilometres.js`, `talk/compose.js` (the letter).

**Phone menu.** The menu button opens and closes it. It also closes when focus leaves it (Tab past its last item, Shift+Tab before its first), on a click or tap outside it, on a click of one of its links, and when the window grows to laptop width. Escape closes it and returns focus to the menu button. Leaving it moves focus nowhere special; if the control that took focus lies under the header or below the window, the page scrolls just enough to show it with its focus ring. A mouse press or a tap may move focus before its click arrives; then the click decides, so a tap on the menu button still toggles the menu.

Storage keys, with the names and meaning the legacy pages gave them: `vf-theme`, `vf-music`, `vf-consent` (the analytics answer), `vf-hero-v7` (the hero arrangement of the home page: `{ block: { col, row, w, h } }`; one that no longer fits the grid, or with two blocks on one cell, is dropped) and `vf-hint-seen` in `localStorage`, `vf-consent-first-page` (the first page of the tab, for the banner), `vf-music-pos` (position of the track, so it carries on after a real page load) and `vf-scroll` (scroll positions of history entries) in `sessionStorage`.

### Soft navigation

Links are real links. With scripts running, a plain click on a link to a rebuilt page swaps that page in place instead of loading it, so the music does not stop. `src/scripts/features/soft-navigation.js` decides, the modules in `src/scripts/navigation/` do the work.

- **What it handles:** same-origin links whose path is in `<meta name="vf-pages">`, and Back / Forward between such pages. **What it leaves to the browser:** the Widgetbook, downloads, `target="_blank"`, clicks with a modifier key or another mouse button, `#anchors` on the current page, any page that fails to load or swap (then it is a normal page load), and a page of another build (below, "A new deployment while a page is open").
- **A swap:** fetch the page (it is fetched as soon as the pointer reaches the link); load its style sheet without applying it and import its entry module; close open dialogs and stop the features of the old page; `history.pushState`; update `<html lang>` and the other attributes of `<html>`, the title, description, canonical, hreflang, Open Graph and robots tags; switch the style sheet in the same step as the content; replace the content of `<body>`; start the features of the new page.
- **The music** is an `Audio` object held by `features/music.js`, not an element in the page, so it is outside everything that is swapped. A swap only gives it new buttons to follow.
- **Accessibility:** after a swap, focus moves to the page's `h1` and the new title is put into a polite live region (it stays in `<body>`, marked `data-persist`, as do the consent banner and the Privacy panel; a swap closes the panel, and the banner opens again until it has an answer). A new page starts at the top; Back and Forward return to where the page was scrolled. Nothing is animated: the entrance animation of a page plays on a real load only (`<html data-navigation="soft">` switches it off).
- **Back to an address outside the list:** when Back or Forward lands on an address that is not on the list, the page is loaded for real.
- **Back and Forward bring back what was open**, on every rebuilt page: when a history entry is left, the attributes of its `data-keep` elements are noted for it, and they are written into the page again when Back or Forward returns to it. So Back from a story shows Selected Work with the row that led there still open, and Forward returns to the slide that was left (a story keeps its slide in `data-keep="data-at"`).
- **A page of another kind** (other style sheet, other entry module) is handled by the same steps: Paintings and the home page swap this way, in both languages.
- **A link with a `#section`** to another rebuilt page arrives at that section (`/#works` from Paintings); the features of the new page act on the address as on a real load (`#about` opens More about me, `#cta` opens Let's Talk).
- **The language switch keeps the reader's place** (`navigation/keep-place.js`), on every rebuilt page: the other language of the same page (the address is one of the page's `hreflang` alternates) arrives with the same section at the same height of the window and with the same parts open, also on Back and Forward between the two. Two things make it work. An element that can be open carries `data-keep="<attributes>"` (for example `data-keep="data-open"`): the named attributes are copied to the same element of the arriving page, and its feature starts from them. The place is the block under a line 30 % down the window; it is found again by its position in the page (both languages have the same structure) and the page is scrolled until it stands where it stood. Focus stays on the language switch (on phones the menu closes, so it goes to the menu button). The arriving page has `<html data-kept>`, which features read to skip an entrance motion. Without JavaScript the switch is a normal page load to the top.

### Analytics

Every page measures with three services, with the custom events the legacy pages always sent, so the reports continue across the rebuild. The services are Vlad's decision and the only third-party code the site runs; they are loaded at run time and nothing of theirs is in the repository.

- **Vercel Web Analytics** runs for everyone: it sets no cookies. `/_vercel/insights/script.js`, served by Vercel from the site's own origin. It counts a page view when it loads, on every `history.pushState` that changes the address and on Back / Forward. A swap is one `pushState`, so one view.
- **Microsoft Clarity** runs only after "Allow" (below). The tag of the site's project, `https://www.clarity.ms/tag/<project>`, from Clarity's own host. Before the tag arrives the module queues `clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' })`, Clarity's Consent API v2: analytics storage granted, ad storage denied (the site shows no ads). On GitHub's runner in the USA Clarity still asked its MUID sync pixel after "Allow" (below, "Microsoft's own cookies"). Clarity watches the address as well: when it changes, Clarity stops and starts again as a new page a quarter of a second later, and calls made in between wait in its queue (this is in Clarity's source, `clarity-js`: `core/history.ts` and `queue.ts`; its documentation says nothing about pages that change without a reload and offers no call for it). So a swap needs no call of ours.
- **Google Analytics 4** runs only after "Allow". gtag.js from `https://www.googletagmanager.com/gtag/js?id=G-JBVL0WE7ST`, configured with `gtag('config', 'G-JBVL0WE7ST', { allow_google_signals: false, allow_ad_personalization_signals: false })`: Google signals and ad personalisation off, with the parameter names of Google's gtag.js documentation. Page views come from Google's enhanced measurement, "Page changes based on browser history events", which counts a `pushState`, Back and Forward as a page view: Google's own recommendation for a site that changes pages without a reload. The module sends no `page_view` of its own, so a swap is one page view; `send_page_view: false` would not stop the history views, so it is not used. This needs the setting on in Google Analytics (see docs/maintenance.md). Soft navigation sets the new title before `pushState`, so the view carries it.

`src/scripts/analytics.js` is the one module. The script addresses come from `<meta name="vf-analytics">`, `<meta name="vf-clarity">` and `<meta name="vf-google">` (values in `src/data/site.mjs`), so no script names another host and there is no inline code. The module sets up the queues the services document (`window.va` with `window.vaq`, `window.clarity` with `window.clarity.q`, `window.gtag` with `window.dataLayer`), adds the script tags, and sends the events. Nothing is loaded and nothing is sent on a local host, from a file, or inside a frame.

`app.js` calls `start()` once and `pageView()` for the page the browser loaded and after every swap. `pageView()` names the page for the events, resets what is counted once per page view, and sets the three Clarity tags.

| Sent | Data | When | Paintings, home | 404 |
|---|---|---|---|---|
| Clarity tag `page` | the address without the language folder and `.html` (`art`; on the 404 page the missing address) | every page view | yes | yes |
| Clarity tags `theme`, `lang` | `light` / `dark`; `en` / `ua` (the reports keep `ua` for Ukrainian) | every page view; `theme` again when it is switched | yes | yes |
| `art_open` | `painting`: the English title, in both languages (`data-title-en`) | click on a painting | yes | no paintings |
| `work_open` | `project`, `clickable`: 1 / 0 | laptops: a click in a project row (`project` is its title; `clickable` says whether the row has a case page). Phones: a tap on "Read the story" (`project` is the address of the case page, as the legacy page sent it, `clickable` 1); opening a row is no event | home | no rows |
| `work_hover` | `project` | laptops: the pointer rests on a row for 600 ms, once per project and page view | home | |
| `work_show_all` | none | click on "All 14 projects" / "Show fewer" | home | |
| `hero_arrange` | `page` | laptops: the pointer lets go of a hero block, once per page view | home | |
| `hero_restore` | none | click on "Restore balance" | home | |
| `talk_open` | `page` | click on a Let's Talk button or on a link to `#cta` of the page that has the dialog | home | |
| `talk_step2`, `talk_send` | none | click on Continue; on Send | home | |
| `privacy_open` | none | click on the Privacy control of a footer | yes | no control |
| `cv_download` | `file`: the address without the leading slash | click on a link with `download` or to a PDF | home | |
| `contact_click` | `channel`: `email`, `whatsapp`, `linkedin`, `github` | click on such a link | home | |
| `outbound_click` | `url` (120 characters at most) | click on any other link to another site | home | |
| `theme_toggle` | `to`: `light` / `dark` | click on a theme switch | yes | no switch |
| `lang_toggle` | `to`: `en` / `ua` | click on a language link | yes | no link |
| `scroll_depth` | `percent`: 25, 50, 75; `page` | first time the scroll passes the mark, once per page view, on pages that scroll more than 200 px | yes | only if the window is short enough to scroll |
| `read_complete` | `page` | the same, at 90 % | yes | the same |
| `engaged_45s` | `page` | 45 seconds with the tab visible, once per visit | yes | yes |
| `story_open` | `story`: the story's id (`pace-tape`) | a story arrives (a load or a swap; not after a language switch, the same visit) | stories | |
| `story_slide` | `story`, `slide`: the number, from 1 | each change of slide, however it was made | stories | |
| `story_end` | `story` | the last slide is reached, once per page view | stories | |
| `story_full_case` | `story` | click on "Read the full case" on the last slide | stories | |
| `story_next` | `story`, `to`: the id of the next story | click on "Next story" | stories | |

An event goes to Vercel as `va('event', { name, data })`, to Clarity as `clarity('event', name)` and to Google Analytics as `gtag('event', name, data)`, the same names and data; the last two only after "Allow".

The click and pointer events of the rebuilt pages are in `src/scripts/page-events.js` (`CLICKS`: a selector, the event name, how its data is read from the element); `app.js` starts it for every page view. When a control is added or rebuilt, add its event there.

`privacy_open` was sent by the home page only, for its own Privacy link; the shared Privacy control now sends it on every page that has one. Three differences from the legacy script, all on purpose: a Ukrainian page reports the same `page` as the English one (the language is in `lang`, as before, when both languages shared one address); `lang_toggle` is sent on the click, before the other page arrives; the 404 page reports its real theme (the legacy one always said `light`). A fourth, a fix: a legacy page keeps its theme on its own root (`#vf-root`, `#pt-root` …); the legacy runtime's `#dc-root` comes first in the page and has no theme, so the old script reported `light` on dark case pages. `themeRoot()` takes the root that has a `data-theme`.

### Consent

Decided by Vlad on 2 Dec 2026 (canvas, Decisions page, board "Consent · decided 2 Dec"); the texts are his, in `src/data/privacy.mjs`.

- **One place decides.** `mayStart(service)` in `analytics.js`: Vercel always; Clarity and Google Analytics only when the kept answer is "Allow". Nothing else loads them.
- **The answer** is kept in localStorage under `vf-consent` as `{"choice":"granted"|"denied","at":"<ISO time>"}` (`src/scripts/consent/choice.js`). It is valid for 183 days; after that, or when it cannot be read (a bad value, a time more than a day ahead), there is no answer and the banner asks again. When storage is blocked there is never an answer: Clarity and Google Analytics never load, and the banner does not ask a question whose answer could not be kept.
- **Applying it** (`choose()`), at once and without a reload. "Allow" starts both, or resumes them (Clarity gets `start` with an empty settings object, which keeps the settings of its tag, then `consentv2` with analytics granted; Google's `ga-disable-G-JBVL0WE7ST` flag goes back to `false`). "Don't allow" after "Allow" stops both at once: `clarity('stop')` and `window['ga-disable-G-JBVL0WE7ST'] = true` (Google's opt-out for one measurement ID); then it deletes `_clck`, `_clsk`, `_ga` and `_ga_*` for this host and every parent domain (Google sets its cookies on the highest one) and Clarity's tab id `_cltk` in sessionStorage. Custom events then go to Vercel only.
  - Why `stop`, not `clarity('consent', false)`: in Clarity's script, `consent(false)` erases its cookies, stops, and starts again 250 ms later without cookies (the "no-consent mode" of its Consent API v2), so the recording goes on. `stop` and `start` are commands of Clarity's open-source script (microsoft/clarity, `packages/clarity-js/src/clarity.ts`), reached through `window.clarity` like the documented ones, but not on its documentation pages. A stopped Clarity does not restart on a soft navigation (its `pushState` hook checks that it is running). Clarity sends what it had recorded before the answer as it stops: its last upload, and sometimes a regular one beside it (Clarity compresses a regular upload before it sends it, so one put together a millisecond before the click can leave a few milliseconds after it). Nothing recorded after the click is in either. For that, the click on a choice button applies the answer in the same task (`consent/consent.js` calls `choose()` itself; `consent/answer.js`, which may still be on its way, only shows the answer on the buttons): while the stop waited for a module, for a few milliseconds, Clarity recorded on, and a frame of the home page's own animation could get into the last upload. The monthly check reads both uploads and allows them in the first second after the answer, and nothing later (Vlad, 5 Dec 2026). If its script was still on its way at the answer, the stop waits in its queue and runs right after Clarity's start; Clarity sets its cookies in between, so the site deletes what Clarity and Google keep again whenever one of their scripts finishes loading after "Don't allow" (`afterLateScript`).
  - Google Analytics sends events in batches a few seconds apart: an event from before the answer (`privacy_open`, sent by the click that opens Privacy) can leave in the next batch, up to about 5 s after "Don't allow". Nothing recorded after the answer is sent. The monthly check allows that one batch within 10 s of the answer and nothing after it. On the live home page (the real domain, 2026-12-03) Google's tag also asked `www.googletagmanager.com/a`, five times after "Allow" and once 0.5 s after "Don't allow"; the check runs on its test host and never sees it. Vlad kept the rule strict: exactly one `/g/collect`, nothing else (3 Dec 2026).
  - "Allow" again after "Don't allow" on the same page: Google keeps the visitor's id in memory and writes only its session cookie `_ga_JBVL0WE7ST` on its next hit; `_ga` comes back on the next page load, with a new id, so Google counts a new user from there. That suits a withdrawal (the old id was deleted). A second `gtag('config')` does not change it (tried with the real script, 2026-12-03).
  - Microsoft's own cookies (third-party cookies, on Microsoft's domains) and the MUID sync pixel. Decided by Vlad on 3 Dec 2026: after "Allow" they are allowed; the site does not block them, and the Privacy text covers them (after "Allow", Microsoft may set its own cookies outside this site; the site cannot delete them, the visitor can, in the browser settings). What was measured, and what was not:
    - In Ireland, with Clarity's real endpoints (the preview, 2026-12-03): none of these. No cookie on Microsoft's domains, and nothing asks `c.clarity.ms` or `c.bing.com`. The tag served there says `"track":false`.
    - On GitHub's runner in the USA, with the data requests answered by the test (`tests/live/services.test.mjs`, 2026-12-03): after "Allow", Clarity's tag request (`www.clarity.ms/tag/…`) sets `CLID` on `www.clarity.ms`, and Clarity asks `c.clarity.ms/c.gif`. The tag loads that pixel (its `muidsync`) when Clarity's consent reports ad storage "granted", although the site queues `ad_Storage: 'denied'` before the tag; so there Clarity went by its own default first. Not measured: whether the real pixel sets MUID (the test answers it itself), and what the tag in the USA says (served here with only `"track":true`, the Irish tag does not ask the pixel, so it differs in more than that).
    - Microsoft's tag server sometimes answers 400 (once on GitHub, twice in about 40 tries from Ireland). Clarity then does not start on that page.
    - Microsoft's cookie page (updated 2026-10-16) lists `CLID`, `MUID`, `ANONCHK`, `MR` and `SM` as third-party cookies (`CLID`: "Identifies the first-time Clarity saw this user on any site using Clarity") and does not say when they are set.
    - The site cannot delete cookies of other domains, so they may stay after "Don't allow"; from that answer on, Clarity gets nothing but what it recorded before it (above).
    - The monthly check accepts these five cookies on `clarity.ms` and `bing.com`, and requests to `c.clarity.ms` and `c.bing.com`, after "Allow" only. Before "Allow" any of them fails it, and so does, at any time, any other cookie of another domain, or any host other than the site's own, Clarity's, Google's and the two IP location services the Privacy text names (`ipwho.is`, `get.geojs.io`, asked by the home page). Two log lines say which of them appeared. When the tag answers 400, the check opens the page again, at most 3 tries in all (docs/maintenance.md).
- **The banner** (`src/scripts/consent/banner.js`, look in `src/styles/components/consent-banner.css`) is not on the first screen. It opens on the first scroll of a page (counted from after the load, so a restored scroll position is not one) or at once on the first change to another page: a soft navigation, or a new load of another page in the same tab (sessionStorage `vf-consent-first-page` holds the first page). A page that cannot scroll asks on the first page change. It asks only where the analytics run. It is a modal `<dialog>` (`showModal()`): the page behind is dimmed with `--veil-55`, inert, and does not scroll (`html:has(.consent[open]) { overflow: hidden }`); `cancel` is prevented, so Escape does nothing; focus starts on its heading (`tabindex="-1"`), and Tab goes round the Privacy link and the two answers only. Anything else that closes it (a soft navigation closes every dialog) opens it again. Its link opens the Privacy panel on top of it, scrolled to "Your choice"; closing the panel returns focus to the link; an answer there closes the banner too. On the home page the composition hint is hidden while the banner is open and comes back after the answer if it has not been seen (CSS).
- **Only when needed.** `consent/consent.js` (2.1 KB) is on every page; it only watches, and applies an answer given on a choice button. The banner, the Privacy panel, their components, data and style sheet load with `import()` and a `<link>` when one of them is first needed (about 16 KB of modules and 6 KB of CSS); the budgets do not count them.
- **The Privacy panel** is a shared component (`src/components/privacy-panel.mjs`, texts in `src/data/privacy.mjs`), rendered in the browser when it is first opened (`consent/privacy-dialog.js`). Its "Your choice" row has two pills with `aria-pressed`; the current answer is filled, and before an answer neither is. A press applies at once. Every footer has a Privacy control (`src/components/privacy-open.mjs`), an underlined button, shown only with JavaScript. The home page uses the shared panel too (its own panel went with the legacy page); `tests/static/privacy.test.mjs` keeps the sentences that were decided.

**Modules loaded later.** The build follows `import('./x.js')` as well as static imports (`build/lib/assets.mjs`): a lazy module gets its content hash like any other, is not preloaded, and is not counted in the budgets. Because a file name is the hash of its code, which holds the names it imports, no module may import another (even lazily) that imports it back: `consent/answer.js` holds what the banner and the panel both need for that reason.

**A new deployment while a page is open.** A deployment replaces every file: the hashed names of the build before are gone (404). A page that stayed open still runs the old code, so two things can fail, and each has its answer:
- *The next page.* Its entry module has a new name, and importing it would start a second copy of all the code (two of every analytics script, two sets of listeners). So soft navigation swaps in only a page whose `<meta name="vf-build">` is the one the running code came with (`navigation/page-loader.js`); any other page is a normal load. Back and Forward do the same.
- *A lazy part* (the banner, the Privacy panel, the answer, their style sheet). `src/scripts/lazy.js` runs it; when it fails, the page is loaded again from the server, once, and the fresh page does what the visitor asked for: the banner opens, or the Privacy panel (an answer that failed opens the panel, where it is given again). sessionStorage `vf-reload` holds the time, the page and that wish, only after such a reload. A second failure within a minute, a failure while the browser is offline or with storage blocked, does not reload: it goes to the console.
- A fresh page always names files that exist: no page has a `Cache-Control` of its own in `vercel.json`, so Vercel's default (`public, max-age=0, must-revalidate`) asks the server on every visit. Only `/assets/site/` is cached for a year, under names that never change their content. `tests/unit/hosting.test.mjs` checks the headers; `tests/browser/new-deployment.test.mjs` switches the test server to a second build under an open page (`tests/lib/deployment.mjs` makes it from `dist/` with every hashed name changed).

### Without JavaScript

Everything can be read. The phone menu is shown open under the header; the language switch works (it is a link, and then a normal page load); "Restore balance" is a link to the home page. Controls that only make sense with scripts (theme, music, menu button) carry `.u-js-only` and are hidden.

On the home page every part that scripts close is open: all 14 projects with their details, More about me, the five habits, every answer of the questions, all five recommendations one under another. The hero stands in its default arrangement. What needs a script is not shown: the buttons that open and close, the pagers, Pause, the album's arrows (its first photo shows), the hint under the hero, the tilt chip, the distance line and every Let's Talk button (the header's Let's Talk link and the footer's email link remain). `html:not(.js)` rules in the section style sheets do this; `tests/browser/home-sections.test.mjs` checks it.

## Accessibility rules the tests enforce

Landmarks `header`, `nav`, `main`, `footer`; a skip link on pages with a header; one `h1`; headings in order; every image has `alt`, `width`, `height`; the spoken name of a control contains its visible text; no positive `tabindex`; unique ids. In the browser: no horizontal scroll, no text under 12 px (except inside the Language Course mocks marked `data-scaled-mock`, which on phones show a 900 px layout scaled down like a screenshot, Vlad's decision 6, option A; the other checks still apply inside them), 44 px targets on phones, contrast 4.5:1 (3:1 for large text), visible focus, nothing focusable inside closed panels, no console errors, no requests to other hosts.

## Images

`build/lib/images.mjs` reads the pixel size of WebP, PNG and JPEG files. Templates call `ctx.image(path)` and print `width` and `height`. Images below the first screen get `loading="lazy" decoding="async"`.

**Pictures with the brand colours baked in.** The page icon (`public/assets/meta/favicon.png`), `public/favicon.ico` (16, 32 and 48 px) and the link preview card (`og-image.png`; `og-cover.png`, its earlier address, is a byte copy of it) carry the brand red, blue and yellow as pixels, where a token cannot reach. When a brand colour token changes (`--red`, `--blue`, `--yellow`), these pictures are redrawn in the same change, and `tests/static/brand-pictures.test.mjs` fails until then. It reads every PNG in `public/assets/meta/` and every frame of the `.ico` (8-bit RGB or RGBA, not interlaced; another format fails with a message that says so) and wants, for each of the three tokens of the light theme, the exact colour on at least 1 % of the picture and no other colour within 24 per channel of it more common than the token. On 23 Nov 2026 the red changed from #E1251B to #D6231A; the icon, the `.ico` and `og-cover.png` kept the old red until 17 Dec 2026, and the test fails on those three old files.

## The phone hero of the home page

On phones (up to 900 px wide) the home page opens with a grid of tiles that leans with the phone (`src/scripts/features/hero-tilt.js`; the rule comes from the legacy page). The hero is one set of blocks for both layouts: on laptops a composition the visitor arranges, on phones this grid. The portrait tile (column 2, rows 2 and 3) shows `portrait-*.png`, 1000 × 1182, with `object-fit: contain` at the bottom, so the whole head always shows.

**Rule: the portrait tile is never wider than the photo fills: tile width ≤ tile height × 1000 / 1182.** A wider tile shows the tile colour beside the shoulders. It holds at rest, at every tilt, with reduced motion, after a resize or a rotation, in both languages and both themes. Only the column split is limited. The hero height (the screen under the header, less the 58 px bar under it, at least 560 px) and the photo stay as they are, and the tilt still moves the grid inside the limit.

**Rule: no service tile is lower or narrower than its text needs** (its padding, the number row, the gap and the title), so no text is cut by its tile. Same conditions as above. Only the row split and the column split are limited, never the design: a title breaks only at its `<br>`, so what it needs does not change with the tilt. If the photo rule and a text width ever disagree, the photo rule wins. If a screen is too low for the texts even at rest, the rows keep their rest split (none of the seven tested sizes is). Known and kept (Vlad): on short phone screens "PRINCIPLES I WORK BY" touches the top of the hair.

How: for each frame, the tilt code first limits the row tilt, so that rows 2 and 4 stay as high as their texts. Then it limits column 2's share between what the texts of both columns need, and last to what the photo fills. It computes the tile sizes from the fractions it is about to set (not from the tiles, which may still be moving there). What the tilt does not change (the grid's inner size, its gaps, the intro row, what each text needs) is measured again when a `ResizeObserver` sees the grid or the intro change size (a resize, a rotation), when the language changes and when a font arrives. `tests/browser/hero-portrait.test.mjs` checks both rules at seven visible phone sizes, in all nine tilt positions and on every frame between them, in both languages. The laptop portrait (`object-fit: cover`, its own block) is not affected.

## Phone stories

A story is a short phone version of a case: slides in the product's own colours inside the portfolio's frame. One page per story and language, `/stories/<id>.html` and `/uk/stories/<id>.html`, where `<id>` is the id of the case page. The reference is the canvas boards `<story>-NN` and `<story>-NN-ua` (`_handoff/canvas/BOARDS.md`, kept locally): texts, hidden names and image descriptions are taken from them exactly, in both languages.

- **Where they are linked.** On a phone, "Read the story" in an open work row; the row's link on laptops keeps opening the case page. `src/components/story/links.mjs` gives the address: the story when it is built, the case page until then. The last slide links to the next row that has a page ("Next story", the list wraps). The eleven stories, in the order of the boards: Pace Tape, Mocktail Finder, CHARON, Drug Dozy, E-commerce UX Audit (`coffee-audit`), Tverdokhlib Running Team, Language Course Landing, Race Planner, Bookworm Community, IT Smart School (`smart-school`), Pharmacy Brand System (`my-eco-pharmacy`).
- **The page.** `src/pages/story.mjs` makes one page module per entry of `src/data/stories.mjs` (page id `story-<id>`). Title "<Project> · Story · Vlad Filon"; description: the row's lead line and description; canonical, hreflang and sitemap as on every rebuilt page; no footer (the Privacy control sits on the last slide, under its actions).
- **The frame** (`components/story/frame.mjs`, `styles/stories/frame.css`): the shared header with "← All work" (to `/#works`), Music and Menu; one progress segment per slide; the slide area (a labelled region); the bar with Previous, the real slide number ("4 / 13", read out politely) and Next. The page is exactly the window's height (`100dvh`); a slide whose content is taller scrolls inside its own area. On wider screens the story is a centred column of at most 430 px on the paper colour; the header stays full width.
- **The slides** are `<section>`s named by the slide's name. `components/story/slides.mjs` renders the kinds that recur ("What I did", a screenshot, "How it was made", the last slide); a story's own slides (its cover, and kinds whose layout differs from the shared ones) are in `components/story/<id>.mjs`, its texts in `src/data/stories/<id>.mjs`, its own styles and fonts in `styles/stories/<id>.css`. The product's colours are tokens with the story's prefix (`--pt-*` Pace Tape, `--mf-*`, `--ch-*`, `--dd-*`, `--ca-*`, `--trt-*`, `--lc-*`, `--rp-*`, `--bw-*`, `--ss-*`, `--mep-*`), each story in its own slot of `tokens.css`, and do not change with the theme. Slides drawn on a light paper pin the light text tokens; the last slide is black in both themes. The frame follows the site's theme.
- **Turning** (`features/story-slides.js`, `story/gestures.js`): Previous and Next; the arrow keys (not with a modifier, not while typing, not while the menu or a dialog is open), which also take the focus to the new slide, so a screen reader reads its name; on touch, a tap on the right two thirds goes on and on the left third goes back, a sideways swipe does the same, a move mostly up or down scrolls the slide. A touch on a control inside a slide is left to the control. A mouse click on a slide does nothing. No slide advances by itself. The ends are `aria-disabled`, not `disabled`, so the focus is not lost there.
- **The address** holds the slide as `#N`. A change replaces the address (`history.replaceState`), so Back leaves the story in one step and a reload stays on the slide. The language switch hands the slide over (`data-keep="data-at"`).
- **Consent and events.** The first change of slide asks for consent, as the first scroll does on other pages (the story page itself does not scroll). The page sends no `scroll_depth` or `read_complete`; `story_slide` and `story_end` stand for them (Analytics, above). The Clarity tag `page` is `stories/<id>`.
- **Motion of their own** (design fixes E8, E9, E14, J14, E24). What moves by itself ends within 5 s, with no pause button (WCAG 2.2.2, Vlad 7 Dec 2026). CHARON: two ravens in a layer over the slides (`story/ravens.js`; hidden from screen readers) fly to perches on each slide when the visitor turns it, lines marked `data-js="raven-perch"`, skipping one where a raven would cover a text or a picture; after it lands a raven bobs twice and may hop to another free perch, both within 5 s, then sits still (`data-rest` after a hop); a tap turns a raven to ash (`[data-tap]`, so the tap does not turn the slide); on the last slide the flock flies away. The drawing of a raven is a `<template>` on the cover. E-commerce UX Audit: a dot runs down the cover's path once in 5 s and stays at the last stop (CSS). Tverdokhlib: the emblem on the cover is a button; each press moves to the next background, chalk → teal → orange → ink, with the emblem that goes with it and a spoken name that follows (`story/emblem.js`; the language switch keeps it, `data-keep`). Mocktail Finder: the cover's bubbles rise once and rest. With reduced motion all of it stands still: the ravens sit on their perches at once, the dot rests at the first stop, the emblem changes without a fade.
- **Scripts.** A story page runs `pages/story.js` (`story/story-features.js`: theme, menu, music and the story); a story with motion of its own has its own entry module that adds its feature (`pages/story-charon.js`, `pages/story-tverdokhlib.js`; `SCRIPTS` in `src/pages/story.mjs`). After each change `features/story-slides.js` sends `story-change` on the story's root (`detail: { from, to, count }`) for such features.
- **Small phones.** A slide is designed at 390 × 844 and holds at 360 × 560, 390 × 664 and 402 × 660: pictures give way first (flexible boxes, `min-height: 0`, the picture keeps its shape), then the slide scrolls. Nothing is cut, no text is under 12 px. `tests/browser/story-slides.test.mjs` checks every slide so.
- **Without JavaScript** every slide stands one under another with the links of the last slide; the progress, the bar and the Privacy control (it needs a script) are hidden.
- **Pictures and fonts** are self-hosted: screenshots in `public/assets/images/stories/<id>/`, loaded lazily (the current and the next slide's `<img>` load at once; a picture a style sheet draws loads when its slide shows); a product font in `public/assets/fonts/<font>/` with its licence (Pace Tape: Sofia Sans Extra Condensed, SIL OFL).

## Case pages

A case page is the long version of a project, rebuilt in step 4 from the legacy page with its look, its texts and its behaviour: `/<id>.html` in English (the legacy address) and `/uk/<id>.html` in Ukrainian. Pace Tape came first (step 4, part 1); the other ten followed in part 2, each built by the recipe below.

- **The page.** `src/pages/case.mjs` (`casePage`) makes the page module from `src/pages/cases/<id>.mjs`: the shared header with "← All work" (to `/#works`), the case's sections, the shared footer with Privacy, and the cursor ring of the legacy case pages, which grows over links and buttons (`data-grow`). The title is the legacy page's. The description is the legacy page's, or else the work row's lead line and description; the Ukrainian page always takes the row's Ukrainian texts.
- **Shared parts** (`src/components/case/parts.mjs`, `src/styles/case/case.css`): a section with its kicker, its title (it rises into place, not with reduced motion and not when the language switch keeps the place) and its lead; the numbered list; the red call to action, which wipes in; the card of the next project.
- **A case's own parts.** Templates in `src/components/case/<id>/`; texts in `src/data/cases/<id>/`, word for word the legacy page's (a text the legacy page had in English only gets new Ukrainian marked `draft()` until Vlad has proofread it, then `added()`: image descriptions, and since 8 Dec 2026 the portfolio's own labels, such as section labels and ROLE / TOOLS, with the words of the project's story and work row; the product's own interface words, state names and method names stay English, marked `lang="en"` on the Ukrainian page); styles in `src/styles/case/<id>-*.css`, the product's colours as tokens with its prefix in `src/styles/tokens/<id>.css` (shared with its story); the script `src/scripts/pages/case-<id>.js`, its features in `src/scripts/case/`. The hero is `.case-hero`: its pictures load at once, all others lazily.
- **Pace Tape**, twelve sections. Section 06 has seven demos: two buttons switch a demo between the option it said no to and the chosen one (`data-choice` on the demo, `aria-pressed` on the buttons); a slider cuts between before and after (`--split`); the type demo's digits count for 5 s at most while it is in view, and stand at 4:41 with reduced motion; the ticker's joke follows a pace slider and plays again with Replay. Section 07's pace is a slider (a drag of 6 px is one second; the arrow keys, Home and End). Without a script each demo shows its chosen option and the buttons and sliders are hidden. The app's faces, Sofia Sans Extra Condensed and Fixel Text Medium, are in `fonts-pace-tape.css` (shared with the story). A table and the timeline (from 1100 px down) scroll sideways inside their own box, which takes the keyboard's focus.
- **Mocktail Finder** (`src/pages/cases/mocktail-finder.mjs`; data `src/data/cases/mocktail-finder/`, parts `src/components/case/mocktail-finder/`, styles `src/styles/case/mocktail-finder-*.css`, pictures `public/assets/images/mocktail-finder/`). A case page with no behaviour of its own (this one, CHARON) takes the shared entry `src/scripts/pages/case.js`. Version 1.2 is named as in its story ("App Store releases: 1.0 · 1.1 · 1.2", "Live on the App Store · 1.2"; Vlad's decision J11). Its launch screen is CSS only: it plays once (4.2 s, the legacy page looped it) and stands still with reduced motion. The App Store panorama scrolls sideways in its own box, a named Tab stop.
- **Language Course Landing** (`src/pages/cases/language-course.mjs`; data `src/data/cases/language-course/`, parts `src/components/case/language-course/`, styles `src/styles/case/language-course-*.css` and `fonts-language-course.css`, script `src/scripts/pages/case-language-course.js`). The legacy page's three landing fragments (pricing, teachers, reviews) are real HTML mocks in it, marked `data-scaled-mock`. On laptops they keep the legacy sizes. Below 900 px each frame is a size container and every length a multiple of `--lc-px` (1/806 of the frame): the mock shows the 900 px layout scaled down like a screenshot, its text still text (Vlad's decision 6, option A); the 12 px rule does not apply inside them. Their buttons are spans, pictures of buttons, not keyboard stops. The UI kit's six colours are buttons that copy their code. Mulish ships in its Latin and Cyrillic subsets, as on the legacy page (Vlad kept the Cyrillic: design fix K2 of 30 Nov 2026, his answer of 8 Dec 2026).
- **CHARON** (`src/pages/cases/charon.mjs`; data `src/data/cases/charon/`, parts `src/components/case/charon/` (intro, process, tone, cart), styles `src/styles/case/charon-*.css` and `fonts-charon.css` (Cormorant and IBM Plex Mono, shared with its story)). It has no script of its own: its candle flickers in CSS for 5 s and stands still with reduced motion. The hero frames the live concept site (charon-beta.vercel.app) beside the "OPEN FULL SITE ↗" link, as the legacy page did (Vlad's decision 7 of step 4 and his answer of 8 Dec 2026): lazy, named in the page's language, and sandboxed to its scripts and to links that open a new tab, so it can keep no cookie and no storage (`tests/static/links.test.mjs`). Its host is in `frame-src` of the site's policy, on every page, so a soft navigation can arrive here with the music still playing ("Other hosts in the policy"). On phones the frame is 150 px tall, as the legacy page drew it. The page checks' keyboard walk counts a frame as one stop (`tests/lib/keyboard.mjs`). Violet text is the deep violet on light paper and the pale violet on dark grounds; text on the violet is black (K5).
- **Drug Dozy** (`src/pages/cases/drug-dozy.mjs`; data `src/data/cases/drug-dozy/`, parts `src/components/case/drug-dozy/`, styles `src/styles/case/drug-dozy-*.css`). The live demo of the organizer is a state machine, `src/scripts/case/drug-dozy-machine.js` (no DOM in it: `tests/unit/drug-dozy.test.mjs` runs it on a fake clock), drawn by `drug-dozy-demo.js`. The demo is a lazy part: `drug-dozy.js` loads it when the demo comes within 600 px of the screen, and its compartments are disabled until then (loaded at once it would put the page's scripts over the 48 KB budget). Its lights move for 5 s at most and end lit; with reduced motion nothing moves. Without JavaScript the first state reads and the controls are hidden. The portfolio's own labels the legacy Ukrainian page showed in English (kickers, ROLE / TOOLS, the laws' labels, names and proofs) are Ukrainian since 8 Dec 2026 (Vlad's answer); the device's and the system's own words (the board, state names, parts, the JSON, the whole demo) stay English, marked `lang="en"`. On phones the wide grids the legacy page cut off at the screen edge take fewer columns.
- **E-commerce UX Audit** (`coffee-audit`: `src/pages/cases/coffee-audit.mjs`; data `src/data/cases/coffee-audit/` (18 sections), parts `src/components/case/coffee-audit/`, styles `src/styles/case/coffee-audit-*.css` (`ca-` classes, one file per group of sections), scripts `src/scripts/case/coffee-audit-filter.js` and `coffee-audit-views.js`). A finding carries `data-sev` (crit, imp, minor, good): the filter counts and fades by it. The bars of 02 are links to their sections (`#ca-sNN`), so they work without a script; with one they scroll to below the header and the filter, and the target's label lights up for 1.6 s. The numbers of stages, checked items and findings come from CSS counters. The 13 phone schematics are two SVG sprites, `wireframes-light.svg` and `wireframes-dark.svg`. Red labels on stone are cream on a red mark (K5). The Ukrainian page sits 58 bytes under the HTML budget (two thirds of it is the text itself) and its CSS 1.6 KB under: trim before adding.
- **Tverdokhlib Running Team** (`src/pages/cases/tverdokhlib.mjs`; data `src/data/cases/tverdokhlib/`, parts `src/components/case/tverdokhlib/`, styles `src/styles/case/tverdokhlib-*.css` and `fonts-tverdokhlib.css` (Space Grotesk for the specimen), script `src/scripts/case/tverdokhlib.js`). The hero stage has four background buttons (`data-bg`, kept across a language switch by `data-keep`); the emblems cross-fade, at once with reduced motion. The record counts up once (not with reduced motion); the anatomy dots, 44 px buttons, light their cards (`data-on`); the swatches copy their code. The emblems are the story's files in `public/assets/images/stories/tverdokhlib/`: on chalk the teal-filled badge (E24), the badge and the compact mark without the baked-in shadow (E14, J12). Small text on the teal is white and on the orange black (K5).
- **Race Planner** (`src/pages/cases/race-planner.mjs`; data `src/data/cases/race-planner/`, parts `src/components/case/race-planner/`, styles `src/styles/case/race-planner-*.css`). Section 06 is a carousel that never turns by itself (`src/scripts/case/race-planner-onboarding.js`; the legacy page turned it every 4 s); section 07 is a stepper with two journeys (`race-planner-steps.js`) whose steps all show from the start. Both keep their state across a language switch (`data-keep`). The hero's phone floats once. The page keeps "Telegram" (Vlad's decision 8). The ten labels the legacy Ukrainian page showed in English are Ukrainian since 8 Dec 2026 (Vlad's answer), with the story's words («ШЛЯХ КОРИСТУВАЧА»). On phones (up to 520 px) the four pillar cards of 05 stand in one column, with no hyphenation; up to 900 px in two columns (the legacy cards ran off the edge).
- **Bookworm Community** (`src/pages/cases/bookworm-community.mjs`; data `src/data/cases/bookworm-community/`, parts `src/components/case/bookworm-community/`, styles `src/styles/case/bookworm-community-{intro,research,map,ui}.css`, entry `src/scripts/pages/case-bookworm-community.js` with `case/bookworm-tilt.js` (the hero's tilt; off with reduced motion and on touch), `bookworm-personas.js` (the bars fill and the avatars pulse once, in view) and `bookworm-map.js`). The journey map scrolls sideways in its own box, a named Tab stop the arrow keys scroll. A colour that fails as text (green, amber, magenta, the safety "04" in blue on ink) is a mark or an underline beside ink text (K5). The texts the legacy Ukrainian page showed in English (kickers, devices, the personas' details, people's names, the type specimen) are Ukrainian since 8 Dec 2026 (Vlad's answer); the method names "jobs to be done", "customer journey map" and "user flow" stay English, marked `lang="en"`.
- **IT Smart School** (`src/pages/cases/smart-school.mjs`; data `src/data/cases/smart-school/`, parts `src/components/case/smart-school/`, styles `src/styles/case/smart-school-*.css`, script `src/scripts/case/smart-school-flow.js`, pictures `public/assets/images/smart-school/`). The user flow (05) is, in the markup, the page without a script: three roles one under another, each step followed by its detail. With a script the roles sit behind tabs (arrow keys, Home, End) and a step is a button with `aria-expanded`; `data-open` on a role and on a step says what shows (`html.js …:not([data-open])`), `order` puts the open detail under the whole row, and `data-keep` hands both over a language switch. A role opens at its first step and one step is always open, as on the legacy page. The portfolio's own labels the legacy page had in English only are Ukrainian since 8 Dec 2026 (Vlad's answer); the method name "05 / USER FLOW", the product's screen names under the steps and the weights of its typeface stay English, marked `lang="en"` (`english()` in the data). Below 900 px the hero keeps the legacy 20 px of the rule colour at its sides.
- **My Eco Pharmacy** (`src/pages/cases/my-eco-pharmacy.mjs`; data `src/data/cases/my-eco-pharmacy/`, parts `src/components/case/my-eco-pharmacy/`, styles `src/styles/case/my-eco-pharmacy-*.css` and `fonts-my-eco-pharmacy.css` (Nunito for the specimen, in its Latin and Cyrillic subsets as on the legacy page: the brand is a 2021 project, design fix K3), script `src/scripts/case/my-eco-pharmacy.js`). The legacy logo board (`My Eco Logo.dc.html`) is the part `logo()` in `common.mjs`: four SVG versions (full colour and one-colour cream are the story's files). The hero stage has four background buttons (`data-ground`, kept across a language switch by `data-keep`); the two logos cross-fade. The swatches copy their code. The landing video (`preload="none"`, 4.9 MB: re-encoded on 8 Dec 2026 from the 18 MB file at the same 3840 × 2160, 60 frames a second and 8.05 s, H.264 at about 4.9 Mbit/s; a frame differs from the old one by 41.5 to 47 dB PSNR, not visible at the size the page shows it) plays 4.5 s once in view, then rests; with reduced motion or without a script the poster stands and the file is not fetched. Small text on the green is pure black (`--mep-on-green`), on the orange ink; green and orange labels are ink after a square of their colour; in the light theme "Pharmacy" is ink on an orange mark (K5).
- **K5** (rebuild step 4): no text under 12 px (the legacy 10 and 11 px labels are 12 px); a red label on the app's paper is cream on a red mark; the yellow letter is ink on a yellow mark; the greys and the blue of the grey form are darker. Each change is listed in the CHANGELOG.
- **Tests.** `case-texts` (static) keeps every text and image description of the legacy page on the rebuilt one (`tests/static/fixtures/case-texts/<id>.json`, taken from the legacy page); `case-pace-tape` (browser) the demos; `pages` the usual checks at every size, in both languages and themes.

## App pages

The privacy and support pages of Pace Tape and Mocktail Finder, which the App Store links to: `src/pages/app-page.mjs`, their texts in `src/data/apps/<id>.mjs`. They answer at their legacy addresses (`/<id>.html`), the Ukrainian ones at `/uk/<id>.html`, and are not in the sitemap. No word of their texts changed: `tests/static/app-pages.test.mjs` compares every word with `tests/static/fixtures/app-texts.json`, taken from the legacy pages. A text the legacy page had in English only stays English on the Ukrainian page, marked `lang="en"`. Their header leads to Work and Paintings only.

## 404

Vercel serves `/404.html` for every unknown address. That file contains the copy in both languages, each in a block with its `lang`; CSS shows the block that matches `<html lang>`. English is the default. `boot.js` sets `<html lang="uk">` when the address starts with `/uk/` or the browser's first language is Ukrainian, before the first paint, and sets the tab title to the Ukrainian one («404 · Влад Філон»), which the file carries in `<html data-title-uk>`; the English title is "404 · Vlad Filon". `/uk/404.html` is the Ukrainian page itself. "Restore balance" leads to the home page of the copy's language (`/` or `/uk/`). The 404 pages are `noindex` and have no canonical or hreflang links: the same file answers for any address.

## Hosting

`vercel.json` sets the build command (`build` then the quality, unit and static checks: a failing check stops the deploy), the output directory `dist`, security headers and cache rules.

- **Content-Security-Policy** without `'unsafe-inline'`: scripts, styles, fonts, images and media only from the site itself, plus the two hosts Microsoft documents for Clarity, the three Google documents for Google Analytics and, for connections only, the two services of the home page's distance line (below). Every address gets this header except the Pace Tape Widgetbook (`/pace-tape/widgetbook/`, its files, and the folder's address without the slash, which answers with the app too): that copied Flutter app compiles WebAssembly, which `script-src 'self'` refuses, and it did not start under the site's policy when that was tried on 8 Dec 2026. Its folder has a narrow policy of its own instead (Vlad, 8 Dec 2026): `default-src 'self'; script-src 'self' 'wasm-unsafe-eval'`, with `object-src 'none'` and the same `base-uri`, `form-action` and `frame-ancestors` as the site; no other host and nothing inline. Under it the app starts and all 124 use cases draw as they do without a policy (compared picture by picture in Chrome on 8 Dec 2026, with the search field, a text selection, the Addons panel and the Tab key). One thing the policy refuses: the `<style>` element Flutter's engine adds, eight rules for its hidden native controls (the selection and caret colour of the hidden text field, the size of a hidden slider, no outline on the view); Chrome notes it in the console and nothing on screen changes. Both rules' `source` and the app's policy in `vercel.json` must match `cspSource()`, `appSource()` and `APP_POLICY` of `build/lib/hosting.mjs`, and a unit test checks it.
- `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` that allows motion sensors and autoplay for this site only and switches camera, microphone, location, payment and USB off. It names only features that current browsers know: for a feature a browser does not know, it prints a console warning on every page. So `browsing-topics` (Chrome's Topics API, which Chrome has removed) and `interest-cohort` (FLoC) are not in it; the site has no ads and no ad network, so no script on it calls either, and `tests/unit/hosting.test.mjs` keeps both out.
- `/assets/site/*` (hashed CSS and JS): cached for a year, immutable. Fonts: 30 days, at a fixed address, so a changed font file always gets a new file name ("The name"). HTML: always revalidated.

`build/serve.mjs` and the tests use the same `vercel.json`, so headers, the 404 and the trailing-slash rule behave locally as they do on Vercel.

**No "trailingSlash" rule.** `vercel.json` has none, so Vercel redirects no address: a file answers at its own address, and a folder page answers with its `index.html` at both `/uk/` and `/uk`. The site names the form with the slash everywhere (canonical and hreflang links, `sitemap.xml`, its own links: `/uk/`, `/pace-tape/widgetbook/`), and the canonical link tells a search engine which of the two is the page's address. With `"trailingSlash": false` (until 5 Dec 2026) Vercel answered `/uk/` with a 308 to `/uk`: the canonical address of the Ukrainian home page was a redirect. `"trailingSlash": true` would send `/uk` to `/uk/`, but also every address without a file extension, a wrong one before its 404 and the Widgetbook's `assets/NOTICES` among them. The local server follows whatever the rule is (`slashRedirect()` in `build/lib/server.mjs`), and `tests/static/addresses.test.mjs` asks it for every address the site names: each must answer 200 itself.

### Other hosts in the policy

Clarity's and Google Analytics', each where its own documentation puts it, the two location services of the home page, the live concept site in CHARON's frame, and nothing else.

**Clarity.** The source is Microsoft's page "Content Security Policy" for Clarity (learn.microsoft.com/clarity, setup-and-installation/clarity-csp, read on 2 Dec 2026). It asks for `https://*.clarity.ms` and `https://c.bing.com`.

| Host | Directives | Reason |
|---|---|---|
| `https://*.clarity.ms` | script, img, connect | The tag comes from `www.clarity.ms`. Microsoft: "Clarity load balance between multiple environments in production", so the other names change (it lists `a.clarity.ms` … `z.clarity.ms`) and it recommends the wildcard. |
| `https://c.bing.com` | script, img, connect | Microsoft lists it next to `clarity.ms` as required and gives no reason. |

Microsoft puts both in `default-src`. This policy names every kind of request itself, so `default-src` would not reach them; the two hosts are in `script-src`, `img-src` and `connect-src` (the script, its images, the data it sends) and nowhere else. Microsoft's example also has `'unsafe-inline'`; this policy does not, and its page does not say Clarity needs it. Which host serves which kind of request is not documented, so both are in all three.

**Google Analytics.** The source is Google's "Using Content Security Policy" guide for Google tags (developers.google.com/tag-platform/security/guides/csp, read on 2 Dec 2026), section "Google Analytics without any Ads features": the site uses no Ads features, and Google signals and ad personalisation are off.

| Host | Directives | Reason |
|---|---|---|
| `https://www.googletagmanager.com` | script, img, connect | gtag.js itself comes from it; Google lists it for images and connections as well. |
| `https://*.google-analytics.com` | img, connect | Where the tag sends its measurements (for example `region1.google-analytics.com/g/collect`), as a beacon, a fetch or an image. |
| `https://*.google.com` | connect | Listed by Google for connections in this variant. |

Google's guide uses `script-src-elem`; this policy's `script-src` covers it. The hosts of Google's full variant (`*.g.doubleclick.net`, `pagead2.googlesyndication.com`, `*.google.<TLD>`, `frame-src`) are for Ads features and are left out. gtag.js is loaded from a file with no inline snippet, so no nonce and no `'unsafe-inline'`.

**The distance line of the home page** ("You're about ≈1,850 km from my desk", More about me). The page asks a service for the rough place of the visitor's IP address and works out the distance to Dublin itself (`src/scripts/features/distance.js`); the Privacy text names both services in its LOCATION row.

| Host | Directives | Reason |
|---|---|---|
| `https://ipwho.is` | connect | Asked first: one `fetch` of `https://ipwho.is/`, which answers with a latitude and a longitude. |
| `https://get.geojs.io` | connect | The backup, asked only when the first does not answer: `https://get.geojs.io/v1/ip/geo.json`. |

Both are in `connect-src` only: nothing of theirs is loaded as a script, an image or a style. The page sends them nothing but the request itself, asks once per tab, and keeps nothing. When neither answers, the line stays hidden.

**CHARON's live concept site** (the hero of the CHARON case page; Vlad's decision 7 of rebuild step 4).

| Host | Directives | Reason |
|---|---|---|
| `https://charon-beta.vercel.app` | frame | Vlad's own concept site, shown live in the case page's hero. |

It is in `frame-src` only, and in the policy of every page, not of the CHARON page alone: a page that soft navigation swaps in keeps the policy of the page the visit began on, so a policy for one address would leave the frame empty after a swap (or cost a full load, which stops the music). Only the CHARON case page has a frame (`tests/static/links.test.mjs`). The frame is sandboxed without `allow-same-origin`, so the framed site can read and keep no cookie and no storage. What the framed site does was checked on 8 Dec 2026 (twice, framed and alone, with scrolling, hovering and adding to the cart): no cookie, no storage, no analytics. After a mouse move it fetches one sound from `upload.wikimedia.org`; Wikimedia answers with a `Set-Cookie` header, which the browser drops (the request is made without credentials; no cookie was in the browser afterwards). The frame's own requests fall under the framed site's rules, not this policy. If that site ever sets cookies or loads analytics, the frame goes and a still picture takes its place (Vlad, 8 Dec 2026).

If the browser console on the deployed site shows a "Refused to …" line that names Clarity or Google, the policy is missing something: check the two guides again before adding a host.

## Code quality checks

`tests/quality/` checks the code itself, with the standard library only: no ESLint, no Stylelint. It runs in `npm test`, in CI and in the Vercel build.

**JavaScript** in `src/scripts`, `src/components`, `src/pages`, `src/data`, `build` and the tests (`tests/lib`, `tests/unit`, `tests/static`, `tests/browser`, `tests/pages`, `tests/stories`, `tests/quality`). `tests/lib/js-tokens.mjs` is a small tokenizer: it tells code from strings, the text of template literals, regular expressions and comments (a `/` is a regular expression after an operator or a keyword such as `return`, a division after a value), and code inside `${…}` is code. What it cannot read (a string or a bracket never closed) fails the check "every file can be read" instead of being guessed. `tests/lib/js-functions.mjs` finds the functions (`function`, arrow functions, methods) and measures each one; `tests/lib/js-rules.mjs` holds the rules:

| Rule | Limit |
|---|---|
| lines in a file | 300 |
| lines in a function, first to last, nested functions included | 50 |
| parameters (a destructured object or a rest parameter is one) | 4 |
| control statements nested inside each other (`if`, `for`, `while`, `do`, `switch`, `try`; `else if` adds no level) | 4 |
| branch points in a function (`if`, `for`, `while`, `case`, `catch`, `?`, `&&`, `\|\|`, `??` and their assignments) | 12 |
| `var`, `==`, `!=`, `eval`, `new Function`, `TODO` or `FIXME` in a comment, an import never used | none |
| `console.log` in `src/scripts` (the site's own scripts; build and test helpers may print) | none |
| identical lines in two places (indentation and blank lines aside; a run that is mostly closing brackets does not count) | fewer than 8 |

A nested function's branches and nesting are its own, not its parent's. A body without braces nests like one with braces.

**CSS** in `src/styles`, read by `tests/lib/css-rules.mjs`: no raw colour (hex, `rgb()` and the other colour functions, named colours) outside `tokens.css` and the projects' `tokens/<id>.css`; `!important` only on the list in that file, each with its reason (the `hidden` attribute, `.u-js-only`, `data-theme-only`, and reduced motion in `base.css`, the music button and the 404 game); no id selector; no rule repeated word for word (same at-rules around it, selector and declarations). The reader does not read nested style rules: a file with one fails "every style sheet can be read".

Where a rule could not be decided reliably it is narrower rather than noisy: an import used only as an object key counts as used; a colour word in a property whose value is a name (`font-family`, `animation`, `grid-area`, …) is not a colour; an `else` without braces inside a loop without braces may be counted one level too shallow. `tests/quality/rules.test.mjs` shows every rule finding what it should and staying quiet on near misses; `tests/quality/tokenizer.test.mjs` does the same for the tokenizer.


## Size budgets

Uncompressed bytes, checked by `tests/static/budgets.test.mjs`. A budget is a ceiling with headroom, not a target; raising one is a decision to write down in the CHANGELOG.

| Page | HTML | CSS | JS (all modules + boot) |
|---|---|---|---|
| Home | 160 KB | 88 KB | 100 KB |
| Paintings | 22 KB | 30 KB | 40 KB |
| 404 | 5 KB | 16 KB | 30 KB |
| Each phone story | 48 KB | 40 KB | 56 KB |
| Each app page | 32 KB | 28 KB | 40 KB |
| Each case page | 136 KB | 80 KB | 48 KB |

After rebuild step 2 the pages weigh: home 121.5 KB HTML (142.7 KB in Ukrainian), 76.5 KB CSS, 87.4 KB JS in 38 files; Paintings 17.9 KB HTML (19.6 KB in Ukrainian), 25.9 KB CSS, 36.5 KB JS; 404 3.5 KB HTML (2.9 KB in Ukrainian), 13.6 KB CSS, 26.6 KB JS. About 9 KB of each style sheet is the `@font-face` list. About 23 KB of the JS is the shared part every page loads (page life, soft navigation with the language switch that keeps the place, analytics with the events of all pages and the consent gate); it is cached once for the whole site. The banner and the Privacy panel load only when needed and are not counted.

The home page's HTML is large because nothing is fetched later: every project with its details, More about me, ten answers and five recommendations are in the page, in one language (Ukrainian text takes two bytes a letter). The 52 principles of the hero are a data module (6.6 KB of the JS). For comparison, the legacy home page was one file of 575 KB (both languages, styles and scripts inline) and loaded React (139 KB) and the Claude Design runtime (57 KB) on top.

The phone stories (rebuild step 3): Pace Tape, 13 slides, weighs 27.0 KB HTML (30.6 KB in Ukrainian), 30.3 KB CSS (1.6 KB of it the product font's `@font-face`), 38.8 KB JS in 19 files; its six screenshots are 540 KB of JPEG and load one slide ahead. The budget leaves room for the longer stories (up to 14 slides) and their own slides and motion. With all eleven (part 2): HTML 18.3–31.3 KB (Drug Dozy, 6 slides, to Mocktail Finder, 14; 20.9–35.1 KB in Ukrainian), CSS 31.0–37.9 KB, JS 38.3 KB (CHARON 47.1 KB with the ravens, Tverdokhlib 39.2 KB with the emblem); pictures from none (Drug Dozy) to 1.8 MB (Tverdokhlib), the boards' own files.

The app pages (step 4) weigh 12.9–22.9 KB HTML (the Ukrainian privacy text of Pace Tape is the longest), 21.0 KB CSS, 33.9 KB JS. The Pace Tape case page, the longest case with seven demos, weighs 76.4 KB HTML (94.2 KB in Ukrainian), 59.7 KB CSS and 40.2 KB JS; its pictures load lazily, apart from the icon and the three screens of its hero.

History of the JS budgets: +6 KB with consent and +2 KB with the reload after a new deployment (step 1); Paintings 32 → 40 KB and 404 22 → 30 KB in step 2, when the events of all pages moved into one shared module and the language switch learned to keep the place (see the CHANGELOG). The 404 HTML budget went from 4 to 5 KB in step 3: every page lists the addresses soft navigation may swap in, two more for each story.

## How to…

**Add a page.** Create `src/data/<page>.mjs` (copy, with a title and a description), `src/pages/<page>.mjs` (metadata + `render`), `src/styles/pages/<page>.css`, and `src/scripts/pages/<page>.js` (it exports `features` and calls `mount(features)`). Add the page to `src/pages/index.mjs`; soft navigation then handles links to it (set `soft: false` on a page that must always be a real load). Add budgets in `tests/static/budgets.test.mjs`.

**Add a story.** Write `src/data/stories/<id>.mjs` from the boards (the kinds of slide in `components/story/slides.mjs`; a slide of its own goes into `components/story/<id>.mjs` and is added to `KINDS`), put its pictures into `public/assets/images/stories/<id>/`, add it to `stories` in `src/data/stories.mjs` and add `styles/stories/<id>.css` (its colours as tokens in `styles/tokens/<id>.css`). The page, the phone link of its work row, "Next story" of the story before it, the sitemap and the tests follow.

**Add a case page.** Put its texts into `src/data/cases/<id>/` (new Ukrainian as `draft()`, `added()` once Vlad has proofread it), its templates into `src/components/case/<id>/` (the shared parts first), its styles into `src/styles/case/` and its pictures into `public/assets/images/<id>/`; write `src/pages/cases/<id>.mjs` with `casePage` and add it to `src/pages/index.mjs`. List its texts in `tests/static/fixtures/case-texts/<id>.json` and its allowed dashes and English names in `tests/static/allowed/<id>.json`, and add its budgets in `tests/static/budgets.test.mjs`.

**Add a painting.** Put the WebP into `public/assets/images/art/`, add one entry to `src/data/paintings.mjs`. Sizes, the counter and both languages follow.

**Add a work row.** One entry in `src/data/work-first.mjs` (the rows shown at once) or `work-more.mjs` (behind "All projects"); the labels of the button count the rows. A row with `page` links to that case page.

**Add a question.** One entry in `src/data/faq.mjs`; the page and its structured data follow.

**Add a language.** Add its code to `LANGS` in `build/lib/i18n.mjs` with its URL prefix; the build then fails on every text that lacks it, which gives the list of what to translate. Add the language to the switch component.

**Change a colour or a size.** Change the token in `src/styles/tokens.css`. If no token fits, the value is probably a one-off: change it in the component.
