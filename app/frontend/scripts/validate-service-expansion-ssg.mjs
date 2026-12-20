import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { load } from 'cheerio';
const specs = [{"slug":"laptop-charger-replacement-kuwait","id":"srv-laptop-charger","photo":"/images/gallery/macbook-box-magsafe-charger-uk-plug-accessories-kuwait.webp"},{"slug":"laptop-cleaning-thermal-paste-kuwait","id":"srv-laptop-thermal-service","photo":"/images/gallery/laptop-fan-and-heatsink-deep-cleaning-kuwait.webp"},{"slug":"laptop-fan-replacement-kuwait","id":"srv-laptop-fan","photo":"/images/gallery/lenovo-laptop-replacement-cooling-fan-part-number-label-kuwait.webp"},{"slug":"macbook-charging-port-repair-kuwait","id":"srv-macbook-charging-port","photo":"/images/gallery/macbook-pro-thunderbolt-usb-c-port-replacement-board-repair.webp"},{"slug":"bios-repair-kuwait","id":"srv-bios-repair","photo":"/images/gallery/asus-prime-z590-p-bios-ez-mode-core-i7-10700k.webp"},{"slug":"pc-power-supply-replacement-kuwait","id":"srv-desktop-psu","photo":"/images/gallery/hp-desktop-pc-opened-motherboard-psu-ssd-and-hard-drive-kuwait.webp"},{"slug":"macbook-liquid-damage-repair-kuwait","id":"srv-macbook-liquid","photo":"/images/gallery/macbook-pro-16-m1-logic-board-motherboard-repair.webp"},{"slug":"windows-installation-kuwait","id":"srv-windows-installation","photo":"/images/gallery/hp-laptop-windows-installation-getting-ready-screen-kuwait.webp"},{"slug":"macbook-keyboard-trackpad-replacement-kuwait","id":"srv-macbook-keyboard-trackpad","photo":"/images/gallery/macbook-air-arabic-keyboard-display-test-kuwait.webp"},{"slug":"gaming-pc-cleaning-kuwait","id":"srv-gaming-pc-cleaning","photo":"/images/gallery/acer-predator-gaming-pc-cooler-master-liquid-cooler-and-z37h4-aa-motherboard-kuwait.webp"}];
const root = process.cwd();
 // The locale map owns canonical routes; Arabic URLs are not always /ar + English slug.
const localeSource = readFileSync(path.join(root, 'src/utils/locale.ts'), 'utf8');
const enMapSource = localeSource.slice(localeSource.indexOf('export const ENGLISH_TO_ARABIC:'), localeSource.indexOf('export const ARABIC_TO_ENGLISH:'));
const localeMap = new Map([...enMapSource.matchAll(/'([^']+)':\s*'([^']+)'/g)].map(m => [m[1],m[2]]));
const localized = (route, prefix) => {
  if (!prefix) return route;
  const target = localeMap.get(route);
  assert.ok(target, 'Missing Arabic counterpart for ' + route);
  return target;
};
assert.equal(localized('/battery-replacement-kuwait','/ar'),'/ar/laptop-battery-replacement-kuwait');

const read = (url) => {
  const rel = url.slice(1);
  const options = [path.join(root, 'dist', rel + '.html'),path.join(root, 'dist', rel, 'index.html')];
  const filename = options.find(existsSync);
  assert.ok(filename, 'Missing SSG HTML for ' + url);
  return load(readFileSync(filename, 'utf8'));
};
for (const spec of specs) {
  const en = '/' + spec.slug, ar = '/ar/' + spec.slug;
  for (const [url, lang] of [[en,'en'],[ar,'ar']]) {
    const $ = read(url);
    const main = $('main [data-repair-expansion="' + spec.slug + '"]');
    assert.equal(main.length,1,url + ' main template');
    assert.equal(main.find('h1').length,1,url + ' single H1');
    if(spec.slug==='windows-installation-kuwait'){
      assert.equal(main.find('[data-windows-commercial-facts] > div').length,4,url+' four hero decision facts');
      assert.ok(main.find('[data-windows-commercial-facts]').text().includes('10–15'),url+' standard labour range');
      assert.ok(main.find('[data-windows-commercial-facts]').text().includes('24'),url+' qualified turnaround');
      assert.equal(main.find('[data-windows-google-profile]').attr('href'),'https://www.google.com/maps/place/?q=place_id:ChIJzapykEqbzz8RZsrwoaORhjY',url+' canonical GBP review destination');
      assert.equal(main.find('[data-windows-review-source]').next('.kcroc-repair-faq').length,1,url+' reviews before FAQ');
    }

    assert.equal(main.attr('dir'),lang === 'ar'?'rtl':'ltr');
    assert.equal(main.find('[data-service-conversion="' + lang + '"]').length,1,url + ' conversion');
    assert.equal(main.find('[data-service-action="booking"]').attr('href'),lang==='ar'?'/ar/book':'/book');
    assert.equal(main.find('[data-service-action="pricing"]').attr('href'),spec.id==='srv-macbook-liquid'?'#mac-spill-pricing':lang==='ar'?'/ar/pricing':'/pricing');
    assert.equal(main.find('img[src="' + spec.photo + '"]').length,1,url + ' unique relevant image');
    assert.equal(main.find('[data-kcroc-service-photo="hero"]').length,1,url + ' contextual hero photo');
    assert.equal(main.find('[data-kcroc-service-photo="detail"]').length,1,url + ' diagnostic detail photo');
    assert.notEqual(main.find('[data-kcroc-service-photo="hero"]').attr('src'), main.find('[data-kcroc-service-photo="detail"]').attr('src'),url + ' no repeated photograph');
    assert.ok(main.find('.kcroc-repair-hero-figure figcaption').text().trim().length>15,url + ' meaningful hero photo caption');
    assert.ok(main.find('.kcroc-repair-detail-figure figcaption').text().trim().length>15,url + ' meaningful diagnostic photo caption');
    assert.equal(main.find('.kcroc-repair-confidence > .kcroc-repair-confidence-inner > div').length,['macbook-liquid-damage-repair-kuwait','windows-installation-kuwait','macbook-keyboard-trackpad-replacement-kuwait','gaming-pc-cleaning-kuwait','laptop-charger-replacement-kuwait','pc-power-supply-replacement-kuwait'].includes(spec.slug)?4:3,url + ' readable trust panel');
    assert.equal(main.find('.kcroc-repair-next-actions a').length,['windows-installation-kuwait','macbook-keyboard-trackpad-replacement-kuwait','gaming-pc-cleaning-kuwait','laptop-charger-replacement-kuwait','pc-power-supply-replacement-kuwait'].includes(spec.slug)?3:2,url + ' final bilingual conversion actions');
    assert.ok(main.find('.kcroc-repair-related-links a').length>=1,url + ' related services are available');
    if(lang==='ar') {
      const relatedLabels=main.find('.kcroc-repair-related-links a').toArray().map(el=>$(el).text().trim());
      assert.ok(relatedLabels.every(label=>/[\u0600-\u06ff]/.test(label)),url + ' all related service names must be localised, not raw English slugs');
      assert.ok(!relatedLabels.some(label=>label.includes('شوف الخدمة المرتبطة: ')),url + ' remove generic slug headings');
    }
    assert.equal($('link[rel="canonical"]').attr('href'),'https://www.computerrepairkuwait.com'+url,url+' canonical');
    const alts=$('link[rel="alternate"][hreflang]');
    assert.ok(alts.toArray().some(e=>$(e).attr('hreflang')==='ar-KW'&&$(e).attr('href')==='https://www.computerrepairkuwait.com'+ar),url+' Arabic hreflang');
    assert.ok(alts.toArray().some(e=>$(e).attr('hreflang')==='en-KW'&&$(e).attr('href')==='https://www.computerrepairkuwait.com'+en),url+' English hreflang');
    assert.ok(main.find('details[data-kcroc-faq-item]').length >= 3,url+' questions');
    if (spec.slug === 'macbook-liquid-damage-repair-kuwait') {
      assert.equal(main.find('.kcroc-repair-hero #mac-spill-first').length, 1, url + ' safety advice in the hero');
      const actions = main.find('.kcroc-repair-hero [data-service-action]');
      assert.equal(actions.filter('[data-service-action="call"]').attr('href'), 'tel:+96555301913', url + ' direct call');
      const spillLink = new URL(actions.filter('[data-service-action="whatsapp"]').attr('href'));
      assert.equal(spillLink.origin + spillLink.pathname, 'https://wa.me/96555301913', url + ' spill WhatsApp');
      const message = spillLink.searchParams.get('text') ?? '';
      assert.ok(message.includes(lang === 'ar' ? 'الماك بوك' : 'MacBook') && !message.includes('____'), url + ' ready to send');
      const prices = main.find('#mac-spill-pricing').parent().text();
      assert.ok(prices.includes('35–90+') && prices.includes('45–100+'), url + ' separate guide ranges');
      const visible = main.find('details[data-kcroc-faq-item]').toArray().map(el => [
        $(el).find('.kcroc-repair-faq-question').text().trim(),
        $(el).find('.kcroc-repair-faq-answer').text().trim()
      ]);
      assert.equal(visible.length, 11, url + ' spill FAQs');
      assert.equal(main.find('.spill-guide table').length, 2, url + ' scope and models');
      assert.equal(main.find('.spill-guide table').first().find('tbody tr').length, 4, url + ' inspection and three tiers');
      for (const term of ['45–65', 'A2681', 'A2442', 'M5']) assert.ok(main.find('.spill-guide').text().includes(term), url + ' ' + term);
      const faq = $('script[type="application/ld+json"]').toArray().flatMap(el => {
        const node = JSON.parse($(el).text());
        return node['@graph'] ?? [node];
      }).filter(node => node['@type'] === 'FAQPage');
      assert.equal(faq.length, 1, url + ' one localized FAQ graph');
      assert.deepEqual(faq[0].mainEntity.map(q => [q.name, q.acceptedAnswer.text]), visible, url + ' exact FAQ parity');
      assert.equal(main.find('.kcroc-repair-related-links a').length, 4, url + ' four contextual links');
    }
    if (['windows-installation-kuwait','macbook-keyboard-trackpad-replacement-kuwait','gaming-pc-cleaning-kuwait','laptop-charger-replacement-kuwait','pc-power-supply-replacement-kuwait'].includes(spec.slug)) {
      const photos=main.find('[data-kcroc-service-photo]').toArray().map(el=>$(el).attr('src'));
      assert.equal(photos.length,3,url+' three contextual photos');
      assert.equal(new Set(photos).size,3,url+' unique photos');
      for(const src of photos) assert.ok(existsSync(path.join(root,'dist',src.slice(1))),url+' image exists '+src);
      assert.equal(main.find('[data-expansion-premium="decision"] article').length,3,url+' three diagnostic scenarios');
      assert.equal(main.find('[data-expansion-premium="handover"] article').length,4,url+' four commercial scope and handover modules');
      assert.equal(main.find('[data-expansion-premium="handover"] nav a').length,['windows-installation-kuwait','laptop-charger-replacement-kuwait'].includes(spec.slug)?5:['macbook-keyboard-trackpad-replacement-kuwait','gaming-pc-cleaning-kuwait'].includes(spec.slug)?6:3,url+' contextual links');
      assert.equal(main.find('details[data-kcroc-faq-item]').length,8,url+' eight FAQs');
      const schema=$('script[type="application/ld+json"]').toArray().flatMap(node=>{try{return JSON.parse($(node).html()||'{}')['@graph']||[]}catch{return []}});
      const services=schema.filter(node=>node['@type']==='Service');
      assert.equal(services.length,1,url+' one localized Service');
      assert.equal(services[0].name,main.find('h1').text().trim(),url+' Service name');
      assert.equal(services[0].inLanguage,lang==='ar'?'ar-KW':'en-KW',url+' Service language');
      if(spec.slug==='windows-installation-kuwait') {
        const offer=services[0].offers;
        assert.equal(offer?.priceSpecification?.minPrice,10,url+' OS price minimum');
        assert.equal(offer?.priceSpecification?.maxPrice,15,url+' OS price maximum');
        assert.equal(offer?.priceSpecification?.priceCurrency,'KWD',url+' OS currency');
        assert.equal(offer?.availability,undefined,url+' no inventory claim');
        assert.equal(main.find('a[href="tel:+96555301913"]').length,2,url+' direct call in hero and final CTA');
        assert.equal(main.find('#windows-lab-standard').length,1,url+' lab differentiation');
        assert.equal(main.find('#windows-lab-coverage').length,1,url+' pickup coverage');
        assert.ok(!/malware|virus|فيروس/i.test(main.find('details[data-kcroc-faq-item]').text()),url+' excluded FAQ targeting');
      }
      if(spec.slug==='macbook-keyboard-trackpad-replacement-kuwait') {
        const offer=services[0].offers;
        assert.equal(offer?.priceSpecification?.minPrice,10,url+' keyboard labour minimum');
        assert.equal(offer?.priceSpecification?.maxPrice,20,url+' keyboard labour maximum');
        assert.equal(offer?.priceSpecification?.priceCurrency,'KWD',url+' keyboard labour currency');
        assert.equal(offer?.availability,undefined,url+' no stock claim');
        assert.equal(main.find('a[href="tel:+96555301913"]').length,2,url+' direct call CTAs');
        assert.equal(main.find('#mac-input-safety').length,1,url+' battery safety');
        assert.equal(main.find('[data-mac-input-models] article').length,4,url+' four model families');
        assert.ok(main.find('[data-mac-input-models]').text().includes('A2337'),url+' model lookup examples');
        assert.equal(main.find('#mac-input-lab').length,1,url+' lab differentiation');
        assert.ok(!/logic[- ]board|اللوجك بورد/i.test(main.text()),url+' motherboard terminology');
      }
      if(spec.slug==='gaming-pc-cleaning-kuwait') {
        const offer=services[0].offers;
        assert.equal(offer?.priceSpecification?.minPrice,20,url+' thermal service minimum');
        assert.equal(offer?.priceSpecification?.maxPrice,30,url+' thermal service maximum');
        assert.equal(offer?.priceSpecification?.priceCurrency,'KWD',url+' thermal service currency');
        assert.equal(offer?.availability,undefined,url+' no stock claim');
        assert.equal(main.find('a[href="tel:+96555301913"]').length,2,url+' direct call CTAs');
        assert.equal(main.find('#gaming-thermal-safety').length,1,url+' cooling safety warning');
        assert.equal(main.find('[data-gaming-thermal-comparison] article').length,4,url+' measured lab standards');
        assert.equal(main.find('[data-gaming-tower-pickup] article').length,2,url+' tower pickup preparation');
        assert.ok(!/standalone GPUs|build custom PCs|كروت الشاشة بروحها|تجمعون بي سي/i.test(main.find('.kcroc-repair-faq-question').text()),url+' excluded service FAQ titles');
      }
      if(spec.slug==='laptop-charger-replacement-kuwait') {
        const offer=services[0].offers;
        assert.equal(offer?.price,0,url+' free initial assessment only');
        assert.equal(offer?.priceCurrency,'KWD',url+' assessment currency');
        assert.equal(offer?.availability,undefined,url+' no stock claim');
        assert.ok(!schema.some(node=>node['@type']==='Product'||node['@type']?.includes('Product')),url+' no retail product schema');
        assert.equal(main.find('[data-charger-free-check]').length,1,url+' free assessment in hero');
        assert.equal(main.find('a[href="tel:+96555301913"]').length,2,url+' direct call CTAs');
        assert.equal(main.find('#charger-safety').length,1,url+' electrical safety warning');
        assert.equal(main.find('[data-charger-pathways] article').length,4,url+' four fault pathways');
        assert.equal(main.find('[data-charger-lab] article').length,4,url+' lab matching standards');
        assert.equal(main.find('[data-charger-quote-checklist] li').length,3,url+' label-photo quote checklist');
      }
      if(spec.slug==='pc-power-supply-replacement-kuwait') { assert.equal(main.find('[data-psu-fault-matrix] article').length,4,url+' four diagnostic paths'); assert.equal(services[0].offers?.availability,undefined,url+' no stock promise'); }
      const faqs=schema.find(node=>node['@type']==='FAQPage')?.mainEntity;
      assert.equal(faqs?.length,8,url+' eight schema questions');
      main.find('details[data-kcroc-faq-item]').each((i,el)=>{
        assert.equal(faqs[i].name,$(el).find('.kcroc-repair-faq-question').text().trim(),url+' question parity');
        assert.equal(faqs[i].acceptedAnswer.text,$(el).find('.kcroc-repair-faq-answer p').text().trim(),url+' answer parity');
      });
    }
    if(spec.slug==='laptop-cleaning-thermal-paste-kuwait') {
      assert.equal(main.find('[data-thermal-guide-price="true"]').length,1,url+' price fact');
      assert.equal(main.find('a[data-thermal-book-cta="true"]').attr('href'),lang==='ar'?'/ar/book':'/book',url+' booking CTA destination');
      assert.equal(main.find('[data-thermal-section="environment"]').length,1,url+' climate context');
      assert.equal(main.find('[data-thermal-section="comparison"] table tbody tr').length,4,url+' comparison rows');
      assert.equal(main.find('[data-thermal-section="practical"]').length,1,url+' models, pricing and pickup');
      assert.equal(main.find('details[data-kcroc-faq-item]').length,12,url+' twelve FAQs');
       for(const module of ['precision','handover','scope','preparation','whatsapp-helper']){
         assert.equal(main.find('[data-thermal-module="'+module+'"]').length,1,url+' additive module '+module);
       }
       assert.equal(main.find('[data-thermal-module="precision"] table tbody tr').length,3,url+' thin-laptop engineering comparison');
       assert.equal(main.find('[data-thermal-module="handover"] article').length,3,url+' handover checks');
       assert.equal(main.find('[data-thermal-module="scope"] article').length,2,url+' included vs separately quoted scope');
       assert.equal(main.find('[data-thermal-module="preparation"] ol li').length,3,url+' pickup prep');
       const safetyLinks=main.find('[data-thermal-module="preparation"] a').toArray().map(e=>$(e).attr('href'));
       assert.ok(safetyLinks.includes(lang==='ar'?'/ar/laptop-overheating-kuwait':'/laptop-overheating-kuwait'),url+' localized overheating diagnosis link');
       assert.ok(safetyLinks.includes('/guides/why-is-my-laptop-so-hot'),url+' general overheating guide');
       assert.equal(main.find('[data-thermal-module="whatsapp-helper"] .kcroc-thermal-fast-example').length,1,url+' model/symptom/pickup brief');
       assert.equal(main.find('.kcroc-thermal-faq-bridge a').attr('href'),lang==='ar'?'/ar/laptop-repair-kuwait':'/laptop-repair-kuwait',url+' link to broader laptop repair');
      const schema=$('script[type="application/ld+json"]').toArray().flatMap(node=>{
        try {return JSON.parse($(node).html()||'{}')['@graph']||[];} catch {return [];}
      });
      const faqPage=schema.find(node=>node['@type']==='FAQPage');
      assert.ok(faqPage,url+' FAQPage JSON-LD');
      assert.equal(faqPage.mainEntity.length,12,url+' twelve schema QAs');
      const visible=main.find('details[data-kcroc-faq-item]').toArray().map(el=>[$(el).find('summary .kcroc-repair-faq-question').text().trim(),$(el).find('.kcroc-repair-faq-answer p').text().trim()]);
      for(let i=0;i<12;i++){
        assert.equal(faqPage.mainEntity[i].name,visible[i][0],url+' visible question matches schema');
        assert.equal(faqPage.mainEntity[i].acceptedAnswer.text,visible[i][1],url+' visible answer matches schema');
      }
      const services=schema.filter(node=>node['@type']==='Service');
      assert.equal(services.length,1,url+' exactly one localized Service JSON-LD node');
      const service=services[0];
      assert.equal(service['@id'],'https://www.computerrepairkuwait.com'+url+'#service',url+' localized service identity');
      assert.equal(service.name,main.find('h1').text().trim(),url+' service name matches visible H1');
      assert.equal(service.inLanguage,lang==='ar'?'ar-KW':'en-KW',url+' service language');
      assert.equal(service.offers?.priceSpecification?.minPrice,15,url+' published price min');
      assert.equal(service.offers?.priceSpecification?.maxPrice,20,url+' published price max');
      assert.equal(service.offers?.priceSpecification?.priceCurrency,'KWD',url+' published currency');
      assert.equal(service.offers?.availability,undefined,url+' no unverifiable InStock claim');
      assert.equal(service.provider?.['@id'],'https://www.computerrepairkuwait.com/#business',url+' existing single Hawalli business entity');
      assert.equal(service.availableChannel?.serviceLocation?.address?.addressCountry,'KW',url+' Kuwait lab');
      assert.ok(service.areaServed?.some(area=>area['@type']==='Country'&&area.name===(lang==='ar'?'الكويت':'Kuwait')),url+' country-wide service');
      if(lang==='ar') {
        assert.ok(/[\u0600-\u06ff]/.test(service.description)&&/[\u0600-\u06ff]/.test(service.serviceType)&&/[\u0600-\u06ff]/.test(service.offers.description),url+' localized service and offer text');
        assert.equal(service.availableChannel?.serviceUrl,'https://www.computerrepairkuwait.com/ar/book',url+' localized service booking channel');
        assert.equal(service.availableChannel?.servicePhone?.telephone,'+96555301913',url+' shared service phone');
      }
    }
    if(lang==='ar') assert.ok(/[\u0600-\u06ff]/.test(main.find('img').attr('alt')||''),url+' Arabic alt');
  }
}
const enDirectory=read('/services'), arDirectory=read('/ar/services');
for(const spec of specs){
  assert.equal(enDirectory('[data-service-id="'+spec.id+'"] a').length,0,'Card is itself a link');
  assert.equal(enDirectory('[data-service-id="'+spec.id+'"]').attr('href'),'/'+spec.slug);
  assert.equal(arDirectory('[data-service-id="'+spec.id+'"]').attr('href'),'/ar/'+spec.slug);
}
// Inbound discovery: new thermal service must be linked by graph-derived navigation
// and from genuinely relevant diagnostic and commercial routes.
const expectedInbound=[
  ['/', '[data-thermal-inbound="homepage"] a','/laptop-cleaning-thermal-paste-kuwait'],
  ['/ar', '[data-thermal-inbound="homepage"] a','/ar/laptop-cleaning-thermal-paste-kuwait'],
  ['/services','[data-thermal-inbound="services-directory"] a','/laptop-cleaning-thermal-paste-kuwait'],
  ['/ar/services','[data-thermal-inbound="services-directory"] a','/ar/laptop-cleaning-thermal-paste-kuwait'],
  ['/laptop-overheating-kuwait','[data-thermal-inbound="overheating"] a','/laptop-cleaning-thermal-paste-kuwait'],
  ['/ar/laptop-overheating-kuwait','[data-thermal-inbound="arabic-overheating"] a','/ar/laptop-cleaning-thermal-paste-kuwait'],
  ['/laptop-repair-kuwait','a[data-thermal-inbound="laptop-pricing"]','/laptop-cleaning-thermal-paste-kuwait'],
  ['/gaming-laptop-cleaning-kuwait','[data-thermal-inbound="gaming-routing"] a','/laptop-cleaning-thermal-paste-kuwait']
];
for(const [route,selector,expected] of expectedInbound){
  const $=read(route);
  assert.equal($(selector).attr('href'),expected,route+' thermal route intent ownership');
}
for(const route of ['/','/ar']){
  const $=read(route);
  assert.equal($('footer a[href="'+(route==='/ar'?'/ar/laptop-cleaning-thermal-paste-kuwait':'/laptop-cleaning-thermal-paste-kuwait')+'"]').length,1,route+' discoverable footer link');
}

const thermal='/laptop-cleaning-thermal-paste-kuwait';
const contextualRoutes=[
  ['/guides/why-is-my-laptop-so-hot','guide',thermal],
  ...['dell','hp','lenovo','asus','acer'].flatMap(brand=>[
    ['/'+brand+'-laptop-repair-kuwait','brand',thermal],
    ['/ar/brands/'+brand+'-laptop-repair-kuwait','brand','/ar'+thermal]
  ]),
  ...['hawalli','salmiya','kuwait-city','farwaniya','jahra','ahmadi'].flatMap(area=>[
    ['/location/'+area,'location',thermal],
    ['/ar/computer-repair-'+area,'location','/ar'+thermal]
  ])
];
for(const [route,kind,target] of contextualRoutes){
  const $=read(route);
  const link=$('main [data-thermal-inbound="'+kind+'"] a[href="'+target+'"]');
  assert.equal(link.length,1,route+' localized contextual thermal route');
  assert.ok(link.text().trim().length>10,route+' descriptive thermal anchor');
}

console.log('Repair expansion: ten bilingual service pairs, twelve thermal FAQs/schema entries, six additive modules, SEO, photos and inbound navigation verified.');

for (const [slug, parents] of Object.entries({"laptop-charger-replacement-kuwait":["/laptop-repair-kuwait","/macbook-repair-kuwait","/laptop-charging-port-repair-kuwait","/macbook-charging-port-repair-kuwait","/battery-replacement-kuwait","/motherboard-repair-kuwait"],"windows-installation-kuwait":["/laptop-repair-kuwait","/desktop-pc-repair-kuwait","/windows-wont-boot-kuwait","/ssd-ram-upgrade-kuwait"],"macbook-keyboard-trackpad-replacement-kuwait":["/macbook-repair-kuwait","/macbook-battery-replacement-kuwait","/macbook-liquid-damage-repair-kuwait","/laptop-keyboard-replacement-kuwait"],"gaming-pc-cleaning-kuwait":["/gaming-pc-repair-kuwait","/desktop-pc-repair-kuwait","/pc-power-supply-replacement-kuwait","/gaming-laptop-cleaning-kuwait"]})) {
  for (const parent of parents) for (const prefix of ['', '/ar']) {
    const source=localized(parent,prefix);
    const destination=localized('/'+slug,prefix);
    const $=read(source);
    assert.equal($('main [data-expansion-inbound] a[href="'+destination+'"]').length,1,source+' contextual inbound '+destination);
  }
}
for (const [source, prefix] of [['/', ''], ['/ar', '/ar'], ['/location/hawalli', ''], ['/location/salmiya', ''], ['/ar/computer-repair-hawalli', '/ar'], ['/ar/computer-repair-salmiya', '/ar']]) {
  const destination = prefix + '/macbook-liquid-damage-repair-kuwait';
  assert.equal(read(source)('main [data-expansion-inbound] a[href="' + destination + '"]').length, 1, source + ' direct spill service link');
}
for (const parent of ['/macbook-repair-kuwait', '/laptop-liquid-damage-repair-kuwait', '/motherboard-repair-kuwait']) {
  for (const prefix of ['', '/ar']) {
    const source = localized(parent, prefix);
    const destination = localized('/macbook-liquid-damage-repair-kuwait', prefix);
    assert.equal(read(source)('main [data-expansion-inbound] a[href="' + destination + '"]').length, 1, source + ' localized MacBook spill link');
  }
}
for(const source of ['/desktop-pc-repair-kuwait','/gaming-pc-repair-kuwait','/location/hawalli']) for(const prefix of ['', '/ar']) { const route=localized(source,prefix); const $=read(route); assert.equal($('main [data-expansion-inbound] a[href="'+localized('/pc-power-supply-replacement-kuwait',prefix)+'"]').length,1,route+' PSU inbound'); }
const psuGuide=read('/guides/gaming-pc-not-turning-on-kuwait'); assert.equal(psuGuide('main [data-expansion-inbound] a[href="/pc-power-supply-replacement-kuwait"]').length,1,'PSU guide inbound');
console.log('Expansion 2.0 Phase 1B: ten premium pages, three unique photos per page, FAQ/Service parity and contextual inbound links.');

// Phase 1C: discovery links exist in static markup without expanding the homepage grid.
for (const [home,prefix] of [['/',''],['/ar','/ar']]) {
  const $=read(home);
  for(const slug of ["laptop-charger-replacement-kuwait","windows-installation-kuwait","macbook-keyboard-trackpad-replacement-kuwait","gaming-pc-cleaning-kuwait"]) {
    assert.equal($('main [data-expansion-home-discovery] a[href="'+prefix+'/'+slug+'"]').length,1,home+' direct discovery '+slug);
    const national=read(prefix+'/computer-repair-kuwait');
    assert.equal(national('main [data-expansion-inbound] a[href="'+prefix+'/'+slug+'"]').length,1,prefix+' national hub discovery '+slug);
    const page=read(prefix+'/'+slug);
    assert.equal(page('main [data-expansion-intent-boundary]').length,1,slug+' explicit intent boundary');
    const wa=page('main [data-service-action="whatsapp"]').attr('href');
    assert.ok(wa,slug+' quote link');
    const msg=new URL(wa).searchParams.get('text')||'';
    const prompts={"laptop-charger-replacement-kuwait":["Adapter label (voltage/wattage) and connector type: ____. Laptop charging symptoms: ____. Can you bring the existing adapter with the device? ____.","بيانات الشاحن (الفولت والواط) ونوع المدخل: ____. أعراض الشحن: ____. تقدر تجهز الشاحن الموجود مع الجهاز؟ ____."],"windows-installation-kuwait":["Windows version / startup error: ____. Backup status (do not send files or recovery keys): ____. Repair without formatting or clean installation requested: ____.","إصدار ويندوز / رسالة خطأ الإقلاع: ____. حالة النسخة الاحتياطية (لا ترسل ملفات أو مفاتيح استعادة): ____. تبي إصلاح بدون فورمات أو تثبيت نظيف: ____."],"macbook-keyboard-trackpad-replacement-kuwait":["MacBook A-number / year if known: ____. Keyboard layout (Arabic/English): ____. Affected keys or trackpad symptom: ____. Liquid exposure or lifted trackpad: ____.","رقم A / سنة الماك بوك إذا تعرفها: ____. لغة الكيبورد (عربي/إنجليزي): ____. الأزرار المتضررة أو عطل التراك باد: ____. انسكاب سائل أو ارتفاع التراك باد: ____."],"gaming-pc-cleaning-kuwait":["CPU model / cooler type (air or AIO): ____. Temperature or fan/pump symptoms: ____. Recent shutdowns, leaks or burning smell: ____.","نوع المعالج والمبرد (هوائي أو AIO): ____. أعراض الحرارة أو المراوح والمضخة: ____. انطفاء أو تسريب أو ريحة حرق: ____."]};
    assert.ok(msg.includes(prompts[slug][prefix?1:0]),slug+' service-specific intake');
  }
}
console.log('Expansion Phase 1C: static bilingual homepage and national hub discovery, service-intent boundaries and tailored WhatsApp intake verified.');
