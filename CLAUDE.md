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
npm run build                                # CV + client build + SSR build + per-locale prerender into dist/
npm run preview                              # serve dist/ locally
npm run readme                               # regenerate README.md and profile/README.md from src/data/portfolio.js
npm run cv                                   # regenerate public/CV.pdf (also runs before dev and build)
```

## Architecture

- **Content lives in `src/data/portfolio.js`**, not in components. It exports `portfolio` (profile, hero copy and highlights, contact, portrait, CV URL, orbit technologies), `navigation`, `projects`, `skillGroups`, `experience`, and `certificationGroups`. Components are presentational and receive this data as props from `src/pages/HomePage.jsx`, which composes every section. Empty strings / `null` hide the matching UI (contact links, portrait, CV, date of birth, licence); an empty `projects` array hides Featured work and its nav link.
- **Translations (en / hy / ru):** `portfolio.js` is the English base. `src/data/translations/{hy,ru}.js` hold partial overrides that `src/data/content.js` deep-merges (objects by key, arrays by index, `projects`/`experience` by `id`); omitted fields fall back to English. Interface labels are in `src/i18n/ui.js` (every locale must define every key — tested). Components read `{ t, locale, content }` from `useLocale()` (`src/i18n/LocaleContext.js`); outside a provider they get English. Locale comes from the URL path (`/`, `/hy/`, `/ru/`), and the header has a language switcher.
- **Generated files:** `README.md` and `profile/README.md` (for the GitHub profile repo SerGrigoryan03/SerGrigoryan03) come from `scripts/readme.js`; `scripts/readme.test.js` fails when they are stale, so run `npm run readme` after editing `portfolio.js` and never edit them by hand. `public/CV.pdf` comes from `scripts/cv.js` (pdfkit, English, must stay one A4 page) and is git-ignored.
- **Navigation ↔ section ids:** each `navigation` entry's `href` must match a rendered section `id` (`#home`, `#about`, `#work`, `#skills`, `#experience`, `#certifications`, `#contact`). `App.test.jsx` asserts every nav target exists.
- **Pre-rendering:** `npm run build` also builds `src/entry-server.jsx` for SSR, and `scripts/prerender.js` writes one page per locale (`dist/index.html`, `dist/hy/index.html`, `dist/ru/index.html`) with translated `<title>`, description, `lang` and canonical/og tags, plus `dist/sitemap.xml`. `src/index.jsx` hydrates when the root already has content and falls back to `createRoot` in dev. Components must therefore render identically on server and client — touch `window`/`document` only inside effects.
- **Styling:** global design tokens are CSS custom properties in `src/styles/tokens.css`, imported by `src/index.css`. Each component has a co-located `*.module.css`. The site is dark-only.
- **Scroll animations:** AOS is initialized once in `src/App.jsx` and disabled under `prefers-reduced-motion`; components opt in with `data-aos` / `data-aos-delay`. `src/index.css` forces `[data-aos]` elements visible for reduced motion — preserve this when adding animated elements.
- **Hero orbit:** `TechnologyOrbit` is a pausable 3D orbit of logos positioned via CSS custom properties (`--position`, `--phase`). Logos come from `src/assets/brands/` and are mapped by name in `TechnologyOrbit.jsx`; add a mapping when adding to `portfolio.technologies`. Tiles are dark, so logos need light or coloured fills (hence `github-white.svg`).
- **Analytics:** set `GOATCOUNTER_CODE` in `vite.config.js` to enable GoatCounter in production builds; empty disables it.
- **Assets:** bundled images/SVGs are imported from `src/assets` (project logos in `src/assets/images/projects/`; orbit brand marks also come from the `simple-icons` package). Static files (favicon, `site.webmanifest`, `og-image.png`, a CV if added) live in `public/` and are referenced from `index.html` at the project root or via `import.meta.env.BASE_URL`.

## Tests

Vitest runs in jsdom with globals (`test`, `expect`, `vi`); setup is `src/setupTests.js`. Tests query by accessible role and name, so section headings, `aria-labelledby`, and `aria-label` values are part of the tested contract. Most assertions are derived from `portfolio.js`, so filling in real content should not require test changes.

## Deployment

`.github/workflows/deploy.yml` runs lint, tests, and build on every push and pull request, and deploys `dist/` to GitHub Pages on pushes to `main`. The repository's Pages source must be set to "GitHub Actions".
