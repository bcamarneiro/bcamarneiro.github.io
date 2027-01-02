#!/usr/bin/env node
/**
 * Saves the mermaid diagrams of a post as PNGs, for sites that don't draw them (DEV.to, Medium).
 * They are captured from the built page, so they look like the ones on the site.
 *
 * Usage: npm run build, then npx astro preview --port 4399, and in another terminal
 *        node scripts/diagrams-to-png.mjs <post-slug> [base-url]
 */
import { mkdirSync } from 'node:fs';
import puppeteer from 'puppeteer-core';

const [slug, base = 'http://localhost:4399'] = process.argv.slice(2);
if (!slug) {
  console.error('Usage: node scripts/diagrams-to-png.mjs <post-slug> [base-url]');
  process.exit(1);
}

mkdirSync('public/blog-diagrams', { recursive: true });
const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1000, height: 900, deviceScaleFactor: 2 });
  await page.goto(`${base}/blog/${slug}/`);
  const selector = '.prose-custom svg[aria-roledescription]';
  await page.waitForSelector(selector);
  await new Promise((done) => setTimeout(done, 1000));
  for (const [i, svg] of (await page.$$(selector)).entries()) {
    const file = `public/blog-diagrams/${slug}-${i + 1}.png`;
    await svg.screenshot({ path: file });
    console.log(file);
  }
} finally {
  await browser.close();
}
