# The Permissions-Policy header without browsing-topics (2026-12-18)

Repo: Vladyslav-XD/portfolio · branch rebuild, then main. Vlad's answer to the report on the name (a paste of 18 Dec 2026), with his yes for the push and the release of this small batch.

## What a visitor gets
- Nothing to see. The `Permissions-Policy` header no longer names `browsing-topics`; nothing else in the header changed. For that entry current Chrome printed one console warning on every page ("Unrecognized feature: 'browsing-topics'"); the warning is gone.

## Why (Vlad's decision)
- The entry switched Chrome's Topics API off for this site. The site has no ads and no ad network, so no script on it calls that API, with or without the entry: the older Chrome versions that still know it lose nothing.
- Chrome is removing the API (Chromium's "Intent to Deprecate and Remove: Topics API" of 7 Nov 2025: deprecated in Chrome 144, removal planned for Chrome 150, and the permissions policy feature goes with it), and no other browser engine had it. Chrome 159 no longer knows the feature. So the entry protected fewer visitors every month, and the warning would have stayed for good.

## For the people who work on the site
- `vercel.json` is the one place where the header is written. The local server (the tests' and `build/serve.mjs`) reads the same file, so it follows by itself.
- `tests/unit/hosting.test.mjs` keeps `browsing-topics` and `interest-cohort` out of the header, on every address. Shown once: with the old value the test fails and prints the value.
- Architecture, "Hosting", says what the header switches off and why those two are not in it. The list there has USB now: the header always named it, the sentence left it out. Maintenance has the row for a red run.
- The changelog entry of the name says that it was released: 18 Dec 2026, 93e5c9e.

## Decided here
- The guard is the unit test on the header's value, not a browser test: the browser tests record console errors, and Chrome prints this note as a warning.
- Seen in Chrome 159 on the local server, before the push: no page prints the warning any more (the two home pages, Paintings, two case pages, the Widgetbook).
- Seen on the way, nothing changed: `ipwho.is`, the first location service of the home page's distance line, counts its free limit per site. It answered 429 to the local address of this computer, and 200 to the preview and to the live site; on a 429 the page asks the second service, as built.

## Not checked
- Safari and Firefox, and Chrome versions before 159.

## Open questions for Vlad
- None.

# The dotted i in the name VLAD FILON (2026-12-17, released 2026-12-18)

Repo: Vladyslav-XD/portfolio · branch rebuild, then main. A task from Vlad (a paste of 17 Dec 2026) and his answer of the same day (one variable font file from Cowork instead of two static ones), with his yes for the push of rebuild. Released on 18 Dec 2026: after Vlad's «так» in the chat, `main` moved to 93e5c9e by a fast-forward, with no force push and no merge commit. The live site then passed the same checks as the preview.

## What a visitor gets
- In FILON the capital I is drawn as a stem and a dot, everywhere the name is shown: on the first screen of the home page in both languages, in the footer of every page that has one (34 of the 58 pages; the phone stories and the 404 page have none) and on the link preview picture. The dot is as tall as the top arm of the F, and the gap under it equals the gap between the two arms of the F.
- The name is exactly as wide as before, and nothing on a page moves. Until the small font file arrives, or if it never does, the name is drawn as before, in the same place.
- The text in the HTML is the same: "VLAD FILON" stays real text in capital letters, so screen readers, search engines and copy-paste get the same words.
- The link preview picture is Vlad's file, copied byte for byte (sha256 `cbf1f09e…`): today's card with the same change to the I. 684 pixels differ from the card before, all inside the gap of the I. `og-cover.png` is a byte copy of it again, and the build gives the picture a new fingerprinted address.
- Nothing else: no other text, colour, size or file changed. `src/styles/tokens.css`, `design/tokens.json` and `design/synced.json` are untouched.

## For the people who work on the site
- VF Name is the face of the name: the variable Archivo with only the nine characters of "VLAD FILON" and a redrawn capital I. One file, `public/assets/fonts/vf-name/vf-name.woff2` (4,348 bytes, sha256 `abf89ed8…`), Vlad's file from Cowork, copied byte for byte, with Archivo's licence next to it. `fonts.css` declares one face (weights 700 to 900, width 125 %, the nine characters only); the type role `.t-name` puts it before the display stack on three elements: `.hero-name__title`, `.home-footer__name`, `.site-footer__home`. See architecture, "The name".
- It is a brand asset and not a token, so the copies outside the repository do not carry it as a value; in the Figma file the name is the vector component "Wordmark".
- A rule: fonts are cached for 30 days at a fixed address, so a changed font file always gets a new file name and never replaces a file under the same name.
- `tests/static/name.test.mjs` (3 tests) and `tests/browser/name.test.mjs` (30 tests) guard it; maintenance lists them, what a red run means, and how to rebuild the file ("To rebuild VF Name"). The recipe is `design/vf-name/make-font.py`.

## Decided here
- The first files from Cowork were two static ones (weights 900 and 800). With them, in headless Chrome on this Mac, the footer name was 115.578125 px wide in VF Name and 115.5625 px in Archivo: 1/64 px, Chrome's smallest layout step, more than the 0.01 px the task allows. On the home page the year after the name moved by that much. The first screen (weight 900) was equal. Work stopped before any commit, as the task says, and Vlad chose a new file from Cowork over an allowance in the tests.
- Why the static file differed: weight 800 lies between two masters of Archivo. There Chrome on macOS keeps the fractions of the letter widths (the name at 1000 px: 7703.34 px) and Chrome on Linux rounds them (7705 px, Cowork's measurement), while a static file holds whole numbers only. The variable file has Archivo's own width data, so each system does to it what it does to Archivo.
- With the variable file, on this Mac: at 1000 px the name is 7595.75, 7649.546875, 7703.34375, 7778.671875 and 7854 px wide at weights 700, 750, 800, 850 and 900, the same in both faces to the last digit (on Linux Cowork measured 7595, 7650, 7705, 7778 and 7854, also the same in both). On `/` at 1440 and 390 px, `/art.html`, `/uk/charon.html` and `/pace-tape-privacy.html`, no box of any element of the page changes when the name's family is set to Archivo alone (117 to 1,537 boxes a page). The first screen is 624 × 177.094 px at 1440 and 337.984 × 98.25 px at 390, the footer name 115.5625 px wide.
- The tests compare the boxes to 0.01 px, with no allowance for a layout step.
- Each new test was shown to fail without what it guards, one break at a time, everything put back. Static, 13 breaks: no face; two faces; one more character; no `font-stretch`; weight 800 only; another file; a second file in the folder; a changed licence; no `t-name` on each of the three elements; `t-name` on another element; a changed text. Browser, 6 breaks: `.t-name` without VF Name (the face, dot and missing-file tests go red); no face (all but the size test); another font in the file (size, dot, missing file, widths); the static 800 file of the first handoff (size, missing file and widths on all six page and window pairs); the face for weight 800 only; the first screen without `t-name`.
- The static test also checks that the face covers the same weights as the two display faces of Archivo, since the task says its weight and width lines are theirs.
- The width proof at 1000 px runs on every page and window of the browser test, not once: it shares the page the other tests already open.
- When the file is refused, `document.fonts` reports the face with the status `error` and Chrome draws the name in Archivo; the test checks both, and that the page did ask for the file.
- `make-font.py` was not run here: fontTools is not installed on this Mac, and Vlad said not to install it. The file was checked another way, with a small WOFF2 reader in Node: it holds exactly the nine characters, and its `fvar`, `avar` and `STAT` tables equal Archivo's byte for byte.
- No preload link for the file, as the task says.

## Not checked
- Safari, Firefox, a real phone: every check here ran in headless Chrome, on the preview and, after the release, on the live site. The task left Safari and the iPhone to Vlad, on the preview, before his «так».
- That `make-font.py` gives the same bytes (Cowork ran it twice and reports the same file).
- The Figma file: the record of the "Wordmark" component is Cowork's.

## Open questions for Vlad
- None.

# The icon, the preview card and the copy of the design values (2026-12-17)

Repo: Vladyslav-XD/portfolio · branch rebuild, then main. One batch from Vlad (a paste of 17 Dec 2026), with his yes for the push, the fast-forward of main and the release.

## What a visitor gets
- The page icon and `/favicon.ico` have the brand red of the tokens, #D6231A; until now they had the red from before 23 Nov 2026, #E1251B. The picture is the same, only the red changed. The files are Vlad's, copied byte for byte (sha256 `224d3891…` and `3cc2154f…`).
- Pages name the icon by an address with a hash of its content, `/assets/meta/favicon.<hash>.png`, as they do for the preview card: browsers keep an icon by its address. `/assets/meta/favicon.png` serves the same file, and `/favicon.ico` stays in the site root.
- `/assets/meta/og-cover.png`, the oldest address of the link preview card, is a byte copy of `og-image.png` now: old posts that link to it get the current card, not the previous one with the old red and the old job title.
- Two word fixes, approved copy: the My Eco Pharmacy story's swatch label is «Помаранчевий · #FB5410» (as on the case page), and the Ukrainian Drug Dozy page says «на сталих ~1,5 с» and «Середня затримка ~1,5 с», with a decimal comma. English keeps "~1.5 s".
- Nothing else: no title, no other text, no other picture and no design value changed. `src/styles/tokens.css` is untouched.

## For the people who work on the site
- `tests/static/brand-pictures.test.mjs` ties the pictures that carry the brand colours as pixels to the tokens: every PNG in `public/assets/meta/` and every frame of `public/favicon.ico` must show the exact `--red`, `--blue` and `--yellow` on at least 1 % of the picture, with no colour within 24 per channel of a token more common than the token. Proof: run in a scratch checkout of 44eba24 with the three old files, the test failed for `favicon.png`, `og-cover.png` and the three `.ico` frames (and for "og-cover equals og-image"), and passed for `og-image.png`.
- `build/design-copy.mjs` writes `design/tokens.json`, the copy of the 92 design values for the Figma file and the Claude design system. `tests/static/design-copy.test.mjs` fails when the copy is not what the program writes, or when a second reader of `tokens.css` that shares no code with it disagrees. `tests/browser/design-values.test.mjs` lets Chrome resolve every colour and size token on the home page, in both themes, at 1440 and 390 px. `design/synced.json` records when Cowork last compared the outside copies with the file; a test fails when the file has changed since. See architecture, "Design values".

## Decided here
- The program read all 92 values: 43 colours, 22 px lengths, 10 `clamp()`, 4 em, 4 fonts, 3 easings, 2 times, 3 layers, 1 percentage. There was no value it could not read.
- In the copy a colour is a hex colour and an alpha (`rgba(8, 6, 3, .92)` is `#080603` with 0.92). A value that is `var(--other)` is a reference: `--focus-on-red` and `--focus-colour`.
- The kind of a value is read from how it is written, not from the token's name. So the four letter-spacing tokens have the kind "em", and `--radius-round` the kind "percentage".
- The browser check is a new file in `tests/browser/`, not a part of an existing one: none is about tokens. It runs in the same CI job as the other browser tests.
- `--record-sync` writes the sha256 and sets the date of both copies to today. It leaves each `result` line as it is and says so: the person who runs it writes what Cowork compared.
- `build/design-copy.mjs` compares its own path as the file system resolves it. Started through a linked folder (macOS's `/var`), the first version did nothing and said nothing; its test, which runs the program in a copy outside the repository, found that. `build/build.mjs` has the same comparison and was left as it is: it is always started from the repository.
- The PNG reader of the tests (`tests/lib/png.mjs`) refuses a PNG it does not cover (a palette, 16 bits, interlaced) with a message, instead of reading it wrongly.
- The two Drug Dozy sentences moved from the fixture's legacy list to its `approved` list, with the new Ukrainian wording.

## Not checked
- Safari, Firefox, a real phone. Whether a browser that already holds the old icon shows the new one at once: the new address is there for that, but no test can see a browser's own icon store.

## Open questions for Vlad
- None. The two questions of 8 Dec 2026 are answered by this batch.

# Rebuild step 4: Vlad's answers to part 3, and the release (2026-12-08)

Repo: Vladyslav-XD/portfolio · branch rebuild, then main. Vlad's answers to part 3 (a paste of 8 Dec 2026), with his yes for the release of rebuild to main by a fast-forward.

## What a visitor gets
- The new Ukrainian words of the last block are approved, with eight changes (below). Every `draft()` in the case data is `added()` now; the fixtures list the CHARON frame's name and the Tverdokhlib note as approved.
- Race Planner: the label of 04 is the method name again, «04 / USER FLOW», in English on both pages and marked `lang="en"` on the Ukrainian one, as on Bookworm Community and IT Smart School.
- The Pace Tape Widgetbook has a policy now. Its folder is still outside the site's Content-Security-Policy and has a narrow one of its own: `default-src 'self'; script-src 'self' 'wasm-unsafe-eval'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'self'`. No other host, nothing inline.

## The words Vlad changed
- **Tverdokhlib**, the note under the backgrounds: «Бірюзовий бейдж на крейді; повнокольорова емблема на помаранчі ліній; реверсний бейдж на бірюзі та чорному. Завжди тримай сильний контраст.»
- **Drug Dozy**: «ЛОГ ПОДІЙ» → «ЖУРНАЛ ПОДІЙ»; «≈1.5 с стабільно» → «≈1,5 с стабільно»; «4 кришки = 4 часи доби» → «4 кришки = 4 пори доби». «ДОГЛЯДАЛЬНИЦЯ» stays: the page's caregiver is a woman (Olia, the daughter; the legacy texts say «розкриття доглядальниці» and "on her phone").
- **IT Smart School**: «B · ЦЕНТРАЛІЗОВАНИЙ ХАБ КАЛЕНДАРЯ» → «B · ЦЕНТРАЛІЗОВАНИЙ КАЛЕНДАР».
- **Bookworm Community**: «05 / ПРІОРИТЕЗАЦІЯ» → «05 / ПРІОРИТИЗАЦІЯ».
- **My Eco Pharmacy**: «Помаранч» → «Помаранчевий».
- **Race Planner**: «04 / ШЛЯХ КОРИСТУВАЧА» → «04 / USER FLOW».

## Decided here
- The Widgetbook under its policy: it starts, and all 124 use cases draw as they do without a policy. Compared picture by picture in headless Chrome: the pictures that differ are the animated ones, and they differ the same way between two runs without a policy. The search field, a text selection, the Addons panel, a use case opened by its address, the Tab key and a click on the canvas give equal pictures to the pixel. The policy refuses one thing: the `<style>` element Flutter's engine adds (eight rules for its hidden native controls). Chrome notes it in the console; the browser test allows that one note and no other error.
- `vercel.json` has two rules with a policy: the site's (`cspSource()`) and the apps' (`appSource()`, `APP_POLICY`); a unit test keeps them in step with `build/lib/hosting.mjs` and checks that the app's policy names no host.
- The case pages' CSS budget is 80 KB (72 before): the audit's style sheets are 70.2 KB, which left 1.8 KB.
- `tests/static/case-texts.test.mjs`: an approved name may be a frame's `title`, and an approved rewritten text is looked for among the page's words.
- The monthly check against the real Clarity and Google scripts went red once on this push: Clarity's own script (0.8.82) threw `Cannot read properties of null (reading 'sequence')`. Its upload waits for its compression and then reads an object that its stop has emptied, so the stop of "Don't allow" caught an upload on its way; that upload is never sent. Both of Vlad's rules held in that run (nothing before "Allow", nothing recorded after "Don't allow" sent). The check accepts that one exception now, when no script but Clarity's is named in it, counts it and prints it (`isStoppedUpload` in `tests/lib/clarity.mjs`, with a unit test). Adjusted without a question, by Vlad's rule of 5 Dec 2026.
- The five helper checkouts of 7 Dec in `.claude/worktrees/` are removed with their local branches (tips d1bcb14, aded18a, f8de7ce, 9dac309, 7306a9b; never pushed). Checked first, file by file: the last version of every file they changed is in rebuild's history, but for `src/styles/tokens.css`, which each helper edited; there every line a helper added is in rebuild's history, and the lines it removed are gone in rebuild too. The one uncommitted change (a wait in the story-slides test) is in rebuild since e18b8a8.

## Not checked
- Safari and Firefox (the Widgetbook under its policy too: `'wasm-unsafe-eval'` needs Safari 16 or Firefox 102), a real phone, a screen reader. Every check ran in headless Chrome.

## Open questions for Vlad
Both were answered on 17 Dec 2026 with a yes: see the section of that day above.
- The My Eco Pharmacy story still says «Помаранч · #FB5410» where the case page now says «Помаранчевий». Change the story too? / В історії My Eco Pharmacy лишилося «Помаранч · #FB5410», а на сторінці кейсу тепер «Помаранчевий». Змінити й в історії?
- Drug Dozy: the legacy body text says «~1.5 с» with a point; the label now has a comma, «≈1,5 с». Change the body text too? / У тексті Drug Dozy лишилося «~1.5 с» з крапкою, а в підписі тепер кома. Змінити й у тексті?

# Rebuild step 4: Vlad's answers to part 2, then part 3, the clean-up (2026-12-08)

Repo: Vladyslav-XD/portfolio · branch rebuild. Vlad's answers to part 2 (decided from his earlier decisions; Cowork proofread the list), then the clean-up of the step 4 block. No merge into main and no release without his separate yes.

## What a visitor gets
- CHARON: the live concept site is back in its frame (decision 7), sandboxed, lazy and named. The framed site was checked first: no cookie stored, no storage, no analytics. After a mouse move it fetches one sound from upload.wikimedia.org; Wikimedia's answer carries a `Set-Cookie` header, which the browser drops (a request without credentials). `frame-src https://charon-beta.vercel.app` is in the policy of every page, so a soft navigation arrives with the music playing. On phones the frame is 150 px high, as the legacy page drew it.
- The Ukrainian pages of Drug Dozy, IT Smart School, Bookworm Community, My Eco Pharmacy and Race Planner: the portfolio's own labels (section labels, ROLE / TOOLS and the like) are Ukrainian, with the words of each story and work row. The product's own interface words, the device's state names and the method names (jobs to be done, customer journey map, user flow where the story keeps it) stay English, marked as English. The words are listed below.
- Language Course and My Eco Pharmacy: Cyrillic text in Mulish and Nunito is set in those faces again, as on the legacy pages (design fixes K2 and K3). A browser fetches a Cyrillic file only when the page has Cyrillic letters in that face.
- Tverdokhlib: the legacy texts stay; the note under the backgrounds says what the cells show after E24 (listed below).
- Race Planner: on phones (up to 520 px) the four cards of 05 stand in one column and no word is hyphenated or broken; two columns up to 900 px.
- My Eco Pharmacy: the landing video is 4.9 MB instead of 18.1 MB, at the same 3840 × 2160, 60 frames a second and 8.05 s (H.264, about 4.9 Mbit/s; each of 14 compared frames is within 41.5 to 47.3 dB PSNR of the old one, and the worst spots look the same at twice the size). Small text on the green stays pure black: the site's ink #14110B has 4.49:1 there, under 4.5:1.
- The proofread list of part 2 is applied (the audit's title, «УЖЕ В APP STORE · 1.2», «Заставка», «перший екран» for hero, «Відновлення пароля», two English image descriptions and the rest), and «скриншот» is the one spelling on Mocktail Finder. Bookworm keeps «поличка», «полиця», «Е-книги»; IT Smart School keeps its side bars.

## The clean-up (part 3)
- Gone from the repository (Git history keeps them): the 19 legacy pages in the root (15 pages and 4 `.dc.html` drafts, 1.7 MB), 93 files of `tests/static/unreferenced-legacy.json` (118.4 MB: 80 pictures, a 14 MB video, 6 style sheets, 5 scripts with `support.js`, 1 font), React with its licence, Lexend and an old licence copy (7 files, 0.2 MB), `build/legacy.json`, `build/lib/legacy-kit.mjs`, `src/scripts/pages/legacy.js`, `src/scripts/legacy/`, `tests/legacy/`, `tests/browser/legacy-bridge.test.mjs` and the list itself: 128 files, 120.3 MB. `dist/` is 79 MB (about 210 MB before).
- Each of the 109 files on the list was checked against the sources, the docs and the tests before it went. 93 were named nowhere, or only by name in `docs/legacy-upload-notes.txt`, the note of the manual upload of 3 Sep 2026 that `docs/deployment.md` keeps for history. 15 are the Widgetbook's own files, which it loads at run time: kept. 1 is `assets/meta/og-cover.png`, the preview picture of Paintings and the case pages until 1 Dec 2026: kept, because older posts may still link to it.
- The folders `assets/` and `pace-tape/` left the root. What the site still uses moved into `public/`: the CV (`public/assets/documents/`) and the Widgetbook (`public/pace-tape/widgetbook/`, unchanged, at the same address).
- The legacy branches of shared code went too: the Privacy control's place in a legacy footer, the dialogs' theme taken from a legacy root, the `vf-kit` class, `legacyRoutes`, the sitemap's and robots' legacy entries (`robots.txt` keeps nothing out now: no `.dc.html` is left).
- The Content-Security-Policy is on every address but one folder. The Widgetbook does not start under it (tried on 8 Dec 2026: "WebAssembly … violates … script-src"), so `/pace-tape/widgetbook/` stays outside the rule, with the slash and without it, as both addresses answer with the app (`APPS` in `build/lib/hosting.mjs`; the unit test keeps `vercel.json` in step). The files under `/assets/` get the header now; it changes nothing for a picture, a font or a style sheet, and the CV opened at its own address draws the same in Chrome with the header and without it (compared on 8 Dec 2026).
- Remote branches deleted: `codex/organize-portfolio` (f513fa3, wholly in main), `redesign` (6286996, wholly in main) and `vercel/install-vercel-web-analytics-io12kz` (80c9a01, one commit that main does not have: Vercel's own proposal of August to install Web Analytics, which the site has since; its pull request 1 closed with the branch).

## Decided here
- `tests/lib/site.mjs` → `mayAsk('charon')` lets the CHARON page ask its frame's host in the page checks; the keyboard walk counts a frame as one stop (`tests/lib/keyboard.mjs`, Vlad's yes).
- With `frame-src` naming only CHARON's host, no page under the policy can frame another page of the site. The test "inside a frame a page loads no analytics" frames Paintings from the Widgetbook's folder, the one place outside the policy.
- New tests: the Ukrainian labels of the five pages; the restored Cyrillic faces; the one-column cards with unbroken words (360 to 1280 px, EN and UK); no video of a page over 5 MB; nothing of the legacy runtime in `dist/`; the Widgetbook starts and asks no other host (`tests/browser/widgetbook.test.mjs`).
- The case-page HTML budget is 136 KB (the audit's Ukrainian page had 58 bytes left). The audit's CSS is 72.1 of 73.7 KB: little room.

## Not checked
- A real phone, Safari, Firefox and a screen reader: every check ran in headless Chrome. The video's look on a 4K screen by eye (frames were compared by numbers and as enlarged stills). The Widgetbook on the preview by hand.

## New words, for Vlad's OK (Cowork proofreads them before the release)
- **CHARON**, the frame's hidden name: CHARON — live concept site → CHARON: живий сайт концепту.
- **Tverdokhlib**, the note under the backgrounds: The teal badge on chalk; full colour on the lane orange; the reversed badge on teal and ink. Always keep strong contrast. → Бірюзовий бейдж на крейді; повний колір на помаранчі; реверсний бейдж на бірюзі та чорному. Завжди тримай контраст.
- **Drug Dozy** (36): LAW 01 … LAW 08 → ЗАКОН 01 … ЗАКОН 08; PHYSICAL UI · AI · CONCEPT PROTOTYPE · 2026 → ФІЗИЧНИЙ ІНТЕРФЕЙС · AI · КОНЦЕПТ-ПРОТОТИП · 2026; ROLE → РОЛЬ; TYPE → ТИП; CONTEXT → КОНТЕКСТ; TOOLS → ІНСТРУМЕНТИ; 01 / CONTEXT & PROBLEM → 01 / КОНТЕКСТ І ПРОБЛЕМА; 02 / THE LAWS BEHIND THE BUTTONS → 02 / ЗАКОНИ, ЩО СТОЯТЬ ЗА КНОПКАМИ; Doherty Threshold → Поріг Доерті; Hick’s Law → Закон Хіка; Fitts’s Law → Закон Фіттса; REMINDER_PENDING → LED pulse + tone → REMINDER_PENDING → пульс LED + сигнал; ≈1.5 s fixed · P0 fix from testing → ≈1.5 с стабільно · виправлення P0 після тестування; 1 of 4 lit at a time → світиться 1 з 4; Full lids + P1 · larger buttons → кришки цілком + P1 · більші кнопки; repeat_open < 60 s → CONFIRM → repeat_open < 60 с → CONFIRM; wrong slot → ask → back, never blocked → не той слот → питає → назад, без блокування; 4 lids = 4 times of day → 4 кришки = 4 часи доби; SAFE_MODE · try it in the demo ↓ → SAFE_MODE · спробуй у демо ↓; 03 / STATE LOGIC → 03 / ЛОГІКА СТАНІВ; 04 / PHYSICAL PROTOTYPE → 04 / ФІЗИЧНИЙ ПРОТОТИП; 05 / AI ROLE & ARCHITECTURE → 05 / РОЛЬ AI ТА АРХІТЕКТУРА; EDGE LEVEL → РІВЕНЬ EDGE; AI LEVEL → РІВЕНЬ AI; EVENT LOG → ЛОГ ПОДІЙ; CAREGIVER → ДОГЛЯДАЛЬНИЦЯ; 07 / TESTING & EVALUATION → 07 / ТЕСТУВАННЯ ТА ОЦІНКА; LATENCY · JITTER · CONSISTENCY → ЗАТРИМКА · JITTER · СТАБІЛЬНІСТЬ; 06 / INTERACTIVE PROTOTYPE → 06 / ІНТЕРАКТИВНИЙ ПРОТОТИП.
- **IT Smart School** (23): EDUCATIONAL SAAS · 2024 → ОСВІТНІЙ SAAS · 2024; ROLE → РОЛЬ; UX / UI Design → UX / UI-дизайн; PLATFORM → ПЛАТФОРМА; Web · SaaS → Веб · SaaS; TOOLS → ІНСТРУМЕНТИ; 01 / ABOUT THE PROJECT → 01 / ПРО ПРОЄКТ; PROJECT OVERVIEW → ОГЛЯД ПРОЄКТУ; KEY OBJECTIVES → КЛЮЧОВІ ЦІЛІ; 02 / DESIGN PROCESS → 02 / ДИЗАЙН-ПРОЦЕС; 03 / USER PERSONAS → 03 / ПЕРСОНИ КОРИСТУВАЧІВ; PAIN POINT → БІЛЬ; GOAL → ЦІЛЬ; 04 / PROBLEM DEFINITION → 04 / ВИЗНАЧЕННЯ ПРОБЛЕМИ; 06 / THE SOLUTION → 06 / РІШЕННЯ; A · THE DASHBOARD → A · ДАШБОРД; B · CENTRALISED CALENDAR HUB → B · ЦЕНТРАЛІЗОВАНИЙ ХАБ КАЛЕНДАРЯ; C · TEACHER’S JOURNAL → C · ЖУРНАЛ ВИКЛАДАЧА; D · MESSENGER · ONE SYSTEM, TWO THEMES → D · МЕСЕНДЖЕР · ОДНА СИСТЕМА, ДВІ ТЕМИ; LIGHT → СВІТЛА; DARK → ТЕМНА; 07 / COLOURS & TYPEFACE → 07 / КОЛЬОРИ І ШРИФТ; PRODUCT PALETTE → ПАЛІТРА ПРОДУКТУ.
- **Bookworm Community** (26): 00 / PRODUCT OVERVIEW → 00 / ОГЛЯД ПРОДУКТУ; 01 / THE PROBLEM → 01 / ПРОБЛЕМА; 01 / GOALS → 01 / ЦІЛІ; 02 / USER RESEARCH → 02 / ДОСЛІДЖЕННЯ КОРИСТУВАЧІВ; Tablet → Планшет; Computer → Комп’ютер; Olena → Олена; Sofia, 9 → Софія, 9; Marko → Марко; Danylo, 11 → Данило, 11; 03 / USER PERSONAS → 03 / ПЕРСОНИ КОРИСТУВАЧІВ; Sofia Koval → Софія Коваль; 9 · 3rd grade · Kyiv → 9 · 3-й клас · Київ; Olena Koval → Олена Коваль; 36 · HR manager · Sofia’s mum → 36 · HR-менеджерка · мама Софії; S (the avatar’s letter) → С; O (the avatar’s letter) → О; 05 / PRIORITISATION → 05 / ПРІОРИТЕЗАЦІЯ; 08 / DESIGN TIMELINE → 08 / ХРОНОЛОГІЯ ДИЗАЙНУ; 09 / STYLE GUIDE → 09 / СТАЙЛГАЙД; TYPEFACE → ШРИФТ; Heading 1 → Заголовок 1; Heading 2 → Заголовок 2; Button → Кнопка; 10 / USER TESTING & ITERATION → 10 / ТЕСТУВАННЯ З КОРИСТУВАЧАМИ ТА ІТЕРАЦІЇ; 11 / KEY SCREENS → 11 / КЛЮЧОВІ ЕКРАНИ.
- **My Eco Pharmacy** (6): Green → Зелений; Orange → Помаранч; White → Білий; Display · 900 → Заголовки · 900; Text · 600 → Текст · 600; 20 mm / 120 px — full logo → 20 мм / 120 px: повний логотип.
- **Race Planner** (10): 00 / ABOUT THE PROJECT → 00 / ПРО ПРОЄКТ; 01 / THE PROBLEM → 01 / ПРОБЛЕМА; 02 / PRODUCT GOAL → 02 / ЦІЛЬ ПРОДУКТУ; 03 / RESEARCH · COMPETITOR ANALYSIS → 03 / ДОСЛІДЖЕННЯ · АНАЛІЗ КОНКУРЕНТІВ; 04 / USER FLOW → 04 / ШЛЯХ КОРИСТУВАЧА; DONE! → ГОТОВО!; 05 / THE SOLUTION → 05 / РІШЕННЯ; 06 / ONBOARDING → 06 / ОНБОРДИНГ; 07 / SIGN IN, REGISTRATION & RECOVERY → 07 / ВХІД, РЕЄСТРАЦІЯ ТА ВІДНОВЛЕННЯ; 08 / KEY SCREENS → 08 / КЛЮЧОВІ ЕКРАНИ.

## Open questions for Vlad
- The Widgetbook is the one folder outside the Content-Security-Policy. It can get a policy of its own (the site's, plus `'wasm-unsafe-eval'` and what Flutter needs for styles), or stay as it is. / Widgetbook — єдина тека поза політикою безпеки вмісту. Дати їй власну політику чи лишити як є?

# Rebuild step 4, part 2: the other ten case pages (2026-12-08)

Repo: Vladyslav-XD/portfolio · branch rebuild. Vlad's answers to part 1: the new words approved with six changes (Cowork's proofread), the budgets accepted, go on with part 2 after splitting the page checks into parallel jobs. His yes for every push of rebuild until the end of step 4 still holds; no merge into main and no release without his separate yes.

## What a visitor gets
- Mocktail Finder (`/mocktail-finder.html`, `/uk/mocktail-finder.html`): the case page rebuilt with the shared header, footer and cursor ring. Version 1.2 is named as in the phone story (Vlad's decision J11): "LIVE ON THE APP STORE · 1.2" / «ВЖЕ В APP STORE · 1.2», and the number tile "3 · APP STORE RELEASES: 1.0 · 1.1 · 1.2" / «РЕЛІЗИ В APP STORE: 1.0 · 1.1 · 1.2» (the tile said "2 · RELEASES"). Its launch screen plays once instead of looping; with reduced motion the blue band and the call to action now show (the legacy page left them hidden).
- Language Course Landing (`/language-course.html`, `/uk/language-course.html`): rebuilt; its three landing fragments (`pe-pricing`, `pe-teachers`, `pe-reviews`) are now parts of it, and on phones each shows its laptop layout scaled down like a screenshot, its text still real text (Vlad's decision 6, option A).

- CHARON (`/charon.html`, `/uk/charon.html`): rebuilt. **Open question for Vlad:** the hero shows a still of the live concept site beside "OPEN FULL SITE ↗" instead of the live frame of decision 7. The frame is ready as a patch, not applied: the page checks' keyboard walk cannot follow the focus into a frame of another site, so the shared check would have to change (count the frame as one stop), and the CHARON pages would have to load for real instead of being swapped in place (a swapped page keeps the first page's policy, which has no `frame-src`). The framed site was checked on 8 Dec 2026: no cookie, no storage, no analytics; after a mouse move it fetches one sound from upload.wikimedia.org without credentials. Also: the broken legacy "HTML/CSS/JS" chip is whole; the candle flickers for 5 s, not forever.
- Drug Dozy (`/drug-dozy.html`, `/uk/drug-dozy.html`): rebuilt. The live demo's state machine is ported from React and loads when the demo nears the screen (the page loads 37.5 KB of scripts, the demo adds 17.7 KB). Its lights stop within 5 s and end lit (the legacy ones looped for ever). The demo says its status to screen readers, its time-of-day buttons say which is pressed, and the two tables and two JSON blocks are named Tab stops. On phones the grids the legacy page kept wide and cut off at the screen edge take fewer columns (states and controls 4 → 2, materials and risks 3 → 2, frames and "what the AI sees" 6 → 3, hints 5 → 2), so the page is 870 to 1200 px longer there. **Open question for Vlad:** many texts of the legacy Ukrainian page are English only (the kickers, ROLE / TYPE / CONTEXT / TOOLS, LAW 01 to 08 and three law names, the proof chips, state names, the whole live demo, the hint labels); they stay English, marked as English.
- E-commerce UX Audit (`/coffee-audit.html`, `/uk/coffee-audit.html`): rebuilt. The bars of 02 are links to their sections, so they work without JavaScript (they were buttons). The page is 92 to 151 px longer on laptops and about 520 px longer on phones (of 30 000 and more), almost all from the 12 px labels. **Open question for Vlad:** its Ukrainian page is 58 bytes under the HTML budget of a case page (122,822 of 122,880; two thirds of it is the text itself, and a Cyrillic letter takes two bytes); its CSS is 72.1 of 73.7 KB.
- Tverdokhlib Running Team (`/tverdokhlib.html`, `/uk/tverdokhlib.html`): rebuilt, with design fixes E14, E24 and J12: on chalk the teal-filled badge instead of the white emblem (hero, anatomy, clear space, mark system, the "On chalk" cell and three misuse cells); the badge and the compact mark without the baked-in shadow. The hero's emblems cross-fade; the anatomy dots are 44 px buttons. The English texts are the legacy page's `data-en` texts: eight of them (the two club paragraphs, the clear-space lead, the type text, three mark captions, the backgrounds note) were shorter in the legacy page's first English view.
- Race Planner (`/race-planner.html`, `/uk/race-planner.html`): rebuilt; it keeps "Telegram" (decision 8). The onboarding carousel of 06 no longer turns by itself (the legacy page turned it every 4 s; WCAG 2.2.2) and on phones its dots are 44 px targets on a row of their own; the six registration steps of 07 show from the start (the legacy page drew them only after a tab was pressed), so on phones everything below 07 sits about 590 px lower; the hero phone floats once. On phones the four pillar cards of 05 and the research cards fit the screen in two equal columns (the legacy cards ran off the right edge and cut their text); long words in the pillar titles hyphenate. **Open question for Vlad:** ten labels of the legacy Ukrainian page are English only (the kickers 00 to 08 and the stamp "DONE!"); they stay English, marked as English.
- Bookworm Community (`/bookworm-community.html`, `/uk/bookworm-community.html`): rebuilt, texts word for word. The avatars pulse once when their card comes into view (the legacy ones pulsed for ever) and the bars fill in view; with reduced motion nothing moves and the jobs and safety bands show (the legacy page left them hidden). The journey map is a named Tab stop the arrow keys scroll. At 360 px the hero's address ends in "…" (the legacy page squeezed the window's three dots into ovals). **Open questions for Vlad:** the legacy Ukrainian page leaves the kickers 00 to 11, "01 / GOALS", Tablet, Computer, persona details, quote names, TYPEFACE, Heading 1/2 and Button in English (kept, marked as English); it also writes both «поличка» and «полиця», and «Е-книги» (kept word for word).
- IT Smart School (`/smart-school.html`, `/uk/smart-school.html`): rebuilt. The user flow's tabs work from the keyboard (arrow keys, Home, End) and keep their role and step when the language changes; without JavaScript every role shows, each step followed by its detail (the legacy page showed nothing useful there). Below 900 px the hero keeps the legacy 20 px bars at its sides. **Open question for Vlad:** about 40 labels are English in both languages on the legacy page (the hero's line, ROLE / PLATFORM / TOOLS, the kickers 01 to 07, PROJECT OVERVIEW, KEY OBJECTIVES, PAIN POINT, GOAL, the screen names under the steps, the A to D labels, LIGHT / DARK, the weights, PRODUCT PALETTE); they stay English, marked as English.
- My Eco Pharmacy (`/my-eco-pharmacy.html`, `/uk/my-eco-pharmacy.html`): rebuilt; its logo board (`My Eco Logo.dc.html`) is a part of it and no longer a page. The landing video plays once for 4.5 s instead of looping, and neither plays nor loads with reduced motion. **Open questions for Vlad:** (1) the swatch names "Green / Orange / White", "20 mm / 120 px — full logo", "Display · 900" and "Text · 600" are English on the legacy Ukrainian page and stay English; (2) Nunito ships in its Latin subsets only, as Mulish does (the origin of its Cyrillic, credited to Cyreal among others, is unclear), so "АБВГ" in the specimen shows in Fixel Text; (3) small text on the brand green is pure black, a new token `--mep-on-green` (ink has 4.49:1 there, black 5.00:1); (4) the landing video is 18 MB at 3840 × 2160: a lighter cut would help.
- With this page `build/legacy.json` lists no page: every page of the site is built from `src/`. The legacy files stay in the repo, unpublished, until the clean-up of part 3.
## K5
- Mocktail Finder: every 10 and 11 px label is 12 px; the teal kickers and "22 SEP" on paper #0E8C82 (3.65:1) → the story's #0E5C57 (6.92:1), dark theme unchanged (#3fb7ab, 7.5:1); the flow boxes "Recipe" and "My Recipes" cream (3.65:1) → ink (4.57:1) on the same teal; decision "03" #A88A00 on paper (2.95:1) → ink on a yellow mark. The launch word stays cream on the gradient: it is the app's logotype inside `role="img"`, which the contrast rule leaves out.
- Language Course: the hero's "2025", ROLE / DELIVERABLE / TOOLS and NEXT PROJECT #857f72 → #6f6a59 (3.52 → 4.79:1); the UI kit's labels 11 → 12 px in #6f6a59 in both themes (light 3.88 → 5.27:1, dark 2.68 → 5.27:1); "↳ CLICK TO COPY HEX" 11 → 12 px; the signal red swatch's name and code white instead of cream on #E1251B (4.15 → 4.69:1).

- CHARON: every label of 9 to 11 px is 12 px; violet text #9D4EDD on light paper (4.07:1) → #6A2FB0 (7.03:1), on the dark grounds (3.97 to 4.30:1) → #C79BF0 (8.15 to 8.83:1); small text on the violet #0B0A0A (4.30:1) and #2A1442 (3.58:1) → black (4.57:1), the large numbers and the call to action keep #0B0A0A; rule numbers #4F4A42 (2.16:1) → #8C877C (5.31:1); the NEON and ASH swatch names no longer fade below 4.5:1.
- Drug Dozy: every text of 9.5 to 11.5 px is 12 px; dark yellow text #a8850a on paper (3.09:1) is black on a yellow mark (11.21:1); in the dark theme green #0A7C3F → #2E9E5B (3.45 → 5.35:1), purple #7838DC → #9A6EF0 (2.95 → 5.10:1), ink on yellow → black (1.49 → 11.21:1), and the device, contract and log boxes keep a black ground (their light text was 1.21:1 on cream); on the blue band the LAW label and rule #8FA2EE and #A9B6EE → #C5CFFB (3.21 and 3.98 → 5.13:1); the "AI sees" results on paper take the site's green, red and muted grey (2.02 to 3.33 → 4.52 to 4.79:1).
- E-commerce UX Audit: every label of 9 to 11 px is 12 px; the red section labels on stone (02, 06, 12, 16) and the benchmark head "ON THIS SITE", #D6231A on #DEDCD6 (3.72:1), are cream on a red mark (4.52:1), the dark theme unchanged; muted text on stone #6F6A59 → #655F51 (3.95 → 4.58:1); the placeholders and labels of the shop mocks #8A857A and #9A978F → #5A5A5A (3.05 and 2.8 → 6.6:1); "PRODUCT PHOTO" 3.05 → 5.73:1. The amber Lighthouse figures stay: they are large text (3.02:1).
- Tverdokhlib: every 10 and 11 px label is 12 px; muted grey #8a8576 → #6f6a59 (3.26 → 4.79:1); the teal and orange labels on paper are ink after a coloured square (3.99 and 3.29 → 16.68:1); small text on the teal is white (4.51:1; it was #bfe3e8, #e6f3f5, #eaf6f7 or cream, 3.30 to 4.08:1) and on the orange black (5.07:1; it was #ffe2da or cream, 3.03 and 3.29:1); the record "48.06" is ink on a yellow mark (yellow on teal was 2.68:1, now 11.21:1); the stage hint and the specimen letters on chalk #6f6a59 (5.36:1, were 3.65); "3 cm" / "4 cm" ink; the misuse ✗ tags cream on a red mark (red on grey was 1.93:1, now 4.52:1).
- Race Planner: the notes, VALUE labels and numbers of 10 and 11 px are 12 px; magenta text #E5009C on paper (3.86:1; "00 / ABOUT", "DONE!", the magenta "03") is cream on a #C20092 mark (5.01:1), and the magenta user card and Onboarding node take the same ground (cream 3.86 → 5.01:1; the card's kicker #FFD0EE 3.22 → cream 5.01:1); the amber "03" #D99000 (2.34:1) is ink on an amber mark (7.12:1); STRENGTH and YES, green #1F8A5B (3.84:1), are ink after a green square; in the dark theme the question nodes are ink on yellow (cream was 1.49:1) and the leads beside the screens #9a9282 (5.92:1, were 2.46); the chosen step of 07 loses its red tint in the light theme (red number 4.06 → 4.52:1).
- Bookworm Community: every 10 and 11 px text is 12 px; the safety "04", blue on ink (2.39:1), is cream on a blue mark (about 7:1); green, amber and magenta text under 4.5:1 (a quadrant label, YES, Define / Design / Test, the screen labels 03 to 05) is ink with a 3 px underline in that colour; muted grey #8a8576 → #6f6a59 (3.26 → 4.77:1); in the dark theme yellow on cream (1.49:1; the "01", the jobs band, the avatar "S", the flow's decisions) is black on yellow, the safety greys (1.57 and 1.86:1) are #6f6a59 (4.77:1) and the red "1" (2.95:1) is cream on a red mark; in the style guide the orange ✱ and Button (2.52:1) are brown or black on an orange mark, the brown text goes from .6 to .7 opacity (3.5 → 4.6:1), the placeholder 3.17 → 4.8:1, "Start reading" 2.69 → 6.8:1, the disabled button 3.19 → 4.9:1, the stars are brown.
- IT Smart School: every 10 and 11 px label is 12 px; "03", "GOAL" and "C · TEACHER’S JOURNAL", #caa400 on paper (2.11:1), are ink on a yellow mark (11.21:1) in both themes, as Mocktail Finder's "03" (the legacy colour passed in the dark theme; one look in both); the codes on the product's blue and orange, white (4.15 and 2.79:1), are black (4.54 and 6.74:1).
- My Eco Pharmacy: every 11 and 11.5 px label is 12 px; small text on the green pure black (3.19 to 3.75 → 5.00:1) and on the orange ink (2.69 to 2.92 → 5.72:1); green and orange labels on paper (3.72 and 2.92:1) are ink after a square of their colour; "Pharmacy" in the light theme's title is ink on an orange mark (2.92 → 5.72:1); the stage hint takes a colour that passes on each background (it was #8a8576, 3.59:1 on chalk); the misuse captions are black on chalk (in the dark theme they were cream on white, 1.10:1); muted grey #8a8576 → #6f6a59 (3.26 → 4.79:1).
## Decided here
- Each project's colours moved out of `tokens.css` into `src/styles/tokens/<id>.css`, which only its story and its case page load. `tokens.css`, which every page loads, went from 8.2 to 4.1 KB; the 404 page's CSS had reached 16,380 of its 16,384 bytes. `tests/static/tokens.test.mjs` keeps every project's colours on its own pages only.
- The case pages' browser tests share `tests/lib/case-page.mjs` (one browser per test file, a page that runs without errors).
- A case page with no behaviour of its own (Mocktail Finder, CHARON) takes one shared entry script, `src/scripts/pages/case.js`.

## Against the legacy pages
- Every text block of each legacy page and of its rebuilt page measured and matched by its text (size, weight, font, colour, background, place) at 360 × 560, 390 × 664, 402 × 660, 1280 × 800 and 1440 × 900, in English and Ukrainian, light and dark: 20 screens a page, 200 for the ten. Each helper also looked at its page side by side with the legacy one, section by section with the keyboard focus drawn, at 1280 × 800 (English, light), 390 × 664 (Ukrainian, dark), 360 × 560 (English, dark) and 1440 × 900 (Ukrainian, light), and at every demo in its states. What differs is the shared header and footer, the K5 changes above and what "What a visitor gets" lists; no other difference of size, weight, font or colour is left.
- Page heights, rebuilt minus legacy (phones / laptops): Mocktail Finder +111 to +146 / +37 to +69 px; CHARON +293 to +433 / +7 to +132; Drug Dozy +841 to +1348 / +37 to +55 (grids that fit the screen); E-commerce UX Audit +454 to +534 / +76 to +151 (of 54 700 and 27 100); Tverdokhlib +52 to +356 / +20 to +68 (the longer English texts); Language Course −1538 to −1683 / +8 (the scaled mocks of option A); Race Planner +640 to +791 / +5 to +6 (the registration steps shown); Bookworm Community +62 to +148 / +25; IT Smart School +57 to +102 / +17 to +18; My Eco Pharmacy +29 to +80 / +8 to +26. No rebuilt page is wider than the screen at any size.

## New words, for Vlad's OK (Cowork proofreads them before the release)
The eleven Ukrainian titles (the English ones are the legacy pages', unchanged):
- Pace Tape · Влад Філон (approved in part 1)
- Mocktail Finder · Кейс · Влад Філон
- CHARON: похоронна агенція, яка чесно говорить про смерть · Влад Філон
- Drug Dozy · Розумний органайзер таблеток · Влад Філон
- UX-аудит e-commerce · Влад Філон
- Tverdokhlib Running Team · Бренд-айдентика · Влад Філон
- Language Course Landing · Кейс · Влад Філон
- Race Planner · Кейс · Влад Філон
- Bookworm Community · Кейс · Влад Філон
- IT Smart School · Кейс · Влад Філон
- My Eco Pharmacy · Кейс · Влад Філон

Changed texts on Mocktail Finder (decision J11): "LIVE ON THE APP STORE · 1.2" / «ВЖЕ В APP STORE · 1.2»; the tile "3 · APP STORE RELEASES: 1.0 · 1.1 · 1.2" / «3 · РЕЛІЗИ В APP STORE: 1.0 · 1.1 · 1.2».

Image descriptions and hidden names the legacy pages had in English only (`draft()` in the data; the Ukrainian is new, 145 texts; Drug Dozy has none). Where a line shows only Ukrainian, the English is the legacy text or a name.

Mocktail Finder (18):
- Mocktail Finder launch screen → Сплеш застосунку Mocktail Finder
- Home screen, light theme: search, category chips, ingredient filters and a featured drink → Головний екран, світла тема: пошук, кнопки категорій, фільтри за інгредієнтами й напій із добірки
- Home screen, dark theme → Головний екран, темна тема
- Featured hot chocolates in the dark theme, one saved as a favourite → Добірка гарячого шоколаду в темній темі, один напій збережено в обране
- Apple Berry Smoothie recipe: Berry and Fruity tags, ingredients and a preparation step → Рецепт Apple Berry Smoothie: теги Berry і Fruity, інгредієнти й крок приготування
- Chocolate Beverage recipe in the dark theme with Hot, Chocolate, Spiced and Creamy tags → Рецепт Chocolate Beverage у темній темі з тегами Hot, Chocolate, Spiced і Creamy
- Recipe screen with Add to Favourites and Share Recipe buttons → Екран рецепта з кнопками Add to Favourites і Share Recipe
- Favourites tab with two saved drinks → Вкладка Favourites із двома збереженими напоями
- Add Recipe form: optional photo, name, description and up to three character tags → Форма Add Recipe: необов’язкове фото, назва, опис і до трьох тегів характеру
- Add Recipe form: ingredients with amounts, preparation steps and Save Recipe → Форма Add Recipe: інгредієнти з кількістю, кроки приготування й кнопка Save Recipe
- App Store screenshots → Скриншоти з App Store
- App Store screenshot 1: Real alcohol-free recipes, with photos → Скриншот 1 з App Store: справжні безалкогольні рецепти з фото
- App Store screenshot 2: Ingredients and steps. Nothing else. → Скриншот 2 з App Store: інгредієнти й кроки. Більше нічого.
- App Store screenshot 3: Share it in one tap → Скриншот 3 з App Store: поширити одним тапом
- App Store screenshot 4: Keep the ones you love → Скриншот 4 з App Store: зберігай улюблені
- App Store screenshot 5: Warm ones too → Скриншот 5 з App Store: теплі напої теж
- App Store screenshot 6: Add your own, take or pick a photo → Скриншот 6 з App Store: додай свій рецепт, зніми або обери фото
- App Store screenshot 7: Light or dark. Your choice sticks. → Скриншот 7 з App Store: світла чи темна тема. Твій вибір зберігається.

CHARON (22):
- CHARON hero: “Everyone boards the boat.” and the 1 OBOL coin → Hero сайту CHARON: «Everyone boards the boat.» і монета 1 OBOL
- Hero: Everyone boards the boat, 1 OBOL coin → Hero: Everyone boards the boat, монета 1 OBOL
- Philosophy section with three stats → Секція філософії з трьома цифрами
- Services grid with three lit cards → Сітка послуг із трьома освітленими картками
- Three add-on tiers → Три тарифи-доповнення
- Contact form Write into the dark → Форма контакту Write into the dark
- Final hero: Everyone boards the boat, 1 OBOL coin, three metrics → Фінальний hero: Everyone boards the boat, монета 1 OBOL, три цифри
- Final services grid with three selected cards → Фінальна сітка послуг із трьома обраними картками
- Candle icon → Іконка свічки
- Coffin icon → Іконка труни
- Headstone icon → Іконка надгробка
- Skull icon → Іконка черепа
- Moon icon → Іконка місяця
- CHARON hero section: headline “Everyone boards the boat.”, the floating 1 OBOL coin and three metrics — 15 ways to go, 24/7, ∞ silence guaranteed → Hero сайту CHARON: заголовок «Everyone boards the boat.», монета 1 OBOL, що ширяє, і три цифри: 15 ways to go, 24/7, ∞ silence guaranteed
- Cemetery horizon: a full-bleed SVG skyline of gravestones, a bare tree, a chapel and an iron fence under a violet moon, with fog drifting across the ground → Цвинтарний горизонт: SVG на всю ширину з надгробками, голим деревом, каплицею й залізною огорожею під фіолетовим місяцем, по землі стелиться туман
- Send-off cart drawer: Cremation €2 500, Human Composting €4 800, Cryonics €62 000; 3 items; estimated total €69 300; button Arrange the send-off → Кошик проводів: Cremation €2 500, Human Composting €4 800, Cryonics €62 000; 3 позиції; орієнтовний підсумок €69 300; кнопка Arrange the send-off
- Services grid: fifteen ceremony cards with tag, price and Add; Cremation, Human Composting and Cryonics selected with lit candles → Сітка послуг: п’ятнадцять карток церемоній із тегом, ціною й кнопкою Add; Cremation, Human Composting і Cryonics обрані, на них горять свічки
- Three add-on tiers: Quiet Exit +€800, Final Chord +€4 500 (popular), Total Darkness +€13 000 → Три тарифи-доповнення: Quiet Exit +€800, Final Chord +€4 500 (популярний), Total Darkness +€13 000
- Philosophy section: “We don’t bury. We see off.” with the manifesto and three stats — 340+ souls ferried, 0 client complaints, 100% without the pomp → Секція філософії: «We don’t bury. We see off.», маніфест і три цифри: 340+ souls ferried, 0 client complaints, 100% without the pomp
- Contact section “Write into the dark”: phone, email, address, 24/7 hours and a three-field form with the button “Send across the Styx →” → Секція контакту «Write into the dark»: телефон, email, адреса, години 24/7 і форма з трьох полів із кнопкою «Send across the Styx →»
- FAQ “Frequently asked”: Isn’t this a bit too dark? Are you a serious company? Can I plan everything in advance? Do you offer instalments? Do you really do eco-burials? Do you work at night? Is CHARON a real agency? → FAQ «Frequently asked» із запитаннями: Isn’t this a bit too dark? Are you a serious company? Can I plan everything in advance? Do you offer instalments? Do you really do eco-burials? Do you work at night? Is CHARON a real agency?
- Footer: an oversized outlined CHARON wordmark, © 2026 CHARON · design protected, All souls ferried on time, Memento mori, memento vivere, crafted by Filon Experience Design → Футер: великий контурний логотип CHARON, © 2026 CHARON · design protected, All souls ferried on time, Memento mori, memento vivere, crafted by Filon Experience Design

E-commerce UX Audit (19):
- Catalogue card as it was on the site: price above the name, a wholesale line, the generic caption 100% arabica, Honduras → Картка в каталозі, якою вона була на сайті: ціна над назвою, рядок оптової ціни й однаковий підпис 100% арабіка, Гондурас
- Three catalogue cards, all captioned 100% arabica, Colombia → Три картки в каталозі, на всіх підпис 100% арабіка, Колумбія
- Desktop buy box: two equal prices, an unlabelled grind select, Add to cart merged with the quantity control → Блок покупки на комп’ютері: дві однакові ціни, вибір помелу без підпису, кнопка «Додати у кошик» злита з полем кількості
- More about the coffee: a single fifteen-line paragraph → Більше про каву: один абзац на п’ятнадцять рядків
- Cart drawer: Total and To pay identical, Often bought together cards without prices, Place order and Clear basket buttons → Бічна панель кошика: «Загалом» і «До оплати» однакові, картки «Часто беруть разом» без цін, кнопки «Оформити замовлення» й «Очистити корзину»
- Delivery and payment radio lists: pickup in Dnipro and cash on delivery preselected; unselected options drawn as filled circles → Списки доставки й оплати: самовивіз у Дніпрі й готівку під час отримання обрано заздалегідь; невибрані варіанти позначено залитими колами
- Order form: first name, last name, phone, email, additional information, Place order — no address fields → Форма замовлення: ім’я, прізвище, телефон, email, додаткова інформація, «Оформити замовлення» і жодного поля адреси
- Home page first screen: brand name, tagline, a product carousel — no button → Перший екран головної: назва бренду, підзаголовок, карусель товарів і жодної кнопки
- Barista school hero in 18+ mode: a blunt headline and a button that both promises details and jokes → Перший екран школи бариста в режимі 18+: різкий заголовок і кнопка, що водночас обіцяє деталі й жартує
- 01 Home — The floating player covers the start of the product name → 01 Головна: плеєр перекриває початок назви кави
- 02 Product top — Half a screen of emptiness between the header and the name → 02 Верх товару: пів екрана пустоти між шапкою і назвою
- 03 Buy box — Two equal prices, an unlabelled grind select, the button glued to the quantity → 03 Блок покупки: дві однакові ціни, помел без підпису, кнопка злита з кількістю
- 04 Description — One paragraph with no end → 04 Опис: один абзац без кінця
- 05 Specs — Roast, process and variety only at the very bottom, before the footer → 05 Характеристики: обсмаження, обробка й сорт лише в самому кінці, перед футером
- 06 Cart — “Check promo” as heavy as “Place order” — and above it → 06 Кошик: «Перевірка Промо» така ж важка, як «Оформити замовлення», і стоїть вище
- 07 Cart total — “Total” equals “To pay” — the delivery line doesn’t exist → 07 Сума: «Загалом» дорівнює «до оплати», рядка доставки не існує
- 08 Delivery — Pickup preselected; solid circles read as chosen → 08 Доставка: самовивіз за замовчуванням; залиті кола читаються як обрані
- 09 Form — Labels only as placeholders; the player sits on the phone field → 09 Поля: підписи лише як підказки в полі; плеєр поверх поля телефону
- 10 Submit — No address fields; “don’t call me” only under the button → 10 Кінець форми: немає полів адреси; «не дзвонити» лише під кнопкою

Tverdokhlib Running Team (25):
- Tverdokhlib Running Team — emblem → Емблема Tverdokhlib Running Team
- On chalk → На крейді
- On teal → На бірюзі
- On orange → На помаранчі
- On ink → На чорному
- Oleh Tverdokhlib winning, arm raised → Олег Твердохліб перемагає з піднятою рукою
- Traced runner silhouette → Обведений силует бігуна
- Anatoly Tverdokhlib, head coach → Анатолій Твердохліб, головний тренер
- Primary emblem → Основна емблема
- Compact mark → Компактний знак
- Clear-space module measuring the top margin → Модуль охоронного поля відмірює верхній відступ
- Clear-space module measuring the side margin → Модуль охоронного поля відмірює бічний відступ
- The name on the arc → Назва по дузі
- The running track → Бігова доріжка
- The silhouette at the finish → Силует на фініші
- Since 2018 markers → Маркери «Since 2018»
- Simplified emblem → Спрощена емблема
- Don't stretch → Не можна розтягувати
- Don't recolor → Не можна перефарбовувати
- Don't rotate → Не можна обертати
- Don't low contrast → Не можна: слабкий контраст
- Ringer tee with primary emblem on the track → Футболка-рінгер з основною емблемою на біговій доріжці
- Club socks with compact mark on the track → Клубні шкарпетки з компактним знаком на біговій доріжці
- Club emblem → Емблема клубу
- @tverdokhlebteam Instagram profile → Профіль @tverdokhlebteam в Instagram

Language Course Landing (12):
- Designe landing page for language courses → Дизайн лендингу для мовних курсів
- Desktop interface — landing hero → Інтерфейс для комп’ютера: герой лендингу
- About us — four reasons to choose the school → Про нас: чотири причини обрати школу
- Elevate your English — package highlight card → Elevate your English: акцентна картка тарифу
- Application form — leave an application, choose a teacher → Форма заявки: залишити заявку, обрати викладача
- Oksana → Оксана
- Andriy → Андрій
- Iryna → Ірина
- Dmytro → Дмитро
- Ganna → Ганна
- Vadym → Вадим
- Alice → Аліса

Race Planner (25):
- Race Planner splash screen → Заставка Race Planner
- Previous → Попередній
- Next → Наступний
- Slide → Слайд
- Welcome → Ласкаво просимо
- Find race → Пошук забігу
- Event details → Деталі події
- Quick sign up → Швидка реєстрація
- Plan your season → Сплануй сезон
- Your perfect run → Твій ідеальний забіг
- Sign in → Вхід
- Create account → Створити акаунт
- Confirm phone → Підтвердити телефон
- Enter SMS code → Ввести SMS-код
- Wrong code state → Стан «неправильний код»
- Registration successful → Реєстрацію завершено
- Forgot password → Забутий пароль
- Check email → Перевір пошту
- Key screens → Ключові екрани
- Discover races — home → Пошук забігів: головний екран
- Schedule — upcoming events calendar → Розклад: календар найближчих подій
- Event details — London Marathon → Деталі події: Лондонський марафон
- Register — tickets and entry → Реєстрація: квитки й участь
- Achievement — Marathon Master → Досягнення: Marathon Master
- Achievements — rewards collection → Досягнення: колекція нагород

Bookworm Community (7):
- Bookworm Community homepage → Головна сторінка Bookworm Community
- Bookworm — HOME → Bookworm: головна
- Bookworm — DISCOVER → Bookworm: пошук книжок
- Bookworm — MY PROFILE → Bookworm: мій профіль
- Bookworm — SIGN UP → Bookworm: реєстрація
- Bookworm — LOG IN → Bookworm: вхід
- Bookworm — 404 STATE → Bookworm: стан 404

IT Smart School (6):
- Smart School dashboard — student, teacher and mentor profiles with schedule → Дашборд Smart School: профілі студента, викладача й ментора та розклад
- Smart School dashboard — student, teacher and mentor cards with progress bars, today's schedule and next events → Дашборд Smart School: картки студента, викладача й ментора зі шкалами прогресу, розклад на сьогодні та наступні події
- Week calendar with colour-coded time blocks for different session types → Календар на тиждень із кольоровими часовими блоками для різних типів сесій
- Teacher's journal — sortable table of students with group, homework, attendance, projects and mark columns → Журнал викладача: таблиця студентів із сортуванням і колонками групи, домашніх завдань, відвідуваності, проєктів та оцінки
- Messenger in light theme — conversation list and thread → Месенджер у світлій темі: список розмов і чат
- Messenger in dark theme — conversation list and thread → Месенджер у темній темі: список розмов і чат

My Eco Pharmacy (11):
- Моя Еко Аптека logo → Логотип «Моя Еко Аптека»
- On chalk → На крейді
- On green → На зеленому
- On orange → На помаранчевому
- On ink → На чорному
- Clear-space construction grid — the margin around the logo equals the height of the letter А → Сітка побудови охоронного поля: відступ навколо логотипа дорівнює висоті літери «А»
- The landing page on a laptop → Лендинг на ноутбуці
- Illuminated round shop sign with the emblem → Кругла світлова вивіска з емблемою
- Digital citylight inviting pharmacists to join → Цифровий сітілайт, що запрошує фармацевтів у команду
- Charity citylight supporting Ukraine's defenders → Благодійний сітілайт на підтримку Сил оборони України
- Tote bag, mug and eco paper bag with the logo → Шопер, чашка й паперовий екопакет з логотипом

## Not checked
- A real phone, Safari, Firefox and a screen reader: every check ran in headless Chrome. Hyphens in Race Planner's pillar titles on phones (headless Chrome does not hyphenate). The clipboard's content after "copied". My Eco Pharmacy's 18 MB video on a slow network.
- The CHARON live frame (not in the page; see the open question).

## Tests and CI
- The page checks (every page at every size, theme and motion setting) moved from `tests/browser/` to `tests/pages/`, run by `npm run test:pages`. On GitHub they run in six jobs side by side, "Page checks (1/6)" to "(6/6)": each takes every sixth check (`PAGE_CHECKS=k/n`, `tests/lib/parts.mjs`), 75 or 76 of today's 452. `PAGES=<ids>` checks only some pages, for a quick run while one is being built. In one job they took 21 of the 27 minutes on 8 Dec 2026; part 2 adds about 400. `npm test` is now `test:site`, `test:pages` and `test:stories`.
- The monthly check runs `npm test` in one job: its limit went from 60 to 120 minutes (40 minutes on 8 Dec 2026, about 30 more after part 2).
- The copy test: a project's list of allowed dashes and English names (`tests/static/allowed/<id>.json`) now holds for its own pages only, and a list entry that is only "—" (Pace Tape's empty table cell) no longer lets every long dash on the site pass. No page had a dash that relied on it.
- The 12 px check leaves out text inside a mock marked `data-scaled-mock` (Language Course on phones, decision 6, option A); `tests/browser/test-library.test.mjs` proves it covers only that marker.
- The code rules now cover `tests/pages/` too. Tests: `tests/unit/parts.test.mjs` (each check in exactly one part; a wrong part is an error), `tests/unit/workflows.test.mjs` (parts 1/6 to 6/6, `npm test` is all three, the monthly limit).
- With no legacy page left: the tests that needed one skip and say so (the legacy pages' analytics, consent and deployment tests; `legacy-bridge` as a whole); the soft-navigation test takes the 404 page as its page outside the list; the three analytics checks that visit every page are one test per page (58 pages no longer fit one test's time limit, and a failing page is now named).

# Rebuild step 4, part 1: shared case-page parts, the four app pages and Pace Tape (2026-12-08)

Repo: Vladyslav-XD/portfolio · branch rebuild. Vlad's task "Rebuild step 4", part 1: the parts every case page shares, the Pace Tape case page and the four app pages, in English and Ukrainian; push, check the preview, report. Vlad's yes covers every push of rebuild until the end of step 4; no merge into main and no release without his separate yes.

## What a visitor gets
- `/pace-tape.html` and `/uk/pace-tape.html`: the case page with the legacy page's look, texts and behaviour, built from `src/` (no React, no Claude Design runtime): the hero, sections 01 to 12, the call to action and the next project. The seven decision demos work as before (buttons, before / after sliders, the counting digits, the ticker), and the pace of section 07 can be dragged or stepped with the keys. Without JavaScript the chosen option of each demo shows and the page reads top to bottom.
- The four app pages, `/pace-tape-privacy.html`, `/pace-tape-support.html`, `/mocktail-finder-privacy.html`, `/mocktail-finder-support.html`, at exactly the same addresses (the App Store links to them), and their Ukrainian twins under `/uk/`. The words of each page are the legacy page's, word for word, in both languages. The header leads to Work and Paintings only.
- The shared parts of a case page (`src/components/case/`): the header with "← All work", the section frame, heads, labels, numbered lists, the call to action, the next-project card, the footer with Privacy, consent and analytics with the legacy events. The language switch keeps the reader's place.
- Pages: Pace Tape 76.5 KB HTML in English (94.4 in Ukrainian), 60.1 KB CSS, 40.3 KB JS; the legacy page was 202 KB of HTML and 91 KB of scripts plus React. An app page: 13 to 23 KB HTML, 21 KB CSS, 34 KB JS.

## K5 on Pace Tape (decision 5)
- Every label of 10 or 11 px is 12 px now (about 170 on the page).
- The two red labels on stone, "PROPORTIONAL DIGITS — JITTERS (REJECTED)" in the type demo of section 06 and "REJECTED" over the old tip in section 07 (red #D6231A on #EDEBE4, 4.3:1), are cream on a red label (4.5:1): the brand red stays, as the shape around the text. Before / after pictures were sent with the report.
- The grey texts of the calculator mocks are darker (#6E6E73, was #8E8E93: 5.1:1 on white, was 3.3:1) and so is "AD BANNER" (#48484A, was #6E6E73); the blue Calculate button is #0071E3 (was #0A84FF): white on it is 4.7:1, was 3.7:1.

## Against the legacy page
- Every text block of the legacy page and of the rebuilt one measured and matched by its text (size, weight, font, colour, background, place), at 360 × 560, 390 × 664, 402 × 660, 1280 × 800 and 1440 × 900, in English and Ukrainian, light and dark: 20 screens of Pace Tape and 80 of the app pages. Apart from the K5 changes: on laptops no text moves more than 19 px against the one before it in English, 44 px in Ukrainian (a 12 px chip that now wraps onto a second line); on phones up to 51 px, from the 12 px labels and tags and the 44 px targets. The pages are 99 to 114 px longer on laptops and 376 to 502 px longer on phones (of 25 000 and 45 000). The app pages differ only in the shared header and footer of step 3 and in its darker muted grey; they are 7 to 28 px longer.
- Side by side, section by section, with the keyboard focus drawn: Pace Tape at 1280 px (English, light) and 390 × 664 (Ukrainian, dark), Mocktail Finder support at 1440 px (Ukrainian, dark) and Pace Tape privacy at 360 px (English, light).
- Found and fixed this way: the "WHY" and "REJECTED" labels of section 06 were not in the label font; the reasons of a TestFlight round had hollow bullets (a list inside a list); the Figma caption was #0A0A0A instead of the legacy ink #14110B.

## Decided here (Vlad may change any of them)
- The legacy call to action stayed hidden with reduced motion (its reveal never ran); it shows now. The type demo counts for 5 s at most (WCAG 2.2.2), and the pace of section 07 also takes Up, Down, Home and End.
- On phones the table's app links and the "Section 07 ↑" link are 44 px targets, so their table row and timeline card are a little taller. The research table, the timeline and the strip of App Store screenshots scroll sideways on phones: each is a stop of Tab with a name.
- The type demo's UI line uses Fixel Text Medium (SIL OFL), as the legacy page did; the file moved into `public/assets/fonts/fixel/`.
- The legacy files of the rebuilt pages stay in the repo, no longer published, until the clean-up of part 3.
- Budgets: an app page 32 KB HTML, 28 KB CSS, 40 KB JS; a case page 120 / 72 / 48 KB. Accepted by Vlad on 8 Dec 2026. Written into `docs/architecture.md`.

## New words, approved by Vlad on 8 Dec 2026
Cowork proofread the Ukrainian; six image descriptions changed (below). The case pages' approved new Ukrainian is `added()` in the data, new Ukrainian still to proofread is `draft()`.
- Ukrainian titles: «Pace Tape · Влад Філон», «Політика приватності · Pace Tape · Влад Філон», «Підтримка · Pace Tape · Влад Філон», «Політика конфіденційності · Mocktail Finder · Влад Філон», «Підтримка · Mocktail Finder · Влад Філон». The English titles are the legacy ones.
- Ukrainian descriptions of the four app pages (their English ones are the legacy ones), in `src/data/apps/`. Pace Tape's Ukrainian description is its work row's Ukrainian lead line and description (decision 4).
- Image descriptions and hidden names the legacy page had in English only; the Ukrainian is new, and "App Store screenshots" is new in both languages:

- Pace Tape app icon → Іконка застосунку Pace Tape
- App Store screenshots → Скриншоти з App Store
- Pace Tape pool screen: the times for 25 and 50 m under the swim pace → Екран басейну Pace Tape: час для 25 і 50 м під темпом плавання
- Pace Tape triathlon screen: enter your goal time, get your pace → Екран тріатлону Pace Tape: введи цільовий час, отримай темп
- Pace Tape treadmill screen: belt speed and incline compared to the road → Екран бігової доріжки Pace Tape: швидкість полотна й нахил порівняно з дорогою
- Before / after → До / після
- Chosen version → Обрана версія
- Run pace → Темп бігу
- Before → До
- Seven final run screens in Figma: ticker, onboarding 1/2 and 2/2, keypad, ticker again, idle nudge, rest state → Сім фінальних екранів бігу у Figma: стрічка, онбординг 1/2 і 2/2, клавіатура, знову стрічка, підказка в простої, стан спокою
- Figma board: build 2 fixes — three chevron options and three onboarding finger options, B and C marked chosen → Дошка у Figma з виправленнями збірки 2: три варіанти шевронів і три варіанти пальця в онбордингу, B і C позначено як обрані
- Run screen with the pink demo finger beside the pace, on a dashed track → Екран бігу з рожевим демо-пальцем поруч із темпом, на пунктирній доріжці
- Run screen with the ticker band passing above the cards → Екран бігу зі стрічкою, що проходить над картками
- iPhone SE run screen with a permanent ticker slot → Екран бігу на iPhone SE з постійним місцем для стрічки
- Pace, drag left or right → Темп, тягни вліво чи вправо
- per km → на км
- Build 1: the swim result overlaps its unit → Збірка 1: результат плавання перекриває одиницю виміру
- After: the result fits, chevrons on the input numbers → Після: результат уміщається, на числах для вводу є шеврони
- Build 1: the ticker pushes the cards down → Збірка 1: стрічка зсуває картки вниз
- After: the band arrives together with the screen → Після: стрічка з’являється разом з екраном
- Build 1: the onboarding demo circle covers the digits → Збірка 1: демо-коло онбордингу закриває цифри
- After: the demo finger sits beside the digits on a dashed track → Після: демо-палець поруч із цифрами на пунктирній доріжці
- Build 1: a scrim over the card being edited → Збірка 1: затемнення над карткою, яку редагуєш
- After: keypad with the replace state and a typing hint → Після: клавіатура зі станом заміни й підказкою введення
- Store screenshot: run — pick one, we do the rest → Скриншот для App Store, біг: обери одне, решту зробимо ми
- Store screenshot: swim — drag it, second by second → Скриншот для App Store, плавання: тягни, посекундно
- Store screenshot: bike — the ticker talks back → Скриншот для App Store, вело: стрічка відповідає
- Store screenshot: Σ triathlon with T1 and T2 → Скриншот для App Store: Σ тріатлон з T1 і T2
- Store screenshot: keypad and race distances → Скриншот для App Store: клавіатура й дистанції стартів
- Store screenshot: dark theme → Скриншот для App Store: темна тема
- Value card with the drag hint tag → Картка значення з підказкою про перетягування
- Ticker band with a running joke → Рухома стрічка з жартом
- Launch intro with the tape → Інтро під час запуску зі стрічкою
- Onboarding step 1 of 2: this is your result → Онбординг, крок 1 з 2: це твій результат
- Onboarding step 2 of 2: drag it or tap it, demo finger beside the pace → Онбординг, крок 2 з 2: тягни або торкнись, демо-палець поруч із темпом
- Decimal keypad for bike speed → Десяткова клавіатура для швидкості на велосипеді
- Distance chips on an input card and on the result card → Чипи дистанцій на картці вводу й на картці результату
- Dark theme → Темна тема
- Figma value card component states: with chevrons, replace state, dimmed, result in three sport colours → Стани компонента картки значення у Figma: із шевронами, стан заміни, приглушена, результат у трьох кольорах видів спорту

## Tests
- New: `app-pages` (static: the four addresses, the words word for word, the header), `case-texts` (static: every legacy text of Pace Tape is on the page in its language, every legacy alt text on the English page), `case-pace-tape` (browser, 11).
- Test library: the sideways check measured against the window's `innerWidth`, which Chrome's touch emulation widens to a page that is too wide (900 px in a 390 px window), so on phones it could not see a page that was too wide. It now measures against the layout width, and text may run past the window only inside a box that scrolls or clips sideways and fits in the window (a table, the timeline, the moving ticker band). All 38 rebuilt pages pass it at every size. Test (`test-library`): it failed with the old check.
- The tests that used Pace Tape as the legacy case page (`legacy-bridge`, `soft-navigation`, `consent-choice`, `new-deployment`) use Mocktail Finder now; `legacy-bridge` also walks from the rebuilt Pace Tape page to a legacy page and on to a rebuilt app page.
- Run here: the build, the fast tests (895) and the browser files this step touches. The full suite runs on GitHub.

## The stall
No stall in 8 jobs after the recording; the debugger setting of cc78689 is gone (entry below); 41a6512 is green on GitHub.

# Step 4, before part 1: the stall time box (2026-12-08)

Repo: Vladyslav-XD/portfolio · branch rebuild. Vlad's rule: after two more monthly checks, fix the cause if the recording names it; if not, drop the debugger setting of cc78689 and keep tab closing and the new recording.

- The four runs of 0977e35 (8 jobs) had no stall, so the recording names no cause. They were red only because of the new `test-library` test: on Linux a stopped process reads "stopped in do_signal_stop", and the test expected "stopped". The test now accepts where the kernel holds it.
- The debugger is no longer switched on in every tab. A page without an answer now says only whether a page process is busy (a script, layout or drawing that does not end: the page's fault, never run again) or not (a stall: in `pages` the test runs once more). It can no longer say where a running script is. Tab closing and the recording of Chrome's processes and log stay.
- Tests (`test-library`): busy scripts keep a page process busy and are not a stall; a stopped page process is a stall, on Linux too. `no-answer` (unit) reads the new texts.

# After the release: why the stalls on GitHub got more frequent (2026-12-07)

Repo: Vladyslav-XD/portfolio · branch rebuild. Vlad said yes to looking into it. Nothing on the site changes.

## What is known
- Since 4 Dec the home page has stalled 7 times on GitHub's runner: always on a phone size, in both languages, with and without reduced motion (not only with it, as written below), always 6 to 10 minutes into the job and right after a test of the same page at a phone size that passed. No other page and no laptop size ever stalled. Every phone test of the home page takes about 8.6 s with or without motion, and the second run of a stalled test passed every time.
- Before the test changes of cc78689 (tabs close, the debugger on from the start) 3 of about 24 test jobs had a stall; after them 3 of 6. The runner image (ubuntu-26.04, 20261129.15.1), and so its Chrome, was the same in all of them. So the change is a likely cause of the higher rate, but 6 jobs are too few to be sure.
- Linux cannot run on this Mac, so a stall cannot be caught here; it has to be caught on GitHub.

## What changes
- The error of a page that stalls now says what each of Chrome's processes did in about 3 seconds: running or waiting (on Linux also where the kernel holds a waiting one), and how much processor time it used. It also quotes what Chrome wrote to its own log in the last 2 minutes; that log (Chrome's stderr) was thrown away before and is now kept in `chrome.log` in its profile.
- A page that runs no script but whose process is busy (layout or drawing that does not end) is now the page's fault: the test fails and is not run again. Only a stall in which no page process is busy runs the test once more. Before, both counted as a stall, so a layout without end could have been hidden.
- Tests: `no-answer` (unit, made-up processes): a busy page process is never a stall, a waiting one is, and only recent log lines are quoted; `test-library`: Chrome's processes come with their state and processor time, and a stopped page process is a stall whose error shows it stopped, with 0.00 s.

# Release of step 3, with two fixes (2026-12-07)

Repo: Vladyslav-XD/portfolio · branch rebuild, then main. Vlad looked at the preview on his iPhone and said yes to one push of rebuild and to the release: main moves to the same commit by a fast-forward.

## Fixes
- Pharmacy slide 5 in Ukrainian is the board's text again: «Сталість на практиці.» and «Довіра і професіоналізм.», the bold word and no colon. The Ukrainian lines are built differently on purpose (E20: the meaning begins the sentence); the colon of part 2's answers was a mistake. «Особиста причетність:» keeps its colon, as on the board. Test (`copy`): slide 5 reads as on its board in both languages; it failed with the colon put back.
- Link preview picture: messengers kept Vlad's old card, because the new picture had the old address and they keep pictures by address. The build now publishes it as `/assets/meta/og-image.<hash of its content>.png`, as it does the CSS and JS, and `og:image` and `twitter:image` on every page, the legacy ones too, name that address; width and height stay 1200 × 630. The old address keeps serving the new picture for posts that already link to it. Test: the `og:image` address of every page answers 200 with a 1200 × 630 picture, and so does the old one.
- CI: the job with the site tests may take 30 minutes (it was 20; the last run took 17). Test (`workflows`): it failed with 20.

## Before the release: two red tests on GitHub (Vlad: find the cause first)
- Recommendations, the page's fault. Opening a block on a laptop made the list about 1232 px high for a moment instead of 520: the panel of a block that had just started to grow was allowed to shrink (`flex: 0 1 auto`), so its text wrapped into a narrow column. Everything under the list jumped, the page could scroll by itself, and the test's click on Pause hit empty space (4 misses in 40 runs on a CPU six times slower). Now the panel does not shrink (`flex: none`) and the script gives it the exact width of an open block, so an open block looks as before (sizes within 0.03 px). 0 misses in 40 runs. Test (`home-sections`): opening a block moves nothing under it while it grows, at 1280 and 1440 px; it failed before the fix.
- The home page that stopped answering, the test machine's fault. On GitHub's runner (4 and 7 Dec) the page answered nothing for 30 s in `pages` (phones, reduced motion). On a Mac it never happened: not in 150 runs on a CPU six times slower with four pages at once; the page's longest task there was 57 ms and its height did not change after loading, so a visitor's page does not freeze. The tests are now more robust: a test's tab closes when the test ends (they all stayed open, about 250 in `pages`, each with its process); when a page gives no answer, the debugger says where a running script is (the page's fault, the test fails) or that the page's process ran nothing (a stall of the machine: in `pages` the test runs once more in a new tab, with one line in the log). Tests (`test-library`): an endless loop is named with its place, a page process stopped from outside is a stall, only a stall is run again, a tab closes.

# Rebuild step 3, part 2: Vlad's answers (2026-12-07)

Repo: Vladyslav-XD/portfolio · branch rebuild. Vlad answered the open questions of part 2 and part 1, and said yes to one push of rebuild. No merge into main and no release.

## Answers that change nothing on the page
- Boards against E17 and E18: the boards are right. They were copied on 30 Nov, after E17 and E18 (27 Nov) and after E25 (29 Nov), which put those points back, and each story's "What I did" matches its work row on the live home page (rows 09 and 10 have the same research lines). IT Smart School keeps "Personas", "Problem definition" and the board's research headline; Bookworm Community keeps its research point.
- The research texts of Tverdokhlib and Pharmacy stay. Vlad confirmed them on 5 Dec, when he sent the step 3 block: their facts are his own words (E12) and his standard brand research (his rule in E23).
- The story budgets, 48 KB HTML, 40 KB CSS and 56 KB JS, are accepted.

## Motion (WCAG 2.2.2): no pause button; what moves by itself stops within 5 s
- The audit's dot runs down the path once, in 5 s, and stays at the last stop (it looped every 7 s). With reduced motion it rests at the first stop, as before.
- The ravens still fly to their perches on every slide change: the visitor turned the slide. After a raven lands it bobs twice (4.8 s and 4.9 s; it bobbed without end) and may hop to another free perch only if it lands there within the same 5 s; after a hop it sits still. A tap still turns a raven to ash. Reduced motion is as it was.
- The Mocktail bubbles already rested within 5 s.
- Tests: `story-slides` checks on every slide of every story, with motion, that nothing outside the ravens moves for longer than 5 s from its start; `story-ravens` that 5 s after landing nothing of the ravens moves and no raven hops later; the new `story-motion` that the dot runs once and stays at the last stop. Each check failed when the old loop was put back.

## Texts made consistent (they now differ from the Ukrainian boards on purpose)
- Mocktail Finder: «Усередині застосунку», as in Pace Tape (slides 4–10; 0.01 % from the boards, the first letter). The word inside the Pharmacy close-up's description stays «всередині»: it follows a vowel («листками всередині»), so Ukrainian euphony keeps «в».
- Pharmacy: the logo's English description is "My Eco Pharmacy logo". Slide 5 in Ukrainian has the colon after the bold words, as in English: «Сталість: на практиці.» and «Довіра: надійність і професіоналізм.». A colon alone would have made «Довіра: і професіоналізм.», which is not good Ukrainian; «надійність» comes from the case page's own line about «Аптека» («символ довіри, надійності та професіоналізму»). 0.94 % from the board.
- Pace Tape slide 3 in Ukrainian: «Що він робить», without «01 · », as in English (0.18 % from the board).

## Pace Tape's Ukrainian screenshots: none has a twin
The story shows the six screenshots of the newer App Store set: "Enter your goal time", "Quick entry", "Treadmill incline", "25 or 50", "5 A.M. alarm", "No ads". The Ukrainian files in the repo (`assets/images/pace-tape/app-store/uk/`, `store-uk-1` … `-6`) are the twins of the older set ("Pick one", "Drag it", "It talks back", "One sport", "5K to 42.195", "5 A.M. start"): other screens. So all six stay English in the Ukrainian story, as Vlad said for a screen without a Ukrainian twin. Compared by eye on one sheet and by pixel differences between the sets.

# Rebuild step 3, part 2: the other ten phone stories (2026-12-07)

Repo: Vladyslav-XD/portfolio · branch rebuild. Vlad's task "Rebuild step 3: the 11 phone stories", part 2 ("Start part 2"): the other ten stories as one batch, in both languages; push, check the preview, report. No merge into main and no release.

## What a visitor gets
- Ten more stories, each at `/stories/<id>.html` and `/uk/stories/<id>.html`, from the boards of `_handoff/canvas/BOARDS.md`: Mocktail Finder (14 slides), CHARON (9), Drug Dozy (6), E-commerce UX Audit (8), Tverdokhlib Running Team (9), Language Course Landing (8), Race Planner (11), Bookworm Community (10), IT Smart School (9), Pharmacy Brand System (12). With Pace Tape: 109 slides in each language.
- On a phone, "Read the story" in each of the eleven rows leads to its story. "Next story" on each last slide leads to the next story; Pharmacy's leads back to Pace Tape.
- Motion of their own: the CHARON ravens follow the reader from slide to slide, perch only where they cover nothing, and turn to ash on a tap; the audit's dot runs along the cover's path; the Tverdokhlib emblem is a button that moves through four backgrounds; the Mocktail bubbles rise once and rest. With reduced motion all of it stands still.

## Against the boards
- Every slide compared with its board at 390 × 844, pixel by pixel, focus drawn, English and Ukrainian. All slides but the last of each story: 0.00 % in the slide area, the progress and the bar. Two exceptions under 0.1 %: Tverdokhlib slide 3 (0.02 %) and Pharmacy slide 5 (0.01 %), where the style sheet draws a cropped picture and Chrome smooths its curved edges a little differently from an `<img>`.
- The last slide of each story differs by 20–25 % from its list down, as in Pace Tape: the Privacy control under the actions (decision 8).

## Decided here, by the docs and the boards (Vlad may change any of them)
- Theme: a slide drawn on the site's paper on its board follows the theme; a slide on the product's own paper (covers, screens, most "What I did" slides) keeps it in both themes, with light text colours fixed. CHARON's "What I did" is on cream in both, as its board.
- Kinds of their own where a board differs from the shared kinds (one-line "What I did" rows, screens with a heading and a caption bar, the research slides); a shared "What I did" with one-line rows would serve seven stories (later).
- Pictures are the boards' own files (JPEG, WebP, PNG, SVG), not compressed again. A slide's `<img>` loads one slide ahead. Tverdokhlib and Pharmacy draw some pictures with the style sheet (crops, close-ups), each named with `role="img"` where it means something; those load when their slide shows.
- The CHARON raven's drawing is a `<template>` on the cover, so the page's script stays small; the ravens cover no text or picture and are hidden from screen readers. The emblem's spoken name follows the background, as the board names it ("Emblem on teal. Tap to change the background.") and the language switch keeps the background.
- The Mocktail bubbles rise once (the boards repeat it without end; WCAG 2.2.2). The audit's dot loops in 7 s, as design fix E9 asks.
- "Next story" of IT Smart School reads "· 11 Pharmacy Brand System", as the boards; the numbers are the boards' row numbers.
- Budgets: story JS 48 → 56 KB (CHARON is 47.1 KB with the ravens; 48 KB left it 0.2 KB of room). 404 HTML 4 → 5 KB: every page lists the addresses soft navigation may swap in, two more for each story (the 404 page is now 4.1 KB). Measured weights are in `docs/architecture.md`.
- Tests on GitHub: the slide-by-slide check moved to `tests/stories/` and runs in four groups of stories side by side (`STORIES` in `ci.yml`), so no job comes near its time limit; `npm test` is `npm run test:site` and `npm run test:stories`. The monthly run keeps one job per Node version, now with 60 minutes.

## Tests
- New: `tests/browser/story-ravens.test.mjs` (6) and `story-emblem.test.mjs` (6); in `story-slides`, for every story and language: with reduced motion nothing moves on any slide (22). Each was made to fail once on purpose (a raven on a text, a name that does not follow, the audit's dot without its reduced-motion rule) to see that it can.
- Changed: `story-slides` reads every picture a slide names and every element named as a picture (`role="img"`), each checked against the slide's own texts in the page's language; `pages` checks a story's page at 360 × 560, 390 × 664 and 1440 px (its slides are checked one by one in `story-slides`) and waits only for the slide's own fade, since motion inside a slide may go on; per-story lists of allowed Latin texts and long dashes (`tests/static/allowed/<id>.json`); `workflows` checks that every story is in exactly one group of `ci.yml`.
- Run here: the build, the fast tests (687), `story-slides` and `pages` for all ten stories, `story-ravens`, `story-emblem`, and the shared story and home files. The full suite runs on GitHub.

## Open questions
1. Boards and design fixes disagree; built as the boards (the docs' rule: ask). IT Smart School "What I did" still has "Personas: a teacher and a student" and "Problem definition: …", which E18 removes. Its research headline is "Teachers and students need very different things." on the board, "Two users, two very different jobs." in E18. Bookworm "What I did" still starts with the research bullet, which E17 removes.
2. The research texts of Tverdokhlib and Pharmacy (E12, E22, E23) come from the boards, but were written during the redesign; the case pages have no research section. Are they true to the real research?
3. Looping motion: the audit's dot and the ravens' small movements go on as long as their slide is open; only the system's Reduce Motion stops them. WCAG 2.2.2 asks for a way to pause motion that lasts more than 5 s. Stop them after one run, like the bubbles, or add a pause control (needs a design)?
4. Small wording: "Всередині" on the Mocktail boards, «Усередині» in Pace Tape; Pharmacy slide 5 has a colon after the bold words in English, none in Ukrainian; the English description of the Pharmacy logo is "Моя Еко Аптека logo"; the Language Course cover's hidden name stays English on the Ukrainian page. All as the boards. Make them even?
5. Small layouts: the audit's title breaks at its hyphen at 360 px; Tverdokhlib slides 4–5 make their pictures smaller in one step at 700 px of height, not smoothly. Fine?
6. CHARON slide 3 in the dark theme: the ravens keep their dark shadow. Fine?
7. The Tverdokhlib case page (legacy) does not show the new emblem of E14/E24; only the story does. Later, with the case pages?
8. Pictures: Tverdokhlib 1.8 MB, Pharmacy 1.3 MB, Race Planner 1.0 MB, the boards' files (one is 586 KB). They load one slide ahead, but on a slow phone a big one may come late. Compress them later (this Mac cannot write WebP)?
9. Still open from part 1: the Ukrainian "01 ·" on Pace Tape slide 3; English App Store screenshots in the Ukrainian Pace Tape story; the story budgets, now 48 / 40 / 56 KB.

# Rebuild step 3, part 1: the story engine and the Pace Tape story (2026-12-07)

Repo: Vladyslav-XD/portfolio · branch rebuild. Vlad's task "Rebuild step 3: the 11 phone stories", part 1: the engine and one story, Pace Tape, in both languages; push, check the preview, then wait for his word before the other ten.

## What a visitor gets
- `/stories/pace-tape.html` and `/uk/stories/pace-tape.html`: 13 slides each, from the boards `pace-tape-01` … `-13` and `-ua`. On a phone, "Read the story" in the open Pace Tape row leads there; laptop rows still open the case page. The case pages did not change.
- The frame: the shared header ("← All work" to Selected Work, Music, Menu), a progress segment per slide, Previous · "N / 13" · Next. Taps (right two thirds on, left third back), swipes, the arrow keys; nothing advances by itself. The slide is in the address (`#N`, replaced). Back from the story returns to Selected Work with the row open; Forward to the slide. Home ⇄ story swap in place, the music plays on.
- The last slide: "Read the full case" (the case page at its case study), Let's Talk (`/#cta`), "Next story · 02 Mocktail Finder" (its case page until part 2 builds its story) and Privacy under them.
- Without JavaScript: all slides one under another with the links of the last slide. On laptops: a centred column of 430 px.
- Events (after "Allow" for Clarity and Google): `story_open`, `story_slide`, `story_end`, `story_full_case`, `story_next`. The banner opens on the first slide change.

## Against the boards
- Each slide compared with its board at 390 × 844, pixel by pixel, with focus drawn (a channel more than 48 of 255 apart counts): slides 1–12, English and Ukrainian, are identical in the slide area, the progress and the bar. Slide 13 differs (22 % of the area in English, 19 % in Ukrainian, from the list down) because the Privacy control was added under the actions (decision 8), so the list rows sit closer.
- The header is the site's shared header (66 px + a 5 px rule) instead of the board's own (64 px + 4 px), so on a real 390 × 844 the slide area is 3 px lower than on the board (697 px, not 700).

## Decided here, by the docs (Vlad may change any of them)
- The slide shown is a stop of Tab (its content may scroll) and takes the focus from the arrow keys, with a focus ring drawn inside it; Previous and Next are `aria-disabled` at the ends (dimmed as on the boards; WCAG asks no contrast of an inactive control, and the test library now knows that).
- Touch is read only from fingers and pens; a mouse click on a slide does nothing. The arrow keys are ignored while the menu or a dialog is open, while typing and with a modifier.
- "Next story" is named by its visible text ("Next story Mocktail Finder"; the number is hidden from screen readers), not by the board's `aria-label` "Next story: Mocktail Finder": the spoken name must contain the visible text (WCAG 2.5.3).
- Slides on the boards' light paper keep their light colours in the dark theme; the cover and "What it does" follow the theme as the boards' dark rules show; the last slide is black in both. Privacy there in the footer's look, in the last slide's muted colour (#9a9282 on #14110b, 6.1:1).
- The phone menu opens over the story. The header stays full width on laptops; only the story is a column.
- The screenshots are the boards' JPEGs (600 × 1304, 540 KB for six): this Mac cannot write WebP. The current and the next slide's pictures load at once, the rest lazily.
- The Pace Tape font, Sofia Sans Extra Condensed (SIL OFL), moved from `assets/fonts/` into `public/assets/fonts/` with its licence: the same address, so the legacy case page keeps it.
- Budgets for a story page: 48 KB HTML, 40 KB CSS, 48 KB JS (Pace Tape: 27.0 / 30.3 / 38.8 KB). Written into `docs/architecture.md`.

## Found and fixed by the new tests
- A sideways swipe that started on a slide did nothing: a slide scrolls, so the browser used its own touch rules, not the area's. The slides now say `touch-action: pan-y` themselves.
- A story opened at `#4` lost the slide on the language switch: the slide was noted for the hand-over only after a change. It is noted from the start now.

## Tests
- New: `tests/browser/story.test.mjs` (12), `story-slides.test.mjs` (14: every slide at 360 × 560, 390 × 664, 402 × 660, both themes and languages, and the keyboard order of each slide), `story-events.test.mjs` (3).
- Changed: the static tests know the story pages (links to the App Store, no footer, the phone link of a row, budgets, Latin-only texts of the boards); `checkData()` reads `src/data/stories/` too; the contrast check skips inactive controls.
- Run here: the build, the fast tests and the browser files this step touches. The full suite runs on GitHub.
- The first GitHub run (003116d) was red in two older browser files this step touches too, not run here: `analytics-loading` expected no event on arrival (a story sends `story_open`, to Clarity before the page's tags) and `home-sections` expected the first phone row to lead to `/pace-tape.html` (now its story). Their expectations follow the stories in the next commit; no site file changed.

## Open questions
1. Slide 3's label: the English board says "What it does", the Ukrainian one «01 · Що він робить». Built as the boards show. Drop the "01 ·" in Ukrainian?
2. The Ukrainian story shows the English App Store screenshots, as the boards do. The repo has Ukrainian ones (`store-uk-*`). Switch?
3. The story budgets (48 / 40 / 48 KB): accept?

# After the release of step 2: a race in the `legacy-bridge` test (2026-12-05)

Repo: Vladyslav-XD/portfolio · branch rebuild. Step 2 was released at 278e039 (main moved by fast-forward; the live site passed the release list). On main, "Build and test (Node latest)" of the Monthly check failed once and passed when run again. Vlad: fix it.

- What the run showed: `tests/browser/legacy-bridge.test.mjs`, `TypeError: Cannot read properties of null (reading 'click')`. The test waited for the root of a legacy case page and clicked a link at once; the page's runtime draws its links a moment after the root. Seen here once in two runs on a browser slowed down 12 times.
- Fix, in the test only: `follow()` waits until the link is there, then clicks it. All six clicks on legacy links of that file use it. No site file changed.
- Checked here: the file 8 times on a browser slowed down 12 times and once at full speed, 4 of 4 each time; the fast tests. `main` does not have this commit; it gets it with the next release.

# /uk/ answers itself: no "trailingSlash" rule (2026-12-05)

Repo: Vladyslav-XD/portfolio · branch rebuild. Found by the release check on the Vercel preview of e069b2a, before the merge; the release stopped there. Vlad's answer (5 Dec, through Cowork): fix first, then release in the same run.

## What was wrong
- `vercel.json` had `"trailingSlash": false`, so Vercel answered `/uk/` with 308 and sent it to `/uk`. The page's canonical link, its hreflang links and `sitemap.xml` say `/uk/`, and so do the site's own links. Visitors saw the right page after one redirect; a search engine got a canonical address that redirects. `/pace-tape/widgetbook/`, linked from the Pace Tape case page, was redirected the same way.
- No test saw it: the local server copied Vercel's headers and 404, not this rule, and answered a folder at both addresses.

## Changes
- `vercel.json`: the `"trailingSlash"` rule is gone. Vercel now redirects no address; a folder page answers at both `/uk/` and `/uk`, and the canonical link says which is the page's address. Decided here (Vlad: "you choose how"): `true` would also redirect every address without a file extension, a wrong address before its 404 and the Widgetbook's `assets/NOTICES` among them; no rule changes nothing else.
- `build/lib/server.mjs`: `slashRedirect()` follows the rule of `vercel.json` (`false`, `true` or none) and the server answers 308 as Vercel does, so the browser tests and `build/serve.mjs` see what a visitor sees.
- `docs/architecture.md` ('No "trailingSlash" rule') and `docs/maintenance.md` (the `addresses` test, the row in "When a run is red", what to look at on a preview after a change to `vercel.json`).

## Tests
- `tests/static/addresses.test.mjs`, new, 2 tests: every address the site names (the sitemap with its alternates, canonical and hreflang links, every link to the site in every page of `dist/`, legacy ones too) answers 200 at that very address. With the old rule it failed with two lines: `/uk/ (in sitemap.xml) answers 308 and sends to /uk` and the same for `/pace-tape/widgetbook/`.
- `tests/unit/hosting.test.mjs`, 2 new tests: `slashRedirect()` for the three forms of the rule; `serve()` answers 308 with the query kept, and a folder at both addresses when there is no rule.
- Run here: the build, the fast tests and the browser files that open a folder address. The rest runs on GitHub.

# After "Don't allow": Clarity stops in the same task as the click; the check reads its uploads (2026-12-05)

Repo: Vladyslav-XD/portfolio · branch rebuild. The live check was red again after the push of 4980bda: two Clarity uploads after "Don't allow" on the home page. Vlad's answers (5 Dec, through Cowork) set the new rule.

## What was wrong in the entry below
- "A race in the test, not in the site" was half of it. With the moment noted by the page itself, the run on GitHub still showed two uploads after the click. Both halves, measured here by reading the uploads through Chrome (30 answers on a browser slowed down 6 times):
  - Clarity's own timing: it compresses a regular upload before sending it, so one put together 1 to 2 ms before the click leaves 1 to 4 ms after it (3 of 30). It holds nothing later than the click.
  - The site: the click reached `choose()` through `import('./answer.js')`, so Clarity was stopped a few milliseconds after the click, not at it. In 2 of 14 answers on the home page its last upload held one change of the page from that gap (a frame of the home page's own animation, 1 ms after the click). Nothing a visitor did was in it, but it was recorded after the answer.

## Changes
- `src/scripts/consent/consent.js`: a click on a choice button calls `choose()` itself, in the same task; `src/scripts/consent/answer.js` gets `announce()` (the answer on the buttons and the `vf:consent` event), which is what waits for the module now. `answer()` is `choose()` and `announce()`, as the banner uses it. No visible change, no text changed; the Privacy text stays.
- The rule of the live check (Vlad, 5 Dec): after "Don't allow" at most two Clarity uploads within the first second, the regular one collected before the answer and the last one, then nothing. The test reads both and fails when either holds an event recorded after the click, except the click itself and Clarity's closing records in the last one.
- `tests/lib/clarity.mjs` (new): reads an upload from Chrome's report of the request (gzipped or plain), and the rule as a function that names what breaks it. A failure message quotes each late event.
- Decided here, under Vlad's rule of 5 Dec (adjust the check alone while nothing goes out before "Allow" and nothing recorded after "Don't allow" is sent): the closing records are Metric, Dimension, Baseline, Variable and Summary. Dimension was added after the first run: on a recording about one second old, the stop writes the name of Clarity's own upload server (`[792,1,4,["f.clarity.ms"]]`), 1 to 2 ms after the click.
- `docs/maintenance.md` (the live check, the row in "When a run is red", `consent-choice`) and `docs/architecture.md` ("Consent") say the same.

## Tests
- `tests/browser/consent-choice.test.mjs`, new: "Don't allow" in Privacy is applied in the same task as the click (Clarity's stop, the kept answer and Google's switch are there before the click returns). 12 of 12 pass.
- `tests/unit/clarity-uploads.test.mjs`, new, 5 tests: both forms of an upload are read; what cannot be read is named; the rule passes with no upload, the last one alone, or a regular one and the last one; it names a late event, a third upload, an upload later than 1 s, an unread upload and a missing click.
- `tests/live/services.test.mjs` against the real scripts (clarity-js 0.8.77): 2 of 2, four times on a browser slowed down 6 times and once at full speed. After the change, 8 measured answers on the home page: one upload after the click each time, with closing records only.
- Run here, by the working rules of 5 Dec: the build, the fast tests and the touched files. The other browser tests run on GitHub.

# CI after the push of step 2: the Clarity check and a page that gave no answer (2026-12-05)

Repo: Vladyslav-XD/portfolio · branch rebuild. The first CI run with the rebuilt home page (commit db9d830) was red in three jobs: a browser test of the home page got no answer from Chrome in two of three "Build and test" jobs, and the live check saw two Clarity requests after "Don't allow". Asked by Vlad: find out why.

## The Clarity check: a race in the test, not in the site
- What the run showed: after the second "Don't allow" on the home page, two requests to `i.clarity.ms/collect`, 1 ms apart.
- Measured inside the page, 19 times, with the real Clarity script: after the page handles the click there is always exactly one request, the last upload of `clarity('stop')` (a beacon, 0 to 4 ms after the click). Clarity's regular upload (an XMLHttpRequest) leaves about a second after a scroll. The test's visitor scrolls, waits a second and clicks, and the test counted "after the answer" from a moment a few milliseconds before the click reached the page. A regular upload that left in those milliseconds was counted as sent after the answer.
- Fix, in the test only: the page itself notes the moment it handles the click (`NOTE_MOMENT`, `watchMoments` in `tests/lib/settle.mjs`). Chrome reports that note in the same stream as the page's requests, in the order they happened, so the count starts exactly there. `src/scripts/analytics.js` is unchanged.

## The page that gave no answer: cause not found yet
- What the run showed: `Chrome did not answer Runtime.evaluate within 30 seconds`, in one test of the group "/ at a phone size, reduced motion" in each of two jobs (360 × 844 dark; 390 × 664 light). The third job passed the same tests.
- Not reproduced here: the six tests of that group 8 times on a browser slowed down 6 times (48 of 48 pass), and the whole `pages` file twice, slowed down 4 times, with two other test files running beside it (240 of 240 pass).
- So the cause is not known. What changed is that the next red run will name it: the error now says what was asked and whether the page's process crashed, its scripts were busy, or a promise was still waiting (`tests/lib/chrome.mjs`). `settle()` no longer waits without end: a page that grows faster than it is scrolled, or fonts that never finish loading, fail the test with the heights or the font names.
- Not changed on purpose, until the cause has a name: pages a test has finished with stay open in Chrome until the file ends (up to 120 in `pages`); Chrome is started without the switches that keep hidden pages from being slowed down.

## Tests
- `tests/browser/test-library.test.mjs` (new, 4 tests): the error of a command without an answer, for a promise that never settles and for busy scripts; `settle()` on a page that never stops growing; a noted moment stands exactly between the requests made before and after it (XMLHttpRequest, beacon and fetch).
- `tests/live/services.test.mjs`, run here twice against the real scripts: 2 of 2 pass both times.
- `npm test` is green on Node 26.14.0: 292 fast tests and 308 browser tests (304 before, 4 new). Mail after the run: no new window.

# Paintings: "Not Art" becomes "Almost Art" (2026-12-04)

Repo: Vladyslav-XD/portfolio · branch rebuild. Vlad's decision of 4 Dec, asked through Cowork.

## Changes
- `src/data/art.mjs`, the label above the heading: "ALMOST ART" / «МАЙЖЕ АРТ» (was "NOT ART" / «НЕ АРТ»).
- The title of the page: "Almost Art · Paintings · Vlad Filon" / «Майже арт · Картини · Влад Філон». `og:title` and `twitter:title` follow it.
- Nothing else on the page changes: the heading, the lead, the descriptions and the paintings stay. No style changed.
- Older entries of this file keep the old name: they tell what was true then.

## Looked at
- The label at 360 and 1440 px, English and Ukrainian, light and dark: one line in all eight cases, 90 px wide in English and 80 px in Ukrainian, in the red of the theme.

## Tests
- `tests/browser/paintings.test.mjs`: 8 new tests, the label's text and that it is on one line and inside the window, at 360 and 1440 px, both languages, both themes.
- `tests/browser/soft-navigation.test.mjs` names the new title in both languages.
- `npm test` is green on Node 26.14.0: 292 fast tests and 304 browser tests.

# Rebuild step 2, follow-up: one phone menu, focus in comparisons (2026-12-04)

Repo: Vladyslav-XD/portfolio · branch rebuild. Asked by Cowork for Vlad, after Cowork's own check of step 2 (commit 2a6a560 on an exact copy: the build and all tests pass; the closed page is identical to the legacy page; one difference in the open states, the focus line in Let's Talk).

## Vlad's answers to the open questions of step 2
1. **Phone menu.** One menu on every rebuilt page, with FAQ: Work, About, FAQ, Paintings. Done here.
2. **Keyboard arrangement of the hero.** Stays as it is: an arrangement that puts two blocks on one cell is not kept for the next visit.
3. **Budgets.** Accepted as they are.

## Changes
- **Phone menu.** `src/data/site.mjs` is one navigation list again, without the per-page rule (`phone`); `src/components/site-header.mjs` shows it whole. The Paintings menu gets the FAQ row, which leads to the FAQ of the home page, as in the laptop header. Paintings HTML: 17.9 KB (19.6 KB in Ukrainian) of 22 KB.
- **Let's Talk, kept on purpose.** The field in focus has a blue line under it (`.talk__input:focus-visible`). The legacy field had `outline:none` and showed its focus with the caret alone. Vlad keeps the blue line; it is now in "Kept on purpose" of the step 2 entry below.
- **Why the comparison of step 2 missed it.** Cowork's guess was right. The two compared pages were opened in one headless Chrome and their dialogs were opened from script. Such a page has no keyboard focus (`document.hasFocus()` is false): the field is the active element, but `:focus` does not match and no focus style is drawn. Checked: line `rgb(20, 17, 11)` without focus, `rgb(30, 63, 207)` with it.
- **Every test page has the keyboard focus now**, as a visitor's window has: `tests/lib/chrome.mjs` switches on `Emulation.setFocusEmulationEnabled` for each page it opens. The comparison tools open their pages through the same file, so in steps 3 and 4 both compared pages draw their focus styles. The rule is in `docs/maintenance.md`.

## Looked at
- The open Paintings menu at 360 × 560 and 390 × 664, English and Ukrainian, light and dark (8 screenshots): seven rows, nothing cut. Rows are 52 to 55 px high; the menu ends at 398 px (402 px in Ukrainian) of 560.

## Tests
- `tests/static/home.test.mjs`: the phone menu of the home page and of Paintings has the same four links.
- `tests/browser/phone-menu.test.mjs`: 8 new tests, the Paintings menu at both sizes, both languages, both themes: the four links, seven rows, the whole menu inside the window, no text cut, no sideways scroll, every row at least 44 px.
- `tests/browser/home-talk.test.mjs`: 2 new tests, the blue line under the field in focus in the light and the dark theme, with the dialog opened from script (so they also fail if a test page loses its focus).
- `tests/browser/paintings.test.mjs`: the two counts of the menu's items follow the new row (7 with scripts, 6 links without).
- `npm test` is green on Node 26.14.0: 292 fast tests and 296 browser tests (286 before, 10 new). Mail's windows and drafts were counted after the run: none.

# Tests never open the computer's mail app (2026-12-04)

Repo: Vladyslav-XD/portfolio · branch rebuild. Found by Vlad: after the test runs of rebuild step 2, Mail on his Mac had 73 new letters open ("New project enquiry: …"), each also saved as a draft. The Let's Talk tests press Send, the page goes to a `mailto:` address, and headless Chrome handed each one to the mail app.

## Changes
- `tests/lib/chrome.mjs`: every page a test opens gets a script before its own that cancels a navigation to anything but a web address and notes it in `window.__handedOver`. The page behaves the same; the address never leaves Chrome.
- `docs/maintenance.md`: the rule, under the browser tests.
- The 73 windows were closed without saving, with Vlad's yes; no letter was sent.

## Tests
- `tests/browser/home-talk.test.mjs`: after Send, `window.__handedOver` holds the letter's address.
- Mail's windows were counted before and after the whole `npm test` (292 fast and 286 browser tests, green): no new window, no new draft.

# Rebuild step 2: the home page (2026-12-04)

Repo: Vladyslav-XD/portfolio · branch rebuild. Asked by Cowork for Vlad. The home page is now built from the new code, at `/` (English) and `/uk/` (Ukrainian), with the look, the texts and the behaviour of the legacy `index.html`. It loads no React and no Claude Design runtime.

## Changes
- **The page.** `src/pages/home.mjs` with the components in `src/components/home/`, the copy in `src/data` (`home`, `hero`, `principles`, `work`, `work-first`, `work-more`, `about`, `album`, `faq`, `recommendations`, `talk`, `contact`, `enquiry`), the style sheets in `src/styles/home/` and one feature per behaviour in `src/scripts/features/` (`hero-arrange`, `hero-hint`, `hero-portrait`, `hero-sheet`, `hero-tilt`, `work-list`, `about`, `habits`, `pronounce`, `cat`, `distance`, `album`, `faq`, `recommendations`, `talk`). The header, the phone menu, the footer's Privacy control and the Privacy panel are the shared ones. The phone menu of the home page keeps its FAQ link, as on the legacy home page (`phone: ['home']` in `src/data/site.mjs`); the Paintings menu is unchanged.
- **HTML first.** Every text is in the HTML in both languages: the 14 work rows, More about me, the FAQ answers, all recommendations, the form. Without JavaScript the page can be read from top to bottom; what only works with scripts is hidden (`.u-js-only`). Headings are in order under one `h1`.
- **Structured data.** Both home pages carry one JSON-LD block (`ProfilePage` with its `Person`, `WebSite`, `FAQPage`), built from `src/data`. It is the one inline block allowed in a page; the quality checks and the docs say so.
- **Link previews.** Titles and descriptions as approved on 4 Dec, with the shorter texts for Open Graph and the X card. `meta author`, the X card tags and the size of the preview image are now on every page that may be indexed.
- **Soft navigation.** Home and Paintings swap in place in both languages, the music plays on. A link with a `#section` arrives at that section. **The language switch keeps the reader's place** on every rebuilt page: the same block at the same height, what was open stays open, focus stays on the switch (`src/scripts/navigation/keep-place.js`, `data-keep`). Without JavaScript it is a normal page load.
- **Events.** The click and pointer events of all rebuilt pages are in `src/scripts/page-events.js`, with the names and data the legacy page sent. `privacy_open` is now sent for the shared Privacy control on every page. `work_hover` is sent on laptops only, as before.
- **Content-Security-Policy.** The home page comes under the policy. `https://ipwho.is` and `https://get.geojs.io` are added to `connect-src` only (the distance line in More about me); the reason is in the docs under "Other hosts in the policy". No other new host.
- **Legacy pages.** `index.html` left `build/legacy.json` and the exclusion list in `vercel.json`. The case pages still link to `index.html`: a rebuilt page reached by a folder's file name shows the folder's address (`/index.html` becomes `/`, `src/scripts/app.js`). Fix in `assets/js/vf-nav.js` (the legacy pages' own soft navigation): it changes the address only when it can swap the page in, so a link to a section of the rebuilt home page (`index.html#about`, `#works`, `#cta`) is a normal page load that arrives at the section. Before, the address changed and the page did not.
- **404.** "Restore balance" leads to the home page of the copy's language: `/` or `/uk/`.
- **Deleted.** The legacy `index.html`, `assets/js/image-slot.js`, `tests/legacy/check-home.mjs` (every check has a successor, see Tests), and six PNG twins of home images that are served as WebP (`cat-smile`, `cat-vlad`, `end-chicago`, `end-london`, `end-orta-solo`, `end-orta`). The home images and videos moved to `public/assets/`.
- **Budgets** (`tests/static/budgets.test.mjs`, table in `docs/architecture.md`). Home: 160 KB HTML, 88 KB CSS, 100 KB JS. The JS budgets of Paintings and the 404 page went up, 32 → 40 KB and 22 → 30 KB: the events of all pages are one shared module now, and the language switch learned to keep the place. Measured: home 121.5 KB HTML (142.7 KB in Ukrainian), 76.5 KB CSS, 87.4 KB JS in 38 files; Paintings 17.8 KB (19.5 KB), 25.9 KB, 36.5 KB; 404 3.5 KB (2.9 KB), 13.6 KB, 26.6 KB. The legacy home page was one 575 KB file, plus React (139 KB) and the runtime (57 KB).
- `robots.txt` blocks no search engine and no AI crawler (new check). No `llms.txt` and no Markdown copies of pages.

## Decisions made without asking
- One set of elements serves the laptop and the phone layout of the hero, of Selected Work and of the habits (the legacy page had two copies of each).
- The album crops, the cat (two stacked photos) and the hero's sizes are CSS; values a script computes are set through `element.style` and listed in `docs/architecture.md`.
- Let's Talk and the Privacy panel are native `<dialog>` elements. A two-part FAQ answer is two paragraphs.
- Without JavaScript all recommendations are open, one under another.
- The distance from Dublin is asked once per tab. The IPA line of the pronunciation pill is hidden from screen readers; the pill has a spoken name.
- A hero arrangement made with the keyboard that puts two blocks on one cell is dropped on the next visit, exactly as on the legacy page.
- The quotations of "Principles I work by" stay in the language they were said in, in both languages of the page, as before.
- "Copy the message" falls back to a selection where the browser does not let the page write to the clipboard.
- The phone menu of the home page keeps FAQ and the Paintings menu stays without it, as each was on the legacy pages (the task said "as on Paintings"; the page was taken as the source).
- `/index.html` shows `/` in the address bar (the case pages link to `index.html`).
- Tests: every test page starts with empty storage; `untilEqual` without a message shows the two values.

## Open questions
1. Phone menu: FAQ is in the menu of the home page only. Should both menus be the same, and if so, with FAQ or without?
2. A hero arrangement made with the keyboard that overlaps another block is not kept for the next visit (the legacy page did the same). Keep this, or keep every arrangement?
3. The JS budgets of Paintings and the 404 page went up by 8 KB each. Accept, or split the shared events module per page?

## Comparison with the legacy page
- Screen by screen with real scrolling, at 360×560, 390×664, 390×844, 402×660, 1280×800 and 1440×900, English and Ukrainian, light and dark. Both pages were opened in the same Chrome and every screen was compared pixel by pixel (a pixel counts as different when a colour channel is more than 48 of 255 apart). Closed page: 24 of 24 runs with no different pixel, and the same page height. Open states (phone menu, an open work row on phones, a row under the pointer on laptops, More about me, an FAQ answer, the Principles sheet, a service sheet, Privacy, Let's Talk step 1, its errors, step 2, its errors, the last step): 264 runs. 240 have no different pixel; 16 have under 0.03 % (edges of letters in a work row under the pointer and in the form); the 8 laptop runs with an open FAQ answer differ in one paragraph of the recommendation below it (under 1.1 % of that screen). Sizes and positions there are equal on both pages to 1/64 px; the paragraph starts on a half pixel and its letters are smoothed differently.
- Fixed on the way: the open recommendation's panel was 1 px wider on laptops; the phone menu had lost its FAQ link; a tap on a work row on a phone sent `work_hover`; in the phone menu the Language control had a hairline at the edge of the screen, which moved "EN / УКР" 1 px to the left. That hairline was in the shared header since step 1, so the Paintings menu loses it too (the canvas board `site-menu` has none there). On a tall phone (390×844) the hero's tiles became shorter while the menu was open, because the menu counted as part of the header; now only the header's bar is measured.
- Kept on purpose: the first focus stop is the "Skip to content" link, as on Paintings; the Privacy panel is the shared one (with the LOCATION row); on short phone screens "PRINCIPLES I WORK BY" touches the top of the hair. Added on 4 Dec after Cowork's check: in Let's Talk the field in focus has a blue line under it (`.talk__input:focus-visible`); the legacy field had `outline:none` and showed its focus with the caret alone. Vlad keeps the blue line. This comparison did not show it, see the entry above.
- Known: a legacy case page keeps its language only in memory, so "index.html" from a case page read in Ukrainian opens the English home page (the same has been true for Paintings since step 1). It goes away when the case pages are rebuilt.

## Tests
- `npm test` is green on Node 26.14.0: 292 fast tests (quality, unit, static, legacy) and 286 browser tests. The new and changed browser tests (`home-*`, `hero-portrait`, `legacy-bridge`, `soft-navigation`, `not-found`, `phone-menu`: 88 tests) also passed once with `SLOW_CPU=4`.
- `tests/legacy/check-home.mjs` is replaced by `tests/static/home.test.mjs`, `tests/static/structured-data.test.mjs`, `tests/static/site-files.test.mjs`, `tests/unit/home.test.mjs` and the browser tests `home-navigation`, `home-sections`, `home-talk`, `home-hero`, `home-events`; `hero-portrait` runs against the rebuilt page.
- `tests/browser/legacy-bridge.test.mjs` now covers the case pages: home ⇄ case page with Back; the three section links; case page ⇄ Paintings; two case pages still swap in place.
- `tests/live/services.test.mjs` (needs the internet, runs monthly): the home page is checked across a soft navigation to Paintings and Back. Run here once against the real Clarity and Google scripts: both tests pass (Microsoft's own cookies after "Allow": none; requests to c.clarity.ms or c.bing.com: none).

# Rebuild step 1: the monthly check watches Google after "Don't allow" (2026-12-03)

Repo: Vladyslav-XD/portfolio · branch rebuild. Decided by Vlad after the release of ed644be. Before, the check counted only Clarity's requests after "Don't allow"; Google's were not counted, because its script may still send one batch of what was recorded before the answer.

## Changes
- `tests/live/services.test.mjs`: from the click on "Don't allow", Google may send one batch (one `/g/collect`) within 10 s, then nothing, also across the soft navigation and Back on Paintings. The page is now watched 15 s after the answer (was 10 s), so the time after the batch is watched on the home page too. The message lists each Google request with its time after the answer.
- `docs/maintenance.md`: the rule and a red-run row. `docs/architecture.md`: one sentence next to the batch it allows.
- After the release: on the live home page Google's tag also asked `www.googletagmanager.com/a` (once 0.5 s after "Don't allow"), which the check on its test host never sees. Vlad kept the rule strict; both docs say so.

## Tests
- The real check passes here: Google's batch comes about 4 s after the answer. Planted on purpose on Paintings, each fails with its requests and times: a batch after 12 s, a second batch after 1 s, another Google request (`www.googletagmanager.com/a`) after 0.5 s, and a batch after 23 s, after the soft navigation and Back.

# CI: only a 404 from the monthly state check stays green (2026-12-03)

Repo: Vladyslav-XD/portfolio · branch rebuild. Decided by Vlad for when `monthly.yml` is on `main` (it is since the release of ed644be). Before, any error reading the monthly workflow's state counted as "not on the default branch yet" and the run stayed green, so a real problem (a missing permission, GitHub down) could hide there.

## Changes
- `.github/workflows/ci.yml`, job "Monthly check is switched on": a 404 still leaves a notice and stays green ("GitHub does not know monthly.yml on the default branch (HTTP 404), nothing to check."). Any other error makes the run red with `::error::Could not read the state of monthly.yml: <gh's message>`. On and off work as before.
- `docs/maintenance.md`: the rule, the test cases and a red-run row.

## Tests
- `tests/unit/workflows.test.mjs`: the stand-in `gh` can fail with any message. A 404 stays green with the notice; a 500, a 403 and no connection each make the run red with the message, and nothing is switched. Against the old script, both of these fail.

# Privacy text: "can’t" with the typographic apostrophe (2026-12-03)

Repo: Vladyslav-XD/portfolio · branch rebuild. Decided by Vlad after the release of ed644be: the sentence about Microsoft's cookies had a straight apostrophe ("can't"), the rest of the site uses ’.

## Changes
- `src/data/privacy.mjs` and the legacy home page's panel (`index.html`, `data-en` and the paragraph's own text): "This site can’t delete them". No other Privacy text had a straight apostrophe.

## Tests
- `tests/static/privacy.test.mjs`: the sentence test expects "can’t", and a new test finds no straight apostrophe in any Privacy text (it finds the one in the old text).

# Rebuild step 1: Microsoft's own cookies and the MUID sync pixel are accepted after "Allow"; a refused tag is tried again (2026-12-03)

Repo: Vladyslav-XD/portfolio · branch rebuild. Decided by Vlad, passed on by Cowork. On d0ab07e the monthly job "Clarity and Google on the built site" showed two causes: on GitHub's runner in the USA Clarity asked `c.clarity.ms/c.gif` after "Allow" (its tag loads this MUID sync pixel when Clarity's consent says ad storage "granted", although the site queues "denied"), and on the home page Microsoft's tag server answered 400, so Clarity never started. Vlad chose to allow Microsoft's own cookies and the pixel after "Allow", with no change to the site or the Privacy text, and no pixel block.

## Changes
- `tests/live/services.test.mjs`:
  - After "Allow", requests to `c.clarity.ms` and `c.bing.com` and the cookies `CLID`, `MUID`, `ANONCHK`, `MR` and `SM` on `clarity.ms` or `bing.com` (Microsoft's cookie page lists them) are accepted. Before "Allow" any of them fails the test, as before. Any other cookie of another domain, MUID on the site's host, and now also any host other than the site's own, Clarity's, Google's and the two IP location services the Privacy text names for the legacy home page (`ipwho.is`, `get.geojs.io`), fail it. The first run of this host check here found those two; they are the site's own documented behaviour, so they are accepted by name.
  - After "Don't allow", Clarity may get nothing but its one last upload, counted from the click on "Don't allow" (before, from the opening of Privacy, so a request just before the answer counted too). Microsoft's cookies may stay; the site cannot delete them.
  - Two lines at the end replace the CLID line: `Microsoft's own cookies after "Allow": …` and `Requests to c.clarity.ms or c.bing.com after "Allow": …`.
  - When Microsoft's tag server answers 400, the page is opened again from the start with no cookies, at most 3 tries in all, with one log line each time (`Clarity's tag answered 400 on /art.html (try 1 of 3): opening the page again.`); after the third, the test fails and says it is their server. A failed check of the site's own behaviour is never tried again.
  - A failure message also lists their answers with an error status.
- `docs/architecture.md`: the decision, and what was measured (Ireland: none of these; USA: `CLID` and the pixel request; not measured: whether the real pixel sets MUID). `docs/maintenance.md`: the rules, the log lines and the new red-run rows. `tests/static/privacy.test.mjs`: a comment that said nothing sets MUID.

## Tests
- Planted on purpose in a copy of the check, on Paintings: the five cookies and both pixels after "Allow" pass and are listed in the two lines; MUID before "Allow", the pixel before "Allow", another cookie (`XYZ` on `.clarity.ms`) and the pixel after "Don't allow" fail with their messages; a tag refused once is tried again and passes with one line; a tag refused every time fails after three lines with the message about their server.

# Home page: the new fundraising page (2026-12-03)

Repo: Vladyslav-XD/portfolio · branch rebuild. Asked by Cowork for Vlad.

## Changes
- `index.html`, "My fundraising page →" / «Моя сторінка збору»: the link goes to `https://eventmaster.ie/fundraising/pages/VF09077710` instead of `…/VF02760421`. The button text and the paragraph above it are unchanged. The old address was used nowhere else on the site (only in the local design reference `_handoff/`, which is not part of it).

## Tests
- `tests/legacy/check-home.mjs`: "My fundraising page →" links to the new address, and the old one is linked nowhere. Against the build before the change, both fail; the check of the two 44 px buttons passes as before.

# Rebuild step 1: a red monthly check says what happened on the page (2026-12-03)

Repo: Vladyslav-XD/portfolio · branch rebuild. Asked by Cowork for Vlad. On 4a87a0b the CLID failure was gone, but "Clarity and Google on the built site" was still red on GitHub, in two steps that had never run there before: on Paintings, 2 Clarity requests followed the second "Don't allow" (at most 1 may); on the legacy home page, 30 s after "Allow" the test had not seen both a Clarity recording and a Google page view, and the message did not say which was missing. Neither happens here: with a copy of the test that logs every request, at normal speed and with Chrome's CPU slowed down 4 times, Clarity sent exactly one request 3–5 ms after each "Don't allow", and the home page recorded 0.25 s after "Allow". On GitHub the Paintings test took 52 s, here 42 s. So this step changes no rule; it makes the next red run readable.

## Changes
- `tests/live/services.test.mjs`: when a check about their requests fails, its message lists what happened on the page: each request to Clarity or Google (host and path, no query) and each answer and navigation, in ms since the page was opened, then the console's warnings and errors. The check after "Allow" also says which of the two was missing. The `CLID` line now also covers a test that stopped after "Allow".
- `docs/maintenance.md`: the messages, and what to read first in the two red-run rows.

## Tests
- Made to fail on purpose in a copy (at most 0 requests after "Don't allow"; on the home page a wait that cannot end): both messages list the requests and answers as above, and the `CLID` line is written although both tests failed. The unchanged check passes here.

# Rebuild step 1: the monthly check accepts Clarity's CLID after "Allow"; the Privacy text says so (2026-12-03)

Repo: Vladyslav-XD/portfolio · branch rebuild. Asked by Cowork for Vlad. The monthly job "Clarity and Google on the built site" was red on da38c89: on GitHub's runner in the USA, Clarity's tag request (`www.clarity.ms/tag/…`) set `CLID` on `www.clarity.ms` after "Allow", a cookie of Microsoft's own domain that the site cannot delete. In Ireland it was never set. The test also kept the cookies of one test for the next.

## Changes
- `tests/live/services.test.mjs`: every test starts with no cookies. `CLID` on `www.clarity.ms` is accepted only after "Allow"; before "Allow" it fails the test. Any other cookie of another domain, MUID included, still fails it. At the end the log has one line, for example `CLID on www.clarity.ms after "Allow": Paintings no, home no.`
- `src/data/privacy.mjs` and the legacy home page's panel (`index.html`, `#vf-privacy`), in both languages, Vlad's text: after "Clarity masks any text you type." comes "If you choose “Allow”, Microsoft may also set its own cookies outside this site. This site can't delete them, but you can delete them in your browser settings." (UK: «Якщо ти обереш «Дозволити», Microsoft може поставити ще й власні кукі поза цим сайтом. Сайт не може їх видалити, але ти можеш видалити в налаштуваннях свого браузера.»). "No ads on this site, no ad networks, no data selling." is unchanged.
- `docs/architecture.md`: "Clarity sets no cookie on Microsoft's own domains" is gone. In its place: what was measured (Ireland: none; GitHub in the USA: `CLID` after "Allow"), what was not (what Clarity's real data endpoints set outside the EU), and what Microsoft's cookie page says. `docs/maintenance.md`: the clean start, the `CLID` rule, the log line, and what to do when another cookie appears.

## Tests
- `tests/static/privacy.test.mjs`: the analytics row has the new sentences, in both languages, between the sentence about masking and the one about 6 months; the existing test keeps the legacy panel the same.
- The live check, run here with a cookie planted on purpose (`Network.setCookie`): `CLID` before "Allow" fails ("no cookie of theirs before "Allow""); `CLID` after "Allow" passes and logs "Paintings yes"; MUID on `.clarity.ms` after "Allow" fails. Unchanged, it passes and logs "Paintings no, home no".

# Rebuild step 1: a Chrome that does not start no longer hangs a run (2026-12-03)

Repo: Vladyslav-XD/portfolio · branch rebuild. Asked by Cowork for Vlad. Two runs on GitHub (CI on 99b2935, and the monthly job "Clarity and Google on the built site") waited until their time limit, 15 and 10 minutes. In both, the first test of a file failed after 15.06 and 15.09 s, the 15-second limit of Chrome's start, and then nothing more was written until the job was cancelled. Node writes a failure's message only in its summary at the end, so "Chrome did not start within 15 seconds." never reached the log. Why the run then hung, found by making the start fail on purpose: the Chrome that did not start was never stopped, and the test server started before it was never closed; either one keeps the test file running.

## Changes
- `tests/lib/chrome.mjs`: a start gets 20 seconds (a healthy one takes about a second). One that does not finish is stopped, its profile deleted, and Chrome is started once more with a fresh profile. Only the start is tried again, never a test. Each failed start writes one line to the log: `Chrome did not start within 20 seconds (try 1 of 2).` After the second, the start fails at once: `Chrome did not start in 2 tries of 20 seconds each. …`. Chrome never keeps the tests' process alive on its own (`unref`); it is killed when that process ends, as before.
- `tests/lib/browser.mjs`: when Chrome does not start, the test server is closed before the error goes on. `startBrowser()` takes `start` (options for the Chrome start, for the unit test).
- Every browser and live test file: `after` closes the browser only if it started (`browser?.close()`), so the summary shows the Chrome message, not a second error.
- `.github/workflows/monthly.yml`: a push that changes `tests/lib/**` also runs the monthly workflow (Vlad agreed).
- `docs/maintenance.md`: the start rule, the new unit test, the new push path, and what the two new messages mean.

## Tests
- New `tests/unit/chrome-start.test.mjs`, with a small Node script standing in for Chrome: a start that never finishes is tried twice, each with its own profile, both processes and profiles are gone, two lines are logged and the error says so, in about a second; when Chrome does not start, the test server is closed too; when the second start works, the first process is gone and one line is logged. Made to fail on purpose: with one try, with no stop after a failed start, and with the server left open (that one also hangs the test file, as on GitHub).
- Tried with the real browser tests and a stand-in Chrome that never starts (`CHROME_BIN`): `legacy-bridge` ended after 43 s with exit code 1, the two lines and the message; before the server fix it hung.
- `workflows` (unit): the monthly push paths are `tests/live/**`, `tests/lib/**` and the workflow itself.

# Rebuild step 1: no tile text in the phone hero is cut (2026-12-03)

Repo: Vladyslav-XD/portfolio · branch rebuild. Asked by Cowork for Vlad: when the phone was tilted, a row of the phone hero could get lower than its texts need. Measured before the change: a tile's text needs 91.3 px and the rows went down to about 73 px, so the bottom of "Product Design" (tilted away) and of "Design Engineering" and "Marketing Design" (tilted towards you) was cut by up to 4.8 px on screens up to 402 × 660, in both languages. Found on the way, also cut sideways: "Маркетинговий" by up to 21 px when tilted right, at all seven sizes, and "Engineering" by 4.9 px at 360 × 560 when tilted left. At rest nothing was cut at any size.

## Changes
- `index.html`, the tilt code of `#vf-hero-m`: rows 2 and 4 never get lower than the texts of their tiles need (padding, number row, gap, title), and neither column gets narrower than the texts of its tiles need. Then the photo limit applies as before, and it wins. The limits come from the row and column fractions being set in that frame. What each text needs is measured again with the other sizes, and also when the language changes and when a font arrives. The hero height, the type and the photo are unchanged. If a screen were too low for the texts even at rest, the rows would keep their rest split; none of the seven sizes is.
- `docs/architecture.md`: the text rule, in "The phone hero of the home page". `docs/maintenance.md`: the test and what its new message means.

## Tests
- `tests/browser/hero-portrait.test.mjs`: at each of the seven sizes the nine tilt positions now run in both languages, and on every frame no text of a service tile may stick out of its tile; the reduced-motion and resize tests check the texts too (the resize test now also goes to 360 × 560, tilted right and towards you, in Ukrainian). Against the page before this change, 7 of the 10 fail; 430 × 740 (nothing was cut there), reduced motion (nothing is cut at rest) and the laptop check pass.

# Rebuild step 1: the phone portrait tile is never wider than the photo (2026-12-03)

Repo: Vladyslav-XD/portfolio · branch rebuild. Asked by Cowork for Vlad: in the phone hero of the legacy home page the portrait tile could get wider than the photo fills, and the yellow tile colour showed on both sides of the shoulders. Measured before the change: at 402 × 660 the tile was 192 × 210 at rest with 14.5 px empty, and up to 85 px empty with tilt; at 402 × 874 nothing was empty.

## Changes
- `index.html`, the tilt code of `#vf-hero-m`: column 2 gets at most the share that keeps tile width ≤ tile height × 1000 / 1182. The tile height comes from the row fractions being set in that frame, not from a measurement of the tile. A `ResizeObserver` on the grid and its intro row measures again after a resize, a rotation, the other language or a late font, and the limit applies at rest and with reduced motion too. The hero height, the photo and its `object-fit: contain` are unchanged; the laptop portrait is untouched.
- Found on the way: the hero grid has no CSS transition (the `.45s` transition of `grid-template-rows` belongs to `#vf-about-panel`). The motion is the tilt code's own easing, and the limit is computed for every frame it sets.
- `tests/lib/browser.mjs`: `open()` takes `height`.
- `docs/architecture.md`: the rule, in the new section "The phone hero of the home page". `docs/maintenance.md` and `README.md`: the new test and size.

## Tests
- New `tests/browser/hero-portrait.test.mjs`: at 360 × 560, 375 × 553, 390 × 664, 393 × 659, 402 × 660, 430 × 740 and 402 × 874, in all nine tilt positions and on every frame of the way there, the drawn photo is as wide as its tile (±1 px) and the whole head is inside it; the hero height does not change; the grid still moves. Also: reduced motion at every size in both languages, a resize and a rotation while tilted, and the laptop portrait as it was. English and light, Ukrainian and dark take turns by size. On the old code 8 of the 10 fail; 402 × 874 (no gap there) and the laptop check pass.
- `pages`: every rebuilt page also at 390 × 664 (16 more checks).

## Observation (no change)
- Tilted far away from you on a short screen (402 × 660, for example), the first service tile is short and the bottom of "Product Design" is cut off. The rows cause this, not this change: the row sizes are the same as before.

# Rebuild step 1: the monthly workflow also runs when its checks change (2026-12-03)

Repo: Vladyslav-XD/portfolio · branch rebuild. Asked by Cowork: a schedule and a manual run (`workflow_dispatch`) work only once a workflow is on the default branch, so nobody could see yet whether the new "services" job passes on GitHub's Linux runner.

## Changes
- `.github/workflows/monthly.yml` also runs on a push that changes `tests/live/**` or the workflow itself, on any branch. All its jobs run then, except "Keep this workflow switched on" (`if: github.event_name != 'push'`): on a branch GitHub may not know the workflow yet, and `ci.yml` already checks the switch on every push.
- `docs/maintenance.md`: the new row in "What runs by itself".

## Tests
- `workflows` (unit): the push trigger with exactly those two paths, and the switching-on job left out on a push.

# Rebuild step 1: the monthly run checks Clarity and Google with their real scripts (2026-12-03)

Repo: Vladyslav-XD/portfolio · branch rebuild. Vlad's rule: maintenance is automated, with no reminders. `docs/maintenance.md` had two checks for a person ("Cookies on the deployed site", "Clarity really stops"); they are now part of the monthly run, and the document no longer lists them.

## Changes
- New `tests/live/services.test.mjs`, run by a new job of `.github/workflows/monthly.yml` ("Clarity and Google on the built site"), not by `npm test` (it needs the internet). It builds the site, serves it under a public-looking name, and lets Chrome fetch the real scripts of Clarity and Google from their servers; every data request they make is answered by the test with an empty 204, so nothing reaches Microsoft or Google. On Paintings (with a soft navigation and Back) and on the legacy home page: "Allow" in the banner, "Don't allow" in Privacy, "Allow" again, "Don't allow" again, with a visitor moving the mouse and scrolling.
- It fails when anything goes to Clarity or Google before "Allow"; more than one Clarity request follows "Don't allow"; a cookie of theirs or Clarity's tab id stays after "Don't allow" (any cookie of the site's host counts, since the site sets none); a cookie of another host or MUID appears, or the page asks `c.clarity.ms` or `c.bing.com`; the console shows a warning or an error. It also fails when their scripts do not record and count the page view after "Allow", so a run where they never started cannot pass.
- `tests/lib/browser.mjs`: `open()` takes `network`, how the page reaches other hosts (default as before: every https address refused).
- `docs/maintenance.md`: the monthly table, a section on the check, the "Live" test group, what to do for each of its messages. The two manual checks are gone.

## Observation (no change)
- Cowork saw that after "Allow" again `_ga_JBVL0WE7ST` came back but `_ga` did not. With the real script: Google keeps the visitor's id in memory and writes only its session cookie on its next hit; `_ga` comes back on the next page load with a new id, so Google counts a new user from there. That suits a withdrawal, which deleted the old id. A second `gtag('config', …, { send_page_view: false })` on "Allow" again did not change it, so there was no simple fix. Written down in `docs/architecture.md`, "Consent".

## Tests
- Locally: both live checks pass (42 s and 31 s). Made to fail on purpose in the built code: `clarity('consent', false)` instead of `stop` (13 Clarity requests after "Don't allow"), and no deletion of their cookies ("nothing of theirs kept" fails).
- `workflows` (unit): the monthly workflow runs `tests/live`, and `npm test` does not.

# Rebuild step 1: Privacy text without the MUID sentence (2026-12-03)

Repo: Vladyslav-XD/portfolio · branch rebuild. Asked by Cowork for Vlad.

## Why
With the site's settings Clarity sets no MUID: the cookie checks of the preview found no third-party cookie in any state, and in Cowork's check in Vlad's Chrome the page never asked `c.bing.com` or `c.clarity.ms`, the hosts that set it.

## Changes
- The analytics row of the Privacy panel loses one sentence in both languages, on the rebuilt pages (`src/data/privacy.mjs`) and on the legacy home page's own panel (`index.html`): "If you allow Clarity, Microsoft may set its own cookie (MUID), which Microsoft says it also uses for advertising." / «Якщо ти дозволиш Clarity, Microsoft може поставити власне кукі (MUID), яке, за словами Microsoft, використовується й для реклами.» The sentence before it stays: "No ads on this site, no ad networks, no data selling." / «Жодної реклами на сайті, рекламних мереж і продажу даних.» "Last updated December 2026" is still true.
- `docs/architecture.md`, "Consent": no longer says the Privacy text names MUID; says what was checked instead.

## Tests
- `privacy` (static): the analytics row keeps the "no ads" sentence in both languages and mentions no MUID; it fails on the old text. The test that the legacy home page says the same as `src/data/privacy.mjs` covers `index.html`.

# Rebuild step 1: a page open across a new deployment keeps working (2026-12-03)

Repo: Vladyslav-XD/portfolio · branch rebuild, on top of e4d24b7. Cowork found it during the check of e4d24b7: the push went live while a tab was open, and the tab threw "Failed to fetch dynamically imported module …/privacy-dialog.<hash>.js".

## What was wrong
A deployment replaces every file, so the hashed names of the build before are gone. On a page that stayed open:
- The language switch imported the next page's entry module, which has a new name: a second copy of the code started (two Vercel, Clarity and Google scripts, two sets of listeners), and the old copy threw the error above.
- Privacy: `import('./privacy-dialog.js')` got a 404, and nothing opened.
- The first scroll with no answer: `import('./banner.js')` got a 404, and the banner never opened on that page.
- The same on the 20 legacy pages for the lazy parts of `legacy.<hash>.js` (their runtime never imports the kit twice, so there was no second copy there).

## Changes
- Every rebuilt page carries `<meta name="vf-build">`, a fingerprint of the names of all its modules. Soft navigation swaps in only a page of the build that runs; any other page is a normal load (`src/scripts/navigation/page-loader.js`).
- New `src/scripts/lazy.js`: when a lazy part (banner, Privacy panel, answer, their style sheet) fails to load, the page is loaded again from the server, once, and then opens the banner or the Privacy panel, whichever the visitor asked for. A second failure within a minute, offline, or with storage blocked: no reload, a message in the console. sessionStorage `vf-reload` exists only after such a reload. The dialogs' style sheet now counts as a failure too (before, a dialog could show unstyled).
- Confirmed on the preview: every page and `assets/js/vf-analytics.js` answer `public, max-age=0, must-revalidate` (Vercel's default; `vercel.json` sets nothing for them), only `/assets/site/` is `immutable`. A unit test now keeps it so.
- Decision without asking: the JS budgets rise by 2 KB (Paintings 30 → 32 KB, 404 20 → 22 KB). The fix adds 1.6 KB to the code every page loads (`lazy.js` 0.9 KB, the rest in `consent.js`, `kit.js` and `page-loader.js`), and the pages had 1 KB of room left (29.0 and 19.1 KB); they now weigh 30.5 and 20.7 KB.

## Tests
- New `new-deployment` browser test: the test server switches to a second build under an open page (`tests/lib/deployment.mjs` makes it from `dist/` with every hashed name changed; `serve()` has `deploy(root)` for it). Language switch: a normal load, one copy of the code, one script each for Vercel, Clarity and Google, no errors. Privacy and the first scroll: one reload, then the panel or the banner is open, and the only errors are the 404s of the old files. A legacy page: the same for Privacy. When the fresh page cannot load the part either: no second reload, and the console says so. All five fail without the fix.
- `hosting`: no page and not `assets/js/vf-analytics.js` gets a `Cache-Control` of its own; `serve().deploy()`.

# Rebuild step 1: "Don't allow" stops Clarity on the open page (2026-12-03)

Repo: Vladyslav-XD/portfolio · branch rebuild, on top of 1f365cb. Vlad asked for the fix after the cookie check of the preview.

## What the cookie check of 1f365cb found
- On the Vercel preview, home page (legacy) and Paintings, a fresh Chrome profile for each state: before an answer and after "Don't allow" no cookie of Clarity or Google and no request to their hosts; after "Allow" the first-party `_clck`, `_clsk`, `_ga`, `_ga_JBVL0WE7ST`; after "Don't allow" in Privacy and after a reload, none of them again. MUID never appeared, and nothing asked `c.bing.com` or `c.clarity.ms`. No Content-Security-Policy messages and no console errors (Paintings has the policy; the legacy home page has none, as planned). The only other cookie is `_vercel_jwt`, Vercel's cookie of the share link, which the public site does not have.
- But after "Don't allow" in Privacy, Clarity kept sending its recording to `*.clarity.ms/collect` every few seconds (13 requests in 20 s), without cookies, and started again after a soft navigation. Reason, in Clarity's script: `consent(false)` erases its cookies, stops, and starts again 250 ms later in its "no-consent mode".

## Changes
- Withdrawal now calls `clarity('stop')` instead of `clarity('consent', false)`, and the site deletes Clarity's tab id `_cltk` in sessionStorage too. "Allow" again calls `clarity('start', {})`, then `consentv2` granted (the empty object keeps the settings of Clarity's tag; without it Clarity warns about a second tag in the console). Reasons and limits: `docs/architecture.md`, "Consent".
- If "Don't allow" comes before Clarity's or Google's script has arrived, the stop waits in Clarity's queue; Clarity starts, sets its cookies and stops when its script runs. The site now deletes what they keep again whenever one of their scripts finishes loading after "Don't allow".
- Checked against the real Clarity and Google scripts on `dist/` served locally, every data request answered locally (nothing reached Microsoft or Google): after "Don't allow" one last Clarity request with what was recorded before the answer, then none for 20 s, also after a soft navigation and Back; no cookies, no tab id; "Allow" again records again, with no console warning. The same on the legacy home page, where one Google Analytics event from before the answer (`privacy_open`, from the click that opens Privacy) leaves in Google's next batch, 3.5 s later.
- `docs/maintenance.md`, "What still needs a person": how to check that Clarity really stops, since the tests stub it.

## Tests
- `consent-choice`: the withdrawal expects `stop`, the tab id gone and `start` with Clarity's own settings on "Allow" again. New: "Don't allow" before their scripts have arrived (the test holds the scripts until after the answer); it fails without the fix.

# Rebuild step 1: browser tests wait for what they check (2026-12-02)

Repo: Vladyslav-XD/portfolio · branch rebuild, on top of 3b1db36. Cowork's check of 3b1db36: the site works as designed, 198 fast tests pass, 165 of 167 browser tests on a slower Linux machine, every screen equal to `redesign` except the new Privacy control in the footer.

## Decisions
- Open question 1 of the consent step (phone footers): Vlad keeps the footer as it is; it is the approved design.

## Changes
- Two browser tests waited a fixed time and failed on a slower machine: a legacy page after "Allow" (`analytics-loading` looked after 1.2 s; on Cowork's machine the page asked Clarity and Google between 1.2 and 2 s after it opened) and the legacy case page's Privacy control (`consent-choice`). Both now wait for the real condition: after "Allow" until both tags are asked for (at most 8 s), then 500 ms more to see that nothing else is; before an answer until the kit's Privacy control is in the footer, then the same quiet 500 ms. The second test also scrolled before the kit had started on a fresh page, so the banner never opened on a 4× slower CPU; it now waits for the kit first.
- Every other fixed wait in the browser tests that a result depended on is replaced the same way (`analytics-loading`, `analytics-events`, `consent-banner`, `consent-choice`, `paintings`, `soft-navigation`, `phone-menu`, `focus-rings`, `not-found`). The waits live in the new `tests/lib/wait.mjs`; a check that nothing happens waits for a sign first, then `QUIET_MS`. Only polling loops still sleep.
- `SLOW_CPU=4` runs every page of the browser tests on a CPU four times slower (`Emulation.setCPUThrottlingRate`). How to run it: `docs/maintenance.md`.

## Tests
- 365 tests, green on Node 26.14.0 (`npm test`): 198 fast (quality, unit, static, legacy) and 167 browser. The browser tests also pass three times in a row with `SLOW_CPU=4`.

# Rebuild step 1: consent for analytics (2026-12-02)

Repo: Vladyslav-XD/portfolio · branch rebuild, on top of 085193e. Vlad decided everything on 2 Dec on the canvas (Decisions page, board "Consent · decided 2 Dec"); the banner and Privacy texts are his, used verbatim. Cowork's check of 085193e on the Vercel preview (CSP header, no console messages, Vercel view 200, Clarity tag and collect 204, one Vercel view and one Clarity collect per soft navigation) is kept: the same code paths run after "Allow".

## Changes
### What consent controls (A)
- Vercel Web Analytics runs for everyone, as before (no cookies). Microsoft Clarity and Google Analytics 4 (`G-JBVL0WE7ST`) run only after "Allow". Before an answer and after "Don't allow" the page asks their hosts for nothing and sets none of their cookies.
- One place decides: `mayStart(service)` in `src/scripts/analytics.js`. The answer is kept in localStorage `vf-consent` as `{"choice":"granted"|"denied","at":"<ISO time>"}` for 183 days (`src/scripts/consent/choice.js`); then the banner asks again. Blocked storage is no answer: Clarity and Google never load.
- Clarity after "Allow": `clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' })` before its tag.
- Google Analytics after "Allow": gtag.js with `allow_google_signals: false` and `allow_ad_personalization_signals: false`. It gets the same custom events as Clarity, with the same names and the data Vercel gets. Page views: Google's enhanced measurement "Page changes based on browser history events" (Google's recommendation for pages that change without a reload); the site sends no `page_view` of its own, so a soft navigation is one view. Soft navigation now sets the new title before `pushState`, so the view carries the new title.
- Withdrawal ("Don't allow" after "Allow", in Privacy): `clarity('consent', false)`, `window['ga-disable-G-JBVL0WE7ST'] = true`, and `_clck`, `_clsk`, `_ga`, `_ga_*` deleted for this host and every parent domain. No reload; events go to Vercel only from then on. "Allow" again resumes both.
- Content-Security-Policy: the hosts of Google's guide, section "Google Analytics without any Ads features": `https://www.googletagmanager.com` (script, img, connect), `https://*.google-analytics.com` (img, connect), `https://*.google.com` (connect). Still no `'unsafe-inline'`. Each host and its reason: `docs/architecture.md`, "Other hosts in the policy".

### The banner (B)
- A modal `<dialog>` at the bottom of the window, as drawn on the canvas (bar, label, heading, text, link line, two equal answers; phone and laptop layouts; motion .4s `cubic-bezier(.2,.8,.2,1)`, none with reduced motion). Not on the first screen: it opens on the first scroll of a page, or at once on the first change to another page (soft navigation or a new load), on rebuilt and legacy pages, while there is no valid answer.
- While it is open the page is dimmed (`--veil-55`), inert and does not scroll; Escape does nothing; focus starts on the heading; Tab goes round the link and the two answers. Named by its heading, described by its text.
- Its link opens Privacy on top, at "Your choice"; closing Privacy returns focus to the link; an answer in Privacy closes the banner too.
- The home page's composition hint is hidden while the banner is open and shows after the answer if not seen yet.
- The banner, the Privacy panel, their components, data and style sheet load only when first needed (`import()`; the build now follows lazy imports, see "Sizes").

### Privacy on every page (C)
- A Privacy control in every footer ("Privacy" / «Приватність»): a button that looks like the home page's link, shown only with JavaScript. Rebuilt pages: before the place line, 16 px apart, on the same line, 44 px high on phones. Legacy case, privacy and support pages: at the start of their place line; on laptops their footer keeps its height.
- The Privacy panel is a shared component (`src/components/privacy-panel.mjs`, texts in `src/data/privacy.mjs`), equal to the home page's panel. `tests/static/privacy.test.mjs` checks the two say the same until step 2.
- New row "Your choice" / «Твій вибір» after ANALYTICS, in the shared panel and the home page's panel: two equal pills, the current answer filled with `aria-pressed="true"`, neither before an answer; a press applies at once.
- ANALYTICS text: the given sentences replaced, on the home page (every copy) and in `src/data`. "Last updated" is December 2026 / «Оновлено: грудень 2026».

### Legacy pages
- They get the banner, the control, the panel and the gating from the same modules: `assets/js/vf-analytics.js` is now written by the build (`build/lib/legacy-kit.mjs`) and imports `src/scripts/pages/legacy.js`. The old file is deleted from the repository; the legacy pages load it at the same address as before.
- Their custom events are ported to `src/scripts/legacy/events.js` with the same names and data; they now also go to Google Analytics after "Allow".
- Their style sheet `legacy-kit.<hash>.css` holds the tokens scoped to `.vf-kit`, so nothing of the rebuilt site changes a legacy page's own look.
- Fix: on case pages the theme was read from the legacy runtime's `#dc-root`, which has none, so the dark theme was reported as `light` (in the old script too) and the dialogs would have been light. The theme now comes from the root that has a `data-theme`.

### Build
- `build/lib/assets.mjs` follows `import('./x.js')`: lazy modules are hashed like the others, are not preloaded and are not in the budgets. A shared `.mjs` (component, data) is published as `.js`. No module may import another, even lazily, that imports it back (file names are content hashes); `consent/answer.js` exists for that reason.
- Soft navigation keeps the consent style sheet and the dialogs (`data-persist`).
- New token `--veil-70` (the Privacy panel's veil, as on the home page).
- `tests/lib/references.mjs` counts a `./sibling.js` import from where it is written, so lazy modules are not "unused".

### Sizes
- JavaScript budgets raised: Paintings 24 → 30 KB, 404 14 → 20 KB. Reason: the consent gate every page needs before anything can load (the kept answer and its 183 days, `mayStart`, Google Analytics set-up, withdrawal and cookie removal, the watcher that opens the banner): +4.8 KB of shared code, cached once for the site. The banner and the Privacy panel (about 16 KB of modules and 6 KB of CSS) load only when needed and are not counted. Actual sizes: Paintings 28.5 KB JS, 404 18.6 KB JS; HTML and CSS within their budgets (Paintings 17.2 / 25.4 KB, 404 3.2 / 13.2 KB).

## Visible changes against `redesign`
- Every footer: the Privacy control. On phones (360–899 px) the place line no longer fits on the row of the name and moves under it: footers are 55–56 px taller, on rebuilt and legacy pages alike. On laptops only the control is added. **Open question 1.**
- The home page's Privacy panel: the new row, the ANALYTICS sentences, the date.
- The banner and the shared Privacy panel are new; they show only after the first scroll or page change. First screens are unchanged.

## Decisions made without asking
- Google Analytics page views come from enhanced measurement history events, not from our code (one view per change). Vlad confirms the setting in Google Analytics (`docs/maintenance.md`, "What still needs a person").
- The banner asks only where the analytics run (a public address, not a frame), and never when storage is blocked: an answer there could not be kept, so the question would come back on every page.
- An answer dated more than a day in the future is not valid (a wrong clock).
- The banner's link is a `<button>` (it opens a dialog, it goes nowhere); it looks like the link on the canvas.
- The banner's label is ink, like its heading (the canvas gives no colour).
- "Your choice" is kept as written and shown in capitals by CSS, like the other labels.
- `privacy_open` is still sent for the home page's own Privacy button only, as before; the new controls send no event (none was asked for).
- No Google consent-mode call: Google loads only after "Allow", so there is nothing to tell it before.
- The 404 page has no footer, so it has no Privacy control; the banner reaches it on the next page change.
- The four `*.dc.html` fragments embedded in case pages are not pages and get nothing.

## Open questions
1. Footers on phones: with the Privacy control the place line wraps under the name (+55 px). Keep it, or another place for the control on phones? Screenshots in the report.
2. Google Analytics: is "Page changes based on browser history events" on in the data stream's enhanced measurement?

## Tests
- 365 tests, green on Node 26.14.0 (`npm test`): 49 quality, 65 unit, 82 static, 2 legacy, 167 browser. New: `consent-banner` (9), `consent-choice` (11), `tests/unit/consent.test.mjs`, `tests/static/privacy.test.mjs`, lazy imports in `assets.test.mjs`; the analytics tests now cover consent and Google Analytics.

# Rebuild step 1: answers to six questions (2026-12-02)

Repo: Vladyslav-XD/portfolio · branch rebuild, on top of 858b5a8. Vlad's answers to the six questions of the second follow-up; Cowork's check of 858b5a8 (322 tests green on Linux without a mouse, 88 Paintings screens equal to `redesign`, no ring side below a 2 px line at 3:1) stands.

## Decisions
- Focus rings: the rule stays "a 2 px line at 3:1 on every side" (the method of WCAG 2.4.13).
- File length limit: 300 lines.
- Node on the Mac: 26.14.0 (Homebrew). `npm test` is green on it with no change to the code.

## Changes
- Phone menu: it closes when focus leaves it (Tab past its last item, Shift+Tab before its first) and on a click or tap outside it. Focus moves on to the next control; if that control lies under the sticky header, the page scrolls just enough to show it. Escape closes the menu and returns focus to the menu button (before, Escape did nothing). New browser tests in `tests/browser/phone-menu.test.mjs`: both directions, both languages, both themes, from the top and further down; the newly focused control is in view and not covered (WCAG 2.4.11).
- The code quality checks now cover the tests too (`tests/unit`, `tests/static`, `tests/browser`, `tests/quality`, `tests/lib`), with the same rules and limits; `tests/legacy` stays out until step 4.
- `tests/browser/analytics.test.mjs` (334 lines) is split by topic into `analytics-loading.test.mjs` and `analytics-events.test.mjs`, with the shared stand-ins in `tests/lib/analytics.mjs`.

## Tests
- 331 tests, green on Node 26.14.0: 49 quality, 54 unit, 80 static, 2 legacy, 146 browser (9 new for the phone menu).

## After the push of 074ce09
- `rebuild` pushed to origin (Vlad approved this one push). Vercel preview build: green. GitHub Actions run 46878779294: "Build and test (Node LTS)" green, "Monthly check is switched on" red.
- Cause: `monthly.yml` is not on `main` yet, so GitHub answers 404. On a failed request `gh api` prints GitHub's error body on stdout, so the state read as `{"message":"Not Found",…}unknown`, not `unknown`, and the job went on to switch on a workflow that GitHub does not know. Fix in `ci.yml`: only a successful answer is a state; any failure reads as `unknown` (a notice, green), as intended.
- `tests/unit/workflows.test.mjs`: the stand-in for `gh` now answers a 404 the way the real `gh` does (body on stdout without a line end, exit code 1); with it the test is red on the old script and green on the fix.
- `ci.yml` header comment names the quality tests too.

# Rebuild step 1, second follow-up: analytics, focus rings measured on screen, code quality checks (2026-12-02)

Repo: Vladyslav-XD/portfolio · branch rebuild, on top of 3e38694 (not merged, not pushed). Vlad's decisions after the first follow-up and the findings of the Cowork check.

## Why
Vlad decided to keep Microsoft Clarity, so the rebuilt pages must measure what the live site measures. The check found focus rings that pass on declared colours but not on screen, a 404 title in English on the Ukrainian page, browser tests that depend on the machine's mouse, a CI run that fails just to say it fixed something, and no checks on the code itself.

## Changes
### Analytics (A)
- The removal of Clarity from the legacy pages is reverted: `CLARITY_ID` and the Privacy panel on the home page are as on `main`, in both languages.
- Rebuilt pages load Vercel Web Analytics (from the site's own origin) and the Clarity tag through one module, `src/scripts/analytics.js`, and send the custom events of the legacy pages with the same names and data: `art_open`, `theme_toggle`, `lang_toggle`, `scroll_depth`, `read_complete`, `engaged_45s`, and the Clarity tags `page`, `theme`, `lang`. Nothing loads on a local host, from a file or inside a frame.
- Content-Security-Policy: `https://*.clarity.ms` and `https://c.bing.com`, the two hosts Microsoft documents for Clarity, in `script-src`, `img-src` and `connect-src`. Still no `'unsafe-inline'`. `docs/architecture.md` names each host with its reason.

### Focus rings (B)
- Header cells and phone-menu rows draw the ring 3 px inside themselves, in the colour of their own background: blue on light, light blue on dark, cream on red (new token `--focus-on-red`, the existing cream; no new colour). The two thick header rules are shadows in the cells' margins instead of borders, so the ring lies on the cell; without focus the header is pixel for pixel the same.
- The hero painting's ring is cream in the dark theme; the light theme, the music pill, the wall cards, the viewer, the skip link and the 404 page are unchanged.
- `tests/browser/focus-rings.test.mjs` measures the rendered page: every focus stop, both themes, phone menu and viewer open and closed. Each edge of each ring must add up to a 2 px line at 3:1 against the pixels it is drawn over (three screenshots per ring: as it is, without it, in a marker colour). No exception list. The old test of declared colours is gone.

### 404 title (C)
- `/uk/404.html` and the Ukrainian view of `/404.html` are titled «404 · Влад Філон»; English stays "404 · Vlad Filon". The English file carries the Ukrainian title in `<html data-title-uk>` and `boot.js` switches it with the language.

### Browser tests without a mouse (D)
- Chrome is started with `--blink-settings=primaryHoverType=2,availableHoverTypes=2,primaryPointerType=4,availablePointerTypes=4`, so laptop sizes see a hovering mouse on any machine; phone sizes still switch on touch emulation.

### CI (E)
- When the job "Monthly check is switched on" finds `monthly.yml` switched off, it switches it on and leaves a `::notice::`; the run stays green and nobody gets an email. Only a failure to switch it on is red. `monthly.yml` still switches itself on after every run. `tests/unit/workflows.test.mjs` runs the job's script with a stand-in for `gh`.

### Code quality checks (F)
- New group `tests/quality/` in `npm test`, CI and the Vercel build, standard library only: our own tokenizer (`tests/lib/js-tokens.mjs`), function measures and rules for JavaScript, and a small reader and rules for CSS. Limits: 300 lines per file, 50 per function, 4 parameters, nesting 4 deep, 12 branch points; no `var`, `==`, `!=`, `eval`, `new Function`, `console.log` in site scripts, `TODO`/`FIXME`, unused imports, or 8 equal lines in two places; colours only in `tokens.css`, `!important` only on a list with reasons, no id selectors, no repeated rules. The rules and their limits: `docs/architecture.md`, "Code quality checks".
- Fixed what they found: `sendFile` and `handle` in `build/lib/server.mjs` take an object (5 parameters each), `pageApi` in `tests/lib/chrome.mjs` (61 lines) and `init` in `soft-navigation.js` (51 lines) are split, `boot.js` uses `const` and `let`, a `let` in `paintings.test.mjs` is `const`. The legacy scripts are not checked (they go away in step 4); the findings Cowork listed in them are fixed anyway.

### Other (G)
- `originals/` is deleted: the ten JPEGs were copies of the published WebP paintings at the same size.
- `.claude/settings.json` switches off Claude attribution in commits and pull requests of this repository.

### Tests and sizes
- 322 tests, green: 49 quality, 54 unit, 80 static, 2 legacy, 137 browser.
- Budgets unchanged and holding: Paintings 16.7 KB HTML (18.3 KB in Ukrainian), 24.6 KB CSS, 22.2 KB JS; 404 2.9 KB HTML, 13.2 KB CSS, 13.9 KB JS. The 404 page is 149 bytes under its JS budget of 14 KB.

## Check before merging
- On the Vercel preview, in the browser console of Paintings and the 404 page: no "Refused to …" line that names Clarity. In the Clarity dashboard, a day later: sessions from the preview's address.
- Tab through the header and the phone menu in both themes: the ring sits inside each cell.

# Rebuild step 1, follow-up: soft navigation, analytics, focus ring (2026-12-01)

Repo: Vladyslav-XD/portfolio · branch rebuild, on top of 582be06 (not merged, not pushed). Vlad's answers to the nine questions of step 1 and the findings of the Cowork check.

## Why
Step 1 left open questions (analytics, texts, music between pages, the cursor ring) and the check found a focus ring below 3:1 on dark surfaces, a link name that did not contain its visible text, unused files in the build and automation that could stop by itself.

## Changes
### Analytics (A1)
- Microsoft Clarity is gone from the whole site: `CLARITY_ID` in `assets/js/vf-analytics.js` is empty (the legacy pages load nothing from clarity.ms), and the Privacy panel on the home page names only Vercel Web Analytics, in both languages. Nothing else in that text changed.
- Rebuilt pages load Vercel Web Analytics, page views only, through `src/scripts/features/analytics.js`: one script tag for `/_vercel/insights/script.js` on the site's own origin, no inline code, not on local hosts. The Content-Security-Policy is unchanged (`script-src 'self'`, no new host).

### Soft navigation (A4)
- Our own soft navigation between rebuilt pages (`src/scripts/features/soft-navigation.js`, `src/scripts/navigation/`). Links stay real links; a plain click swaps the page in place. The music player is an `Audio` object outside the swapped part, so the track plays on through a language switch. Back and Forward swap too and return to the scroll position. After a swap focus is on the `h1` and the title is announced once. Legacy pages, downloads, new tabs, modified clicks and anchors are left to the browser; any failure is a normal page load.
- A swap updates `<html lang>`, title, description, canonical, hreflang and Open Graph tags, switches the style sheet together with the content, stops the old page's features and starts the new ones. Each swap is one `history.pushState`, which Vercel Web Analytics counts as one page view.
- Every feature is now `init({ signal })` and removes everything it added when the page is stopped (`src/scripts/app.js`). The step 1 bridge `legacy-history.js` became part of soft navigation.
- JavaScript budgets raised: Paintings 16 → 24 KB, 404 4 → 14 KB. Reason: about 8 KB of shared code that every page now loads (page life, soft navigation, analytics). To keep the growth down, the build now drops whole-line comments and indentation from published scripts; actual sizes are 18.8 KB and 10.5 KB.

### Answers 2, 3, 5, 7, 8
- Skip link: at least 44 px high at every width (was 42 px in English).
- Ukrainian Paintings page: title and og:title «Не арт · Картини · Влад Філон», description «Особисті картини Влада Філона олією та акрилом.». Both languages now have `<meta name="description">`; og:description uses the same text. The build fails when a page that may be indexed has no description.
- Cursor ring: for a mouse only. Shown only where `(hover: hover) and (pointer: fine)` matches, moved only by pointer events of type mouse, never after a tap.
- `scripts/organize-assets.mjs` and the empty `scripts/` folder are deleted.
- The background behind the page is paper in both themes, so an overscroll no longer shows white.

### Found in the check (B)
- Focus ring: #8FA2FF on dark surfaces, #1E3FCF on light ones (`--focus-colour`). Dark surfaces are the whole dark theme and the painting viewer, and by the same 3:1 rule also the closing band and the hero painting in the light theme (both lie on ink). The 404 link now has the site's ring instead of the browser's own, so its contrast can be guaranteed.
- Home link: named by its visible text plus hidden text, "VF, Vlad Filon, home" / «VF, Влад Філон, на головну»; no aria-label.
- The ten original painting photographs (5 MB) moved from `public/` to `originals/paintings/`. They stay in the repository and are no longer deployed.
- New static test `unused`: every file in `dist/` is used by a page, a style sheet or a script, or is on `tests/static/unreferenced-legacy.json` (123 legacy files today, generated by `node tests/lib/references.mjs --write`).
- Automation: the monthly run is its own workflow (`monthly.yml`) and switches itself on again after every run; every push checks that it is still on, switches it on if not and fails once. `engines.node` is `>=26` and `.nvmrc` is `lts/*`: no manual Node bumps.

### Tests
- 251 tests, green: 49 unit, 80 static, 2 legacy, 120 browser. New: soft navigation (10), analytics (4), focus ring (10), skip link height (8), cursor ring (2), head texts, description, unused files, published scripts parse.
- Browser tests run two files at a time, and every command to Chrome has a 30-second limit, after one run hung under load.
- A bug the new tests found and fixed: after a swap to the other language the music label was measured before that language's font had loaded, which shifted the navigation by a few pixels. The label is now measured again whenever fonts finish loading.

## Check before merging
- On the Vercel preview: start the music on Paintings, switch EN / УКР several times: the track must not stop. Then open the home page and come back: it pauses and resumes (a real page load).
- In the Vercel Analytics dashboard, a day after deploy: page views for `/art.html` and `/uk/art.html`, one per language switch.
- Tab through Paintings in the dark theme and with a painting open: the ring is light blue and easy to see.
- The hero painting in the dark theme: its ring is 2.6:1 against the rule lines around it (open question in the follow-up report).

---

# Rebuild step 1 of 4: foundation, Paintings and 404 (2026-12-01)

Repo: Vladyslav-XD/portfolio · branch rebuild, from redesign (not merged, not pushed).

## Why
The design, texts and behaviour of the redesign are verified and stay as they are. The code under them was not acceptable: thousands of inline style attributes, one 929-line function, and the Claude Design runtime with React running in production. The site is rebuilt properly, page by page, with zero third-party code.

## Changes
### Foundation
- `src/` (pages, components, data, styles, scripts), `public/` (static files), `build/` (the build), `tests/`, `docs/`. `node build/build.mjs` writes `dist/`; only `dist/` is deployed. No npm dependencies, no CDN, no framework: Node's standard library builds and tests, the browser gets plain HTML, CSS and ES modules. How it works: `docs/architecture.md`; what runs by itself: `docs/maintenance.md`.
- Templates are plain functions that return strings through one escaping helper (`build/lib/html.mjs`). All copy lives in `src/data` as `{ en, uk }`; the build fails when a text lacks a language.
- English pages keep their addresses; Ukrainian pages are the same file names under `/uk/`. Each page has the right `<html lang>`, a canonical link and hreflang alternates (en, uk, x-default). `sitemap.xml` and `robots.txt` are generated. The language switch is a real link.
- CSS: design tokens (`src/styles/tokens.css`), then base, components, pages; BEM class names; no `style=""` in the output. JavaScript: one small ES module per feature, one entry per page, no globals, no inline scripts. CSS and JS files carry a content hash in their name.
- `vercel.json`: build command (build, then unit, static and legacy tests: a failing check stops the deploy), output directory `dist`, Content-Security-Policy without `'unsafe-inline'` (legacy pages excluded until they are rebuilt), `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, cache rules.
- Legacy pass-through: the 20 pages that are not rebuilt yet, with `assets/` and `pace-tape/`, are copied into `dist/` unchanged (`build/legacy.json`). Every existing address keeps working.
- `package.json` with two scripts (`build`, `test`), `engines` and `.nvmrc` on Node 26 (the LTS Vercel uses by default). `.github/workflows/ci.yml`: build and all tests on every push and pull request; monthly also on the newest Node.
- Moved, same public addresses: site fonts, painting images, the music track, favicon and preview images now live in `public/`. `scripts/check-site-pages.mjs` and `scripts/validate-static-site.mjs` became `tests/legacy/check-home.mjs` and `check-references.mjs`; they now check `dist/` and only the pages that are still legacy. `robots.txt` and `sitemap.xml` in the root are gone (generated). README and `docs/deployment.md` describe the new flow.

### Paintings (`/art.html`, `/uk/art.html`)
- Rebuilt from data and components: header, navigation, phone menu, theme switch, language switch, music button, Let's Talk link, hero, wall, closing band, footer, viewer. Pixel-identical to the redesign page at 360, 390, 1280 and 1440 px, light and dark, both languages (closed page and open phone menu: 0 differing pixels).
- The viewer is a native `<dialog>`: the page behind is inert, Escape closes, focus returns to the painting. Arrow keys, the two arrow buttons, a click outside the painting and the Tab loop work as before.
- Works without JavaScript: all content is readable, the phone menu is shown open, the language switch is a link. Controls that need scripts (theme, music, menu button) are hidden then.
- Images have `width` and `height` read from the files by the build; all but the hero load lazily.

### 404 (`/404.html`, `/uk/404.html`)
- Rebuilt. One file answers every unknown address and carries both languages: Ukrainian is shown when the address starts with `/uk/`, otherwise the browser's first language decides, as before. Decided before the first paint.
- "Restore balance" is a link to the home page; with motion allowed the blocks first settle into the corner (now pure CSS), the message changes, then the link is followed. With reduced motion, or without JavaScript, it simply goes home.

### Differences from the redesign pages (all deliberate; nothing visual on a closed page)
- New, required by the brief: a skip link on Paintings ("Skip to content" / «Перейти до вмісту», proposed copy), visible only with keyboard focus.
- Spoken names now contain the visible text of the control: the language switch is read "EN / УКР, Change language to Ukrainian"; the phone-menu controls "THEME, Switch to dark theme" and "LANGUAGE EN / УКР, Change language to Ukrainian"; the narrow-phone music button is called by its visible word when it shows one ("Play" / «Грати»).
- The hero painting's button now has the painting's title and medium as its spoken name (it was only "VIEW").
- "Restore balance" and the language switches are links, not buttons.
- Music: a language or page change is a real page load now, so the track pauses and resumes from the same second where the browser allows it; where it does not, the button shows "Tap to play" as before.
- 404: the blocks start settling from where they are (the old script first snapped them by a few pixels).
- No analytics script on the two rebuilt pages (Microsoft Clarity and Vercel Analytics are third-party code): see the questions in the step 1 report.
- A fix found by the new tests: the music fade could ask for a volume slightly below zero; the old code hid the error.
- A bridge for the time both kinds of pages exist (`src/scripts/features/legacy-history.js`): the legacy pages' soft navigation leaves a history entry that made Back change the address but not the page after arriving on a rebuilt page. Rebuilt pages now load the address for real. It goes away with the last legacy page.

### Tests
- 203 tests, green: 45 unit, 69 static, 2 legacy, 87 browser (64 page checks across widths, languages, themes and motion settings; 21 behaviour tests with mouse, touch, keyboard and without JavaScript; 2 for the way between legacy and rebuilt pages).

## Check before merging
- The Vercel preview of this branch: the build passes; `/art.html`, `/uk/art.html`, an unknown address and `/uk/` + an unknown address look right; the response headers of `/art.html` include `Content-Security-Policy`; a legacy page (home, a case page) still works and has no such header.
- Paintings on a real phone: open a painting by tap, step with the arrows, close; phone menu; theme; language link; music button (start it, open the home page, come back).
- 404 on a phone set to Ukrainian.

---

# Redesign part B, answers: titles, names, preview image, local React (2026-12-01)

Repo: Vladyslav-XD/portfolio · branch redesign (not merged, not pushed). Vlad's answers to the part B questions, plus two small tasks.

## Why
Part B left English-only hidden names and image descriptions, long dashes in titles and names, an `aria-pressed` Pause pill whose label also changed, an old link preview card on Paintings and the case pages, and React loaded from unpkg.com.

## Changes
### Titles, hidden names, album captions (answers 1–3, 5–9)
- Titles: "Vlad Filon · Experience Designer" (home `<title>`, `og:title`, `twitter:title`; the three descriptions are unchanged), "Not Art · Paintings · Vlad Filon" (Paintings `<title>` and `og:title`), "404 · Vlad Filon".
- Hidden names in both languages: Approach block / Блок «Підхід», Portrait of Vlad Filon / Портрет Влада Філона, Hear pronunciation / Послухати вимову, Details / Деталі (the sheet keeps its Principles / Service name in both languages after opening), "Vlad Filon, home" / «Влад Філон, на головну» (home and Paintings), "Beyond the desk: photo album" / «Поза роботою: фотоальбом», "Oceanman Kyiv: finish and relay" / «Oceanman Київ: фініш і естафета», name block «Блок імені. Стрілки рухають, Shift зі стрілками змінює розмір.».
- Image descriptions now switch with EN / УКР: new `data-en-alt` / `data-ua-alt` pair, applied by the page's language switch like `data-en-aria`. 21 album photos and 2 album videos read as listed by Vlad (English " — " became ": "), the WhatsApp QR is «QR-код WhatsApp». People's names, "Vlad Filon" and "Oceanman Lago d’Orta" stay the same in both languages.
- Album captions: "From the island to the mainland, with my wife." / «З острова на материк разом із дружиною.», «Ретроспектива ще триває.», «Заплив відбувся за розкладом.»; «Естафета — це…» and «Друге місце — …» keep their dash (Ukrainian grammar).
- Pause pill: no `aria-pressed`; its spoken name is its visible label, "❚❚ Pause" / «❚❚ Пауза» or "▶ Play" / «▶ Далі». No visual change.
- 404 after the click in Ukrainian: «РІВНОВАГУ ВІДНОВЛЕНО», «Повертаю тебе до композиції…».
- Confirmed as they are: ipwho.is and get.geojs.io (F6), «Дизайн-інженерія» (F7), 1C in row 13, the Privacy LOCATION row, "Dublin, Ireland" with a comma (already so on every page).
- `scripts/check-site-pages.mjs` checks the titles, that no hidden name or image description has a long dash, that every one has its Ukrainian pair (apart from plain names and the script-set theme / language names), the album captions and the 404 texts (69 problems on the pages before this change).

### Link preview image (answer 4)
- The 16 pages that pointed to `assets/meta/og-cover.png` (Paintings, the case pages, the app privacy and support pages) now point `og:image` to `assets/meta/og-image.png`, the I4 card. Those pages had no `twitter:image`, size or alt tags; nothing else on them changed. `og-cover.png` stays in the repo.
- `scripts/check-site-pages.mjs` checks every page in the site root: no `og-cover.png`, every `og:image` / `twitter:image` is `og-image.png` (32 problems before this change).

### React from the site, not unpkg.com (section D)
- `assets/js/vendor/react.production.min.js` and `react-dom.production.min.js`: React 18.3.1 UMD builds, downloaded once from unpkg.com, byte for byte; their sha384 matches the SRI hashes `support.js` already carries. `assets/js/vendor/LICENSE-react.txt` is React's MIT licence (the same text ships with react and react-dom 18.3.1).
- `assets/js/support.js`: only `REACT_URL` and `REACT_DOM_URL` changed, to `./assets/js/vendor/…` (relative, like the `./assets/js/support.js` tag on every page; all 17 pages that load it sit in the site root). SRI and `crossorigin` stay. **If `support.js` is ever regenerated, change these two addresses again.**
- Babel: `support.js` still names `https://unpkg.com/@babel/standalone@7.26.4/babel.min.js`, but loads it only for an `<x-import>` of a `.jsx` / `.tsx` file; no page has one, and no page requested it in the browser check. Left as it is.
- `scripts/check-site-pages.mjs` checks that both addresses point to `assets/js/vendor/`, the files exist and match the SRI hashes, and the licence is there (3 problems on the old `support.js`).

### favicon.ico
- New `favicon.ico` in the site root, made from `assets/meta/favicon.png` (same picture; 16, 32 and 48 px PNG images inside one icon). 18 pages have no icon link, so browsers asked for `/favicon.ico` and got a 404 in the console; it now answers 200 (`image/x-icon`). No page changed.
- `scripts/check-site-pages.mjs` checks that the file is there and holds the three sizes.

### Marathons not run yet, local server note
- More about me: the "—:—:—" next to Tokyo, Boston, Berlin and New York stays on screen as it was but is `aria-hidden`; a visually hidden "not run yet" / «ще не пробіг» next to it switches with EN / УКР. Screen readers now hear "Tokyo, not run yet" / «Токіо, ще не пробіг» (checked in the accessibility tree at 390 and 1440, both languages); the cells keep their exact size and place.
- README "Local preview": start the server from the repository root, and view pages through a server, not from disk (`file://` leaves them blank since React is loaded from the site). `assets/js/support.js` is unchanged.
- `scripts/check-site-pages.mjs` checks the four placeholders and their hidden text (8 problems on the page before this change).

## Check before merging
- Home in Ukrainian with VoiceOver: the album photos and videos, the portrait, the QR code and the Pause pill are read in Ukrainian; Pause is read as "Пауза" / "Далі", not as a toggle.
- After deploy: open home, Paintings and one case page with the browser's network panel: React comes from vladfilon.com/assets/js/vendor/, nothing from unpkg.com.
- More about me with VoiceOver: the Tokyo, Boston, Berlin and New York cells read "not run yet" / «ще не пробіг», not the dashes. vladfilon.com/favicon.ico shows the VF icon.

---

# Redesign part B: home, Paintings and 404 (2026-11-30)

Repo: Vladyslav-XD/portfolio · branch redesign (not merged, not pushed). Part B of the redesign: index.html, art.html, 404.html and the CSS / JS they use, phone and laptop. Case pages, phone stories and the app privacy / support pages are not touched.

## Why
The canvas boards "Site · phone", "Site · laptop", "Site · dark theme" and "Site · Ukrainian" settle the copy, sizes, colours and behaviour of the site pages; the spec docs give the reasons, aria, inert and motion.

## Changes
### Step 1: copy, hidden names, small visual fixes
- Copy: tagline "I design products. And I can build them." / «Я проєктую продукти. І вмію їх створювати.»; hero button "Principles I work by" / «Принципи, за якими працюю» on two lines (also the panel header, without a count); "All 14 projects ↓" / «Усі 14 проєктів ↓»; FAQ label without a count; Ukrainian «Поговорімо» for Let's Talk (header, menu, FAQ answer, Paintings); «Маркетинговий дизайн», «Дизайн-інженерія», «КЛЮЧОВІ ОСОБЛИВОСТІ».
- Dashes: the J8 / J17 pairs replace "—" in the site copy (home and Paintings intro); quotes, painting titles and the listed exceptions keep theirs.
- Menu button: "MENU" / «МЕНЮ», and "CLOSE ✕" / «ЗАКРИТИ ✕» while the menu is open, 44 px target, `aria-expanded`; the phone menu is a `<nav>` landmark (home and Paintings).
- Language switch: "EN / УКР"; the active language is bold and underlined, the other one #656051 in the laptop header (dark #9a9282) and `--muted` in the phone menu (was 40 % opacity).
- Hidden names in Ukrainian (J13 / J19): home link, menu, close, theme and language buttons, painting viewer buttons; names follow the state (dark / light, open / closed). Arrows in link and button text are wrapped in `aria-hidden` spans (G7).
- Sizes and contrast: every 10–11 px text on home and Paintings is 12 px; the row number and arrow on a hovered work row are at full strength; READ is `--muted` instead of 50 % opacity; the APPROACH label and "← Back" use #656051; #C5CFFB text (Paintings) is cream; album captions in red text use #FF6B5E; the pronunciation button is 44 px tall on phones.
- Paintings: nav "About" / «Про мене» instead of "Personal"; the bare count "10" next to NOT ART is gone.
- UNITED24 opens the English or Ukrainian site with the page language (G5).
- `scripts/validate-static-site.mjs` skips the local `_handoff/` folder (design reference, never committed).
- New `scripts/check-site-pages.mjs` (run with `node`): static checks on index, Paintings and 404: no text under 12 px, every `data-en` / `data-en-aria` has its Ukrainian pair, no «Зв’язок», the switch reads УКР, arrows in link and button labels are `aria-hidden`. It fails on the pages as they were before this step (195 problems).

### Step 2: Selected Work
- Row texts 01–14 (lead line, description, ROLE, TOOLS, lists, AFTER LAUNCH, LANGUAGES, NDA line) in English and Ukrainian from the boards "Work · all 14 projects", "Phone · row NN · УКР", "site-laptop-home" and "Laptop · rows 01–06 open · УКР"; the old row texts are gone.
- Phones (point 5, H1, H2, H5, H6, J6): an accordion, `#vf-worklist-m`. Each row is a `<button aria-expanded aria-controls>` (72 px, number · title · TYPE · YEAR · +/−); one row open at a time; the open row fills with its colour (black rows follow the theme with an ink frame). The panel ends with "Read the story →" + "Let's Talk →" in one framed block, or a full-width "Let's Talk →" for rows 12–14; "UNDER NDA · NO PUBLIC CASE" on rows 13–14. Read the story opens the case page; Let's Talk opens the Let's Talk form.
- Laptops (H3, J16, G6): no TYPE / YEAR columns, a "TYPE · YEAR" line under the title; the detail (lead line + three columns) opens on hover and on keyboard focus, up to 360 px; row number, line and READ take the row text colour. Rows 12–14 are focusable groups. Each row link is named by its title + READ, described by its one-line description; the detail is hidden from screen readers inside links. Rows 07–14 have no laptop board: their columns follow the rule of rows 01–06 (ROLE and TOOLS, then one list per column).
- "Read the story" links are named "Read the story: <project>" / «Читати історію: <project>» (G3).
- "All 14 projects" shows rows 07–14 in both lists through `#works[data-all]`; collapsing moves focus back to the button if it was inside a hidden row.
- The focus ring on a work row takes the row text colour (the blue ring would vanish on the blue and red rows).
- Flex links and buttons whose arrow is `aria-hidden` keep a 0.3 em gap (step 1 wrapped the arrows and lost the space): hero "Selected Work ↓", the album link, footer pills on phones, "All 14 projects", Paintings "← Back".
- `scripts/check-site-pages.mjs` also checks the work lists (14 rows each, keyboard reachable, ids resolve, named Read links) and that no page relies on a static `hidden` attribute (the x-dc runtime drops it; the "Next principle" button lost its unused one).

### Step 3: Hero
- Phones (point 11): tile 03 Design Engineering is black at bottom left, 04 Marketing Design yellow at bottom right; the DOM order stays 01–04, so reading order matches.
- Phones (point 12, B4): tilt starts on load where the phone sends motion data, with no tap; an iPhone is asked once on load and otherwise on the first tap inside the hero (the tap still does its job); "Cancel" turns tilt off for the visit; nothing moves under reduced motion. The chip is status and off switch: "↻ Tap, then tilt" / «↻ Натисни і нахиляй» while a tap is still needed, "Tilt on ✓" / «Нахил увімкнено ✓» once data arrives.
- Laptops (point 19, C1): the hero is 760 px high at least and grows when APPROACH needs more room in the current language (recomputed on resize, font load and language change); it no longer fills the window at a fixed height that clipped APPROACH. 760 px at 1280, 1440 and 1920 in EN and UA.
- Laptops (point 19, C2): the hint moved out of the hero into a bar under it (paper background, 5 px rule): ink pill with cream text (13 / 12 px), yellow icon square, no bob or pulse animation, magenta gone. The ✕ "Hide the hint" / «Сховати підказку» (44 px) or the first move of a block hides the bar for good (`vf-hint-seen`); after ✕ focus goes to the "Selected Work" heading. "Restore balance" stays in the hero and no longer brings the hint back.
- Laptops: hero service numbers at full opacity; the four service blocks have Ukrainian names («Послуга: …»).
- `scripts/check-site-pages.mjs` checks the hero height rule, the hint bar and its close button, number opacity, the phone tile positions and the tilt chip texts.

### Step 4: More about me
- Panel (point 8, J3): opens to its real height (`grid-template-rows: 0fr → 1fr`) instead of `max-height: 4400px`, which cut the last 650–900 px on phones; the closed panel is `inert` and hidden, so nothing inside it takes focus or is read out. Closing it with focus inside moves focus to the "More about me" button. Measured open: 4,334 px at 390 EN, 4,561 px at 360 UA, nothing clipped.
- Cat (point 7, B11, C7): one `<button aria-pressed>` wraps the photo and the caption; the caption "My cat can smile. Pet him." / «Мій кіт вміє усміхатися. Погладь його.» is its name, the photo has `alt=""`, the caption sits under the photo on yellow; tap, click, Enter and Space toggle the smile, hover still works on a laptop. The photo starts 44 px lower, clear of "I'm a cat person.". The device-specific "hover / tap to see it" swap is gone.
- Point 18, B10: the distance line and its footnote stay hidden until a distance is known (no "You're about — from my desk."); the footnote is full `--muted` (no opacity); the pronunciation pill has a line speaker icon instead of 🔊 and is 44 px high; chart text is no longer faded (not-done majors plain muted, the shown event gets a 2 px ink outline); NOW SHOWING sits on a solid ink strip; on phones the five habits are an accordion (56 px rows, first open, one at a time), laptops keep five columns; the fundraising links are 44 px pills.
- `scripts/check-site-pages.mjs` checks the panel rule, the cat button, the pill icon, the distance line, chart opacity, NOW SHOWING, the habit accordion and the pills.

### Step 5: Let's Talk
- Phones (point 6, E26): a full-screen sheet instead of a bottom sheet. Compact blue rail (step pill, 28 px title, address · "Dublin, Ireland" on one line, ✕ with a cream outline in the rail); the form fills the rest and the actions sit at the bottom of the screen. Steps 1 and 2 fit 390 × 844 and 360 × 844 without scrolling, also with every error shown. Laptops keep the side rail; the city reads "Dublin, Ireland" on its own line.
- Texts (point 13, B9): step pill "STEP 1 OF 2" / «КРОК 1 З 2», "STEP 2 OF 2", "LAST STEP" / «ОСТАННІЙ КРОК» (was "1 / 2 STEPS" and "SENT"); labels in Ukrainian («ТВОЄ ІМ’Я *», «КОМПАНІЯ», «ІДЕЯ ПРОЄКТУ *»); dialog named "Start a project" / «Почати проєкт».
- Errors (point 13, G1): one line under each field instead of one shared line under the button: 2 px red underline, red "!" (hidden from screen readers) and 13 px ink text, "Enter your name" / «Вкажи ім’я», "Enter a valid email" / «Вкажи правильний email», "Add a few words about the project" / «Додай кілька слів про проєкт». The field gets `aria-invalid` and `aria-describedby` while the error shows, focus goes to the first wrong field, the error clears as soon as the value is fixed.
- Budget chips: 44 px `<button type="button" aria-pressed>`; the chosen one is ink with surface text; a second tap clears it.
- Last step: "Open the email again" / «Відкрити лист ще раз» (red pill, same mailto), "Copy the message" / «Скопіювати текст» (outline pill; reads "Copied ✓" / «Скопійовано ✓» for 2 s and a status line announces it), "Or write on WhatsApp →" / «Або напиши у WhatsApp →». Focus moves to the "Your mail app is opening…" title.
- Form (G1): `autocomplete` name / email / organization, `type="email"`, `required`, `enterkeyhint`; Enter moves to the next field and then continues. Tab stays inside the open dialog; Escape or ✕ closes it and returns focus to the button that opened it.
- Mail text: subject "New project enquiry: <name>" (was a long dash), empty company or budget stay empty (were "—"), the last line reads "Sent from vladfilon.com" (was "— sent from vladfilon.design").
- `scripts/check-site-pages.mjs` checks the dialog names, step texts, labels, field attributes, error lines, chips, last-step actions, the phone sheet rules and the mail text (38 problems on the page before this step).

### Step 6: Privacy, footer, recommendations, FAQ
- Privacy on phones (point 15): a full-screen sheet with one scroll: sticky top bar (PRIVACY left, ✕ 44 × 44 right, 2 px rule under it), content 24 / 20 / 32 px, rows in one column. Laptops keep the centred dialog (36 px ✕ as on the board).
- Privacy copy as on the boards site-privacy / site-laptop-privacy: new LOCATION / МІСЦЕ row (ipwho.is, get.geojs.io as a backup, distance only, nothing stored), "Last updated November 2026" / «Оновлено: листопад 2026»; no FONTS row (K4, all fonts are self-hosted).
- Privacy dialog is named by its visible label PRIVACY / ПРИВАТНІСТЬ (was an English-only `aria-label`); focus goes to ✕ on open, Tab stays inside, Escape or ✕ returns focus to the footer link.
- Footer (point 14, J9, C5): "Message me on WhatsApp →" is ink with paper text in both themes (no green); on phones it is a full-width 48 px, 16 px pill, the QR and "Scan the code or just tap below." are hidden and the box padding is 20 px. "Privacy" is underlined (1.5 px, offset 4 px) with a 44 px hit area on phones and laptops.
- Recommendations on phones (point 16): one card at a time (photo, quote, name) with a pager under it: ← 44 px · "01 / 05" (polite live region) · → 44 px, named "Recommendations" / «Рекомендації», "Previous / Next recommendation" / «Попередня / Наступна рекомендація»; swipe left or right also works; no auto-advance; the card's own "01 / 05" and the hint are hidden. The six-line fold with "Read more" is gone: the board shows the whole quote.
- Recommendations on laptops (point 16, C6): auto-advance stays; a "❚❚ Pause" / «❚❚ Пауза» pill (44 px, `aria-pressed`) switches to "▶ Play" / «▶ Далі»; hover and focus still pause; the hint reads "CLICK A BLOCK TO READ" / «НАТИСНИ НА БЛОК, ЩОБ ПРОЧИТАТИ». Under reduced motion nothing moves and the pill is hidden.
- The five recommendation blocks take their name from what they show ("01 Dr Volodymyr Perelyhin" / «01 Д-р Володимир Перелигін») instead of an English-only `aria-label`.
- FAQ: answers open to their real height (`grid-template-rows: 0fr → 1fr`) instead of `max-height: 1000px`, and a closed answer is hidden from focus and screen readers. Tallest answer measured: 394 px at 360 UA.
- `scripts/check-site-pages.mjs` checks the Privacy name, rows and phone sheet rules, the footer pill and link, the pager, Pause pill and hint, the block names and the FAQ rule (26 problems on the page before this step).

### Step 7: Paintings and 404
- Painting viewer on phones (point 17, board site-painting-open): ‹ · "01 / 10" · › sit in one row under the painting (52 px circles, cream outline) instead of on top of it; the painting is capped so the row and the caption fit (360 × 640 up to 390 × 844). Laptops keep the arrows at the screen edges; the counter sits on its own line under the painting (no laptop viewer board).
- Viewer (J4, J13): the counter is cream #F4F1E8, 13 px; arrows are named "Previous / Next painting" / «Попередня / Наступна картина»; the dialog is named by the painting title in the page language (was an English-only "Painting viewer"); focus goes to ✕ on open, Tab stays inside, Escape or ✕ returns focus to the painting card.
- Painting cards take their name from what they show ("VIEW After Munch — The Scream Oil on canvas" / «ДИВИТИСЬ За Мунком — Крик Олія, полотно») instead of an English-only "Open: …"; the picture inside has `alt=""`.
- Footer "VLAD FILON" link: 24 px hit area on laptops, 44 px on phones (J15).
- Paintings header (J4, E27): "← Back" and "/ УКР" at #656051 and "About" in the nav were done in step 1; nothing left.
- 404 (B13): "404" is the page's `h1` (84 px, the board size); Ukrainian texts «КОМПОЗИЦІЮ ПОРУШЕНО», «Ця сторінка випала з сітки. Рівновагу ще можна відновити.», «← Відновити рівновагу» are shown when the browser's first language is Ukrainian (the site keeps no language choice to read); the page `lang` follows. Ukrainian body text and the button fall back to Fixel Text (was Fixel Display ExtraBold). The button is a 44 px `type="button"` with the arrow hidden from screen readers; the four coloured blocks are `aria-hidden`.
- `scripts/check-site-pages.mjs` checks the viewer name, the nav row and its phone rule, the arrow names, focus handling, card names and alts, the footer link, the 404 `h1`, Ukrainian texts, fonts, button and blocks (20 problems on the pages before this step).

### Step 8: Link preview image
- `assets/meta/og-image.png` is the new card (I4, option 4 "Mondrian composition", board "Link preview · og-image.png"): 1200 × 630, "VLAD FILON", "DUBLIN, IRELAND", "Experience Designer", "I design products. And I can build them.", red / yellow / black / blue blocks, no photo. It replaces the "USER EXPERIENCE DESIGNER" card.
- The home page's `og:image` and `twitter:image` already pointed to it; `scripts/check-site-pages.mjs` now checks those tags and that the file is a 1200 × 630 PNG.
- Not changed: Paintings and the case pages point to `og-cover.png` (the older "UX/UI & PRODUCT DESIGNER" card).

## Check before merging
- Phone menu on home and Paintings: label, ✕, and the screen reader name change with open / closed and with EN / УКР.
- Work rows on a phone: tap opens one row at a time; Read the story and Let's Talk work; on a laptop, Tab reaches all 14 rows and each shows its detail.
- Tilt on a real iPhone (permission dialog on the first hero tap, Cancel = off) and on Android (tilt at once, chip "Tilt on ✓").
- Laptop hero: drag a block once, the hint bar goes and stays gone after reload; ✕ does the same.
- More about me on a phone: open it, scroll to the end (UNITED24 button visible), tap the cat (smiles, tap again to stop), open each habit; closed, Tab skips the whole panel.
- Let's Talk on a phone: the sheet fills the screen, the keyboard does not hide the field being typed in, Continue / Send sit at the bottom; Send opens the mail app with the text filled in; "Open the email again" and "Copy the message" work; VoiceOver reads each error with its field.
- Privacy on a phone: opens full screen, the top bar stays while the text scrolls, ✕ closes. Recommendations on a phone: ← / → and swipe change the card; VoiceOver reads the new count. On a laptop: Pause stops the blocks, Play starts them again.
- Paintings on a phone: open a painting, ‹ / › under it change the painting and the counter, the caption stays visible, ✕ closes and VoiceOver lands back on the card. 404 with the phone set to Ukrainian: Ukrainian texts, "Restore balance" works.
- After deploy: paste vladfilon.com into a chat app (or a link preview debugger) and check the new card shows; caches may hold the old one for a while.

---

# Redesign foundation: self-hosted fonts, red, dark-theme text, titles (2026-11-30)

Repo: Vladyslav-XD/portfolio · branch redesign (not merged, not pushed). Task A of the redesign.

## Why
The redesign needs one type system for English and Ukrainian on every page, no requests to Google Fonts, and a few token and copy fixes before page work starts.

## Changes
- Fonts are self-hosted; no page links Google Fonts any more, except two kept on purpose (below).
  - `assets/css/vf-base.css`, linked from every page: Archivo, Hanken Grotesk and Space Mono (the Latin files Google served), plus the Ukrainian partners Fixel Display ExtraBold, Fixel Text 400–700 (MacPaw) and IBM Plex Mono 400/700 Cyrillic (IBM), each limited to `U+0400-04FF, U+2116, U+20B4`. Licences sit next to the files.
  - Stacks: display `Archivo, 'Fixel Display', 'Hanken Grotesk', sans-serif`; body `'Hanken Grotesk', 'Fixel Text', sans-serif`; labels `'Space Mono', 'IBM Plex Mono', monospace`.
  - Archivo is the variable file, but its faces expose only 125 % width at 700–900, the set Google served, so English text keeps its exact widths. Mulish and Space Grotesk keep the weights Google served for the same reason.
  - Product fonts on case pages (Sofia Sans Extra Condensed, Cormorant, IBM Plex Mono Latin, Mulish, Space Grotesk, Lexend) are self-hosted in `assets/css/fonts-<case>.css`, linked only on that case page.
  - Form controls take the page font: `button, input, select, textarea { font-family: inherit; }`. Buttons that showed the browser default (Arial) now show Hanken Grotesk: Drug Dozy, My Eco Pharmacy, Race Planner, Tverdokhlib.
  - Nunito, the My Eco Pharmacy product face, is self-hosted too (Vlad's decision: the project is from 2021): 600–900, subsets latin, latin-ext and cyrillic with Google's unicode-ranges, in `assets/css/fonts-my-eco-pharmacy.css`; the page no longer links or preconnects to Google.
  - The perfectENGLISH fragments `pe-pricing.dc.html`, `pe-reviews.dc.html` and `pe-teachers.dc.html` link `assets/css/fonts-language-course.css` instead of Google's Mulish (Vlad allowed this one-line edit; nothing else in them changed, their #E1251B stays). No page requests Google Fonts any more.
  - ₴ and № in the label stack were drawn by a system font: the IBM Plex Mono Cyrillic files from npm lack both. Added Google's IBM Plex Mono cyrillic-ext file (has ₴) and cyrillic file (has №), 400 and 700, each limited to its one sign (`U+20B4`, `U+2116`), so no other glyph changes. Example: «38 500 ₴» on the coffee audit is now IBM Plex Mono Bold.
- Brand red #E1251B → #D6231A (`--red` on every page, plus every hard-coded hex and `rgba(225,37,27,…)`). Cream on the new red is 4.52:1 (was 4.15:1). The perfectENGLISH logo, its palette swatch and `pe-*.dc.html` keep #E1251B: they are the product's colours.
  - Text on red is always cream #F4F1E8 at full strength: the "LIKE WHAT YOU SEE?" style eyebrows on the case-page CTA bands (were pink), the laptop hero number "01" and the coffee-audit labels (were 85 % opacity). Selected text is cream on red too.
- Dark theme text: new tokens `--blue-text` and `--red-text` on every page (light: #1E3FCF / #D6231A; dark: #8FA2FF / #FF6B5E). Every text colour that used `--blue` / `--red` now uses them (field labels, FAQ numbers, the PRIVACY label, chart labels, More about me links, "NOT ART", nav hover); fills, borders and backgrounds keep `--blue` / `--red`. Home: the hard-coded goal labels, "AT WORK" labels and the UNITED24 link use the tokens too. Text on cards that stay light in both themes (Bookworm numbers, the perfectENGLISH "click to copy" hint, Tverdokhlib's "✗" rules) keeps the brand colour.
- Copy: the Ukrainian apostrophe is ’ (U+2019) everywhere; the modifier letter apostrophe (U+02BC) is gone (Drug Dozy, home, Smart School, this file). Home hero line "Experience Designer" / «Дизайнер досвіду»; `<title>`, og:title and twitter:title "Vlad Filon — Experience Designer". Descriptions (Vlad's exact text): description "Vlad Filon — Experience Designer (UX and product) based in Dublin, Ireland. Selected work in product design, brand identity and web.", og:description the same without "Vlad Filon — ", twitter:description "Experience Designer (UX and product) based in Dublin, Ireland." "User Experience Designer" no longer appears in any HTML.
- Found by the Ukrainian check: Bookworm product chips (`Archivo, sans-serif`, Bookworm and Race Planner) drew Cyrillic in the system font; they now fall back to Fixel Text. Bookworm's four-card grid scrolled sideways on phones in Ukrainian (two long words in Fixel Display); "замовчуванням" and "Модерований" get a soft hyphen, so the grid fits at 360 and 390 px.

## Check before merging
- English pages at 390 and 1440 px look as before, apart from button text.
- Ukrainian text everywhere renders in Fixel or IBM Plex Mono, never a system font.

---

# Mobile round 1: lighter images and phone fixes (2026-11-20)

Repo: Vladyslav-XD/portfolio · branch main. Built on main after the entry below.

## Why
The mobile audit: heavy PNG and JPG screens, a 17 MB video preloaded on every visit, a QR code nobody can scan on the phone it is shown on, small tap targets, two sticky bars on the coffee audit, long recommendations, and hints that only say "hover".

## Changes
- Images: 62 PNG and JPG files over 300 KB got WebP copies (max 1800 px wide, quality 82–85) and every page now points to the WebP: 160.7 MB → 16.3 MB. Originals stay in the repo. Portraits (built by name in code), og images and the QR code were left as they are.
- My Eco Pharmacy: the landing video no longer preloads (`preload="none"`); the poster is WebP.
- Home, phones only: the WhatsApp QR is hidden (the WhatsApp link stays); footer pills are at least 44 px high; recommendations fold to six lines with a "Read more / Читати далі" button.
- Home, contact modal: close button 44 × 44; autofill for name, e-mail and company; on phones the panel sits at the bottom edge with a compact blue rail.
- Home: both "Let’s Talk" buttons (header and mobile menu) use Hanken Grotesk instead of the browser's default button font.
- Coffee audit, phones only: the severity filter scrolls with the page instead of sticking under the header.
- Hints that said "hover" now say "hover or tap" (EN and UA): home (cat), Bookworm (journey map, columns), Tverdokhlib (anatomy), CHARON (live site).

## Check before merging
- 390 px and 1280 px: home, Bookworm, Race Planner, Language course, Tverdokhlib, CHARON, My Eco Pharmacy, Coffee audit, Art; images load, nothing is blurry at full width.

---

# Pace Tape support page: facts updated to 1.2.1 (2026-11-20)

Repo: Vladyslav-XD/portfolio · branch main. Built on main after the entry below.

## Why
`pace-tape-support.html` still described version 1.0: "collects no personal data", the "Ticker jokes" switch, "Settings › Onboarding › Show again", two languages. Version 1.2.1 is out (November 2026).

## Changes
- Texts only, EN and UA; layout, markup and styles are kept. Every fact comes from the app's EN and UK strings, `pace-tape-privacy.html` or `pace-tape.html`; settings and screens carry the app's own names.
- Version line: "iOS app · version 1.2.1 · November 2026".
- Numbers: the ‹ › step arrows and quick values; the decimal key where a number can have a decimal part; closing the keypad.
- Triathlon: finish time, typing the one you want, locks.
- "Ticker jokes" → the Reduce Motion switch. Tips again: More (…) → How the app works → "Show on screen ›".
- Languages: System language, English, Українська, Deutsch, Français.
- Free: everything is free; the Aid station is a one-off thank-you that unlocks nothing.
- New question in the same markup: "What do I need to run it?" (iPhone, iOS 15 or later).
- Privacy: versions 1.0 and 1.1 send nothing; from 1.2 usage stats only after Yes on the in-app card; More (…) → Settings → Usage stats turns them off; link to the policy. UA heading «Приватність», link «Політика приватності», as the app and the policy page say.
- UA written anew, addressing the reader as «ви», like the policy page.

## Check before merging
- 375 px and 1440 px, EN and UA: the page reads top to bottom, the e-mail and Privacy Policy links work.

---

# Pace Tape catalog rebuilt from pace_tape 1.2.1+12 (2026-11-20)

Repo: Vladyslav-XD/portfolio · branch main. Built on main after the entry below.

## Why
The published catalog was the 1.2.0+9 build. The newest build in `pace_tape/build/widgetbook_site` (19 November 2026, 16:41) comes from the 1.2.1 code: pubspec 1.2.1+12, built just after the last source commit a202fa0; the later commits touch only the lock file and docs.

## Changes
- `pace-tape/widgetbook/`: everything deleted, the whole build copied in unchanged (30 files; only `main.dart.js` differs). The catalog now shows 28 components and 124 use cases.

## Checked
- Headless Chrome, locale en-IE, repo served locally: opening `/pace-tape/widgetbook/` makes 19 requests, all to the site itself, all 200. Opening all 124 use cases adds 11 more, all same-origin. No request to any other host.
- Those 11 are 404s under `fallback-fonts/` (Noto Sans Symbols, Math, KR, SC, TC, HK), the issue known from the 21 October build: the sidebar label "First launch: Drag it ← → or tap it" shows an empty box for the arrow. Not fixed here.
- Tab title "Pace Tape — component catalog"; the accessibility tree holds the catalog from the first frame (no "Enable accessibility" placeholder).
- The privacy sentence on `index.html` ("loads entirely from this site, with no requests to other servers") still holds.

## Not changed
- `pace-tape.html` section 08 still says 27 components and 106 use cases.

---

# Home on mobile: tilt composition, service and principle sheet, full portrait (2026-11-20)

Repo: Vladyslav-XD/portfolio · branch main. Commit b1d2f4c; this entry was added afterwards, written from its diff.

## Why
On phones Vlad wants more interaction on the first screen. He picked the tilt composition. The sayings on the portrait are the principles he works by, not quotes.

## Changes
- `index.html`, the mobile hero (`#vf-hero-m`): the stacked name card, portrait and four service rows are replaced by one composition that fills the first screen: the name block (now the `<h1>`), four service tiles and the portrait, shown whole (`object-fit:contain`, bottom-aligned).
- A bar under it: "Selected Work ↓" (to `#works`) and the chip "↻ Tilt the phone" / «↻ Нахили телефон».
- Tilt: the chip asks for motion access where the browser requires it, then the grid's columns and rows lean with the phone; a second tap turns it off. With a mouse the composition leans towards the pointer. The chip shows its state: "Tilt on ✓", "Tilt is off", "Tilt not available", "Motion reduced" (disabled with reduced motion; nothing moves).
- Bottom sheet (`#vf-mh-sheet`): a service tile opens its number, title and description in the tile's colours. The "Principles" button on the portrait opens "Principle 01 / N" with "Next principle →". "Close ✕" or Esc closes it and focus returns to the opener.
- Removed: "TAP FOR A QUOTE" on the portrait and the tap-to-expand service rows, with their scripts.

## Check before merging
- iPhone Safari: the first screen holds the name, four tiles, the portrait and the bar; tap the chip, allow motion, tilt the phone; tap again to turn it off.
- Each tile opens the sheet in its colour; Principles steps through all principles; Close returns focus.
- EN and UA, light and dark; Reduce Motion: the chip reads "Motion reduced" and nothing moves.
- Desktop layout unchanged above the mobile breakpoint.

---

# Pace Tape page: 1.2.1 screenshots, four weeks, After launch 1.2.1 (2026-11-20)

Repo: Vladyslav-XD/portfolio · branch main. Commit 185aa5b; this entry was added afterwards, written from its diff.

## Why
Pace Tape 1.2.1 came out in November 2026, so the store screenshots were outdated. "Three weeks" from the first sketch to the App Store was wrong; it took four.

## Changes
- `pace-tape.html`, hero: "Version 1.2.1 · November 2026"; the three store screenshots are now the 1.2.1 ones (pool, triathlon, treadmill), EN and UA, with new alt texts.
- Add `assets/images/pace-tape/store-121-1.webp`, `-3`, `-4` and `store-121-uk-1.webp`, `-3`, `-4`.
- "three weeks" → "four weeks" in the heading, the paragraph under it and the results tile (3 → 4).
- Results line: "1.2.1 in November 2026" added after 1.2.0.
- After launch: new block "Two weeks later: version 1.2.1." with its intro and "WHAT’S NEW IN 1.2.1 · NOV 2026" (six items: Step arrows, Drag hint, VoiceOver, Finish time, Pool, Aid station).

## Check before merging
- 375 px and 1440 px, EN and UA: the three screenshots load and swap with the language; the six 1.2.1 items sit in three columns on desktop.
- No "three weeks" left on the page.

---

# Beyond the desk: Amsterdam Marathon 2026, sub-3 (2026-11-06)

Repo: Vladyslav-XD/portfolio · branch main. Prepared on 2026-11-06 against `index.html` at 3a48314; merged on 2026-11-19 onto ebb2265 (three-way merge, no conflicts), so the later header About and APPROACH changes stay.

## Why
Amsterdam Marathon, 18 Oct 2026: 2:52:09 (the time on the Marathon Photos overlay). A new PB and the sub-3 goal reached, while the home page still said "3:04:14 is the number to beat" and showed London as the PB.

## Files
Add:
- `assets/images/home/end-amsterdam-joy.webp` (1067 × 1600) and `end-amsterdam-finish.webp` (1270 × 1600, cropped around the runner, so the timing box is outside the frame): Marathon Photos shots.
- `assets/images/home/end-amsterdam-run.webp`, `end-amsterdam-bell.webp`: posters for the two clips (540 × 960).
- `assets/video/home/end-amsterdam-run.mp4` (4.6 s, 0.8 MB) and `end-amsterdam-bell.mp4` (6 s, 1 MB): H.264, 540 × 960, no audio track, moov first. Cut from two phone clips: running past the I amsterdam letters, and the PB bell after the finish (zoomed in on the stage).

Replace:
- `index.html`: see below.
- `sitemap.xml`: lastmod 2026-11-19 for `/` (the day it went in).
- `CHANGELOG.md`: this entry on top of the current file.

## index.html — Beyond the desk
- **Intro**: "Two Majors are done, the three-hour wall came down in Amsterdam (2:52:09), and Gibraltar is still waiting." UA: «…стіна трьох годин упала в Амстердамі (2:52:09)…».
- **The Sub-3 project chart**: new first row AMSTERDAM · NETHERLANDS, PB chip, 2:52:09. The bar stops left of the 3:00:00 line (76.51 % of the row) and draws in over 1.6 s when the section opens (instant with reduced motion). London keeps 3:04:14 without the PB chip. Note: "…Amsterdam, my best, stops 7 min 51 sec short of it."
- **Album**: Amsterdam is the first entry (12 entries), 4 frames: run clip → arms wide → 25 m to the finish → PB bell clip. Captions "AMSTERDAM MARATHON · PB · SUB-3 / 02:52:09 / 7 min 51 sec under the three-hour wall." and, on the bell clip, "Personal best? Then you ring the bell." London's caption loses "· PB". New red square first in the index row; counter 01 / 12.
- **Clips**: muted, loop, `preload="none"`. A clip's file loads only when its frame is shown, plays only while the album is on screen and the tab is visible, and pauses otherwise. Reduced motion: poster only. Posters load with the entry (current ± 1, like the photos).
- World Marathon Majors unchanged (Amsterdam is not a Major): 2 / 6.

## Check before merging
- Home → More about me → Beyond the desk: the album opens on Amsterdam and the run clip plays (iPhone Safari too; Low Power Mode shows the poster). → steps through the 4 frames, the bell clip plays. Captions in EN and UA.
- The Amsterdam bar draws in and stops left of the red line; hovering the Amsterdam row opens its entry.
- 375 px and 1440 px, light and dark.

---

# Home page: degree name in English in the UA text (2026-11-19)

Repo: Vladyslav-XD/portfolio · branch main. Built on main after commit 29b259b.

## Why
The UA APPROACH paragraph read «взаємодію людини з комп’ютером (MSc з комп’ютерних наук, 2027)», with «комп’ютер» twice in a row. Vlad chose to keep the degree name in English, as the old «(MSc у HCI, 2026)» did, and to keep the "human-computer interaction" lens as it is.

## Changes
- `index.html`, the UA APPROACH paragraph (desktop grid block and phone card): «(MSc з комп’ютерних наук, 2027)» → «(MSc у Computer Science, 2027)». EN is unchanged.

## Checked
- Desktop grid at 912, 1024, 1180, 1366, 1440, 1536 and 1900 px: the new UA text takes the same number of lines as the previous one at every width, and no line is cut off.

---

# Home page: MSc in Computer Science, 2027 (2026-11-07)

Repo: Vladyslav-XD/portfolio · branch main. Built on main after commit cef130a.

## Why
Vlad: the home page should say "MSc in Computer Science, 2027" instead of "MSc in HCI, 2026".

## Changes
- `index.html`, the APPROACH paragraph (desktop grid block and phone card): "(MSc in HCI, 2026)" → "(MSc in Computer Science, 2027)"; UA "(MSc у HCI, 2026)" → "(MSc з комп’ютерних наук, 2027)". The rest of the paragraph is unchanged.

## Checked
- Desktop grid at 912, 1024, 1180, 1366, 1440, 1536 and 1900 px, EN and UA: the paragraph takes at most 6 lines, as the UA text already did at those widths, and no line is cut off by the block's fixed height.
- 375 px, EN and UA: the card grows with the text, no horizontal scroll.

---

# Pace Tape: unused developer portraits deleted (2026-11-07)

Repo: Vladyslav-XD/portfolio · branch main. Built on main after commit 4aa74f8.

## Why
`assets/images/pace-tape/vlad-black-smile.webp` and `vlad-yellow-smile.webp` served only the "About the developer" block, removed in 7163e97. Vlad said to delete them.

## Changes
- The two WebP files (77 KB and 64 KB) are deleted. Nothing in the repo referenced them.

## Checked
- `pace-tape.html` live: no failed image requests; both old URLs return 404.

---

# One theme/language row in the mobile menu (2026-11-06)

Repo: Vladyslav-XD/portfolio · branch main. Built on main after the entry below.

## Why
On `pace-tape.html`, `mocktail-finder.html` and `coffee-audit.html` the mobile menu showed two theme/language rows: the page's own "☾ Theme · EN / UA" row and the "THEME · LANGUAGE" row that `vf-shared.js` adds to every project page's menu. The other project pages have only the shared row.

## Changes
- The three pages: the page's own row (two `data-proxy` buttons) and its script (`syncProxy`, the click proxies, the delayed syncs) are removed. The shared row stays, in the same place above Let's Talk.

## Checked
- 375 px, each page: the menu reads Work · About · Paintings · THEME / LANGUAGE · Let's Talk (UA: Роботи · Про мене · Картини · ТЕМА / МОВА · Зв'язок); the theme button switches to dark and its icon follows; the language button switches to Ukrainian and back; no console errors.

---

# About in the project page headers (2026-11-06)

Repo: Vladyslav-XD/portfolio · branch main. Built on main after the entry below.

## Why
The home page header has Work · About · FAQ · Paintings; the project pages had only Work · Paintings, so About disappeared as soon as a project opened. About left every header on 2026-09-04 (af8680a) and came back only on the home page on 2026-09-18 (8617641).

## Changes
- 11 project pages (bookworm-community, charon, coffee-audit, drug-dozy, language-course, mocktail-finder, my-eco-pharmacy, pace-tape, race-planner, smart-school, tverdokhlib): "About" / «Про мене» after Work in the desktop nav and in the mobile menu, linking to `index.html#about`, in the Work link's style.
- `index.html`: arriving at `index.html#about` (soft navigation or a full load) opens "More about me" and scrolls it below the header, as the home page's own About link does; `#about` gets `scroll-margin-top:64px` for the browser's own jump to the anchor.

## Not changed
- `art.html` keeps its "Personal" link to the same section.
- The privacy and support pages keep Work · Paintings (Vlad, 2026-11-06): they are service pages the App Store sends people to; they need an answer, not the author.

## Checked
- The 11 pages at 912 px (the narrowest desktop header), EN and UA: one row, nothing past the right edge; at 375 px the mobile menu lists Work, About, Paintings.
- About from a project page (desktop nav and mobile menu), a full load of `index.html#about`, and the home page's own About: "More about me" opens with its top 64 px below the top of the window.

---

# Pace Tape page: no "About the developer" block (2026-11-06)

Repo: Vladyslav-XD/portfolio · branch main. Built on main after commit 28edd7f.

## Why
Vlad: the case study does not need a block about the developer (added in 7c32fd0).

## Changes
- `pace-tape.html`: the `#developer` section (portrait, "Made by Vlad Filon.", two lines, "Go to my portfolio →") and the five CSS rules that served only it are removed. The hero now leads straight into the case-study band.

## Not changed
- `assets/images/pace-tape/vlad-black-smile.webp` and `vlad-yellow-smile.webp` are no longer used; left in place until Vlad says to delete them.

## Checked
- 375 px and 1440 px, light and dark: the hero runs into the case-study band, no horizontal scroll.

---

# Pace Tape case: design system numbers for 1.2 (2026-11-06)

Repo: Vladyslav-XD/portfolio · branch main. Built on main after commit 86f2410.

## Why
Section "08 / Design system" on `pace-tape.html` still showed 20 components, 34 states and 48 reference screenshots, and listed the coach tips, which 1.2 removed. The catalog rebuilt in 86f2410 has 27 components and 106 use cases.

## Changes
- `pace-tape.html`, section 08 only, EN and UA: 27 components; 106 use cases (was "states"; UA «сценаріїв»); 185 reference screenshots (the PNGs in pace_tape `screenshots/`). Layer 3 list: "tips and guide, More menu, consent card" instead of "coach tips", and "aid station" added (UA «підказки й путівник, меню «…», картка згоди», «пункт харчування»).

## Checked
- Section 08 at 1440 px and 375 px, EN and UA: the four number tiles and the layer 3 card, no horizontal scroll.

---

# Pace Tape catalog rebuilt from pace_tape 1.2.0+9 (2026-11-06)

Repo: Vladyslav-XD/portfolio · branch main. Built on main after commit 456c415.

## Why
The published catalog was built on 15 October from pace_tape f39b1a9, before 1.2: 21 components, 56 use cases. Pace Tape 1.2.0 went live on 5 November.

## Changes
- `pace-tape/widgetbook/`: replaced as a whole by `build/widgetbook_site` from pace_tape 6bce443 (1.2.0+9), built 6 November 2026; the old contents were deleted first. 30 files, 13 MB. Only `main.dart.js` and `assets/NOTICES` differ: the loader, the index page, the fonts and CanvasKit are the same files.
- 27 components, 106 use cases. New with 1.2: the More menu, the usage-stats consent card, treadmill and outdoor run, the pool line, Σ Finish as input and the locks.
- Tab name unchanged: "Pace Tape — component catalog".

## Checked
- Served locally under `/pace-tape/widgetbook/` in Chromium: it loads, the tab reads "Pace Tape — component catalog", `lang="en"`, no service worker, every request goes to the site's own host. The navigation footer reads "27 Components • 106 Use-cases"; Screens → MoreMenu → Open draws the menu (Aid station, Rate Pace Tape, How the app works, Settings), from the tree and from a deep link.

## Not changed
- `pace-tape.html` §08 still says "20 components · 34 states · 48 reference screenshots" and lists coach tips and the launch intro in layer 3. The catalog now has 27 components and 106 use cases. Copy change left to Vlad.

---

# Pace Tape page: the app first, then the case; facts updated to 1.2.0 (2026-11-05)

Repo: Vladyslav-XD/portfolio · branch main. Built on main at e65d626. Copy this folder over the repo root, keeping the paths. Nothing needs deleting.

## Why
The App Store "Developer Website" link opens `pace-tape.html`. App users landed straight in a long design case, which is written for recruiters, design teams and clients. The page also still described version 1.0 (EN + UK only, no data collected); 1.2.0 (5 Nov 2026) has four languages and usage stats only with consent.

## Files
Add:
- `assets/images/pace-tape/vlad-black-smile.webp`, `vlad-yellow-smile.webp`: the home-page portraits (`assets/images/home/portrait-*-smile.png`, ~1 MB each) as transparent WebP, same size (77 KB and 64 KB).

Replace:
- `pace-tape.html`: see below.
- `CHANGELOG.md`: this entry on top of the current file.

Edit:
- `sitemap.xml`: lastmod 2026-11-05 for `pace-tape.html`.

## pace-tape.html
- **Hero = the app**: slogan "Calculate first, suffer later.", one-line pitch, four benefits (Simple · Clear · Fast · Honest, from the App Store text), App Store button, Support, Privacy, "Free · iPhone, iOS 15 or later · English, Українська, Deutsch, Français", three store screenshots (a swipe row below 900 px) and "Explore the design case study ↓" (anchor `#case-study`).
- **About the developer** (new, `#developer`): portrait (black shirt on yellow in the light theme, yellow shirt on ink in the dark), two lines, "Go to my portfolio →" (index.html).
- **Case-study intro** (new, `#case-study`, stone band): Role / Platform / Tools / Who wrote the code, moved from the hero (Platform now EN · UK · DE · FR), and the Widgetbook link.
- **02 Research**: Pace Tape row — optional tip; "Not linked to you · usage stats only with consent · works offline"; EN, UK, DE, FR; note "Pace Tape row: version 1.2.0". Summary line and the SWOT strength follow.
- **Key decision 01**: "Free. No ads, no login. Usage stats only with consent (since 1.2.0)."
- **11 Results**: the line names 1.2.0 and consent-based stats; "It has only just gone live" removed.
- **12 What's next → After launch**: what shipped in 1.2.0 (the App Store release notes) and what is still in the backlog (Android, Spanish and Polish, the drag-direction test). The "Launch intro" and "Listening to runners" cards and the install-path lesson are removed.

## Not changed
- `pace-tape-support.html` still says version 1.0, English or Українська only, "collects no personal data", the "Ticker jokes" switch and "Settings › Onboarding › Show again".
- The App Store listing shows "Language: English" only; worth checking CFBundleLocalizations (en, uk, de, fr) in the app's Info.plist.

## Check before merging
- 1440 px and 375 px, EN and UA, light and dark: hero, portrait swap with the theme, screenshot swipe row on a phone.
- "Explore the design case study ↓" lands on the stone band below the sticky header; "Go to my portfolio →" opens the home page.
- Home → Pace Tape row (soft navigation): the page mounts with theme, EN / UA and music working.

---

# Pace Tape 1.2: Privacy Policy, usage stats only with consent (2026-10-29)

Repo: Vladyslav-XD/portfolio · branch main. Committed as e65d626, on main after 3a48314.

## Why
Version 1.2 of Pace Tape adds usage stats (PostHog EU Cloud), sent only after the user taps Yes on a consent card, and the Aid station tips. The page still said "no analytics" and "no internet connection", and App Review reads the Privacy Policy URL.

## Changes
- `pace-tape-privacy.html`: effective date 29 October 2026 (app version 1.2); meta/og description: usage stats only with consent. New sections "Calculations stay on your device", "Usage stats (version 1.2 and later)" (nothing stored or sent before Yes; consent as the legal basis, GDPR Art. 6(1)(a) and ePrivacy Art. 5(3) / Irish S.I. No. 336 of 2011; what is sent and what is never sent; IP addresses discarded, no location worked out; retention up to one year; PostHog as processor; how to withdraw), "Purchases", "Your rights" (withdrawal, GDPR Art. 11, the Irish Data Protection Commission); "No internet connection" removed; stored-data list now names Reduce Motion, the answer about usage stats, seen tips and the tip state; "What the app does not do" says no tracking across apps or sites instead of "no analytics"; "Children" says stats go only after Yes and asks under-16s to check with a parent or guardian; version history line under "Changes to this policy". EN (`data-en` and default text) and UA (`data-ua`).

## Checked
- Live page in EN and UA after the push (29.10.2026). Versions 1.0–1.1 are covered by the sentence "Versions 1.0 and 1.1 send nothing."

---

# Mocktail Finder 1.2: Privacy Policy and Support rewritten (2026-10-22)

Repo: Vladyslav-XD/portfolio · branch main. Built on main after commit 3a48314.

## Why
Version 1.2 of the app adds one-time in-app purchases (Pro, six recipe collections, tips), Ukrainian, and an offline catalogue: the free recipes are now built into the app, so it no longer requests anything from TheCocktailDB or Unsplash. Both pages still described version 1.0.

## Changes
- `mocktail-finder-privacy.html`: effective date 22 October 2026; new sections "Works offline" (no requests of our own; note that 1.0–1.1 loaded the catalogue from TheCocktailDB) and "Purchases" (handled by the App Store, we see no payment details, only the purchase state is stored on the device); "Information sent over the internet" removed; stored data now lists My Bar, the shopping list, language, theme and purchase state; "Sharing" covers "Share as card". EN (`data-en` and default text) and UA (`data-ua`).
- `mocktail-finder-support.html`: header "version 1.2"; new FAQ entries: internet not needed, what Pro is, collections and "Everything", restoring purchases, failed or "waiting for approval" purchases (refunds via Apple), tips, language and theme in About, "Bartender school"; "Recipes won't load" and the sun/moon theme entry removed; "Is the app free?" updated.

## Check before merging
- Both pages at 375 px and 1440 px, EN and UA, light and dark: headings, lists, the mailto link and the Privacy Policy link.
- Publish before the 1.2 App Store submission (App Review reads the Privacy Policy URL); until 1.2 is released, the "Works offline" section's last sentence covers users still on 1.0–1.1.

---

# Privacy text: the catalog no longer loads from Google (2026-10-22)

Repo: Vladyslav-XD/portfolio · branch main. Built on main after commit 767cd72.

## Why
The privacy modal on `index.html` said the Pace Tape component catalog "loads the Flutter web engine from Google’s servers (gstatic.com)". Since f7d299f it makes no request to any other host (checked live on www.vladfilon.com on 2026-10-22: 15 requests, all to the site itself).

## Changes
- `index.html`, privacy modal, Analytics paragraph, one sentence in EN (`data-en` and the default text) and UA (`data-ua`):
  - EN: "The Pace Tape component catalog (/pace-tape/widgetbook/) loads entirely from this site, with no requests to other servers."
  - UA: "Каталог компонентів Pace Tape (/pace-tape/widgetbook/) повністю завантажується з цього сайту, без запитів до інших серверів."
- The sentence speaks only about the catalog. Every other page still loads its fonts from Google Fonts (fonts.googleapis.com, fonts.gstatic.com), which the modal doesn't mention; that is left to Vlad.

## Check before merging
- Home → Privacy: the Analytics paragraph has the new sentence in EN, and in UA after switching the language.

---

# Pace Tape catalog rebuilt from pace_tape f39b1a9 (2026-10-15)

Repo: Vladyslav-XD/portfolio · branch main. Built on main after commit 426513d.

## Why
The catalog added in 426513d still had Flutter's default name ("pace_tape_widgetbook"). It loaded an emoji font from fonts.gstatic.com on start (the entry below says it made no request to another host; it did, for the emoji on Widgetbook's welcome screen). Screen readers saw nothing until a hidden "Enable accessibility" button was pressed, and it registered a service worker that could keep serving a stale copy.

## Changes
- `pace-tape/widgetbook/`: replaced as a whole by `build/widgetbook_site` from pace_tape commits 086bc47 and f39b1a9, not merged, so files the new build no longer has are deleted. 30 files, 13 MB.
- Tab name "Pace Tape — component catalog". The catalog's own home page shows that title and the one-line description instead of Widgetbook's welcome screen (no emoji, no links to widgetbook.io).
- No third-party requests: the engine's fallback fonts point at this site. A headless Chrome pass in the app repo over every use case, in four languages, light and dark, saw only the site's own host and no errors (163 requests).
- Screen readers: the semantics tree is built on load, and the navigation tree stays readable when a use case is open. The page language stays English, while the uk/de/fr previews carry their own `lang`.
- Removed: Poppins (3 files, 459 KB, unused) and `flutter_service_worker.js`.

## Not changed
- The privacy modal on `index.html` still says the catalog loads from Google's servers (see the entry below). The catalog now makes no request to Google at all. Copy change left to Vlad.
- No service-worker clean-up is needed: the worker the 426513d copy registered was Flutter 3.47's clean-up worker. It cached nothing and had no fetch handler; on activation it unregistered itself and reloaded the page, so no visitor keeps it or an old copy from it.

## Check before merging
- Pace Tape case page → component catalog: the tab reads "Pace Tape — component catalog", and the home page shows the title and the description.
- DevTools → Network on `/pace-tape/widgetbook/`: only www.vladfilon.com.
- VoiceOver in Safari: the navigation tree is read without pressing anything. With a Ukrainian preview open, the menu is still read in English.

---

# Validator clean: Fixel fonts, Widgetbook catalog, local scratch skipped (2026-10-14)

Repo: Vladyslav-XD/portfolio · branch main. Built on main after commit 34bad2c.

## Why
`node scripts/validate-static-site.mjs` failed on main: 12 errors from the gitignored `_to_delete/` scratch folder, the Fixel `@font-face` files of `pace-tape.html`, which were never in the repo, and the hero link to `/pace-tape/widgetbook/`, which was never deployed (both 404 on www.vladfilon.com).

## Changes
- `scripts/validate-static-site.mjs`: skips `_to_delete/` (e2ac67c).
- `assets/fonts/FixelText-Medium.woff2`, `FixelText-Bold.woff2` (84 KB each) and `Fixel-OFL.txt`: from the Pace Tape app (`assets/fonts/fixel/`, the same files the app ships), converted from OTF to WOFF2 with fontTools, glyphs unchanged. Fixel is MacPaw's open font, SIL OFL 1.1, no Reserved Font Name. Decision 05 on `pace-tape.html` ("Settings · Haptics · Ticker jokes", EN and UK) now renders in Fixel instead of falling back to Hanken Grotesk / the system font. Only weight 500 is used, so the browser never downloads Bold.
- `pace-tape/widgetbook/`: the Pace Tape component catalog, copied unchanged from the app repo's site build (`tool/build_widgetbook.sh --site`, built 2026-10-09; 34 files, 13 MB). Base href `/pace-tape/widgetbook/`; CanvasKit is served from the site, so it makes no request to another host. Its fonts (Fixel, Sofia Sans, Poppins, Roboto) carry their licences in the font metadata. To update it, rebuild in the app repo and replace the folder.
- `scripts/validate-static-site.mjs`: links to `pace-tape/widgetbook/` are still checked, but the folder's minified Flutter code is not scanned (the patterns misread it as 10 broken references).

## Not changed
- Privacy modal on `index.html` still says the catalog "loads the Flutter web engine from Google's servers (gstatic.com)". The build in this folder does not; the sentence is now stricter than needed. Copy change left to Vlad.

## Check before merging
- `pace-tape.html`, decision 05: the sample line is in Fixel in EN and UK; no 404 for `assets/fonts/` in the network panel.
- `pace-tape.html` hero → "Component catalog (Widgetbook) ↗" opens `/pace-tape/widgetbook/` in a new tab; deep link `/pace-tape/widgetbook/#/?path=calculator/keypad/clock` opens the keypad case; theme and locale addons work.

---

# Page titles and page language (2026-10-14)

Repo: Vladyslav-XD/portfolio · branch main. Built on main after commit e2ac67c.

## Why
- Nine case pages had no `<title>`: the browser tab showed the address, and screen readers announced no page name (WCAG 2.2 · 2.4.2 Page Titled).
- Thirteen pages had no `lang` on `<html>`, and switching to Ukrainian set `lang="ua"`, which is a country code, not a language. Screen readers kept reading Ukrainian text with the English voice (WCAG 2.2 · 3.1.1 Language of Page).

## Changes
- `<title>` added to `art.html`, `bookworm-community.html`, `charon.html`, `drug-dozy.html`, `language-course.html`, `my-eco-pharmacy.html`, `race-planner.html`, `smart-school.html`, `tverdokhlib.html`. Each one is the page's own `og:title`: no new copy. Soft navigation already reads `head > title`, so tab names also update without a reload.
- `<html lang="en">` on every page that lacked it (all of them open in English): `art`, `bookworm-community`, `charon`, `coffee-audit`, `drug-dozy`, `index`, `language-course`, `mocktail-finder`, `my-eco-pharmacy`, `pace-tape`, `race-planner`, `smart-school`, `tverdokhlib`. The `*.dc.html` fragments are not touched.
- Ukrainian now sets `lang="uk"` (`vf-shared.js`, `index.html`, `art.html`). The switch's own value stays `ua`, so the `data-ua` copy and every `=== 'ua'` check work as before.
- Code that reads the page language follows: `vf-music.js` (button label "Музика"), `coffee-audit.html` (`html[lang="uk"]`, the phone label "НА ЦЬОМУ САЙТІ"). `pace-tape.html` already accepted both. `index.html` already checked for `uk`, so the hint under the phone hero quote now reads "ЩЕ →" in Ukrainian; before, it always said "NEXT →".
- `vf-analytics.js`: the Clarity `lang` tag and the `lang_toggle` event still send `ua`, so old and new reports match.

## Check before merging
- Every case page: the browser tab shows the page name, also after moving between pages from the home page.
- EN → UA → EN on the home page, a case page and `art.html`: `<html lang>` goes `en` → `uk` → `en`; the music button reads "Музика" in UA.
- Phone, home in UA: tap the hero quote, the hint reads "ЩЕ →".
- VoiceOver in Safari on a case page in UA: the Ukrainian text is read with a Ukrainian voice.

---

# Handoff — Beyond the desk album, image protection, IT Smart School page, NDA rows (2026-10-14)

Repo: Vladyslav-XD/portfolio · branch main. Built on main as of 2026-10-14 (`index.html` and `sitemap.xml` on main were checked against this package's base: no other changes). Copy this folder over the repo root, keeping the paths. One file is deleted (see Delete).

## Files
Add:
- `assets/js/vf-protect.js`: blocks the context menu ("Save image as…"), drag-to-desktop and the iOS / Android long-press menu on every img, video and canvas. A deterrent, not DRM: screenshots still work. Text stays selectable. Its listeners are added before any page mounts, so vf-nav.js never treats them as page-scoped (they survive soft navigation).
- `assets/images/smart-school/`: 5 screens, WebP, 2000 px wide.
- `assets/images/home/end-*.webp`: 16 photos for the Beyond the desk album, WebP, max 1600 px.

Replace:
- `index.html`: see below.
- `smart-school.html`: the IT Smart School case. It replaces the old 4.6 MB bundled export of the same page. Same header as the other cases (music toggle, no Blog); vf-nav.js before support.js and vf-shared.js in the helmet, like the other design-code pages. Phones (≤ 700 px) get the layout rules of the previous page back: the hero and the grids stack in one column, the user-flow steps stay in two. Without them the two-column hero widened the page to ~550 px and the hero screenshot shrank to ~20 px. The design-process cards now stack too; on the previous page they stayed in two columns and were cut off at the right edge.
- `sitemap.xml`: lastmod 2026-10-14 for `/` and `smart-school.html` (the entry already existed).

Delete:
- `scripts/repair-smart-school-bundle.mjs`: it patched the analytics tag inside the old bundled export. The new `smart-school.html` has no bundle, so the script no longer applies and would throw on it.

Edit, one line right before `</head>` (not in this package, so nothing else in these files is overwritten): `art.html`, `bookworm-community.html`, `charon.html`, `coffee-audit.html`, `drug-dozy.html`, `language-course.html`, `mocktail-finder.html`, `mocktail-finder-privacy.html`, `mocktail-finder-support.html`, `my-eco-pharmacy.html`, `pace-tape.html`, `pace-tape-privacy.html`, `pace-tape-support.html`, `race-planner.html`, `tverdokhlib.html`:
`<script src="./assets/js/vf-protect.js" defer></script>`

`404.html`: the same line with a root path, `<script src="/assets/js/vf-protect.js" defer></script>`, and the favicon and `vf-analytics.js` paths changed to `/assets/...` too. The host serves this page at any missing URL, nested ones included: on `/a/b` a relative `./assets/...` resolved to `/a/assets/...` and got the 404 page back instead of the file, so the favicon, analytics and protection never loaded there. The page's "Restore balance" button already goes to `/`.

## index.html
- **Work list**: rows 13 Pharmacy Prescription Reservation and 14 MARI CRM show "UNDER NDA" / "ПІД NDA" in the empty READ slot (muted, row ink on hover, under the title on mobile). MARI CRM year 2026 → 2025.
- **Beyond the desk → album** (11 entries): London, Chicago, Fastlane 10K Dublin, Lake Orta, Oceanman Stari Grad, Oceanman Kyiv 5 km, Oceanman Kyiv finish + relay, KropSwim, Dzharylhach → Skadovsk, with Mykhailo Romanchuk, Dnipro winter 2024.
  - Navigation: ← / → buttons, a row of colour squares (hidden below 520 px), counter, click on the photo = next, swipe, ← / → keys. The event chips in the data column still open their entry.
  - Entries with several frames show dots; Kyiv and Skadovsk switch the caption with the frame. Skadovsk frame 4 links to `my-eco-pharmacy.html`.
  - Photos load lazily (current entry ± 1). Chicago gets the line "Retrospective in progress." Intro paragraph: one sentence about the arrows.
- **The Sub-3 project chart**: the track is the goal (3:00:00, red line); each bar is the finish time from zero, the part past the line in light red. Label row "CITY · country", PB chip + time. Axis under the bars: 0:00:00 … 3:00:00.
- **Selected open water chart**: sorted by distance; "City · water" (Gozzano · Lake Orta, Stari Grad · Adriatic Sea, Skadovsk · Black Sea, Kyiv · Dnipro River); PB chip + time on 14.5, 10 and 5 km; distance at the end of the bar; axis 0 km … 22 km (Gibraltar). UA uses the decimal comma (14,5).

## Check before merging
- Home → More about me → Beyond the desk: arrows, squares, swipe on a phone; all 16 new photos load; captions in EN and UA.
- Right-click / long-press a photo on any page (including after a soft navigation): no "Save image" menu.
- Home row 10 → `smart-school.html` opens; theme, EN / UA and the music keep working. At 375 px it is one column and nothing is cut off at the right edge.
- 375 px and 1440 px, light and dark.
- A nested missing URL such as `/a/b`: the 404 page shows its favicon, and its scripts load without errors.

---

# Handoff — soft navigation (2026-10-02)

Repo: Vladyslav-XD/portfolio · branch main. Built on main after commit 65ec355.

## Why
The music toggle (vf-music.js) kept the position between pages but could not resume after a page change: Safari, Firefox and often Chrome block sound on a freshly loaded page until the visitor taps it. The fix removes the reload itself.

## Files
Add:
- `assets/js/vf-nav.js`: soft navigation. A click on an internal link fetches the page, swaps the `<x-dc>` template and the `data-dc-script` logic, updates title / meta / `<html lang>`, calls `window.__dcBoot()` (the design-code runtime remounts the page) and pushes the URL. The window never reloads, so the header music keeps playing on every page, in every browser.

Replace (one line in `<head>`, right before `support.js`): `art.html`, `bookworm-community.html`, `charon.html`, `coffee-audit.html`, `drug-dozy.html`, `index.html`, `language-course.html`, `mocktail-finder.html`, `my-eco-pharmacy.html`, `pace-tape.html`, `race-planner.html`, `tverdokhlib.html`:
`<script src="./assets/js/vf-nav.js"></script>`

## How it behaves
- Only root-level `*.html` links on the same origin are intercepted. Links with `target`, `download`, modifier keys, `data-no-soft`, `.dc.html`, folders (`/pace-tape/widgetbook/`) and in-page anchors are left to the browser.
- Pages without the runtime (`*-privacy.html`, `*-support.html`, `smart-school.html`, `404.html`) are not design-code pages: the script sees that and falls back to a normal navigation. Any other failure (network, missing `<x-dc>`) also falls back to a normal navigation, so the worst case is today's behaviour.
- Back / forward work (`popstate`), scroll positions are restored, `index.html#cta` and `#works` links scroll to the section after the swap.
- Per page the script unmounts the old React root, removes the window/document listeners and intervals the page logic and `VFChrome` added, and disables the previous page's `<helmet>` styles (the runtime appends them to `<head>` and never removes them).
- Pages are prefetched on hover and cached for 10 minutes.
- Language and theme behave exactly as on a fresh load of each page (`<html lang>` is reset per page); nothing new is stored.

## Check before merging
- Play the music on the home page, open any case study: the music does not stop (Safari, Chrome, Firefox, iPhone).
- Back and forward buttons, "Start a project →" (index.html#cta) and "← Back to works" from a case.
- Privacy / Support pages still open (normal navigation).
- Theme, EN/UA, hover rows and the mobile menu on the page you arrived at.
- Vercel Analytics and Clarity still count page views after a soft navigation (both track `pushState`; confirm in the dashboards after a day).

---

# Handoff — Pace Tape case, home row, music toggle (2026-10-01 / 02)

Repo: Vladyslav-XD/portfolio · branch main. Copy this folder over the repo root, keeping the paths. Nothing needs deleting.

## Files

Add:
- `pace-tape.html`: the full case study, at the new URL `/pace-tape.html`.
- `assets/images/pace-tape/`: 38 images. PNGs were converted to WebP, the TestFlight and Figma shots are JPEG.

- `assets/js/vf-music.js`: the header music toggle (new).
- `assets/audio/vf-theme.mp3`: the track (new). MP3 192 kbps, 4:34, 6.6 MB.

Replace (all built on main as of 2026-10-02):
- `index.html`: Work row 01, the other rows renumbered, one Privacy sentence, music toggle in the header.
- `sitemap.xml`: one new entry, `https://www.vladfilon.com/pace-tape.html` (lastmod 2026-10-01).
- Music toggle in the header only (no other change): `art.html`, `bookworm-community.html`, `charon.html`, `coffee-audit.html`, `drug-dozy.html`, `language-course.html`, `mocktail-finder.html`, `mocktail-finder-privacy.html`, `mocktail-finder-support.html`, `my-eco-pharmacy.html`, `pace-tape-privacy.html`, `pace-tape-support.html`, `race-planner.html`, `tverdokhlib.html`.

## pace-tape.html

- **Hero**:
  - Status chip "Live on the App Store" / "Уже в App Store", plus "Released 1 October 2026".
  - Links:
    - App Store button → apps.apple.com/app/id6815571424 (drawn in the site's style, not Apple's badge);
    - Privacy → `pace-tape-privacy.html`;
    - Support → `pace-tape-support.html`;
    - Component catalog (Widgetbook) ↗ → `/pace-tape/widgetbook/`, opens in a new tab.
- **Catalog**: linked from the hero only. The case has no catalog section and no screenshots of it.
- **08 Design system**: retitled "Figma ↔ code". The "From the catalog" screenshot grid is removed.
- **Timeline**:
  - "How it was built" ends with "1 OCT · Version 1.0 released" / "1 ЖОВТ · Версію 1.0 випущено".
  - The launch list in 05 TestFlight ends the same way.
- **10 How it was built**: 9-card timeline (two rows on desktop, sideways scroll below 1100 px) ending with 1 OCT · Version 1.0 released; "about three weeks" intro; the 3.5-hours claim removed.
- **11 Results**: line under the title (version, release date, 173 countries, no ads/account/data) + 4 tiles: 3 weeks · 1 day · 0 rejections · 139 tests.
- **12 What’s next** (new, before the CTA): 1.0.1 backlog — launch intro fix, runner feedback, more languages, Android.
- **Results / CTA**: real App Store links instead of the placeholders.
- **Meta**: `<meta name="description">` and `og:description`, facts only. og:image is the shared `assets/meta/og-cover.png`.
- **Next project**: Mocktail Finder.
- **EN/UA** on every text (data-en / data-ua). Light and dark both work.
- **Mobile**: "SWIPE SIDEWAYS ← →" hint above the competitor table (below 1000 px); build-1 / after screenshots in 07 stack one above the other below 520 px (max 240 px wide).

## index.html

- **Work row 01 — Pace Tape** (yellow hover): pace calculator for swim, bike, run and triathlon, designed, built and released on the App Store.
  - Type: "iOS app · App Store".
  - Hover details:
    - Role: Design engineer;
    - Tools: Illustrator · Figma · Claude Design · Flutter · Claude Code · Widgetbook;
    - Key features: pace, speed and finish time for swim, bike and run, triathlon total with transitions, EN/UA, light / dark theme, no ads, no account.
- **Other rows**: shifted to 02–14. To keep six rows above "Expand all projects", Language Course (now 07) moved into the expandable part.
- **Privacy modal → Analytics**: added "The Pace Tape component catalog (/pace-tape/widgetbook/) loads the Flutter web engine from Google's servers (gstatic.com)." with its UA version. "Last updated" changed to October 2026.

## Music toggle (every page with the site header)

- Pill in the header: after the last nav link, before ☾ and EN / UA. Below 900 px it sits left of MENU; below 640 px only the bars (the label is the accessible name).
- States: Music / Music on / Tap to play · Музика / Музика грає / Натисни, щоб грала. Spec: `Music Toggle.dc.html` in the design project.
- **Live.** `TRACK = 'assets/audio/vf-theme.mp3'`, `VOL = 0.4` (the track is loud, −14.7 LUFS; 0.6 was too much for a background). The file starts at the track's loop point, so `loop` closes the circle without a gap; the piano ending runs into the intro.
- Storage: localStorage `vf-music` = on | off; sessionStorage `vf-music-pos` (seconds). The Privacy modal on `index.html` has one sentence about it, EN and UA.

## Not in this package

- `/pace-tape/widgetbook/`, the Flutter web build of the catalog. The hero link expects it at that path.
- Scripts are unchanged and not included: `assets/js/support.js`, `vf-shared.js`, `vf-analytics.js`.
- `404.html` has no site header, so no toggle.

## Check before merging

- 375 px and 1440 px, EN and UA, light and dark.
- Links: App Store, Privacy, Support, Widgetbook (new tab), Next → mocktail-finder.html.
- Home: row 01 hover, rows 02–06 visible, "Expand all projects" reveals 07–14.
- Every page: music pill after the last nav link (left of MENU on mobile), toggles on/off, label follows EN/UA, sound plays, and it continues from the same position after a page change (Safari may show "Tap to play" until the next tap).
