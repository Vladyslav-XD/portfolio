# Deployment notes

The site is built into `dist/` and only `dist/` is deployed. Vercel reads `vercel.json`:

- **Build command**: `node build/build.mjs`, then the unit, static and legacy tests. If the build or a test fails, nothing is deployed and the live site stays as it was.
- **Output directory**: `dist`.
- **Node**: the version in `engines` (`package.json`), the same as `.nvmrc`.
- **Headers**: Content-Security-Policy (not on legacy pages), `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, cache rules.

`main` is the production branch. Every other pushed branch gets a preview deployment.

## Safe update process

1. Work on a branch.
2. `npm test` locally (build plus every test, including the browser checks).
3. Push the branch. CI runs the same tests; Vercel builds a preview.
4. Look at the preview, in English and Ukrainian, light and dark, on a phone and a laptop.
5. Merge only after that.

## Important constraints

- Every public address keeps working. A rebuilt page keeps its file name; its Ukrainian version is the same name under `/uk/`.
- A page that is not rebuilt yet stays in `build/legacy.json` and in the exclusion list of the Content-Security-Policy rule in `vercel.json` (a unit test keeps the two in step).
- Social-sharing images live in `public/assets/meta/`.
- Do not commit `dist/`, caches, local server files or credentials.

More: [architecture.md](architecture.md) (how the site is built) and [maintenance.md](maintenance.md) (what runs by itself, what a red run means).

The earlier manual-upload instructions are preserved in `legacy-upload-notes.txt` for historical context only.
