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
const ssdGuideChecks = [];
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
  // SSD guide mobile-specific UX checks. The generic sitemap smoke pass uses
  // 360px and 1440px; this page also receives every requested breakpoint and
  // a 200%-equivalent viewport. Emulate Kuwait so the conditional local CTA is
  // tested without changing the globally prerendered article.
  await page.emulateTimezone('Asia/Kuwait');
  const ssdGuideRoute = '/guides/ssd-not-detected-windows-11';
  const ssdViewports = [
    { label: '360', width: 360, height: 900, deviceScaleFactor: 1 },
    { label: '390', width: 390, height: 900, deviceScaleFactor: 1 },
    { label: '768', width: 768, height: 900, deviceScaleFactor: 1 },
    { label: '1024', width: 1024, height: 900, deviceScaleFactor: 1 },
    { label: '1440', width: 1440, height: 900, deviceScaleFactor: 1 },
    { label: '200pct', width: 720, height: 450, deviceScaleFactor: 2 },
  ];

  for (const viewport of ssdViewports) {
    await page.setViewport({
      width: viewport.width,
      height: viewport.height,
      deviceScaleFactor: viewport.deviceScaleFactor,
    });
    const response = await page.goto(new URL(ssdGuideRoute, base).href, {
      waitUntil: 'domcontentloaded',
      timeout: 30000,
    });
    assert.equal(response?.status(), 200, 'ssd-guide-' + viewport.label + ' HTTP status');

    await page.waitForSelector('main#main-content [data-kcroc-article-slug="ssd-not-detected-windows-11"]');
    await page.waitForFunction(() => {
      const cta = document.querySelector('main [aria-label="Computer repair in Kuwait"]');
      return !!cta && cta.getClientRects().length > 0;
    }, { timeout: 10000 }, 'Kuwait-only SSD hardware handoff should hydrate for Asia/Kuwait');

    await page.evaluate(async () => {
      await Promise.race([document.fonts.ready, new Promise(resolve => setTimeout(resolve, 3000))]);
      const images = [...document.querySelectorAll('main img')].filter(img => img.getClientRects().length);
      await Promise.all(images.map(async img => {
        img.loading = 'eager';
        await Promise.race([img.decode().catch(() => {}), new Promise(resolve => setTimeout(resolve, 8000))]);
      }));
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    });

    const report = await page.evaluate(() => {
      const main = document.querySelector('main#main-content');
      const visible = element => !!element && element.getClientRects().length > 0 &&
        getComputedStyle(element).visibility !== 'hidden' && !element.closest('[hidden]');
      const cards = [...main.querySelectorAll('[data-kcroc-mobile-diagnostic-cards]')].filter(visible);
      const tables = [...main.querySelectorAll('[data-kcroc-editorial-table]')].filter(visible);
      const visuals = [...main.querySelectorAll('[data-kcroc-ssd-visual]')].filter(visible);
      const warnings = [...main.querySelectorAll('[data-kcroc-callout-variant="warning"]')].filter(visible);
      const experts = [...main.querySelectorAll('[data-kcroc-callout-variant="expert"]')].filter(visible);
      const toc = main.querySelector('[data-kcroc-article-toc] > summary');
      const faqSummaries = [...main.querySelectorAll('details[data-kcroc-faq-item] > summary')];
      const cta = main.querySelector('[aria-label="Computer repair in Kuwait"]');
      const ctaActions = cta ? [...cta.querySelectorAll('a')] : [];
      const diagnosticNodes = [...main.querySelectorAll('[data-kcroc-mobile-diagnostic-cards], [data-kcroc-editorial-table]')];
      const lastDiagnostic = diagnosticNodes[diagnosticNodes.length - 1];
      const handoffAfterIsolation = !!lastDiagnostic && !!cta &&
        !!(lastDiagnostic.compareDocumentPosition(cta) & Node.DOCUMENT_POSITION_FOLLOWING);
      const hero = main.querySelector('[data-kcroc-editorial-hero-image]');
      const heroRect = hero?.getBoundingClientRect();
      const heroAspect = heroRect?.width && heroRect?.height ? heroRect.width / heroRect.height : null;
      const articleBody = main.querySelector('[data-kcroc-editorial-panel="article-body"]');
      const openFaqs = main.querySelectorAll('details[data-kcroc-faq-item][open]').length;

      const rgb = value => {
        const match = value.match(/rgba?\(([^)]+)\)/);
        if (!match) return null;
        const channels = match[1].split(',').slice(0, 3).map(Number);
        return channels.length === 3 && channels.every(Number.isFinite) ? channels : null;
      };
      const linear = channel => {
        const value = channel / 255;
        return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
      };
      const luminance = channels => .2126 * linear(channels[0]) + .7152 * linear(channels[1]) + .0722 * linear(channels[2]);
      const contrast = (foreground, background) => {
        const fg = rgb(foreground), bg = rgb(background);
        if (!fg || !bg) return null;
        const values = [luminance(fg), luminance(bg)].sort((a, b) => b - a);
        return Number(((values[0] + .05) / (values[1] + .05)).toFixed(2));
      };
      const contrastSamples = [];
      const addContrast = (label, textElement, backgroundElement) => {
        if (!textElement || !backgroundElement) {
          contrastSamples.push({ label, ratio: null });
          return;
        }
        contrastSamples.push({
          label,
          ratio: contrast(getComputedStyle(textElement).color, getComputedStyle(backgroundElement).backgroundColor),
        });
      };

      const card = main.querySelector('[data-kcroc-mobile-diagnostic-cards] article');
      if (card) {
        addContrast('diagnostic card heading', card.querySelector('h3'), card);
        addContrast('diagnostic card label', card.querySelector('dt'), card);
        addContrast('diagnostic card value', card.querySelector('dd'), card);
      }
      const warning = warnings[0];
      if (warning) {
        addContrast('warning label', warning.querySelector('p:first-child'), warning);
        addContrast('warning body', warning.querySelector('p:last-child'), warning);
      }
      const expert = experts[0];
      if (expert) {
        addContrast('technician note label', expert.querySelector('p:first-child'), expert);
        addContrast('technician note body', expert.querySelector('p:last-child'), expert);
      }
      if (cta) {
        addContrast('Kuwait CTA body', cta.querySelector('p:nth-of-type(2)'), cta);
        for (const [index, action] of ctaActions.entries()) {
          addContrast('Kuwait CTA action ' + (index + 1), action, action);
        }
      }
      const visual = visuals[0];
      if (visual) addContrast('technical visual eyebrow', visual.querySelector('figcaption p:first-child'), visual);

      return {
        overflow: Math.max(0, document.documentElement.scrollWidth - document.documentElement.clientWidth),
        mobileCardCount: cards.length,
        visibleTableCount: tables.length,
        visualCount: visuals.length,
        warningCount: warnings.length,
        expertCount: experts.length,
        tocHeight: toc?.getBoundingClientRect().height ?? 0,
        faqCount: faqSummaries.length,
        minFaqSummaryHeight: faqSummaries.length ? Math.min(...faqSummaries.map(el => el.getBoundingClientRect().height)) : 0,
        openFaqs,
        ctaVisible: visible(cta),
        ctaActionHeights: ctaActions.map(el => el.getBoundingClientRect().height),
        handoffAfterIsolation,
        heroAspect,
        brokenImages: [...main.querySelectorAll('img')].filter(img => visible(img) && (!img.complete || img.naturalWidth === 0)).map(img => img.currentSrc || img.src),
        contrastSamples,
        articleBodyExists: !!articleBody,
      };
    });

    const mobile = viewport.width < 1024;
    const label = 'ssd-guide-' + viewport.label;
    assert.equal(report.overflow, 0, label + ' should have no document-level horizontal overflow');
    assert.equal(report.mobileCardCount, mobile ? 7 : 0, label + ' mobile diagnostic card visibility');
    assert.equal(report.visibleTableCount, mobile ? 0 : 7, label + ' desktop table visibility');
    assert.equal(report.visualCount, 3, label + ' technical visual count');
    assert.equal(report.warningCount, 4, label + ' caution callout count');
    assert.equal(report.expertCount, 1, label + ' technician-note count');
    assert.ok(report.tocHeight >= 44, label + ' table-of-contents touch target');
    assert.equal(report.faqCount, 8, label + ' FAQ count');
    assert.ok(report.minFaqSummaryHeight >= 44, label + ' FAQ touch targets');
    assert.equal(report.openFaqs, 0, label + ' FAQs should start collapsed');
    assert.ok(report.ctaVisible, label + ' Kuwait-only hardware handoff should be visible under Kuwait emulation');
    assert.ok(report.ctaActionHeights.length >= 2 && report.ctaActionHeights.every(height => height >= 44), label + ' WhatsApp/call touch targets');
    assert.ok(report.handoffAfterIsolation, label + ' hardware handoff should follow the SSD-vs-host diagnostic matrix');
    if (viewport.width <= 390) assert.ok(report.heroAspect && Math.abs(report.heroAspect - 16 / 9) < .03, label + ' mobile hero should be 16:9');
    assert.deepEqual(report.brokenImages, [], label + ' broken image check');
    assert.ok(report.contrastSamples.every(sample => sample.ratio !== null && sample.ratio >= 4.5), label + ' WCAG AA text contrast: ' + JSON.stringify(report.contrastSamples));
    assert.ok(report.articleBodyExists, label + ' article body presence');
    await page.screenshot({ path: evidence + '/' + label + '.png', fullPage: true });
    ssdGuideChecks.push({ viewport: viewport.label, ...report });
    console.log(label, report);
  }
  await page.emulateTimezone('UTC');

} finally {
  await browser.close();
  const failed = results.filter(result => result.issues.length);
  await fs.writeFile('sitemap-visual-audit.json', JSON.stringify({ routes: paths.length, widths, expectedVisits: paths.length * widths.length, completedVisits: results.length, failedVisits: failed.length, results, ssdGuideChecks }, null, 2));
}
const failed = results.filter(result => result.issues.length);
assert.equal(results.length, paths.length * widths.length, 'Incomplete route/viewport coverage');
assert.equal(failed.length, 0, 'Sitemap visual smoke audit found ' + failed.length + ' failing visits; inspect sitemap-visual-audit.json');
console.log('Sitemap visual smoke audit passed: ' + paths.length + ' routes × ' + widths.length + ' viewports. Manual visual and accessibility review remains required.');
