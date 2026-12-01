# Maintenance

What keeps the site correct without anyone remembering to do anything, and what a red run means.

## What runs by itself

| When | Where | What |
|---|---|---|
| Every push and pull request | GitHub Actions, `.github/workflows/ci.yml` | `npm test`: build, then unit, static, legacy and browser tests |
| Every deploy | Vercel, `vercel.json` → `buildCommand` | build, then unit, static and legacy tests. If one fails, the deploy stops and the live site stays as it was |
| 1st of every month | GitHub Actions, same workflow | `npm test` on the Node version in `.nvmrc` and on the newest Node release |

Nothing is posted when a run is green. When a run fails, GitHub emails the repository owner (GitHub's default for failed workflows) and the commit gets a red mark.

Locally the same thing is one command:

```bash
npm test
```

It needs Node (version in `.nvmrc`) and Google Chrome. If Chrome is somewhere unusual, set `CHROME_BIN` to its path.

## What each group of tests guards

**Unit** (`tests/unit/`): the build helpers. The HTML escaping helper, the language check, image size reading, hashed file names and import rewriting, the HTML reader, sitemap and robots, and `vercel.json` against `build/legacy.json`.

**Static** (`tests/static/`): the files in `dist/`.
- `pages`: document basics, canonical and hreflang, no inline styles or scripts, unique ids, images with alt, width and height, complete buttons and links, spoken names that contain the visible text, landmarks, one h1, heading order, skip link, language link, dialogs.
- `links`: every address and `#anchor` on a rebuilt page exists.
- `twins`: every English page has a Ukrainian page with the same structure.
- `copy`: no long dash outside `tests/static/allowed.json`; no English left on Ukrainian pages.
- `budgets`: HTML, CSS and JS sizes per page; hashed names.
- `sitemap`: `sitemap.xml` and `robots.txt`.

**Legacy** (`tests/legacy/`): the checks written during the redesign for the pages that are not rebuilt yet (the home page and local references). They go away as `build/legacy.json` empties.

**Browser** (`tests/browser/`): headless Chrome, driven by `tests/lib/chrome.mjs`, against `dist/` served with the headers of `vercel.json`.
- `pages`: every rebuilt page at 360, 390, 1280 and 1440 px, both languages, light and dark, with and without reduced motion: no sideways scroll, no text under 12 px, 44 px targets on phones, contrast 4.5:1 (3:1 large), keyboard order and visible focus, nothing focusable inside closed panels, no console errors, no request to another host.
- `paintings`, `not-found`: behaviour with mouse, touch and keyboard, and without JavaScript.

## When a run is red

Open the failed run; the message of the first failing test says what is wrong and usually where.

| Message | Meaning | What to do |
|---|---|---|
| `Texts without a language` (build) | a text in `src/data` lacks English or Ukrainian | add the missing text |
| `exists both in public/ and as a legacy file` (build) | the same file is in two places | keep one |
| `HTML / CSS / JS is … bytes, the budget is …` | a page grew past its budget | trim it, or raise the budget in `tests/static/budgets.test.mjs` and say why in the CHANGELOG |
| `has a long dash that is not on the list` | a "—" in new copy | reword, or add the phrase to `tests/static/allowed.json` if it is a title or Ukrainian grammar needs it |
| `is in Latin letters on a Ukrainian page` | English text on a `/uk/` page | translate it in `src/data`, or add a name to `tests/static/allowed.json` |
| `shows "…" but is called "…"` | a control's spoken name does not contain its visible text | fix the name in the component |
| `points to a missing file` / `no element with id` | a broken link or anchor | fix the address |
| `update the CSP rule "source" in vercel.json` | `build/legacy.json` changed | copy the expected value from the message into `vercel.json` |
| `console errors` with `Content Security Policy` | a page tried to use inline code or another host | move the code to a file in `src/`, or the asset to `public/` |
| `requests to other hosts` | a page asked another site for something | host the file in `public/` |
| `contrast`, `targets under 44 px`, `text under 12 px`, `sideways scroll` | a design rule is broken at the width in the test name | fix the CSS |
| `Tab order … is not the document order` | focus skips or reorders controls | fix the markup order or a stray `tabindex` |
| `Chrome was not found` | no Chrome on the machine | install Chrome or set `CHROME_BIN` |
| only the monthly "newest Node" job is red | the next Node release changes something the build or tests use | fix it before that release becomes the LTS; the site itself is not affected |

## What still needs a person

- **Node LTS.** When Vercel makes a newer LTS the default, change `.nvmrc` and `engines` in `package.json` to it. The monthly job on the newest Node shows in advance whether anything breaks.
- **Texts and design.** Nothing checks that a sentence is good or that a page is beautiful.
- **The Vercel preview.** Headers (`vercel.json`) are tested locally through `build/serve.mjs`, which reads the same file; the first deploy after a change to `vercel.json` is worth one look at the preview.

## Local preview

```bash
npm run build
node build/serve.mjs      # http://127.0.0.1:8000, same headers and 404 as Vercel; PORT=… changes the port
```
