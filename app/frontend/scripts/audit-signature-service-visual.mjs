// Run from app/frontend: node scripts/audit-signature-service-visual.mjs https://www.computerrepairkuwait.com
// Optional CHROME_PATH points to installed Chromium. Evidence is written locally, not published.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { load } from 'cheerio';
import chromium from '@sparticuz/chromium';
import puppeteer from 'puppeteer-core';

const base = new URL(process.argv[2] || 'https://www.computerrepairkuwait.com');
assert.ok(['https:', 'http:'].includes(base.protocol) && !base.username && !base.password, 'Supply an HTTP(S) site origin');
const output = path.resolve(process.env.VISUAL_AUDIT_OUTPUT || 'signature-service-visual-evidence');
await fs.mkdir(output, { recursive: true });
const routes = new Set(['/computer-repair-kuwait','/ar/computer-repair-kuwait']);
for (const directory of ['/services','/ar/services']) {
  const response = await fetch(new URL(directory, base), { signal: AbortSignal.timeout(20000) });
  assert.ok(response.ok, 'Service directory unavailable: ' + directory);
  const $ = load(await response.text());
  for (const el of $('main [data-service-id][href]').toArray()) {
    const target = new URL($(el).attr('href'), base);
    if (target.origin === base.origin) routes.add(target.pathname);
  }
}
assert.ok(routes.size >= 54, 'Expected at least 54 commercial routes including both locales; found ' + routes.size);
const widths = [390, 768, 1024, 1440];
const results = [];
const executablePath = process.env.CHROME_PATH || await chromium.executablePath();
const launch = () => puppeteer.launch({
  executablePath, args: chromium.args, headless: true, protocolTimeout: 20000,
  timeout: 20000,
});
for (const width of widths) {
  let browser;
  let page;
  try {
    for (const route of routes) {
      const result = { route, width };
      try {
        if (!browser?.connected || !page || page.isClosed()) {
          browser = await launch();
          page = await browser.newPage();
          await page.setViewport({ width, height: 900, deviceScaleFactor: 1 });
        }
        const response = await page.goto(new URL(route,base).href, { waitUntil: 'domcontentloaded', timeout: 20000 });
        result.status = response?.status();
        await page.evaluate(() => Promise.race([document.fonts.ready, new Promise(resolve => setTimeout(resolve, 3000))]));
        const layout = await page.evaluate(async () => {
          const root = document.querySelector('main#main-content');
          if (!root) return { error: 'Missing main landmark' };
          const visible = el => { const b = el.getBoundingClientRect(), s = getComputedStyle(el); return b.width > 0 && b.height > 0 && s.visibility !== 'hidden' && s.display !== 'none'; };
          const images = [...root.querySelectorAll('img')].filter(visible);
          await Promise.all(images.map(async img => {
            img.loading = 'eager';
            await Promise.race([img.decode().catch(() => {}), new Promise(resolve => setTimeout(resolve, 4000))]);
          }));
          const px = s => parseFloat(s) || 0;
          const imageGeometry = images.map(img => {
            const b = img.getBoundingClientRect(), s = getComputedStyle(img);
            const width = b.width - px(s.paddingLeft) - px(s.paddingRight) - px(s.borderLeftWidth) - px(s.borderRightWidth);
            const height = b.height - px(s.paddingTop) - px(s.paddingBottom) - px(s.borderTopWidth) - px(s.borderBottomWidth);
            const ratio = img.naturalWidth && img.naturalHeight && height > 0 ? Math.abs((width/height)/(img.naturalWidth/img.naturalHeight)-1) : null;
            return { src: img.getAttribute('src'), loaded: img.naturalWidth > 0, fit: s.objectFit, ratio, signatureHero: Boolean(img.closest('[data-signature-hero-photo]')) };
          });
          const clipped = [...root.querySelectorAll('h1,h2,h3,p,li,a,summary,button,img')].filter(visible).filter(el => {
            const b = el.getBoundingClientRect();
            if (b.left >= -3 && b.right <= document.documentElement.clientWidth + 3) return false;
            return !el.closest('[class*="overflow-x-auto"],[class*="overflow-x-scroll"]');
          }).map(el => ({ tag:el.tagName, text:el.textContent.trim().slice(0,100), src:el.getAttribute('src') })).slice(0,20);
          const h1 = root.querySelector('h1');
          const actions = [...root.querySelectorAll('[data-service-action]')].filter(visible).map(el => ({ name:el.dataset.serviceAction, height:Math.round(el.getBoundingClientRect().height), href:el.getAttribute('href') }));
          const faq = root.querySelector('details[data-kcroc-faq-item] > summary, details.kcroc-repair-faq-item > summary');
          let disclosure = null;
          if (faq) {
            const details = faq.parentElement, before = details.open;
            faq.click();
            disclosure = details.open !== before;
            faq.click();
          }
          return { variant:root.dataset.signatureService, direction:getComputedStyle(root).direction, h1Count:root.querySelectorAll('h1').length, font:h1 ? getComputedStyle(h1).fontFamily : null, overflow:document.documentElement.scrollWidth-document.documentElement.clientWidth, clipped, imageGeometry, actions, disclosure };
        });
        result.layout = layout;
        const arabic = route.startsWith('/ar/');
        result.issues = [];
        if (result.status !== 200 || !layout.variant || layout.h1Count !== 1) result.issues.push('Missing service scope, single H1 or HTTP 200');
        if (layout.direction !== (arabic ? 'rtl' : 'ltr') || !layout.font?.includes(arabic ? 'IBM Plex Sans Arabic' : 'Plus Jakarta Sans')) result.issues.push('Locale direction or typography mismatch');
        if (layout.overflow > 2 || layout.clipped?.length) result.issues.push('Horizontal overflow or clipped content');
        if (layout.imageGeometry?.some(img => !img.loaded)) result.issues.push('Unloaded image; inspect network before classifying');
        if (layout.imageGeometry?.some(img => img.fit === 'contain' && img.ratio !== null && img.ratio > .15)) result.issues.push('Potential letterboxing; inspect image frame');
        if (layout.imageGeometry?.some(img => img.signatureHero && img.ratio !== null && img.ratio > .03)) result.issues.push('Legacy hero aspect-ratio regression');
        if (layout.actions?.some(action => action.height < 48)) result.issues.push('Conversion target under 48px');
        if (layout.disclosure === false) result.issues.push('FAQ disclosure did not toggle');
        const name = route.replace(/^\//,'').replaceAll('/','-') + '-' + width;
        await page.evaluate(() => window.scrollTo(0,0));
        await page.screenshot({ path:path.join(output,name+'.png') });
      } catch (error) {
        result.error = String(error);
        // A crashed or timed-out browser is an incomplete test, never a pass.
        if (browser) await Promise.race([browser.close().catch(() => {}), new Promise(resolve => setTimeout(resolve, 3000))]);
        browser = undefined; page = undefined;
      }
      results.push(result);
      await fs.writeFile(path.join(output,'report.json'),JSON.stringify({routeCount:routes.size,widths,results},null,2));
      console.log(width,route,result.error || result.issues?.join('; ') || 'PASS');
    }
  } finally { if (browser) await Promise.race([browser.close().catch(() => {}), new Promise(resolve => setTimeout(resolve, 3000))]); }
}
const failures = results.filter(r => r.error || r.issues?.length);
console.log(JSON.stringify({routes:routes.size,expected:routes.size*widths.length,completed:results.filter(r=>!r.error).length,flagged:failures.length,output},null,2));
if (results.length !== routes.size*widths.length || failures.length) process.exitCode=1;
