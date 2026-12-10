import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { load } from 'cheerio';

const file = ['dist/guides.html','dist/guides/index.html'].find(existsSync);
assert.ok(file, 'Guides hub must be prerendered');
const $ = load(readFileSync(file,'utf8'));
const hub = $('.kcroc-guide-hub');
const origin = 'https://www.computerrepairkuwait.com';
assert.equal(hub.length,1);
assert.equal(hub.find('h1').length,1);
assert.equal($('link[rel="canonical"]').attr('href'),origin+'/guides');
assert.equal($('title').text(),'Technical Troubleshooting Guides: Laptop, Windows 11, BIOS & Gaming PC | KCROC');
const cards = hub.find('[data-guide-card]').toArray();
const urls = cards.map(el => $(el).find('h3 a').attr('href'));
assert.ok(urls.length >= 27,'Existing guide inventory must not shrink');
assert.equal(new Set(urls).size,urls.length,'Guide cards must be unique');
for (const el of cards) {
  assert.equal($(el).find('h3 a').length,1);
  assert.ok($(el).find('h3 a').text().trim());
  assert.ok($(el).find('p').text().trim());
  assert.equal($(el).closest('[hidden]').length,0,'Initial HTML must show every guide');
}
const expected = ['valorant-van-9001-9003','ar/valorant-van-9001-9003','laptop-wont-turn-on','laptop-battery-warning-signs','gaming-pc-not-turning-on-kuwait','gaming-pc-random-shutdown-kuwait','gaming-pc-black-screen-no-display-kuwait','why-is-my-laptop-so-hot','dell-laptop-overheating','bios-uefi-recovery-kuwait','bitlocker-recovery-key-after-bios-update','ssd-not-detected-windows-11','windows-troubleshooting-complete-guide','windows-11-100-cpu-usage','windows-11-update-problems','windows-11-wifi-keeps-disconnecting','windows-11-connected-to-wifi-but-no-internet','windows-11-background-services-audit','windows-11-settings-tweaks','windows-10-end-of-support','gaming-pc-optimization-2026','windows-gaming-performance-stutter-fix','windows-gaming-frame-time-stutter','shader-compilation-stutter-windows','dpc-latency-gaming-stutter','gamebar-presence-writer-fix','gaming-gpu-artifacts-repair-kuwait','ar/bios-uefi-recovery-kuwait','ar/dell-laptop-overheating'];
for (const slug of expected) {
  assert.ok(urls.includes('/guides/'+slug),'Missing existing guide '+slug);
  assert.ok(['dist/guides/'+slug+'.html','dist/guides/'+slug+'/index.html'].some(existsSync),'Guide target missing '+slug);
}
const counts={power:5,thermal:2,firmware:3,windows:8,gaming:7,arabic:2};
for (const [track,n] of Object.entries(counts)) assert.ok(hub.find('[data-guide-track="'+track+'"] [data-guide-card]').length>=n,track);
assert.equal(hub.find('[data-guide-track="arabic"][lang="ar"][dir="rtl"]').length,1);
assert.equal(hub.find('.gh-feature-card').length,3);
const covers = cards.map(el => {
  const img = $(el).find('img.gh-cover');
  assert.equal(img.length,1,$(el).attr('data-guide-card'));
  assert.equal(img.attr('loading'),'lazy');
  const src = img.attr('src');
  assert.ok(src?.startsWith('/images/') && existsSync('dist'+src),'Missing guide cover '+src);
  return src;
});
assert.equal(new Set(covers).size,cards.length,'Guide covers must be distinct');
assert.equal(hub.find('a').toArray().filter(el=>$(el).text().trim()==='Read Guide').length,0);
const nodes=$('script[type="application/ld+json"]').toArray().flatMap(el=>{const obj=JSON.parse($(el).text());return obj['@graph']??[obj]});
const collection=nodes.filter(n=>n['@type']==='CollectionPage'&&n.url===origin+'/guides');
assert.equal(collection.length,1);
const list=nodes.find(n=>n['@id']===collection[0].mainEntity['@id']);
assert.equal(list['@type'],'ItemList');
assert.equal(list.numberOfItems,urls.length);
assert.deepEqual(list.itemListElement.map(n=>n.url),urls.map(url=>origin+url));
assert.ok(nodes.some(n=>n['@id']===collection[0].breadcrumb['@id']&&n['@type']==='BreadcrumbList'));
assert.equal(collection[0].publisher['@id'],origin+'/#business');
for (const href of ['/book','/laptop-repair-kuwait','/motherboard-repair-kuwait','/macbook-repair-kuwait','/gaming-pc-repair-kuwait']) assert.equal(hub.find('.gh-conversion a[href="'+href+'"]').length,1);
console.log('Diagnostic hub SSG validation passed: '+urls.length+' unique guides, cluster links, RTL and schema.');
