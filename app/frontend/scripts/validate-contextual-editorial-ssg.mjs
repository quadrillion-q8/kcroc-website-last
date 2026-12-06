import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { load } from 'cheerio';

const route = 'blog/laptop-temperatures-kuwait-safe-cpu-gpu-temperatures';
const $ = load(readFileSync('dist/' + route + '.html', 'utf8'));
assert.equal($('[data-kcroc-contextual-editorial]').length, 1);
assert.equal($('[data-kcroc-article-toc]').length, 1);
assert.equal($('details[data-kcroc-article-toc][data-kcroc-intelligent-sticky="true"]').length, 1, 'One intelligent sticky TOC');
assert.equal($('[data-kcroc-current-section="true"]').length, 1, 'Current section indicator');
assert.equal($('[data-kcroc-reading-percent="true"]').length, 1, 'Reading progress indicator');
assert.equal($('link[rel="canonical"]').attr('href'), 'https://www.computerrepairkuwait.com/' + route);
for (const id of ['signs-of-thermal-problem','kcroc-thermal-diagnostic-method','causes-of-high-laptop-temperatures','when-to-clean-or-repaste','temperature-vs-thermal-limit','what-temperature-is-too-hot-cpu','what-temperature-is-too-hot-gpu','kuwait-climate-laptop-temperatures','thermal-throttling','how-to-check-laptop-temperature']) {
  const section = $('[data-kcroc-editorial-section="' + id + '"]');
  assert.equal(section.length, 1, id);
  assert.equal(section.find('h2#' + id).length, 1, id + ' anchor');
  const img = section.children('figure[data-kcroc-contextual-visual]').find('img');
  assert.equal(img.length, 1, id + ' contextual image');
  assert.ok(img.attr('alt')?.trim(), id + ' alt');
  assert.equal(img.attr('loading'), 'lazy');
  assert.ok(existsSync('dist' + img.attr('src')), 'Missing local image ' + img.attr('src'));
}
const sources = $('article img').map((_, el) => $(el).attr('src')).get();
assert.equal(new Set(sources).size, sources.length, 'Duplicate article image');
console.log('Contextual editorial SSG checks passed.');

const phase2 = {
  'why-is-my-laptop-so-slow': ['ram-pressure', 'old-hdd', 'dust-fan-thermal-paste', 'ssd-nearly-full', 'overheating', 'power-battery', 'upgrade-repair', 'startup-apps', 'disk-usage', 'storage-health'],
  'how-often-clean-laptop-replace-thermal-paste-kuwait': ['why-gaming-laptops-need-care', 'dust-cleaning-vs-thermal-paste-gaming', 'safe-gaming-laptop-cleaning'],
  'pc-gaming-graphics-settings-better-visuals-fps': ['when-settings-arent-the-problem'],
  'why-8gb-ram-is-no-longer-enough-for-windows-11': ['where-your-8gb-goes', 'memory-swapping', 'ram-comparison', 'check-upgrade-compatibility'],
  'gaming-pc-mistakes-kuwait': ['thermal-paste', 'xmp-bios', 'psu-quality', 'placement'],
  'windows-11-100-disk-usage-causes-solutions': ['hdd-vs-ssd', 'ssd-upgrade'],
};
for (const [slug, ids] of Object.entries(phase2)) {
  const page = 'blog/' + slug;
  const doc = load(readFileSync('dist/' + page + '.html', 'utf8'));
  assert.equal(doc('link[rel="canonical"]').attr('href'), 'https://www.computerrepairkuwait.com/' + page, page + ' canonical');
  assert.equal(doc('[data-kcroc-article-toc]').length, 1, page + ' single responsive TOC');
  for (const id of ids) {
    const section = doc('[data-kcroc-editorial-section="' + id + '"]');
    assert.equal(section.length, 1, page + '#' + id);
    assert.equal(section.attr('data-kcroc-contextual-pair'), 'true', page + '#' + id + ' contextual pair');
    assert.equal(section.find('h2#' + id).length, 1, page + '#' + id + ' anchor');
    assert.equal(doc('[data-kcroc-article-toc] a[href="#' + id + '"]').length, 1, page + '#' + id + ' TOC anchor');
    const figure = section.children('figure[data-kcroc-contextual-visual]');
    const img = figure.find('img');
    assert.equal(img.length, 1, page + '#' + id + ' image');
    assert.ok(img.attr('alt')?.trim(), page + '#' + id + ' alt');
    assert.equal(img.attr('loading'), 'lazy', page + '#' + id + ' lazy');
    assert.ok(figure.find('figcaption').text().trim(), page + '#' + id + ' caption');
    assert.ok(existsSync('dist' + img.attr('src')), page + ' missing local asset ' + img.attr('src'));
  }
  const sources = doc('article img').map((_, el) => doc(el).attr('src')).get();
  assert.equal(new Set(sources).size, sources.length, page + ' duplicate article image');
}
console.log('Phase 2 contextual blog placement checks passed: six priority blogs and 24 required section/image pairs.');

const slow = load(readFileSync('dist/blog/why-is-my-laptop-so-slow.html', 'utf8'));
assert.equal(slow('[data-kcroc-editorial-hero]').length, 1, 'Aligned hero');
assert.equal(slow('[data-kcroc-editorial-hero-image]').length, 1, 'Hero image');
assert.equal(slow('[data-kcroc-editorial-author]').length, 1, 'Editorial author card');
assert.ok(slow('[data-kcroc-editorial-table]').length > 0, 'Editorial table surface');
assert.equal(slow('[data-kcroc-contextual-pair="true"]').length, 10, 'Ten curated slow-laptop placements');

assert.equal($('[data-kcroc-contextual-pair="true"]').length, 10, 'Ten curated temperature-guide placements');

 
// International editorial excellence 5.2: the archive path is not a format.
const newsFormats = {
  'windows-11-26h2-iso-released': 'technical-guide',
  'nvidia-dlss-5-neural-rendering-explained': 'engineering-analysis',
  'ibm-quantum-system-two-nighthawk-r2-chicago': 'engineering-analysis',
  'microsoft-windows-surface-event-october-7-2026': 'engineering-analysis',
};
for (const [slug, format] of Object.entries(newsFormats)) {
  const route = 'news/' + slug;
  const doc = load(readFileSync('dist/' + route + '.html', 'utf8'));
  assert.equal(doc('[data-kcroc-editorial-format]').attr('data-kcroc-editorial-format'), format, route + ' honest format');
  assert.equal(doc('[data-kcroc-editorial-audience]').attr('data-kcroc-editorial-audience'), 'international', route + ' international audience');
  assert.equal(doc('[data-kcroc-format-label]').length, 1, route + ' visible format label');
  assert.equal(doc('[data-kcroc-editorial-disclosure]').length, 0, route + ' no repair-business disclosure in news copy');
  assert.equal(doc('link[rel="canonical"]').attr('href'), 'https://www.computerrepairkuwait.com/' + route, route + ' canonical');
  assert.equal(doc('#graph-related-services').length, 0, route + ' no local service module');
}
assert.equal($('[data-kcroc-editorial-audience]').attr('data-kcroc-editorial-audience'), 'local', 'Preserve explicit local editorial exception');
assert.equal($('[data-kcroc-editorial-disclosure]').length, 0, 'International disclosure must not change local article');
console.log('International editorial 5.2: format, publisher disclosure, preserved canonical and audience separation passed.');

// Signature 5.0 adaptive layout contract: retain every curated visual and
// use full-width reading geometry for tables and code in paired sections.
for (const page of [route, ...Object.keys(phase2).map(slug => 'blog/' + slug)]) {
  const doc = load(readFileSync('dist/' + page + '.html', 'utf8'));
  doc('[data-kcroc-contextual-pair="true"]').each((_, element) => {
    const pair = doc(element);
    const layout = pair.attr('data-kcroc-visual-layout');
    assert.ok(layout === 'inline' || layout === 'rail', page + ' missing adaptive visual layout');
    assert.equal(pair.children('[data-kcroc-section-copy]').length, 1, page + ' section copy');
    assert.equal(pair.children('[data-kcroc-contextual-visual]').length, 1, page + ' section figure');
    if (pair.children('[data-kcroc-section-copy]').find('[data-kcroc-editorial-table], pre').length) {
      assert.equal(layout, 'inline', page + ' complex content must not be squeezed into a rail');
    }
  });
}
console.log('Signature 5.0 adaptive editorial composition contract passed.');

// Verify the December dispatches in the HTML readers and crawlers receive.
{
 const hub = load(readFileSync('dist/news.html','utf8'));
 for (const [slug, source] of [
  ['windows-11-boot-loop-after-update-pxhlpa64','https://learn.microsoft.com/en-us/windows/release-health/'],
  ['micron-mobile-nand-laptop-ssd-upgrade','https://investors.micron.com/']
 ]) {
  const path = '/news/' + slug;
  const article = load(readFileSync('dist'+path+'.html','utf8'));
  assert.ok(hub('a[href="'+path+'"]').length, path+' hub discovery');
  assert.equal(article('link[rel="canonical"]').attr('href'),'https://www.computerrepairkuwait.com'+path);
  assert.ok(article('a[href^="'+source+'"]').length, path+' primary source');
  assert.equal(article('h1').length,1,path+' headline');
 }
}

for (const slug of ['micron-mobile-nand-laptop-ssd-upgrade', 'windows-11-boot-loop-after-update-pxhlpa64']) {
  const article = load(readFileSync('dist/news/' + slug + '.html', 'utf8'));
  const anchors = article('[data-kcroc-article-toc] a[href^="#"]').toArray();
  assert.ok(anchors.length >= 8, slug + ' contents cover the original and new sections');
  for (const anchor of anchors) {
    const target = article(article(anchor).attr('href'));
    assert.equal(target.length, 1);
    assert.equal(article(anchor).text().trim(), target.text().trim());
  }
  const visible = article('details[data-kcroc-faq-item]').toArray().map(item => [
    article(item).find('summary').text().trim(),
    article(item).children('div').text().trim()
  ]);
  const nodes = article('script[type="application/ld+json"]').toArray().flatMap(script => {
    const data = JSON.parse(article(script).text());
    return data['@graph'] ?? [data];
  });
  const faq = nodes.filter(node => node['@type'] === 'FAQPage');
  const isRecoveryArticle = slug === 'windows-11-boot-loop-after-update-pxhlpa64';
  assert.equal(visible.length, isRecoveryArticle ? 12 : 6);
  if (isRecoveryArticle) {
    assert.equal(anchors.length, 13);
    const howTo = nodes.filter(node => node['@type'] === 'HowTo');
    assert.equal(howTo.length, 1);
    assert.equal(howTo[0].step.length, 4);
    const guide = load(readFileSync('dist/news/windows-11-26h2-iso-released.html', 'utf8'));
    assert.ok(guide('a[href$="/news/' + slug + '"]').length, 'ISO guide links back to driver recovery');
  }
  assert.equal(faq.length, 1);
  assert.deepEqual(faq[0].mainEntity.map(item => [item.name, item.acceptedAnswer.text]), visible);
}

// The hub and every published news story use the editorial navigation.
{
  const hub = load(readFileSync('dist/news.html', 'utf8'));
  const paths = new Set(hub('a[href^="/news/"]').toArray().map(link => hub(link).attr('href')));
  assert.ok(paths.size >= 7, 'Expected the full published news inventory');
  for (const path of ['/news', ...paths]) {
    const page = load(readFileSync('dist' + path + '.html', 'utf8'));
    assert.equal(page('nav[aria-label="News footer"]').length, 1, path + ' editorial navigation');
    assert.equal(page('a[href="/book"], a[href^="tel:"], a[href*="wa.me/"], a[href="/ssd-ram-upgrade-kuwait"], #graph-related-services').length, 0, path + ' commercial elements');
  }
}
