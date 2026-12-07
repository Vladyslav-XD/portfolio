# Maintenance

What keeps the site correct without anyone remembering to do anything, and what a red run means.

## What runs by itself

| When | Where | What |
|---|---|---|
| Every push and pull request | GitHub Actions, `.github/workflows/ci.yml` | `npm test` on the current Node LTS: build, then quality, unit, static, legacy and browser tests |
| Every push | same workflow, job "Monthly check is switched on" | checks that GitHub has not switched the monthly workflow off; if it has, switches it on again and leaves a notice on the run, which stays green; any error reading the state other than a 404 makes the run red |
| Every deploy | Vercel, `vercel.json` → `buildCommand` | build, then quality, unit, static and legacy tests. If one fails, the deploy stops and the live site stays as it was |
| 1st of every month | GitHub Actions, `.github/workflows/monthly.yml` | `npm test` on the current Node LTS and on the newest Node release; consent against the real Clarity and Google scripts (job "Clarity and Google on the built site", `tests/live/`); then the workflow switches itself on again |
| A push that changes `tests/live/`, `tests/lib/` or `monthly.yml`, on any branch | same workflow | the same jobs, except switching itself on, so a change to the monthly checks is seen on GitHub's runner at once (a schedule and a manual run only work once the workflow is on the default branch) |

Nothing is posted when a run is green. When a run fails, GitHub emails the repository owner (GitHub's default for failed workflows) and the commit gets a red mark. A notice (`::notice::`) does not fail a run and sends no email; it shows in the run's summary under "Annotations".

Locally the same thing is one command:

```bash
npm test
```

It needs Node (the current LTS or newer) and Google Chrome. If Chrome is somewhere unusual, set `CHROME_BIN` to its path.

A browser test never waits a fixed time for a result. It waits for the condition it checks (`tests/lib/wait.mjs`: `until`, `untilEqual`, `waitFor`). A check that something does not happen first waits for a sign that the code which would make it happen has run (Vercel's script asked for, the kit's Privacy control in a legacy footer), then watches for `QUIET_MS` (500 ms). To find a test that only passes on a fast machine, run the browser tests with Chrome's CPU throttling, every page four times slower:

```bash
npm run build && SLOW_CPU=4 node --test --test-concurrency=2 "tests/browser/*.test.mjs"
```

### Node versions take care of themselves

`engines.node` in `package.json` is `>=26`, a lower bound only, and `.nvmrc` is `lts/*`. Vercel therefore builds with each new LTS from the first deploy after it appears, and CI runs on the current LTS. Nobody bumps a version. If a new Node breaks something, the build or the tests in Vercel's build command fail and nothing is deployed; the monthly run on the newest Node release shows it months earlier.

### The monthly run and GitHub's 60 days

The repository is public, and GitHub switches scheduled workflows off in a public repository after 60 days without repository activity. Its documentation does not define "activity" and does not say that switching a workflow on again resets the 60 days, so this cannot be promised. Two things are in place:

1. Every monthly run ends with `gh workflow enable monthly.yml` (the job has `actions: write`, nothing else has).
2. Every push runs the job "Monthly check is switched on". If the monthly workflow is not active, it switches it on and leaves a notice on the run: "GitHub had switched the monthly check off (…). It is switched on again." The run stays green and nobody gets an email. A 404 (GitHub does not know `monthly.yml` on the default branch) leaves a notice and stays green too. Since `monthly.yml` is on `main` (release of 3 Dec 2026), any other error reading the state (a 403, a 500, no connection) makes the run red, and so does a failure to switch it on (Vlad).

`tests/unit/workflows.test.mjs` runs that job's script with a stand-in for GitHub's `gh` command: on, off, not found (404), other errors (403, 500, no connection), and switching on failing.

The monthly workflow is a file of its own, so even if GitHub switches it off, the CI on pushes keeps running.

### Clarity and Google, against their real scripts

Every other test stubs Clarity and Google Analytics, so a change in their scripts would not show there. Once a month, `tests/live/services.test.mjs` builds the site, serves it under a public-looking name and lets Chrome fetch the real scripts from Microsoft's and Google's servers. Every data request the scripts make (Clarity's `/collect`, Google's `/g/collect`, anything else) is answered by the test with an empty 204, so nothing is sent to Microsoft or Google. Every test starts with no cookies. On Paintings (with a soft navigation and Back) and on the legacy home page, a visitor answers "Allow" in the banner, "Don't allow" in Privacy, "Allow" again, "Don't allow" again. The run fails when anything goes to Clarity or Google, or any cookie of theirs or of another domain is there, before "Allow"; from the click on "Don't allow", Clarity gets more than two uploads in the first second (a regular one, collected before the answer, and the last one, which its stop sends), anything after that second, or an event recorded after the click in either of the two (Vlad, 5 Dec 2026). The test reads both uploads as Chrome reports them (`tests/lib/clarity.mjs`; `tests/unit/clarity-uploads.test.mjs` holds the rule to examples): each event carries its time on Clarity's clock, the click on "Don't allow" is the newest click in the last upload, and later than it only Clarity's closing records may stand, in the last upload (Metric, Dimension, Baseline, Variable, Summary: written by the stop from what was counted before). The page itself notes the moment it handles the click (`watchMoments` in `tests/lib/settle.mjs`), so "after the answer" starts exactly there. Clarity's regular upload leaves about a second after a scroll and is compressed first, so one put together a millisecond before the click can leave a few milliseconds after it. Or Google gets anything but one batch (one `/g/collect`, with what was recorded before the answer) within 10 s, also after a soft navigation and Back (Vlad, 3 Dec 2026; the page is watched for 15 s after the answer, so the time after the batch is watched too); a cookie of theirs or Clarity's tab id stays after "Don't allow" (the site sets no cookies, so any cookie of the site's host counts); after "Allow", a cookie of another domain appears that is not one of Microsoft's own, or MUID on the site's host, or the page asks a host other than its own, Clarity's, Google's and the two IP location services the Privacy text names for the legacy home page (`ipwho.is`, `get.geojs.io`); the console shows a warning or an error. Microsoft's own cookies that its cookie page lists (`CLID`, `MUID`, `ANONCHK`, `MR`, `SM`) on `clarity.ms` or `bing.com`, and requests to `c.clarity.ms` and `c.bing.com` (the MUID sync pixel), are accepted after "Allow" only (Vlad, 3 Dec 2026; architecture, "Consent"); they may stay after "Don't allow", since the site cannot delete them. It also fails when their scripts do not record and count the page view after "Allow", so a run where they never started cannot pass. Microsoft's tag server sometimes answers 400; then the page is opened again from the start with no cookies, at most 3 tries in all, and each 400 writes a line: `Clarity's tag answered 400 on /art.html (try 1 of 3): opening the page again.` That is waiting for their server; a failed check of the site's own behaviour is never tried again. At the end it writes two lines, which a test that stops after "Allow" is in too: `Microsoft's own cookies after "Allow": Paintings www.clarity.ms CLID; home none.` and `Requests to c.clarity.ms or c.bing.com after "Allow": Paintings c.clarity.ms/c.gif; home none.` When a check about their requests fails, the message says what happened on the page: each request to Clarity or Google (host and path), each of their answers with an error status, and each step, in ms since the page was opened, then the console's warnings and errors. GitHub's runner sees other things than a run here, and this is how a red run there can be read without running it again. It needs the internet, so `npm test` leaves it out. Locally:

```bash
npm run build && node --test "tests/live/*.test.mjs"
```

## What each group of tests guards

**Quality** (`tests/quality/`): the code itself, without the build. JavaScript in `src/`, `build/` and `tests/` (all but `tests/legacy/`): file and function length, parameters, nesting, branch points, no `var`, `==`, `console.log` in site scripts, `eval`, to-do notes, unused imports or repeated blocks of lines. CSS in `src/styles/`: colours only through tokens, `!important` only where listed, no id selectors, no repeated rules. The rules, limits and their tokenizer: architecture, "Code quality checks".

**Unit** (`tests/unit/`): the build helpers, and the home page's arithmetic without DOM (`home`: the hero grid, the distance from Dublin, the letter of the Let's Talk dialog). The HTML escaping helper, the language check, image size reading, hashed file names and import rewriting (lazy `import()` included), the HTML reader, the kept consent answer (183 days, blocked storage) and what the build writes for the legacy pages, sitemap and robots, `vercel.json` against `build/legacy.json` (no page and not `assets/js/vf-analytics.js` is cached), and the job that keeps the monthly workflow switched on. Chrome's start (`chrome-start`): a start that does not finish in time is stopped and tried once more with a fresh profile, a second failure ends the test file at once (the test server is closed too), and every failed start leaves one line in the log; a small Node script stands in for Chrome.

**Static** (`tests/static/`): the files in `dist/`.
- `pages`: document basics, canonical and hreflang, link previews (Open Graph and X card), no inline styles or scripts (structured data is the one block allowed, in `<head>`), unique ids, images with alt, width and height, complete buttons and links, spoken names that contain the visible text, landmarks, one h1, heading order, skip link, language link, dialogs.
- `links`: every address and `#anchor` on a rebuilt page exists.
- `twins`: every English page has a Ukrainian page with the same structure.
- `copy`: no long dash outside `tests/static/allowed.json`; no English left on Ukrainian pages.
- `budgets`: HTML, CSS and JS sizes per page; hashed names.
- `scripts`: every published script parses; no script or style sheet names another host.
- `unused`: every file in `dist/` is used by something, or is on the generated list of unreferenced legacy files.
- `sitemap`: `sitemap.xml` and `robots.txt`.
- `addresses`: every address the site names (the sitemap with its alternates, canonical and hreflang links, every link to the site in every page of `dist/`, legacy ones too) answers 200 at that very address from the local server, which follows `vercel.json`; a redirect fails it.
- `privacy`: the sentences of the Privacy panel that were decided (no ads, Microsoft's own cookies, the LOCATION row with both services, the date).
- `home`: the home page in both languages, what was decided on the legacy page and can be read from the markup: approved title and descriptions, 14 work rows (11 with a story), the hero's parts, More about me, recommendations, the Let's Talk dialog, the footer, no text under 12 px, no React and no Claude Design runtime.
- `structured-data`: the JSON-LD of the two home pages parses, has the page, the person, the site and the questions, and every text in it is on the page or in its description; no other page has any.
- `site-files`: the 1200 × 630 preview image, `favicon.ico`, `robots.txt` (one group for every crawler, which blocks no search engine and no AI crawler; only the listed legacy drafts are kept out), no `llms.txt` and no Markdown copies, React served by the site for the legacy pages.

**Legacy** (`tests/legacy/`): the check of local references written during the redesign for the pages that are not rebuilt yet. It goes away as `build/legacy.json` empties. (The home page's list, `check-home.mjs`, went with rebuild step 2: each of its checks lives on in `tests/static/home`, `site-files`, `privacy` or `tests/browser/home-*`.)

**Live** (`tests/live/`, monthly only): consent against the real Clarity and Google scripts, see "Clarity and Google, against their real scripts" above.

**Browser** (`tests/browser/`): headless Chrome, driven by `tests/lib/chrome.mjs`, against `dist/` served with the headers of `vercel.json`. A page under test never hands an address to another program: a `mailto:` navigation (Send in Let's Talk, the email link) is cancelled before Chrome passes it to the computer's mail app, and noted in `window.__handedOver`. Every test page has the keyboard focus, as a visitor's window has (`Emulation.setFocusEmulationEnabled`): without it a page that got no real click or key press draws no `:focus` style, so a screenshot or a comparison of two pages misses every focus style. A command Chrome does not answer within 30 seconds fails with what was asked and with what the page was doing: its process crashed, its scripts were busy, or a promise was still waiting. `settle()`, which scrolls through a page before it is measured, fails with a reason when the page grows faster than it is scrolled or its fonts never finish loading. A start of Chrome gets 20 seconds (a healthy one takes about a second); one that does not finish is stopped and tried once more with a fresh profile, and only the start is tried again, never a test. Chrome is told that a mouse that can hover is attached (`--blink-settings=…HoverType=2…PointerType=4`), so the results do not depend on what the machine has: laptop sizes see `(hover: hover)` and `(pointer: fine)`, phone sizes switch on touch emulation and see `(hover: none)` and `(pointer: coarse)`. Only the cursor ring and the "Click / Tap" hint on the wall read these; nothing in the site or the tests reads attached devices any other way.
- `pages`: every rebuilt page at 360, 390, 1280 and 1440 px and on a short phone screen (390 × 664), both languages, light and dark, with and without reduced motion (a phone story at 360 × 560, 390 × 664 and 1440 px, with motion: its slides are checked one by one in `story-slides`): no sideways scroll, no text under 12 px, 44 px targets on phones, contrast 4.5:1 (3:1 large), keyboard order and visible focus, nothing focusable inside closed panels, no console errors, no request to another host.
- `test-library`: the test library itself, against real Chrome: the error of a command without an answer (a promise that never settles; busy scripts), `settle()` on a page that never stops growing, and that a moment the page notes (`NOTE_MOMENT`) stands exactly between the requests made before and after it.
- `paintings`, `not-found`: behaviour with mouse, touch and keyboard, and without JavaScript; the skip link (44 px); the cursor ring (mouse only). On Paintings also the label above the heading: its text, on one line at 360 and 1440 px, both languages and themes.
- `focus-rings`: every focus stop of both pages, both themes, phone menu and viewer open and closed: each edge of the ring at 3:1 against the pixels it is drawn over, measured on screenshots (how: architecture, "Focus ring").
- `soft-navigation`: a swap keeps the same audio playing, sets address, language, title, canonical and description, moves focus to the `h1` of a new page (the language switch keeps the place and the focus instead), restores scroll on Back; ten swaps leave no duplicate listeners; a page of another kind brings its style sheet and features; a failed fetch is a normal load.
- `new-deployment`: a second build goes live under an open page (`tests/lib/deployment.mjs` makes it from `dist/` with every hashed name changed). The language switch is a normal load with one copy of the code (one Vercel, Clarity and Google script); Privacy and the first scroll load the page again once, and the panel or the banner opens; the same on a legacy page; when the fresh page cannot load the part either, it does not load again and the console says so.
- `analytics-loading`: nothing loaded or sent on a local address or inside a frame; on a public address Vercel always, Clarity and Google Analytics only after "Allow", from the hosts of the policy, which refuses every other host and each host where Microsoft and Google do not list it; Clarity's consent call and Google's settings (signals and ad personalisation off); one page view per swap and no `page_view` of our own; legacy pages ask Clarity and Google for nothing before "Allow" and report to the same projects.
- `analytics-events`: every custom event once, with the name and data of the legacy page, to Vercel, Google Analytics and Clarity, and the page tags of Clarity (the services are stubbed; the stand-ins are in `tests/lib/analytics.mjs`).
- `consent-banner`: no banner on the first screen; it opens on the first scroll and at once on the first page change; texts, look, focus, contrast and targets in both languages and themes, on a phone and a laptop, with reduced motion on and off; while it is open the page cannot be used or scrolled, Escape does nothing and Tab stays in it; no banner on a local address or with storage blocked; the home page's composition hint waits for the answer.
- `consent-choice`: "Don't allow" and "Allow" (what loads, what is kept, a reload), 183 days with a stored time in the past, the "Your choice" row, withdrawal in Privacy (both stop, their cookies and Clarity's tab id go, no reload; the stop and the kept answer are there before the click returns; also when their scripts arrive after the answer), the banner's link to the row and focus back to it, the legacy pages (Privacy control, banner, nothing before "Allow", their theme and language).
- `phone-menu`: the phone menu closes when focus leaves it (Tab past its last item, Shift+Tab before its first) and on a tap outside; the control that takes focus is in view, not under the header (WCAG 2.4.11); Escape closes it and returns focus to the menu button. Both languages and themes, from the top of the page and further down. The menu of Paintings at 360 × 560 and 390 × 664, both languages and themes: Work, About, FAQ, Paintings, the whole menu inside the window, no text cut, every row at least 44 px.
- `legacy-bridge`: the way between the case pages (legacy) and the rebuilt pages: a normal load each way, Back included; the case pages' links to Work, About and Let's Talk arrive at the right part of the home page, under the address `/`; two case pages still swap in place.
- `home-navigation`: the language switch keeps the same section at the same place and what was open stays open, on a laptop and a phone, Back too; from Paintings, "Work", "About" and "Let's Talk" swap to the home page and show their part, with the music playing on; without JavaScript the switch is a normal load.
- `home-sections`: without JavaScript every closed part is open. Selected Work (all 14, the phone accordion, hover and keyboard on laptops), More about me (inert while closed, real height), habits, the album, the cat, the fundraising pills, the distance line (hidden until a service answers; the second is asked when the first fails; asked once), questions, recommendations (pager on phones, Pause on laptops), the footer.
- `home-talk`: every Let's Talk control and `#cta` open the dialog; errors per field, tied to it while shown; Enter, Back, one budget; Send hands the letter to the mail app once; copy, also where the clipboard is refused; the full-screen sheet on phones; the blue line under the field in focus, in both themes.
- `home-hero`: the laptop hero is at least 760 px and grows with its text; arrow keys, drag and drop, resize; the arrangement is kept (`vf-hero-v7`) and "Restore balance" brings the default back; the hint (`vf-hint-seen`); on phones the tiles' places and the sheets of the services and the principles.
- `home-events`: every custom event of the home page once, with the legacy name and data (`work_open`, `work_hover`, `work_show_all`, `hero_arrange`, `hero_restore`, `talk_open`, `talk_step2`, `talk_send`, `privacy_open`, `cv_download`, `contact_click`, `outbound_click`), on a laptop and a phone.
- `story`: a phone story's behaviour: Previous and Next, the arrow keys (the focus goes to the slide; not with Shift, not while the menu is open), taps on the two zones and swipes, a tap on a control inside a slide and a vertical move do not turn, a mouse click does not; the address `#N` (replaced, a reload stays, Back leaves in one step); the language switch keeps the slide; from an open work row to the story and Back to the open row, Forward to the slide; "← All work" with the music playing on; without JavaScript every slide one under another; the centred column on a laptop; reduced motion.
- `story-slides`: every slide of every story at 360 × 560, 390 × 664 and 402 × 660, light and dark, both languages: nothing cut (the slide scrolls instead, pictures keep their shape), no text under 12 px, 44 px targets, contrast, the hidden names in the page's language; the keyboard order of each slide, opened at `#N`.
- `story-events`: the banner opens on the first slide change; after "Allow" `story_open`, `story_slide`, `story_end` (once), `story_full_case` and `story_next`, each once to the three services; no second `story_open` after a language switch.
- `hero-portrait`: the phone hero of the home page. At seven visible phone sizes (360 × 560 to 430 × 740, and 402 × 874), in all nine tilt positions and on every frame of the way there, in both languages: the photo is as wide as its tile, the whole head is inside it, and no text of a service tile sticks out of its tile. Also with reduced motion, after a resize and a rotation, in both themes (rules: architecture, "The phone hero of the home page").

## When a run is red

Open the failed run; the message of the first failing test says what is wrong and usually where.

| Message | Meaning | What to do |
|---|---|---|
| `could not be read` (quality) | the tokenizer or the CSS reader met something it does not know: a string or a bracket never closed, a nested CSS rule | fix the code; if the code is right, teach the reader in `tests/lib/` and add the case to `tests/quality/rules.test.mjs` |
| `has … lines, at most 300` | a file grew too long | split it by what its parts do |
| `is … lines long, at most 50` | a function grew too long | move a part that has a name of its own into a function |
| `takes … parameters, at most 4` | too many parameters | pass one object with named fields |
| `has … branch points`, `a control statement nested … deep` | a function does too many things, or nests them | return early; move a condition or the inner part into a small function |
| ``uses `var` ``, ``uses `==` ``, `runs code from a string`, `calls console.log` | a construction the code does not use | `const` or `let`; `===` or `!==`; no `eval` or `new Function`; no logging in site scripts |
| `has a TODO note` / `has a FIXME note` | a note left in a comment | do it, or write it down in the CHANGELOG or an issue and delete the note |
| `imports … and never uses it` | a leftover import | delete it |
| `… are the same lines` | a block of 8 or more lines exists twice | move it into one function both places call |
| `has the colour …; use a token from tokens.css` | a raw colour in a component or page style sheet | use a token; add one to `tokens.css` if the design has a new colour |
| `uses !important; it is not on the list` | a new `!important` | win with a more specific selector instead; if it must stay, add it with its reason to `IMPORTANT` in `tests/lib/css-rules.mjs` |
| `selects by id` | an id selector | select a class |
| `… are the same rule` | a rule copied word for word | delete one |
| `Texts without a language` (build) | a text in `src/data` lacks English or Ukrainian | add the missing text |
| `exists both in public/ and as a legacy file` (build) | the same file is in two places | keep one |
| `HTML / CSS / JS is … bytes, the budget is …` | a page grew past its budget | trim it, or raise the budget in `tests/static/budgets.test.mjs` and say why in the CHANGELOG |
| `the photo leaves … px of its … px tile empty` (hero-portrait) | the portrait tile on the phone home page is wider than the photo fills | limit the column split in the tilt code (architecture, "The phone hero of the home page"); do not change the hero height or `object-fit` |
| `"…" sticks … px out of its tile` (hero-portrait) | a service tile on the phone home page is lower or narrower than its text | the tilt code's limits for the rows and columns (same section); a new title must break only at its `<br>`; do not change the hero height or the type |
| `has a long dash that is not on the list` | a "—" in new copy | reword, or add the phrase to `tests/static/allowed.json` if it is a title or Ukrainian grammar needs it |
| `is in Latin letters on a Ukrainian page` | English text on a `/uk/` page | translate it in `src/data`, or add a name to `tests/static/allowed.json` |
| `shows "…" but is called "…"` | a control's spoken name does not contain its visible text | fix the name in the component |
| `points to a missing file` / `no element with id` | a broken link or anchor | fix the address |
| `these files are deployed but nothing points to them` | a new file in `dist/` that no page, style sheet or script uses | use it, move it out of `public/`, or delete it. Only for a legacy file: `npm run build && node tests/lib/references.mjs --write` regenerates the list |
| `has no description` (build) | a page that may be indexed lacks a description in a language | add it to the page's data |
| `the … edge of the focus ring has … px at 3:1, a 2 px line along it needs …` | one edge of a ring lies on something too close to its colour (the message names the ring colour and the colour under it) | set `--focus-colour` for that surface, or draw the ring inside the control (see architecture, "Focus ring") |
| `the … edge of the focus ring is not painted (… lies on top of it)` | another element covers an edge of the ring | draw the ring inside the control, or keep the neighbour off it |
| `every focus stop was measured` | the Tab walk of the ring test stopped early or found a stop the page does not list | look for a control that takes focus but is hidden, or a focus trap |
| job "Monthly check is switched on" is red | the monthly workflow was off and the job could not switch it on (the log shows GitHub's answer) | switch it on by hand: Actions → Monthly check → Enable workflow |
| `Could not read the state of monthly.yml: …` | GitHub answered the state request with an error other than 404 (the message quotes it), or could not be reached | re-run the job; if it stays red, read GitHub's status page and check the job's `actions: write` permission |
| `update the CSP rule "source" in vercel.json` | `build/legacy.json` changed | copy the expected value from the message into `vercel.json` |
| `console errors` with `Content Security Policy` | a page tried to use inline code or another host | move the code to a file in `src/`, or the asset to `public/` |
| `requests to other hosts` | a page asked another site for something | host the file in `public/` |
| `contrast`, `targets under 44 px`, `text under 12 px`, `sideways scroll` | a design rule is broken at the width in the test name | fix the CSS |
| `Tab order … is not the document order` | focus skips or reorders controls | fix the markup order or a stray `tabindex` |
| `… answers 308 and sends to …` (static, `addresses`) | an address the site names for a page is redirected: a rule in `vercel.json` (`trailingSlash`, `cleanUrls`, `redirects`) and the address in the page, the sitemap or a link disagree | make them agree: change the rule, or the address the build writes; architecture, 'No "trailingSlash" rule' |
| `Chrome was not found` | no Chrome on the machine | install Chrome or set `CHROME_BIN` |
| only the monthly "newest Node" job is red | the next Node release changes something the build or tests use | fix it before that release becomes the LTS; the site itself is not affected |
| `nothing goes to Clarity or Google before "Allow"` (live) | the site loads or sends something before the answer | fix it first: it breaks the promise in the Privacy text |
| `Chrome did not start within 20 seconds (try 1 of 2).` (a line in the log, the run goes on) | one start of Chrome did not finish; the second try started it | nothing; if the line shows up in many runs, Chrome on GitHub's runner has a problem worth a look |
| `Chrome did not answer … within 30 seconds`, then `Asked: …` | a page gave no answer. `The page's process had crashed`: Chrome's own trouble. `answers nothing at all`: a script of the page ran without end. `still answers a simple question`: a promise in what was asked never settled (an event that never came) | read what was asked; for busy scripts, open that page at that size and look for the loop; a crash that comes back is worth a look at the runner's Chrome |
| `The page did not settle: …` | the page was still growing after 200 screens of scrolling, or its fonts were still loading after 8 s (the message lists them) | open the page at that size; a page that grows on scroll is a bug of the page |
| `Chrome did not start in 2 tries of 20 seconds each` | Chrome did not start twice in a row; that test file failed at once and nothing of it is left running | re-run the failed jobs; if it happens again, look at the Chrome installed on the runner |
| `their scripts ran` / `Clarity records again` (live) | the real scripts did not start: their addresses changed (`SCRIPTS` in the test), or the site's way of starting them no longer works | read the list under the message (which of the two is missing, and what the console said); then open the preview in Chrome, answer "Allow", and look at the network and the console |
| `after "Don't allow" Clarity sends nothing recorded after the answer` (live) | the message says which: an event later than the click (its type, how many ms later, and its first 140 characters), a third upload, an upload later than 1 s, an upload the test cannot read, or another request to Clarity | first decide which of two it is. Something the visitor did after the click (a move, a scroll, a change of the page: types 6 and 9 to 20 in microsoft/clarity, `packages/clarity-js/types/data.d.ts`, `Event`) is sent: the promise of the Privacy text is broken, so fix the site first (`choose()` in `src/scripts/analytics.js`; the click must stop Clarity in the same task, `src/scripts/consent/consent.js`). Clarity's script changed its timing, the number or the form of its uploads, or writes a new closing record of its own: adapt `tests/lib/clarity.mjs` and its unit test, and say so in the report (Vlad, 5 Dec 2026: no question to him while nothing goes out before "Allow" and nothing recorded after "Don't allow" is sent). The version is in `scripts.clarity.ms/<version>/clarity.js`; architecture, "Consent" |
| `Google sends at most one batch (one /g/collect) within 10 s, then nothing` (live) | Google's script sent more after "Don't allow", or later: the message lists each request with its time after the answer | check that the site still sets `ga-disable-…` on "Don't allow" (`src/scripts/analytics.js`); if it does, Google's script changed: tell Vlad, since the Privacy text promises it stops. A `www.googletagmanager.com/a` in the list is Google's tag pinging, seen on the real domain only so far; the rule stays strict (Vlad), so tell him |
| `nothing of theirs kept after "Don't allow"` (live) | a cookie of theirs (the message names it) or Clarity's tab id survives withdrawal | add the name to what `src/scripts/analytics.js` deletes (`THEIR_COOKIES`, `CLARITY_TAB`) |
| `the page asks its own host, Clarity's, Google's and the location services the Privacy text names only`, or a cookie of another host (live) | the page asks a new host, or a cookie appears on another domain that is not one of Microsoft's five on `clarity.ms` or `bing.com`, or one of them appears before "Allow" | tell Vlad before anything else: look at what changed and whether the Privacy text is still true |
| `Clarity's tag answered 400 on … (try 1 of 3): opening the page again.` (a line in the log, the run goes on) | Microsoft's tag server refused the tag once; it does so now and then | nothing; if a run shows it every time, look at what Microsoft's server answers |
| `Microsoft's tag server answered 400 in all 3 tries` (live) | the tag was refused three times in a row; Clarity never started, so nothing after "Allow" was checked on that page | re-run the job later; if it stays, check the tag address in `src/data/site.mjs` and the Clarity project |
| `no console warning or error` (live) | their script or the site complains (the message quotes it) | read it; a warning about a second Clarity tag means `clarity('start')` lost its `{}` |

## What still needs a person

- **Texts and design.** Nothing checks that a sentence is good or that a page is beautiful.
- **The Vercel preview.** Headers and the trailing-slash rule (`vercel.json`) are tested locally through `build/lib/server.mjs`, which reads the same file; it copies those two things of Vercel and nothing else, so the first deploy after a change to `vercel.json` is worth one look at the preview: the status of `/uk/`, `/uk`, a page with `.html`, a wrong address and `/pace-tape/widgetbook/`.
- **The analytics accounts.** The tests stub Clarity and Google Analytics; their own settings live in their dashboards:
  - Google Analytics → Admin → Data streams → the web stream → Enhanced measurement: **Page views** on, and under its advanced settings **Page changes based on browser history events** on. The site sends no page view of its own: with this off, a soft navigation is not counted; with a manual one added, it would be counted twice.
  - Google Analytics → Admin → Data collection: Google signals off (the tag also says so).
  - Clarity → Settings: the site tells Clarity the visitor's answer (Consent API v2); nothing to switch for it.

## Local preview

```bash
npm run build
node build/serve.mjs      # http://127.0.0.1:8000, same headers, redirects and 404 as Vercel; PORT=… changes the port
```
