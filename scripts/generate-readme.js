// Run with `npm run readme` (vite-node resolves any asset imports in the data file).
import { writeFile } from 'node:fs/promises';
import * as data from '../src/data/portfolio.js';
import { renderReadme } from './readme.js';

await writeFile(new URL('../README.md', import.meta.url), renderReadme(data));
console.log('README.md updated from src/data/portfolio.js');
