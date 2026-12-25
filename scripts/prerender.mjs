// Writes one finished HTML file per page, so search engines, link previews
// and people on slow phones get the content before any JavaScript runs.
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const { render, routes, notFound } = await import(pathToFileURL(join(root, 'dist-ssr/entry-server.js')).href);
const template = await readFile(join(dist, 'index.html'), 'utf8');
// Fetch the first screen's fonts at once, so the text doesn't jump when they arrive.
const fonts = (await readdir(join(dist, 'assets'))).filter((file) => file.endsWith('.woff2'));
const preload = (names) => names.map((name) => fonts.find((file) => file.startsWith(name))).map((file) => `<link rel="preload" href="/assets/${file}" as="font" type="font/woff2" crossorigin>`).join('');
const site = 'https://syedimadulla.me';
const esc = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

for (const route of [...routes, notFound]) {
  const values = { title: esc(route.title), description: esc(route.description), url: site + route.path, image: site + route.image };
  let html = template.replace(/%(title|description|url|image)%/g, (_, key) => values[key]);
  if (route === notFound) html = html.replace('content="index, follow"', 'content="noindex"').replace(/\s*<link rel="canonical"[^>]*>/, '');
  html = html.replace('<div id="root"></div>', () => `<div id="root">${render(route.path)}</div>`);
  const first = route.path === '/' ? ['orbitron-latin-900', 'share-tech-mono'] : ['chakra-petch', 'share-tech-mono'];
  html = html.replace('</title>', () => `</title>${preload(['orbitron-latin-800', 'ibm-plex-sans-latin-400', 'ibm-plex-sans-latin-600', ...first])}`);
  const file = route === notFound ? join(dist, '404.html') : join(dist, route.path, 'index.html');
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
}

const urls = routes.map((route) => `  <url><loc>${site}${route.path}</loc></url>`).join('\n');
await writeFile(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
await rm(join(root, 'dist-ssr'), { recursive: true, force: true });
console.log(`Prerendered ${routes.length} pages and a 404 page.`);
