// @vitest-environment node
import { readFileSync } from 'node:fs';
import * as data from '../src/data/portfolio.js';
import { renderProfileReadme, renderReadme } from './readme.js';

test('README.md is up to date with src/data/portfolio.js (run `npm run readme`)', () => {
  const readme = readFileSync(new URL('../README.md', import.meta.url), 'utf8');
  expect(readme).toBe(renderReadme(data));
});

test('profile/README.md is up to date with src/data/portfolio.js (run `npm run readme`)', () => {
  const readme = readFileSync(new URL('../profile/README.md', import.meta.url), 'utf8');
  expect(readme).toBe(renderProfileReadme(data));
});

test('credentials are listed with their links, issuers, and dates', () => {
  const readme = renderReadme({
    ...data,
    certificationGroups: [{ title: 'Cloud', items: [{ title: 'Serverless', issuer: 'AWS', validFrom: '2026-09-04', validUntil: null, url: 'https://example.com/badge' }] }],
  });
  expect(readme).toContain('| [Serverless](https://example.com/badge) | AWS | 4 Sep 2026 | Not specified |');
});
