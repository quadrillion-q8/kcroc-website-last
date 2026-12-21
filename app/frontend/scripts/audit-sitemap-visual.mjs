// Sitemap-driven rendered smoke audit. No credentials or production writes.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { XMLParser } from 'fast-xml-parser';
import chromium from '@sparticuz/chromium';
import puppeteer from 'puppeteer-core';

const base = new URL(process.argv[2] || 'http://127.0.0.1:4173');
assert.ok(['http:', 'https:'].includes(base.protocol));
const xml = new XMLParser().parse(await fs.readFile('dist/sitemap.xml', 'utf8'));
const entries = [xml.urlset?.url ?? []].flat();
assert.ok(entries.length > 0, 'Built sitemap must contain canonical routes');
const paths = [...new Set(entries.map(entry => new URL(entry.loc).pathname))];
assert.equal(paths.length, entries.length, 'Duplicate sitemap paths');
const widths = [360, 1440];
const results = [];
const evidence = 'premium-visual-evidence';
await fs.mkdir(evidence, { recursive: true });
const browser = await puppeteer.launch({ args: chromium.args, executablePath: process.env.CHROME_PATH || await chromium.executablePath(), headless: true });

try {
  const page = await browser.newPage();
  // Verify a fresh document response at each viewport.
  await page.setCacheEnabled(false);
  for (const width of widths) {
    await page.setViewport({ width, height: 900, deviceScaleFactor: 1 });
    for (const route of paths) {
      const issues = [];
      const result = { route, width, issues };
      try {
        const response = await page.goto(new URL(route, base).href, { waitUntil: 'domcontentloaded', timeout: 30000 });
        if (response?.status() !== 200) issues.push({ type: 'http-status', status: response?.status() });
        await page.waitForSelector('main#main-content', { timeout: 10000 });
        await page.evaluate(async () => {
          await Promise.race([document.fonts.ready, new Promise(resolve => setTimeout(resolve, 3000))]);
          const images = [...document.querySelectorAll('main img')].filter(img => img.getClientRects().length && !img.closest('[hidden]'));
          await Promise.all(images.map(async img => {
            img.loading = 'eager';
            await Promise.race([img.decode().catch(() => {}), new Promise(resolve => setTimeout(resolve, 8000))]);
          }));
          await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
        });
        const measured = await page.evaluate(() => {
          const main = document.querySelector('main#main-content');
          const canonical = document.querySelector('link[rel="canonical"]')?.getAttribute('href');
          const visible = el => el.getClientRects().length && getComputedStyle(el).visibility !== 'hidden' && !el.closest('[hidden]');
          const images = [...main.querySelectorAll('img')].filter(visible);
          const pairs = [...main.querySelectorAll('[data-kcroc-contextual-pair="true"]')].map(pair => {
            const copy = pair.querySelector('[data-kcroc-section-copy]')?.getBoundingClientRect();
            const figure = pair.querySelector('[data-kcroc-contextual-visual]')?.getBoundingClientRect();
            const layout = pair.getAttribute('data-kcroc-visual-layout');
            return { id: pair.getAttribute('data-kcroc-editorial-section'), layout, side: !!copy && !!figure && (figure.left >= copy.right - 2 || figure.right <= copy.left + 2), stack: !!copy && !!figure && figure.top >= copy.bottom - 2 };
          });
          return {
            mainCount: document.querySelectorAll('main').length,
            headingCount: main.querySelectorAll('h1').length,
            locale: main.getAttribute('data-site-locale'),
            dir: getComputedStyle(main).direction,
            canonical,
            currentPath: location.pathname,
            overflow: Math.max(0, document.documentElement.scrollWidth - document.documentElement.clientWidth),
            imageCount: images.length,
            brokenImages: images.filter(img => !img.complete || img.naturalWidth === 0).map(img => img.currentSrc || img.getAttribute('src')),
            pairs,
            reloadMessage: [...main.querySelectorAll('[role="alert"]')].some(el => visible(el) && /Updating the site|needs a refresh|Reload for the latest page/i.test(el.textContent)),
          };
        });
        Object.assign(result, measured);
        const norm = value => value.replace(/\/+$/, '') || '/';
        const ar = /(^|\/)ar(?:\/|$)/.test(route);
        if (norm(measured.currentPath) !== norm(route)) issues.push({ type: 'unexpected-navigation', current: measured.currentPath });
        if (!measured.canonical || norm(new URL(measured.canonical, base).pathname) !== norm(route)) issues.push({ type: 'canonical-path', canonical: measured.canonical });
        if (measured.mainCount !== 1 || measured.headingCount !== 1) issues.push({ type: 'landmarks', main: measured.mainCount, h1: measured.headingCount });
        if (measured.locale !== (ar ? 'ar' : 'en') || measured.dir !== (ar ? 'rtl' : 'ltr')) issues.push({ type: 'locale-direction', locale: measured.locale, dir: measured.dir });
        if (measured.overflow > 2) issues.push({ type: 'horizontal-overflow', pixels: measured.overflow });
        if (measured.brokenImages.length) issues.push({ type: 'broken-images', images: measured.brokenImages });
        if (measured.reloadMessage) issues.push({ type: 'visible-recovery-message' });
        for (const pair of measured.pairs) {
          if (!['inline', 'rail'].includes(pair.layout) || (width >= 1024 && pair.layout === 'rail' ? !pair.side : !pair.stack)) issues.push({ type: 'editorial-layout', ...pair });
        }
      } catch (error) {
        issues.push({ type: 'audit-error', message: String(error) });
      }
      if (issues.length) {
        const filename = 'sitemap-' + (route === '/' ? 'home' : route.slice(1).replaceAll('/', '-')) + '-' + width + '.png';
        await page.screenshot({ path: evidence + '/' + filename }).catch(error => { result.screenshotError = String(error); });
        result.screenshot = filename;
      }
      results.push(result);
      console.log(JSON.stringify({ route, width, issues: issues.length, imageCount: result.imageCount }));
    }
  }
  // Additional bilingual checks for the scrollable price and model comparisons.
  for (const locale of ['en', 'ar']) {
    const route = (locale === 'ar' ? '/ar' : '') + '/macbook-motherboard-repair-kuwait';
    for (const width of [360, 390, 768, 1024, 1440, 720]) {
      // 1440 × 900 at 200% zoom has a 720 × 450 CSS viewport.
      const zoom = width === 720;
      await page.setViewport({ width, height: zoom ? 450 : 900, deviceScaleFactor: zoom ? 2 : 1 });
      await page.goto(new URL(route, base).href, { waitUntil: 'load' });
      await page.waitForSelector('#service-quote table');
      await page.evaluate(async () => {
        await Promise.all([...document.querySelectorAll('main img')].map(image => {
          image.loading = 'eager';
          return image.decode().catch(() => {});
        }));
      });
      const report = await page.evaluate(async () => {
        await document.fonts.ready;
        const root = document.documentElement;
        const tables = [...document.querySelectorAll('main [role="region"] > table')];
        return {
          overflow: root.scrollWidth - root.clientWidth,
          regions: tables.map(table => {
            const box = table.parentElement;
            return box.tabIndex === 0 && box.clientWidth > 0 &&
              (table.scrollWidth <= box.clientWidth || getComputedStyle(box).overflowX === 'auto');
          }),
          open: document.querySelectorAll('main details[data-kcroc-faq-item][open]').length,
        };
      });
      const label = 'mac-board-' + locale + '-' + (zoom ? '200pct' : width);
      await page.screenshot({ path: evidence + '/' + label + '.png', fullPage: true });
      assert.ok(report.overflow <= 2, label + ' document overflow');
      assert.deepEqual(report.regions, [true, true, true], label + ' comparison scrolling');
      assert.equal(report.open, 0, label + ' FAQs initially collapsed');
      console.log(label, report);
    }
  }
} finally {
  await browser.close();
  const failed = results.filter(result => result.issues.length);
  await fs.writeFile('sitemap-visual-audit.json', JSON.stringify({ routes: paths.length, widths, expectedVisits: paths.length * widths.length, completedVisits: results.length, failedVisits: failed.length, results }, null, 2));
}
const failed = results.filter(result => result.issues.length);
assert.equal(results.length, paths.length * widths.length, 'Incomplete route/viewport coverage');
assert.equal(failed.length, 0, 'Sitemap visual smoke audit found ' + failed.length + ' failing visits; inspect sitemap-visual-audit.json');
console.log('Sitemap visual smoke audit passed: ' + paths.length + ' routes × ' + widths.length + ' viewports. Manual visual and accessibility review remains required.');
