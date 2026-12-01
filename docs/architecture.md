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
  serve.mjs       local preview of dist/ with the same headers and 404 as Vercel
  legacy.json     pages and folders still copied unchanged (empty at the end of step 4)
  lib/            html tag, i18n, image sizes, fingerprints, sitemap, HTML reader, static server
src/
  pages/          one module per page: metadata + a render function
  components/     functions (props) → HTML string
  data/           all copy as { en, uk }, plus lists (paintings, navigation)
  styles/         tokens.css, fonts.css, base.css, components/*.css, pages/*.css
  scripts/        browser code: boot.js, pages/*.js (one entry per page), features/*.js
public/           static files copied as they are (fonts, images, audio, favicon)
tests/            unit/, static/, browser/, legacy/, lib/
docs/             this file and maintenance.md
dist/             build output, git-ignored
```

Legacy pages (not rebuilt yet) still sit in the repository root with their own `assets/` folder. `build/legacy.json` lists them; the build copies them into `dist/` unchanged, so every existing URL keeps working. When a page is rebuilt, its entry leaves `legacy.json` and its old files are deleted.

## The build

`node build/build.mjs` (also `npm run build`):

1. Empties `dist/`.
2. Copies `public/` into `dist/`.
3. Copies every page and path in `build/legacy.json` into `dist/`. A path that exists in both `public/` and a legacy folder stops the build.
4. Checks `src/data`: every `{ en, uk }` value has both languages, non-empty.
5. Bundles CSS: each page lists its style sheets; they are joined in that order, comments and blank lines are dropped, the result is written as `/assets/site/<name>.<hash>.css`.
6. Publishes JavaScript: each page has one entry module in `src/scripts/pages/`. The build follows its `import` statements, writes every module as `/assets/site/js/<name>.<hash>.js` and rewrites the import paths to the hashed names. Nothing is transpiled or merged: the browser loads real ES modules, with `modulepreload` links so they arrive in parallel.
7. Renders every page in every language and writes `dist/<file>` (English) and `dist/uk/<file>` (Ukrainian).
8. Writes `sitemap.xml` (with `hreflang` alternates) and `robots.txt`.

Hashes are the first 10 hex characters of the SHA-256 of the file content, so a file name changes only when its content does and can be cached for a year.

### What each page gets in `<head>`

`<html lang>`, charset, viewport, `<title>`, canonical link, `hreflang` alternates (`en`, `uk`, `x-default` = English), Open Graph tags, the icon, one style sheet, `boot.js`, the page's entry module and its `modulepreload` links.

`boot.js` is the only classic (non-module) script. It must run before the first paint, and modules are always deferred. It does three things: adds the class `js` to `<html>`; applies the saved theme (`localStorage` key `vf-theme`), so a dark-theme visitor never sees a light flash; and on a page that carries a second language (only the 404 page) sets `<html lang>` to the language to show.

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

- `src/data/site.mjs`: origin, navigation, labels shared by all pages (menu, theme, language, music, viewer).
- `src/data/<page>.mjs`: the copy of one page.
- `src/data/paintings.mjs`: the paintings list.

A text is `{ en: '…', uk: '…' }`. Multi-line headings are `{ en: ['line', 'line'], uk: [...] }` and the template puts `<br>` between lines. Arrows and other decoration are added by templates (hidden from screen readers), never stored in the copy.

Texts that scripts need (button states, spoken names) are printed into the HTML by the template, as hidden elements or `data-` attributes. Scripts never carry their own copy.

## CSS

Order: `tokens.css` → `fonts.css` → `base.css` → `components/*.css` → `pages/<page>.css`. A page lists exactly the files it uses.

**Tokens** (`src/styles/tokens.css`): colours for light and dark, font stacks, type sizes, spacing steps, radii, rule widths, motion. Components use tokens for every value that belongs to the system. A size that exists once, for one composition, stays a literal in that component with nothing else depending on it.

**Naming: BEM, plus three small prefixes.**

| Pattern | Meaning | Example |
|---|---|---|
| `.block` | a component | `.painting-card` |
| `.block__element` | a part of it | `.painting-card__title` |
| `.block--modifier` | a variant | `.painting-card--hero` |
| `.t-…` | a type role (font family and width only) | `.t-display`, `.t-label` |
| `.u-…` | a utility with one job | `.u-sr-only`, `.u-js-only` |

- State is never a class. It is an attribute the markup needs anyway: `aria-expanded`, `aria-pressed`, `aria-current`, `open`, `hidden`, or `data-state` / `data-theme`.
- Scripts find elements through `data-js="…"`, never through classes or ids.
- A part that exists for one theme only carries `data-theme-only="light"` or `"dark"` (the two icons and the two spoken names of the theme switch); CSS shows the one that fits.
- Ids exist only for `aria-labelledby`, `aria-controls` and link targets. No rule selects an id.
- No `style=""` attribute in the output. The exceptions are values a script must compute at run time; they are set through `element.style` and listed below.

**Values set by scripts at run time** (the complete list):

| Element | Property | Why |
|---|---|---|
| cursor ring (Paintings) | `transform` | follows the pointer |
| music button label | `width` | animates to the measured width of the current label |
| music button bars | `transform` | the wave follows a formula, 60 times a second |

Everything else is CSS reacting to attributes.

**Breakpoints** (from the verified design): phone header and menu below 900 px; music label hidden below 640 px; Paintings hero in one column up to 760 px; wall in 2 columns up to 1000 px and 1 column up to 620 px.

## JavaScript

- `src/scripts/pages/<page>.js` is the entry of a page. It imports features and calls their `init()`.
- `src/scripts/features/<feature>.js` is one feature with one `init()` export. Features do not know about each other.
- No globals, no inline scripts, no inline event handlers. Functions stay under about 50 lines.
- A feature that finds none of its elements does nothing.

Features in step 1: `theme` (switch + storage), `menu` (phone menu), `music` (header music button), `viewer` (painting viewer, native `<dialog>`), `cursor-ring`, `protect` (no context menu or drag on images), `restore-balance` (404), and `legacy-history`, a bridge that makes Back work after arriving from a legacy page (it goes away with the last legacy page).

Storage keys, shared with the legacy pages: `vf-theme` and `vf-music` in `localStorage`, `vf-music-pos` (position of the track, so it carries on after a page change) in `sessionStorage`.

### Without JavaScript

Everything can be read. The phone menu is shown open under the header; the language switch works (it is a link); "Restore balance" is a link to the home page. Controls that only make sense with scripts (theme, music, menu button) carry `.u-js-only` and are hidden.

## Accessibility rules the tests enforce

Landmarks `header`, `nav`, `main`, `footer`; a skip link on pages with a header; one `h1`; headings in order; every image has `alt`, `width`, `height`; the spoken name of a control contains its visible text; no positive `tabindex`; unique ids. In the browser: no horizontal scroll, no text under 12 px, 44 px targets on phones, contrast 4.5:1 (3:1 for large text), visible focus, nothing focusable inside closed panels, no console errors, no requests to other hosts.

## Images

`build/lib/images.mjs` reads the pixel size of WebP, PNG and JPEG files. Templates call `ctx.image(path)` and print `width` and `height`. Images below the first screen get `loading="lazy" decoding="async"`.

## 404

Vercel serves `/404.html` for every unknown address. That file contains the copy in both languages, each in a block with its `lang`; CSS shows the block that matches `<html lang>`. English is the default. `boot.js` sets `<html lang="uk">` when the address starts with `/uk/` or the browser's first language is Ukrainian, before the first paint. `/uk/404.html` is the Ukrainian page itself. The 404 pages are `noindex` and have no canonical or hreflang links: the same file answers for any address.

## Hosting

`vercel.json` sets the build command (`build` then the unit, static and legacy checks: a failing check stops the deploy), the output directory `dist`, security headers and cache rules.

- **Content-Security-Policy** without `'unsafe-inline'`: scripts, styles, fonts, images and media only from the site itself. Legacy pages are excluded from this header (they need inline code until they are rebuilt); the exclusion list in `vercel.json` must match `build/legacy.json`, and a unit test checks it.
- `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` that allows motion sensors and autoplay for this site only and switches camera, microphone, location and payment off.
- `/assets/site/*` (hashed CSS and JS): cached for a year, immutable. Fonts: 30 days. HTML: always revalidated.

`build/serve.mjs` and the tests use the same `vercel.json`, so headers and the 404 behave locally as they do on Vercel.

## Size budgets

Uncompressed bytes, checked by `tests/static/budgets.test.mjs`. A budget is a ceiling with headroom, not a target; raising one is a decision to write down in the CHANGELOG.

| Page | HTML | CSS | JS (all modules + boot) |
|---|---|---|---|
| Paintings | 22 KB | 30 KB | 16 KB |
| 404 | 4 KB | 16 KB | 4 KB |

At the end of step 1 the pages weigh: Paintings 15.5 KB HTML (17.0 KB in Ukrainian), 23.4 KB CSS, 11.7 KB JS; 404 2.2 KB HTML, 12.7 KB CSS, 2.3 KB JS. About 9 KB of each style sheet is the `@font-face` list.

## How to…

**Add a page.** Create `src/data/<page>.mjs` (copy), `src/pages/<page>.mjs` (metadata + `render`), `src/styles/pages/<page>.css`, and, if it needs scripts, `src/scripts/pages/<page>.js`. Add the page to `src/pages/index.mjs`. Add budgets in `tests/static/budgets.test.mjs`. If it replaces a legacy page, remove that page from `build/legacy.json` and from the exclusion list in `vercel.json`, and delete the old file.

**Add a painting.** Put the WebP into `public/assets/images/art/`, add one entry to `src/data/paintings.mjs`. Sizes, the counter and both languages follow.

**Add a work row.** (From step 2, when the home page is rebuilt.) One entry in `src/data/work.mjs`.

**Add a language.** Add its code to `LANGS` in `build/lib/i18n.mjs` with its URL prefix; the build then fails on every text that lacks it, which gives the list of what to translate. Add the language to the switch component.

**Change a colour or a size.** Change the token in `src/styles/tokens.css`. If no token fits, the value is probably a one-off: change it in the component.
