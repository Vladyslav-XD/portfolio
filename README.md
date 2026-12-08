# Vlad Filon — Portfolio

Portfolio website for **Vlad Filon, UX / Product Designer & Design Engineer**. It presents selected product-design case studies and demonstrates the full path from research and design files to functional prototypes and applications.

[View the live portfolio](https://vladfilon.com) · [LinkedIn](https://www.linkedin.com/in/vladyslav-filon/) · [Email](mailto:filon.design.ux@gmail.com)

## Selected case studies

- [Mocktail Finder](https://vladfilon.com/mocktail-finder.html) — mobile product design and React Native implementation
- [Drug Dozy](https://vladfilon.com/drug-dozy.html) — smart pill organiser and rule-gated AI concept
- [Race Planner](https://vladfilon.com/race-planner.html) — event-planning product experience
- [Bookworm Community](https://vladfilon.com/bookworm-community.html) — community reading platform
- [My Eco Pharmacy](https://vladfilon.com/my-eco-pharmacy.html) — product and brand experience

## Repository structure

```text
.
├── src/                      # The site: pages, components, data (all copy, EN + UK), styles, scripts
├── public/                   # Static files copied as they are: fonts, images, audio, favicon
├── build/                    # The build script (Node standard library only) and the legacy list
├── tests/                    # Unit, static, legacy and browser tests
├── docs/                     # architecture.md, maintenance.md, deployment notes
├── *.html                    # Legacy pages not rebuilt yet (see build/legacy.json), with assets/
└── dist/                     # Build output (git-ignored); the only thing that is deployed
```

The site is being rebuilt page by page. A rebuilt page lives in `src/`; a page that is not rebuilt yet stays in the repository root and is copied into `dist/` unchanged, so every public URL keeps working. English pages keep their addresses; Ukrainian pages are under `/uk/`. How it all fits together: [docs/architecture.md](docs/architecture.md).

There are no dependencies: no npm packages, no CDN, no framework. Node and Google Chrome are all that is needed.

## Local preview

```bash
npm run build
node build/serve.mjs
```

Then open `http://127.0.0.1:8000`. The preview server sends the same headers and the same 404 page as the deployment. Always view pages through a server, not straight from disk (`file://`).

## Tests

```bash
npm test
```

Builds the site and runs every test (`npm run test:site`, then `npm run test:pages`, every page at every size, then `npm run test:stories`, the phone stories slide by slide): build helpers, static checks on `dist/`, the legacy checks, and browser checks in headless Chrome at 360, 390, 1280 and 1440 px (and 390 × 664, a short phone screen), in English and Ukrainian, light and dark, with and without reduced motion. What each group guards and what a red run means: [docs/maintenance.md](docs/maintenance.md).

## Deployment

See [docs/deployment.md](docs/deployment.md).
