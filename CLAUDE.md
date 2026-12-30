# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Single-page personal portfolio for Sergey Grigoryan (GitHub: SerGrigoryan03), built with Create React App (`react-scripts` 5), React 19, plain JavaScript (no TypeScript), and CSS Modules. Deployed to GitHub Pages.

## Commands

```bash
npm install
npm start                                   # dev server at http://localhost:3000
npm test                                    # Jest + React Testing Library, interactive watch mode
CI=true npm test                            # run all tests once (non-interactive)
CI=true npm test -- src/pages/HomePage.test.js   # single test file
CI=true npm test -- -t 'hero retains'       # tests whose name matches a pattern
npm run build                               # production build into build/
npm run deploy                              # builds, then pushes build/ to the gh-pages branch
```

Linting is CRA's built-in ESLint (`react-app`, `react-app/jest`); it runs during `start`/`build` and there is no separate lint script.

## Architecture

- **Content lives in `src/data/portfolio.js`**, not in components. It exports `portfolio` (profile, contact, portrait, CV URL, orbit technologies), `navigation`, `skillGroups`, `experience`, `certificationGroups`, and `projects`. Components are presentational and receive this data as props from `src/pages/HomePage.js`, which composes every section. The data mirrors `README.md` (which doubles as the GitHub profile README) — when changing biographical facts, keep both in sync.
- **Navigation ↔ section ids:** each `navigation` entry's `href` must match a section `id` rendered on the page (`#home`, `#about`, `#skills`, `#experience`, `#certifications`, `#contact`). `App.test.js` asserts every nav target exists.
- **Disabled features are commented out rather than removed:** the Projects nav item / `FeaturedWork` section (component and `projects` data still exist but `HomePage` doesn't render them), the hero CV download link, and the scroll prompt.
- **Styling:** global design tokens (colors, radii, widths, motion) are CSS custom properties in `src/styles/tokens.css`, imported by `src/index.css`. Each component has a co-located `*.module.css`. The site is dark-only (`color-scheme: dark`).
- **Scroll animations:** AOS is initialized once in `src/App.js` and disabled under `prefers-reduced-motion`; components opt in with `data-aos` / `data-aos-delay` attributes. `src/index.css` forces `[data-aos]` elements visible and kills animations for reduced motion — preserve this when adding animated elements.
- **Hero:** `Hero` renders `CosmicScene` (decorative background) and `TechnologyOrbit`, a pausable 3D orbit of brand logos driven by CSS custom properties (`--position`, `--phase`) computed per badge. Logos are imported from `src/assets/brands/<name>/` and mapped by technology name in `TechnologyOrbit.js`; add a mapping there when adding a technology to `portfolio.technologies`.
- **Assets:** images/SVGs are imported from `src/assets` (bundled). Files referenced by URL (favicons, manifests, and a CV if one is added) live in `public/` and are addressed via `process.env.PUBLIC_URL`. `portfolio.portrait` and `portfolio.cvUrl` are currently `null`, so the hero shows an initials placeholder and the header's Download CV button is disabled; set them to restore the real asset.

## Tests

Tests are co-located (`Component.test.js`) plus `src/App.test.js` / `src/App.animations.test.js`. They query by accessible role and name (e.g. `getByRole('region', { name: 'Experience' })`), so section headings, `aria-labelledby`, and `aria-label` values are effectively part of the tested contract — update tests when renaming them. AOS is mocked with `jest.mock('aos', ...)` where its calls are asserted.

## Deployment

`npm run deploy` publishes `build/` to the `gh-pages` branch via the `gh-pages` package. The `homepage` field in `package.json` (`https://sergrigoryan03.github.io`) determines `PUBLIC_URL` and asset paths in the build. The `origin` remote uses the `github-sergrigoryan03` SSH host alias from `~/.ssh/config`.
