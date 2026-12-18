// Renders scripts/og/template.html to public/og-v6.png (1200x630).
// Usage: npm run og
// Uses the local Google Chrome if installed, otherwise Playwright's Chromium
// (install it once with `npx playwright install chromium`).
// The name font (Geist) loads from Google Fonts, so this needs a network connection.
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const template = path.join(root, 'scripts/og/template.html');
const output = path.join(root, 'public/og-v6.png');

let browser;
try {
  browser = await chromium.launch({ channel: 'chrome' });
} catch {
  browser = await chromium.launch();
}

try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await page.goto(pathToFileURL(template).href, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: output, type: 'png' });
  console.log(`Wrote ${path.relative(root, output)}`);
} finally {
  await browser.close();
}
