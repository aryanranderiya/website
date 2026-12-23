/**
 * Renders each experiment's link preview from the live experiment itself: the
 * demo on white, washed by a white gradient to the bottom, the title small
 * underneath in Aeonik. Point it at a running site and commit the result:
 *   bun run build && bun run preview   (not dev: its toolbars would be captured)
 *   bun run og:experiments [http://localhost:4321]
 * Writes public/og/experiments/<slug>.jpg (1200x630).
 */

import { mkdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import sharp from 'sharp';
import { experiments } from '../src/data/experiments.ts';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'public', 'og', 'experiments');
const BASE = process.argv[2] ?? 'http://localhost:4321';
const OG = { width: 1200, height: 630 };
/** The detail page's live demo: the first block after the title. */
const DEMO = 'main .animate-fade-in.stagger-2';
/** Settle time for client-only islands and their entrance animation. */
const SETTLE_MS = 2500;
/** Widest the demo is drawn, and the most a small demo is scaled up. */
const MAX_DEMO_PX = 1040;
const MAX_SCALE = 1.6;

async function shoot(page, exp) {
	await page.setViewportSize({ width: 1280, height: 900 });
	await page.goto(`${BASE}/experiments/${exp.slug}`, { waitUntil: 'networkidle' });
	await page.evaluate(() => document.fonts.ready);
	await page.waitForTimeout(SETTLE_MS);
	const demo = page.locator(DEMO).first();
	const box = await demo.boundingBox();
	if (!box || box.width < 50 || box.height < 50) throw new Error(`${exp.slug}: no live demo at ${DEMO}`);
	const shot = (await demo.screenshot({ animations: 'disabled' })).toString('base64');
	const scale = Math.min(MAX_DEMO_PX / box.width, MAX_SCALE);

	// Compose in the same document, so the title uses the site's own loaded font.
	await page.setViewportSize(OG);
	await page.evaluate(
		([src, w, title]) => {
			document.body.innerHTML = `
<style>@font-face{font-family:OgAeonik;src:url(/fonts/AeonikExtendedPro-Bold.woff2) format('woff2')}</style>
<div style="position:fixed;inset:0;z-index:2147483647;background:#fff;overflow:hidden">
  <img src="data:image/png;base64,${src}" style="position:absolute;top:40px;left:50%;transform:translateX(-50%);width:${w}px;max-width:none">
  <div style="position:absolute;inset:0;background:linear-gradient(to bottom,rgba(255,255,255,.2) 0%,rgba(255,255,255,.2) 50%,#fff 90%)"></div>
  <div style="position:absolute;left:0;right:0;bottom:36px;text-align:center;font:700 20px OgAeonik,'Helvetica Neue',Arial,sans-serif;color:#111;letter-spacing:.01em"></div>
</div>`;
			document.body.querySelector('div > div:last-child').textContent = title;
			return document.fonts.load('700 20px OgAeonik');
		},
		[shot, Math.round(box.width * scale), exp.title]
	);
	await page.waitForFunction(() => document.querySelector('img')?.complete);
	const png = await page.screenshot({ clip: { x: 0, y: 0, ...OG } });
	await sharp(png).resize(OG.width, OG.height).jpeg({ quality: 86, mozjpeg: true }).toFile(join(OUT, `${exp.slug}.jpg`));
}

async function main() {
	await mkdir(OUT, { recursive: true });
	const browser = await chromium.launch();
	try {
		const page = await browser.newPage({ deviceScaleFactor: 2 });
		for (const exp of experiments) {
			await shoot(page, exp);
			console.log(`og: ${exp.slug}`);
		}
	} finally {
		await browser.close();
	}
}

await main();
