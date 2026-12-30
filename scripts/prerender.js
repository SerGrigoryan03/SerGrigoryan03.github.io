// Renders one static page per locale (dist/index.html, dist/hy/index.html, ...) so
// crawlers and link previews see real, translated content, and writes dist/sitemap.xml.
// Runs after the client and SSR builds (npm run build).
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const ssrDir = `${root}dist-ssr`;
const dist = `${root}dist`;

const { render, LOCALES, SITE_URL } = await import(pathToFileURL(`${ssrDir}/entry-server.js`).href);
const template = await readFile(`${dist}/index.html`, 'utf8');

const escape = value => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function replace(html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`Pattern ${pattern} not found in dist/index.html`);
  return html.replace(pattern, (_, before, after) => `${before}${value}${after}`);
}

for (const locale of LOCALES) {
  const { html, title, description } = render(locale.code);
  const url = `${SITE_URL}${locale.path}`;
  let page = template;
  page = replace(page, /(<html lang=")[^"]*(")/, locale.code);
  page = replace(page, /(<title>)[^<]*(<\/title>)/, escape(title));
  page = replace(page, /(<meta\s+name="description"\s+content=")[^"]*(")/, escape(description));
  page = replace(page, /(<meta property="og:title" content=")[^"]*(")/, escape(title));
  page = replace(page, /(<meta property="og:description" content=")[^"]*(")/, escape(description));
  page = replace(page, /(<meta name="twitter:title" content=")[^"]*(")/, escape(title));
  page = replace(page, /(<meta name="twitter:description" content=")[^"]*(")/, escape(description));
  page = replace(page, /(<meta property="og:url" content=")[^"]*(")/, url);
  page = replace(page, /(<meta property="og:locale" content=")[^"]*(")/, locale.ogLocale);
  page = replace(page, /(<link rel="canonical" href=")[^"]*(")/, url);
  page = replace(page, /(<div id="root">)(<\/div>)/, html);

  const dir = `${dist}${locale.path}`;
  await mkdir(dir, { recursive: true });
  await writeFile(`${dir}index.html`, page);
}

const alternates = LOCALES.map(locale => `    <xhtml:link rel="alternate" hreflang="${locale.code}" href="${SITE_URL}${locale.path}"/>`).join('\n');
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${LOCALES.map(locale => `  <url>\n    <loc>${SITE_URL}${locale.path}</loc>\n${alternates}\n  </url>`).join('\n')}
</urlset>
`;
await writeFile(`${dist}/sitemap.xml`, sitemap);

await rm(ssrDir, { recursive: true, force: true });
console.log(`Pre-rendered ${LOCALES.map(locale => locale.path).join(', ')} and sitemap.xml`);
