// Run with `npm run readme` (vite-node resolves the asset imports in the data file).
// Writes README.md for this repository and profile/README.md for the GitHub profile repository.
import { mkdir, writeFile } from 'node:fs/promises';
import * as data from '../src/data/portfolio.js';
import { renderProfileReadme, renderReadme } from './readme.js';

await writeFile(new URL('../README.md', import.meta.url), renderReadme(data));
await mkdir(new URL('../profile/', import.meta.url), { recursive: true });
await writeFile(new URL('../profile/README.md', import.meta.url), renderProfileReadme(data));
console.log('README.md and profile/README.md updated from src/data/portfolio.js');
