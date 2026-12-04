// Bakes the rendered pages into dist/*.html so visitors see content
// before any JavaScript runs. React then hydrates the existing markup.
import { readFile, writeFile, rm } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ssrDir = path.join(root, 'dist-ssr');
const { render } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);

// Each HTML file has an empty <div id="root" data-page="..."> naming the page to render.
const PAGES = ['index.html', 'products.html'];
const rootDiv = /<div id="root"( data-page="([a-z]+)")?><\/div>/;

for (const file of PAGES) {
  const htmlPath = path.join(root, 'dist', file);
  const template = await readFile(htmlPath, 'utf8');
  const match = template.match(rootDiv);
  if (!match) throw new Error(`prerender: empty #root not found in dist/${file}`);

  const page = match[2] || 'home';
  const appHtml = render(page);
  await writeFile(htmlPath, template.replace(rootDiv, `<div id="root"${match[1] || ''}>${appHtml}</div>`));
  console.log(`prerender: ${file} (${page}) ${(appHtml.length / 1024).toFixed(1)} kB`);
}

await rm(ssrDir, { recursive: true, force: true });
