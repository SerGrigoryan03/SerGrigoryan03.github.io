// Run with `npm run cv` (also runs before dev and build). Writes public/CV.pdf, which is git-ignored.
import { createWriteStream } from 'node:fs';
import { finished } from 'node:stream/promises';
import * as data from '../src/data/portfolio.js';
import { renderCv } from './cv.js';

const output = createWriteStream(new URL('../public/CV.pdf', import.meta.url));
renderCv(data).pipe(output);
await finished(output);
console.log('public/CV.pdf generated from src/data/portfolio.js');
