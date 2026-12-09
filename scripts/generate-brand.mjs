// Regenerates favicons, app icons and social banners into public/.
// Needs the dev server running (npm run dev) and playwright-core with a Chromium:
//   CHROME=/path/to/chrome node scripts/generate-brand.mjs
import { chromium } from 'playwright-core';
import { readFileSync, writeFileSync } from 'node:fs';

const root = new URL('../public/', import.meta.url);
const read = (p) => readFileSync(new URL(p, root), 'utf8');
const browser = await chromium.launch({ executablePath: process.env.CHROME });
const page = await browser.newPage();

async function renderSvg(svg, size, out, transparent) {
  await page.setViewportSize({ width: Math.max(size, 200), height: Math.max(size, 200) });
  await page.setContent(`<style>html,body{margin:0;background:transparent}svg{display:block;width:${size}px;height:${size}px}</style>${svg}`);
  writeFileSync(new URL(out, root), await page.screenshot({ omitBackground: transparent, clip: { x: 0, y: 0, width: size, height: size } }));
}

const logo = read('favicon.svg');
for (const s of [16, 32, 48]) await renderSvg(logo, s, `favicon-${s}x${s}.png`, true);
await renderSvg(read('brand/logo-fullbleed.svg'), 180, 'apple-touch-icon.png', false);
await renderSvg(logo, 192, 'android-chrome-192x192.png', true);
await renderSvg(logo, 512, 'android-chrome-512x512.png', true);
await renderSvg(read('brand/logo-maskable.svg'), 512, 'android-chrome-maskable-512x512.png', false);
await renderSvg(logo, 1024, 'brand/logo-1024.png', true);

// favicon.ico (PNG-in-ICO: 16, 32, 48)
const pngs = [16, 32, 48].map((s) => readFileSync(new URL(`favicon-${s}x${s}.png`, root)));
const head = Buffer.alloc(6); head.writeUInt16LE(1, 2); head.writeUInt16LE(pngs.length, 4);
let offset = 6 + 16 * pngs.length;
const dir = pngs.map((png, i) => {
  const s = [16, 32, 48][i]; const e = Buffer.alloc(16);
  e.writeUInt8(s, 0); e.writeUInt8(s, 1); e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6);
  e.writeUInt32LE(png.length, 8); e.writeUInt32LE(offset, 12); offset += png.length; return e;
});
writeFileSync(new URL('favicon.ico', root), Buffer.concat([head, ...dir, ...pngs]));

// Social banners from the /brand-og page
const site = process.env.SITE_URL ?? 'http://localhost:4321';
async function banner(w, h, out) {
  await page.setViewportSize({ width: w, height: h });
  await page.goto(`${site}/brand-og`, { waitUntil: 'networkidle' });
  await page.waitForFunction(() => document.querySelectorAll('.hero-art svg').length >= 12);
  await page.addStyleTag({ content: 'astro-dev-toolbar{display:none!important}' });
  await page.waitForTimeout(1200);
  writeFileSync(new URL(out, root), await page.screenshot());
}
await banner(1200, 630, 'og-image.png');
await banner(1280, 640, 'brand/github-social-preview.png');
await browser.close();
console.log('brand assets written');
