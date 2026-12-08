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
├── public/                   # Static files copied as they are: fonts, images, audio, video, the CV, the Pace Tape Widgetbook
├── build/                    # The build script (Node standard library only)
├── tests/                    # Quality, unit, static and browser tests
├── docs/                     # architecture.md, maintenance.md, deployment notes
└── dist/                     # Build output (git-ignored); the only thing that is deployed
```

Every page is built from `src/` into `dist/`. English pages keep the addresses they always had; Ukrainian pages are under `/uk/`. The Pace Tape component catalog (`public/pace-tape/widgetbook/`, a Flutter web build) is the one thing copied as it is. How it all fits together: [docs/architecture.md](docs/architecture.md).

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

Builds the site and runs every test (`npm run test:site`, then `npm run test:pages`, every page at every size, then `npm run test:stories`, the phone stories slide by slide): build helpers, static checks on `dist/`, and browser checks in headless Chrome at 360, 390, 1280 and 1440 px (and 390 × 664, a short phone screen), in English and Ukrainian, light and dark, with and without reduced motion. What each group guards and what a red run means: [docs/maintenance.md](docs/maintenance.md).

## Deployment

See [docs/deployment.md](docs/deployment.md).
