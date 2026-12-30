# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Single-page personal portfolio for Sergey Grigoryan (GitHub: SerGrigoryan03), a back-end Node.js developer. Built with Vite, React 19, plain JavaScript (no TypeScript), and CSS Modules; deployed to GitHub Pages at https://sergrigoryan03.github.io.

## Commands

```bash
npm install
npm run dev                                  # dev server (npm start is an alias)
npm test                                     # Vitest + React Testing Library, run once
npm run test:watch                           # watch mode
npx vitest run src/pages/HomePage.test.jsx   # single test file
npx vitest run -t 'hero retains'             # tests whose name matches a pattern
npm run lint                                 # ESLint (flat config in eslint.config.js)
npm run build                                # client build + SSR build + prerender into dist/
npm run preview                              # serve dist/ locally
npm run readme                               # regenerate README.md from src/data/portfolio.js
```

## Architecture

- **Content lives in `src/data/portfolio.js`**, not in components. It exports `portfolio` (profile, hero copy and highlights, contact, portrait, CV URL, orbit technologies), `navigation`, `projects`, `skillGroups`, `experience`, and `certificationGroups`. Components are presentational and receive this data as props from `src/pages/HomePage.jsx`, which composes every section. Empty strings / `null` hide the matching UI (contact links, portrait, CV, date of birth, licence); an empty `projects` array hides Featured work and its nav link.
- **README.md is generated** from the same data by `scripts/readme.js` (`npm run readme`). `scripts/readme.test.js` fails when README.md is stale — after changing `portfolio.js`, run `npm run readme`. Never edit README.md by hand.
- **Navigation ↔ section ids:** each `navigation` entry's `href` must match a rendered section `id` (`#home`, `#about`, `#work`, `#skills`, `#experience`, `#certifications`, `#contact`). `App.test.jsx` asserts every nav target exists.
- **Pre-rendering:** `npm run build` also builds `src/entry-server.jsx` for SSR, and `scripts/prerender.js` injects the rendered HTML into `dist/index.html`. `src/index.jsx` hydrates when the root already has content and falls back to `createRoot` in dev. Components must therefore render identically on server and client — touch `window`/`document` only inside effects.
- **Styling:** global design tokens are CSS custom properties in `src/styles/tokens.css`, imported by `src/index.css`. Each component has a co-located `*.module.css`. The site is dark-only.
- **Scroll animations:** AOS is initialized once in `src/App.jsx` and disabled under `prefers-reduced-motion`; components opt in with `data-aos` / `data-aos-delay`. `src/index.css` forces `[data-aos]` elements visible for reduced motion — preserve this when adding animated elements.
- **Hero orbit:** `TechnologyOrbit` is a pausable 3D orbit of logos positioned via CSS custom properties (`--position`, `--phase`). Logos come from `src/assets/brands/` and are mapped by name in `TechnologyOrbit.jsx`; add a mapping when adding to `portfolio.technologies`. Tiles are dark, so logos need light or coloured fills (hence `github-white.svg`).
- **Assets:** bundled images/SVGs are imported from `src/assets`. Static files (favicon, `site.webmanifest`, `og-image.png`, a CV if added) live in `public/` and are referenced from `index.html` at the project root or via `import.meta.env.BASE_URL`.

## Tests

Vitest runs in jsdom with globals (`test`, `expect`, `vi`); setup is `src/setupTests.js`. Tests query by accessible role and name, so section headings, `aria-labelledby`, and `aria-label` values are part of the tested contract. Most assertions are derived from `portfolio.js`, so filling in real content should not require test changes.

## Deployment

`.github/workflows/deploy.yml` runs lint, tests, and build on every push and pull request, and deploys `dist/` to GitHub Pages on pushes to `main`. The repository's Pages source must be set to "GitHub Actions".
