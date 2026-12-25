import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { load } from 'cheerio';
const root = process.cwd();
const locale = fs.readFileSync(path.join(root,'src/utils/locale.ts'),'utf8');
const mapping = locale.slice(locale.indexOf('export const ENGLISH_TO_ARABIC:'),locale.indexOf('export const ARABIC_TO_ENGLISH:'));
const mappings = new Map([...mapping.matchAll(/'([^']+)':\s*'([^']+)'/g)].map(m => [m[1],m[2]]));
const read = p=> { const slug=p.replace(/^\//,''); const filename=[slug+'.html',slug+'/index.html'].map(x=>path.join(root,'dist',x)).find(x=>fs.existsSync(x)); assert.ok(filename,p);return load(fs.readFileSync(filename,'utf8')); };
// Service URLs are identified by actual graph-backed service cards, not by
// "-kuwait" suffixes shared with problem pages.
const englishDirectory=read('/services');
const arabicDirectory=read('/ar/services');
const cards=($)=>new Map($('main [data-service-id]').toArray().map(el=>[$(el).attr('data-service-id'),$(el).attr('href')]));
const enCards=cards(englishDirectory), arCards=cards(arabicDirectory);
const expectedCardCount = 33; // Includes six specialist services.
assert.equal(enCards.size,expectedCardCount,'Expected 33 distinct repair service cards');
assert.equal(englishDirectory('main [data-service-id]').length,expectedCardCount,'No duplicate English service cards');
assert.equal(arabicDirectory('main [data-service-id]').length,expectedCardCount,'No duplicate Arabic service cards');
for (const [id, slug] of [
  ['srv-valorant','valorant-tpm-secure-boot-fix-kuwait'],
  ['srv-windows-installation','windows-installation-kuwait'],
  ['srv-macbook-keyboard-trackpad','macbook-keyboard-trackpad-replacement-kuwait'],
  ['srv-gaming-pc-cleaning','gaming-pc-cleaning-kuwait'],
  ['srv-laptop-charger','laptop-charger-replacement-kuwait']
]) {
  assert.equal(enCards.get(id),'/'+slug,id+' English service card');
  assert.equal(arCards.get(id),'/ar/'+slug,id+' Arabic service card');
}
assert.deepEqual([...arCards.keys()].sort(),[...enCards.keys()].sort(),'Matching service inventory');
const pairs=[...enCards].map(([id,en])=>{
  const ar=arCards.get(id);
  assert.ok(en && ar && ar.startsWith('/ar/'),id+' localized service destination');
  assert.equal(mappings.get(en),ar,id+' reciprocal service mapping');
  return [en,ar];
});
assert.equal(mappings.get('/computer-repair-kuwait'),'/ar/computer-repair-kuwait');
pairs.push(['/computer-repair-kuwait','/ar/computer-repair-kuwait']);
assert.equal(new Set(pairs.map(([,ar])=>ar)).size,expectedCardCount+1,'Expected 34 distinct commercial repair pairs including the computer hub');
for (const [en,ar] of pairs) {
  const e=read(en),a=read(ar);
  // Signature service contract must survive static rendering for every
  // commercial page and its reciprocal Arabic twin.
  const variant = e('main [data-repair-expansion]').length ? 'editorial' : 'legacy';
  assert.equal(e('main').attr('data-signature-service'),variant,en+' signature service scope');
  assert.equal(a('main').attr('data-signature-service'),variant,ar+' signature service scope');
  assert.equal(e('main').attr('data-site-locale'),'en',en+' signature locale');
  assert.equal(a('main').attr('data-site-locale'),'ar',ar+' signature locale');
  const main=a('main');
  assert.equal(main.find('h1').length,1,ar+' one H1');
  assert.equal(main.attr('dir'),'rtl',ar+' RTL');
  assert.equal(main.find('[data-service-conversion="ar"]').length,1,ar+' shared conversion');
  assert.equal(main.find('[data-service-action="booking"][href="/ar/book"]').length,1,ar+' local booking');
  const specialist = ['/macbook-motherboard-repair-kuwait','/gaming-pc-upgrade-kuwait','/laptop-usb-hdmi-port-replacement-kuwait','/all-in-one-computer-repair-kuwait','/gaming-pc-case-replacement-kuwait','/laptop-touchpad-replacement-kuwait'].includes(en);
  if (specialist) for (const page of [e,a]) {
    assert.equal(page('main #service-quote .kcroc-quote-option').length,4,en+' quote options');
    assert.equal(page('main [data-service-action="pricing"][href="#service-quote"]').length,1,en+' local price target');
    for (const row of page('main .kcroc-quote-option').toArray()) {
      const link = new URL(page(row).find('a').attr('href'));
      assert.equal(link.origin + link.pathname,'https://wa.me/96555301913');
      assert.ok(link.searchParams.get('text').includes(page(row).find('summary').text().trim()),en+' selected request');
    }
  }
  const pricingTarget = specialist ? '#service-quote' : en === "/macbook-liquid-damage-repair-kuwait" ? "#mac-spill-pricing" : "/ar/pricing";
  assert.equal(main.find(`[data-service-action="pricing"][href="${pricingTarget}"]`).length,1,ar+" local pricing");
  const wa=main.find('[data-service-action="whatsapp"]').attr('href') || '';
  assert.ok(/^https:\/\/wa\.me\//.test(wa),ar+' WhatsApp URL');
  assert.ok(/[\u0600-\u06ff]/.test(decodeURIComponent(wa)),ar+' Arabic WhatsApp intent');
  // Commercial intake must request useful model and pickup details, not merely a generic greeting.
  const technicalParityRoutes = ['/ar/motherboard-repair-kuwait','/ar/ssd-ram-upgrade-kuwait','/ar/laptop-hinge-repair-kuwait'];
  if (technicalParityRoutes.includes(ar)) {
    const section = main.find('[data-ar-technical-parity="'+ar.slice(4)+'"]');
    assert.equal(section.length,1,ar+' technical diagnostic section');
    assert.equal(section.find('[data-ar-technical-check]').length,4,ar+' four static diagnostic checks');
    assert.equal(section.find('h2').length,1,ar+' technical heading');
    assert.equal(section.find('a[href="/ar/pricing"]').length,1,ar+' localized pricing');
  }
  const intakeRoutes = ['/ar/computer-repair-kuwait','/ar/laptop-repair-kuwait','/ar/motherboard-repair-kuwait','/ar/gaming-pc-repair-kuwait','/ar/ssd-ram-upgrade-kuwait'];
  if (intakeRoutes.includes(ar)) {
    const message = new URL(wa).searchParams.get('text') || '';
    assert.ok(message.includes('الموديل') || message.includes('مواصفات'),ar+' model or specifications intake');
    assert.ok(message.includes('المنطقة'),ar+' pickup area intake');
    assert.ok(message.includes('السعر'),ar+' quote intake');
  }
  if (['/ar/computer-repair-kuwait','/ar/gaming-pc-repair-kuwait'].includes(ar)) {
    assert.ok(main.find('a[href="/ar/gallery"]').length>0,ar+' localized repair proof');
    assert.equal(main.find('a[href="/gallery"]').length,0,ar+' no English gallery links');
  }
  assert.ok(main.find('img').toArray().some(img=> /[\u0600-\u06ff]/.test(a(img).attr('alt')||'')),ar+' Arabic photo alt');
  assert.equal(a('link[rel="canonical"]').attr('href'),'https://www.computerrepairkuwait.com'+ar,ar);
  if (e('main [data-service-layout="service"], main [data-service-layout="laptop-repair"]').length) {
    assert.equal(e('main [data-service-conversion="en"]').length,1,en+' shared template CTA');
    assert.equal(e('main [data-service-action="booking"][href="/book"]').length,1,en+' original booking');
  }
}
console.log('Service page parity: '+pairs.length+' Arabic commercial routes with shared conversion, quote intent, pricing, one H1, RTL, canonical and repair images verified.');

// No leakage to directory, pricing, booking, or troubleshooting pages.
for (const url of ['/services','/ar/services','/pricing','/ar/pricing','/book','/ar/book','/laptop-wont-turn-on','/ar/laptop-wont-turn-on']) {
  assert.equal(read(url)('main').attr('data-signature-service'),undefined,url+' excluded from signature service scope');
}


 // Laptop commercial pilot: additive bilingual modules and visible FAQ/schema consistency.
 for (const route of ['/laptop-repair-kuwait','/ar/laptop-repair-kuwait']) {
   const $ = read(route);
   const main = $('main');
   const expectedModules = route.startsWith('/ar/') ? ['pricing','comparison','models','trust','intake','location'] : ['comparison','models','trust','intake','location'];
   for (const module of expectedModules) assert.equal(main.find('[data-laptop-additive="'+module+'"]').length,1,route+' '+module);
   assert.equal(main.find('[data-laptop-additive="pricing"]').length,route.startsWith('/ar/') ? 1 : 0,route+' consolidated pricing module');
   assert.equal(main.find('[data-laptop-extra-price]').length,6,route+' six guide ranges');
   assert.equal(main.find('[data-laptop-conversion-strip]').length,2,route+' two conversion strips');
   assert.equal(main.find('[data-laptop-conversion-strip="mid-page"]').length,1,route+' mid-page conversion strip');
   assert.equal(main.find('[data-laptop-conversion-strip="post-faq"]').length,1,route+' post-FAQ conversion strip');
   const faqSection = route.startsWith('/ar/') ? main.find('section[aria-labelledby="arabic-faq"]') : main.find('section[aria-labelledby="service-faqs-heading"]');
   const postFaqStrip = main.find('[data-laptop-conversion-strip="post-faq"]');
   assert.ok(faqSection.length && postFaqStrip.length && faqSection.index() < postFaqStrip.index(),route+' post-FAQ strip follows FAQ');

   const schemas = $('script[type="application/ld+json"]').toArray().flatMap(el=>{const parsed=JSON.parse($(el).text());return parsed['@graph'] || [parsed];});
   const service = schemas.find(x=>x['@type']==='Service'&&x['@id']?.endsWith(route+'#service'));
   assert.equal(service?.hasOfferCatalog?.itemListElement?.length,6,route+' six aligned supplemental offers');
   const batteryOffer = service?.hasOfferCatalog?.itemListElement?.find(offer=>route.startsWith('/ar/') ? /بطارية/.test(offer.name) : /battery/i.test(offer.name));
   assert.equal(batteryOffer?.priceSpecification?.minPrice,15,route+' battery offer starts at 15 KWD with installation included');
   assert.equal(batteryOffer?.priceSpecification?.maxPrice,undefined,route+' battery offer does not publish a false upper price cap');
   const visible = main.find('[data-kcroc-faq-item="true"]').toArray().map(el=>$(el).find('summary').text().trim()).filter(Boolean);
   const faq = schemas.filter(x=>x['@type']==='FAQPage'&&x['@id']?.endsWith(route+'#faq'));
   assert.equal(faq.length,1,route+' single FAQ schema');
   assert.equal(visible.length,route.startsWith('/ar/')?12:13,route+' original plus additive nonduplicate FAQs');
   assert.deepEqual(faq[0].mainEntity.map(q=>q.name).sort(),visible.sort(),route+' exact FAQ questions');
 }
 console.log('Laptop bilingual CRO/editorial upgrade: consolidated pricing, two conversion strips, six supplemental rows and FAQ schema parity passed.');

// Keep the VALORANT decision tables and visible answers aligned across locales.
for (const prefix of ['', '/ar']) {
  const target = prefix + '/valorant-tpm-secure-boot-fix-kuwait';
  const $ = read(target);
  const guide = '/guides' + prefix + '/valorant-van-9001-9003';
  assert.equal($('main a[href="' + guide + '"]').length, 1, target + ' localized self-check');
  assert.equal($('main .val-checks table').first().find('tbody tr').length, 7);
  assert.equal($('main .kcroc-repair-steps li').length, 5);
  const questions = $('main .kcroc-repair-faq-question');
  assert.equal(questions.length, 8);
  const nodes = $('script[type="application/ld+json"]').toArray().flatMap(el => JSON.parse($(el).text())['@graph'] ?? []);
  const faq = nodes.find(node => node['@type'] === 'FAQPage');
  assert.equal(faq?.mainEntity?.length, questions.length);
  faq.mainEntity.forEach((entry, i) => {
    assert.equal(entry.name, questions.eq(i).text());
    assert.equal(entry.acceptedAnswer.text, $('main .kcroc-repair-faq-answer').eq(i).text());
  });
  for (const route of ['gaming-pc-repair-kuwait','gaming-laptop-repair-kuwait','bios-repair-kuwait','windows-installation-kuwait']) {
    assert.equal(read(prefix + '/' + route)('main a[href="' + target + '"]').length, 1, route + ' link to ' + target);
  }
}

for (const prefix of ['', '/ar']) {
  const route = prefix + '/macbook-motherboard-repair-kuwait';
  const $ = read(route);
  const main = $('main');
  assert.equal($('link[rel="canonical"]').attr('href'), 'https://www.computerrepairkuwait.com' + route);
  assert.equal(main.find('#service-quote table').length, 2, route + ' price and replacement tables');
  for (const term of ['45–100+', '35–90+', 'PPBUS_AON', 'CD3217', 'A2337', 'A2992']) {
    assert.ok(main.find('table, dl').text().includes(term), route + ' visible ' + term);
  }
  const visible = main.find('details[data-kcroc-faq-item]').toArray().map(el => [
    $(el).find('.kcroc-repair-faq-question').text().trim(),
    $(el).find('.kcroc-repair-faq-answer').text().trim()
  ]);
  assert.equal(visible.length, 9);
  const nodes = $('script[type="application/ld+json"]').toArray().flatMap(el => {
    const node = JSON.parse($(el).text());
    return node['@graph'] ?? [node];
  });
  const faq = nodes.filter(node => node['@type'] === 'FAQPage');
  assert.equal(faq.length, 1);
  assert.deepEqual(faq[0].mainEntity.map(q => [q.name, q.acceptedAnswer.text]), visible);
  const spec = nodes.find(node => node['@type'] === 'Service')?.offers?.priceSpecification;
  assert.equal(spec?.priceCurrency, 'KWD');
  assert.equal(spec.minPrice, 45);
  assert.equal(spec.maxPrice, undefined);
}

// The gaming upgrade price guide and compatibility checks must be available without hydration.
for (const prefix of ['', '/ar']) {
  const route = prefix + '/gaming-pc-upgrade-kuwait';
  const $ = read(route);
  const main = $('main');
  const price = main.find('#service-quote table');
  assert.equal(price.find('tbody tr').length, 6);
  for (const range of ['5–10', '20–30', '20–40', '10–15']) {
    assert.ok(price.text().includes(range) && read(prefix + '/pricing')('main').text().includes(range), route + ' prices ' + range);
  }
  const matrix = main.find('.upgrade-guide table');
  assert.equal(matrix.find('tbody tr').length, 5);
  for (const term of ['AM5', 'LGA1851', 'DDR5', 'EXPO', 'Gen5', 'ATX 3.0']) assert.ok(matrix.text().includes(term), route + ' ' + term);
  assert.equal(main.find('img[src="/images/gaming-pc-deepcool-aio-liquid-cooler-installation.webp"]').length, 1);
  assert.equal(main.find('.kcroc-quote-option').length, 4);
  const visible = main.find('details[data-kcroc-faq-item]').toArray().map(el => [
    $(el).find('.kcroc-repair-faq-question').text().trim(), $(el).find('.kcroc-repair-faq-answer').text().trim()
  ]);
  assert.equal(visible.length, 9);
  const nodes = $('script[type="application/ld+json"]').toArray().flatMap(el => {
    const node = JSON.parse($(el).text());
    return node['@graph'] ?? [node];
  });
  assert.deepEqual(nodes.find(n => n['@type'] === 'FAQPage').mainEntity.map(q => [q.name, q.acceptedAnswer.text]), visible);
  const offers = nodes.find(n => n['@type'] === 'Service').offers;
  assert.equal(offers[0].price, 0);
  assert.deepEqual(offers.slice(1).map(o => [o.priceSpecification.minPrice, o.priceSpecification.maxPrice]), [[5,10],[20,30],[20,40],[10,15]]);
  for (const source of ['/services','/gaming-pc-repair-kuwait','/ssd-ram-upgrade-kuwait','/pc-power-supply-replacement-kuwait','/location/hawalli']) {
    const path = prefix ? mappings.get(source) : source;
    assert.ok(read(path)('main a[href="' + route + '"]').length, path + ' links to ' + route);
  }
}

for (const prefix of ['', '/ar']) {
  const route = prefix + '/laptop-touchpad-replacement-kuwait';
  const battery = prefix ? '/ar/laptop-battery-replacement-kuwait' : '/battery-replacement-kuwait';
  const hawalli = prefix ? '/ar/computer-repair-hawalli' : '/location/hawalli';
  const $ = read(route);
  const main = $('main');
  assert.deepEqual(main.find('.upgrade-scroll').toArray().map(el=>$(el).find('tbody tr').length),[7,6,6]);
  assert.equal(main.find('.touchpad-warning a').attr('href'),battery);
  for (const photo of ['hp-stream-blue-laptop-keyboard-touchpad-closeup','dell-vostro-palmrest-touchpad-synaptics-underside']) {
    assert.equal(main.find('img[src="/images/gallery/'+photo+'.webp"]').length,1,route+' '+photo);
  }
  const visible = main.find('details[data-kcroc-faq-item]').toArray().map(el => [
    $(el).find('.kcroc-repair-faq-question').text().trim(), $(el).find('.kcroc-repair-faq-answer').text().trim()
  ]);
  assert.equal(visible.length,9);
  const nodes = $('script[type="application/ld+json"]').toArray().flatMap(el => {
    const node = JSON.parse($(el).text());
    return node['@graph'] ?? [node];
  });
  assert.deepEqual(nodes.find(n=>n['@type']==='FAQPage').mainEntity.map(q=>[q.name,q.acceptedAnswer.text]),visible);
  const offers = nodes.find(n=>n['@type']==='Service').offers;
  assert.deepEqual(offers.map(o=>o.price ?? o.priceSpecification.minPrice),[0,15,25,15,25,35]);
  for (const ref of [battery,hawalli,prefix+'/laptop-keyboard-replacement-kuwait',prefix+'/windows-installation-kuwait',prefix+'/spilled-water-on-laptop',prefix+'/services']) {
    assert.ok(read(ref)('main a[href="'+route+'"]').length,ref+' links to '+route);
  }
}
