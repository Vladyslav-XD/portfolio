# Deployment notes

The site is built into `dist/` and only `dist/` is deployed. Vercel reads `vercel.json`:

- **Build command**: `node build/build.mjs`, then the quality, unit and static tests. If the build or a test fails, nothing is deployed and the live site stays as it was.
- **Output directory**: `dist`.
- **Node**: the version in `engines` (`package.json`), the same as `.nvmrc`.
- **Headers**: Content-Security-Policy (the site's on every address; the Pace Tape Widgetbook, a copied Flutter app, has a narrow one of its own), `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, cache rules.

`main` is the production branch. Every other pushed branch gets a preview deployment.

## Safe update process

1. Work on a branch.
2. `npm test` locally (build plus every test, including the browser checks).
3. Push the branch. CI runs the same tests; Vercel builds a preview.
4. Look at the preview, in English and Ukrainian, light and dark, on a phone and a laptop.
5. Merge only after that.

## Important constraints

- Every public address keeps working. A rebuilt page keeps its file name; its Ukrainian version is the same name under `/uk/`.
- Every page is built from `src/`. The one copied folder is `public/pace-tape/widgetbook/`; it is outside the site's Content-Security-Policy rule in `vercel.json` and has a narrow policy of its own there (a unit test keeps both rules in step with `build/lib/hosting.mjs`).
- The link preview card and the page icon live in `public/assets/meta/`. Pages name both by a fingerprinted address that the build writes (`og-image.<hash>.png`, `favicon.<hash>.png`), so a new picture gets a new address. `og-image.png`, `og-cover.png` (since 17 Dec 2026 a byte copy of `og-image.png`, so old posts get the current card) and `favicon.png` are earlier addresses that old posts, browsers and bookmarks may still hold: keep them. `/favicon.ico` stays in the site root. These pictures have the brand colours baked in: redraw them when a brand colour token changes (a test fails until then).
- Do not commit `dist/`, caches, local server files or credentials.

More: [architecture.md](architecture.md) (how the site is built) and [maintenance.md](maintenance.md) (what runs by itself, what a red run means).

The earlier manual-upload instructions are preserved in `legacy-upload-notes.txt` for historical context only.
