/**
 * Renders the site-wide link preview (public/og-image.jpg, 1200x630): the
 * avatar on a dark card, the name in Aeonik, the line under it in Inter.
 *   bun run og:site
 */

import { readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import sharp from 'sharp';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = process.argv[2] ?? join(ROOT, 'public', 'og-image.jpg');
const OG = { width: 1200, height: 630 };
const NAME = 'Aryan Randeriya';
const LINE = 'Designer and developer, building GAIA';

const dataUri = async (path, type) => `data:${type};base64,${(await readFile(join(ROOT, path))).toString('base64')}`;

async function main() {
	const aeonik = await dataUri('public/fonts/AeonikExtendedPro-Bold.woff2', 'font/woff2');
	const inter = await dataUri('node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2', 'font/woff2');
	const avatar = await dataUri('public/images/site/avatar.webp', 'image/webp');
	const html = `<!doctype html><html><head><style>
@font-face{font-family:Aeonik;src:url(${aeonik}) format('woff2');font-weight:700}
@font-face{font-family:Inter;src:url(${inter}) format('woff2-variations');font-weight:100 900}
*{margin:0;box-sizing:border-box}
body{width:${OG.width}px;height:${OG.height}px;display:flex;flex-direction:column;align-items:center;justify-content:center;
  background:linear-gradient(160deg,#1c1c1f 0%,#121214 100%);color:#fafafa}
.ring{width:184px;height:184px;border-radius:50%;background:#27272a;display:grid;place-items:center;margin-bottom:44px}
.ring img{width:156px;height:156px;border-radius:50%;object-fit:cover}
h1{font:700 60px/1 Aeonik,sans-serif;letter-spacing:-.01em}
p{margin-top:22px;font:400 28px/1 Inter,sans-serif;color:#a1a1aa;letter-spacing:-.01em}
</style></head><body><div class="ring"><img src="${avatar}"></div><h1>${NAME}</h1><p>${LINE}</p></body></html>`;

	const browser = await chromium.launch();
	try {
		const page = await browser.newPage({ viewport: OG, deviceScaleFactor: 2 });
		await page.setContent(html, { waitUntil: 'load' });
		await page.evaluate(() => document.fonts.ready);
		const png = await page.screenshot({ clip: { x: 0, y: 0, ...OG } });
		await sharp(png).resize(OG.width, OG.height).jpeg({ quality: 88, mozjpeg: true }).toFile(OUT);
		console.log(`og: ${OUT}`);
	} finally {
		await browser.close();
	}
}

await main();
