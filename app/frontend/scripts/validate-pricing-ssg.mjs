import { load } from "cheerio";
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';

const files=[path.join(process.cwd(),'dist','pricing.html'),path.join(process.cwd(),'dist','pricing','index.html')];
const file=files.find(existsSync);
assert.ok(file,'Pricing SSG validation failed: dist pricing page was not found');
const html=readFileSync(file,'utf8');
assert.ok(html.includes('https://www.computerrepairkuwait.com/pricing'),'Canonical pricing URL missing');
assert.ok(html.includes('https://www.computerrepairkuwait.com/ar/pricing'),'Arabic pricing alternate missing');
assert.ok(html.includes('Laptop, MacBook, Gaming PC &amp; Motherboard Repair Price List (KWD)'),'Semantic heading missing');
assert.equal((html.match(/data-pricing-table=/g)||[]).length,4,'Expected four semantic category tables');
assert.equal((html.match(/data-pricing-row="true"/g)||[]).length,17,'Expected 17 pricing rows');
for(const service of ['Diagnostic &amp; Inspection','Windows OS Restoration','Laptop Cooling Fan Replacement','BIOS / Firmware Recovery','Laptop Thermal Service','Gaming PC Thermal Service','Gaming PC Tuning','RAM / SSD Installation','Laptop Battery Replacement','Keyboard Replacement','Laptop &amp; MacBook Screen Replacement','Hinge / Chassis Reconstruction','Charging Port Repair','Motherboard Component Repair','Advanced Motherboard Repair','Liquid-Damage Repair','MacBook Board-Level Repair'])assert.ok(html.includes(service),'Missing static pricing row: '+service);
assert.ok(!html.includes('Virus &amp; Malware Removal'),'Retired virus removal service must not be in pricing');
for(const marker of ['Same Day / 24 Hours','24–48 hours','24–72 hours','Same day to 24 hours','compatible panel or display assembly'])assert.ok(html.toLowerCase().includes(marker.toLowerCase()),'Missing turnaround: '+marker);
assert.ok(html.includes('id="faq-heading"'),'FAQ heading missing');
assert.equal((html.match(/<details\b/gi)||[]).length,8,'Expected eight native static FAQ disclosures');
for(const q of ['Do you charge for diagnostics?','Will the final price always match the price shown here?','Why are some prices listed as','What happens if I do not approve the repair?','What if my device cannot be repaired?','Do you provide pickup and delivery?','How long does a motherboard repair take?','Is my personal data safe during repair?'])assert.ok(html.includes(q),'Missing static FAQ question: '+q);
for(const answer of ['diagnostics are free','fixed, no-obligation total quote','panel, keyboard or assembly itself','Windows laptop batteries include installation','No Fix, No Fee policy','free, secure pickup and delivery','unnecessary access to your personal files'])assert.ok(html.toLowerCase().includes(answer.toLowerCase()),'Missing static FAQ answer: '+answer);
assert.equal((html.match(/"@type"\s*:\s*"Question"/g)||[]).length,8,'FAQPage schema must contain eight questions');
const start=html.indexOf('id="price-list"'),end=html.indexOf('id="price-factors-heading"',start);
assert.ok(start>=0&&end>start,'Price list bounds missing');
const menuHtml=html.slice(start,end);
const pricingRows=[...menuHtml.matchAll(/<tr\b[^>]*data-pricing-row="true"[^>]*>[\s\S]*?<\/tr>/g)].map(([row])=>row);
assert.equal(pricingRows.length,17,'Expected 17 rendered pricing rows inside the price list');
const batteryRow=pricingRows.find(row=>row.includes('Laptop Battery Replacement'));
assert.ok(batteryRow,'Missing laptop battery price row');
assert.ok(batteryRow.includes('External from 15 KD / internal from 25 KD'),'Laptop battery row must show both approved starting prices');
assert.ok(batteryRow.includes('INSTALLATION INCLUDED') && batteryRow.includes('No separate replacement charge'),'Laptop battery row must explicitly include free installation');
const pricingText=html.replace(/\s+/g,' ');
assert.ok(pricingText.includes('Windows laptop batteries start from 15 KD for external removable batteries and 25 KD for internal batteries, with free installation.'),'Pricing explanation must include approved Windows battery starting prices and free installation');
assert.ok(!pricingText.includes('For screen, battery and keyboard replacements'),'Pricing explanation must not group Windows batteries with separate-labor replacements');
for(const [index,row] of pricingRows.entries()){
  const rowQuoteLinks=(row.match(/https:\/\/wa\.me\/\d+\?text=/g)||[]).length;
  assert.equal(rowQuoteLinks,1,'Expected exactly one prefilled WhatsApp quote link inside pricing row '+(index+1));
}
assert.ok(html.includes('Whole-board replacement'),'Board replacement comparison missing');
assert.ok(html.includes('We fix the board where repair is viable'),'Component repair positioning missing');
assert.ok(html.includes('Free initial diagnosis'),'Customer-protection diagnostic promise missing');
assert.ok(html.includes('Written quote before work'),'Customer-protection quote promise missing');
assert.ok(html.includes('30-day parts &amp; labour warranty'),'Customer-protection warranty promise missing');
console.log('Pricing SSG validation passed: 4 tables, 17 rows, 17 pre-filled WhatsApp quotes, 8 static FAQs and matching FAQPage schema.');

const ar = load(readFileSync('dist/ar/pricing.html', 'utf8'));
const quotes = ar('main li a[aria-label^="اسأل عن سعر"]');
assert.equal(quotes.length, 17, 'Each Arabic pricing row needs its own WhatsApp quote');
const services = new Set();
quotes.each((_, link) => {
  const service = ar(link).closest('li').find('h4').text().trim();
  assert.ok(service && !services.has(service), 'Every quote must belong to a distinct repair');
  services.add(service);
  const url = new URL(ar(link).attr('href'));
  assert.equal(url.origin + url.pathname, 'https://wa.me/96555301913');
  const message = url.searchParams.get('text') ?? '';
  for (const field of [service, 'الموديل', 'المشكلة', 'المنطقة', 'السعر الإجمالي']) {
    assert.ok(message.includes(field), 'Missing Arabic quote detail for ' + service + ' — ' + field);
  }
});
