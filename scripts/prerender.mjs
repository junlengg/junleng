// Pre-renders the single page into dist/index.html so the served HTML contains the full text
// (for crawlers and link-preview tools that don't run JavaScript). The client then hydrates it.
// Runs as the last step of `npm run build`, after the client build and the SSR build of src/entry-server.jsx.
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const htmlPath = path.join(root, 'dist/index.html');
const placeholder = '<div id="root"></div>';

const { render } = await import(pathToFileURL(path.join(root, 'dist-ssr/entry-server.js')).href);

const html = await fs.readFile(htmlPath, 'utf8');
if (!html.includes(placeholder)) {
  throw new Error(`prerender: ${placeholder} not found in dist/index.html`);
}

await fs.writeFile(htmlPath, html.replace(placeholder, `<div id="root">${render()}</div>`));
await fs.rm(path.join(root, 'dist-ssr'), { recursive: true, force: true });
console.log('prerender: wrote dist/index.html');
