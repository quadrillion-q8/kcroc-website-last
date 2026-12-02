import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { load } from 'cheerio';
const read = (paths) => {
  const file = paths.map(p => path.join(process.cwd(), 'dist', p)).find(p => fs.existsSync(p));
  assert.ok(file, 'Missing prerendered homepage: ' + paths.join(', '));
  return load(fs.readFileSync(file, 'utf8'));
};
const en = read(['index.html']), ar = read(['ar.html','ar/index.html']);
const enHome = en('[data-home-locale="en"]'), arHome = ar('[data-home-locale="ar"]');
assert.equal(enHome.length,1); assert.equal(arHome.length,1);
assert.equal(arHome.attr('lang'),'ar-KW'); assert.equal(arHome.attr('dir'),'rtl');
assert.equal(enHome.find('h1').length,1); assert.equal(arHome.find('h1').length,1);
assert.equal(arHome.find('section').length,enHome.find('section').length);
assert.equal(arHome.find('img').length,enHome.find('img').length);
assert.ok(arHome.find('img[fetchpriority="high"]').length === 1);
assert.ok(arHome.find('a[href="/ar/book"]').length >= 3);
assert.equal(arHome.find('a[href="/book"]').length,0);
for (const [home, bookingPath, bookingLabel, whatsappLabel] of [
  [enHome, '/book', 'Book Free Pickup', 'Chat on WhatsApp'],
  [arHome, '/ar/book', 'احجز استلام مجاني', 'راسلنا على واتساب'],
]) {
  const hero = home.find('section[aria-labelledby="home-hero-heading"]');
  const heroImage = hero.find('img');
  assert.equal(heroImage.length, 1);
  assert.equal(heroImage.attr('src'), '/images/kcroc-pc-doctor-windows-repair-services.w768.webp');
  assert.equal(heroImage.attr('srcset'), '/images/kcroc-pc-doctor-windows-repair-services.w768.webp 768w, /images/kcroc-pc-doctor-windows-repair-services.webp 1000w');
  assert.equal(heroImage.attr('width'), '1000');
  assert.equal(heroImage.attr('height'), '1000');
  assert.equal(hero.find(`a[href="${bookingPath}"]`).text().trim(), bookingLabel);
  assert.equal(hero.find('a[href^="https://wa.me/96555301913?text="]').text().trim(), whatsappLabel);
}
assert.equal(arHome.find('#homepage-services-grid a').length,6);
assert.equal(arHome.find('article').length,enHome.find('article').length);
for (const dest of ['/ar/laptop-battery-replacement-kuwait','/ar/computer-repair-mangaf','/ar/computer-repair-ahmadi']) assert.ok(arHome.find('a[href="'+dest+'"]').length > 0,dest);
assert.equal(arHome.find('[id^="homepage-faq-question-"]').length,7);
assert.equal(arHome.find('[id^="homepage-faq-answer-faq-ar-home-"]').length,7);
for (const phrase of ['تصليح وصيانة الكمبيوتر واللابتوب','أسعار التصليح بكل وضوح','قول لنا شنو المشكلة بجهازك','شوف تقييمات عملائنا على Google']) assert.ok(arHome.text().includes(phrase),phrase);
const arWorkshop = arHome.find('section[aria-labelledby="behind-bench-title"]');
assert.equal(arWorkshop.length, 1, 'Arabic homepage must include its workshop repair section');
assert.ok(arWorkshop.text().includes('نصلح المكوّن المتضرر متى ما كان إصلاح اللوحة ممكنًا فنيًا.'), 'Arabic homepage must retain qualified component-level board repair');
assert.equal(ar('link[rel="canonical"]').attr('href'),'https://www.computerrepairkuwait.com/ar');
assert.equal(en('link[rel="canonical"]').attr('href'),'https://www.computerrepairkuwait.com/');
assert.ok(ar('link[hreflang="en-KW"]').length); assert.ok(en('link[hreflang="ar-KW"]').length);
// A page with zero duplicate photos can still have missing card photos.
for (const [locale, $] of [['en',en],['ar',ar]]) {
  const home = $('[data-home-locale="'+locale+'"]');
  const pricingCards=home.find('[data-home-pricing-grid] article');
  const serviceCards=home.find('#homepage-services-grid a');
  assert.ok(pricingCards.length >= 15, locale+' missing pricing cards');
  for (const card of [...pricingCards.toArray(), ...serviceCards.toArray()]) {
    const img=$(card).find('img');
    const label=$(card).attr('data-home-pricing-service') || $(card).attr('href');
    assert.equal(img.length,1,locale+' missing card photograph: '+label);
    const src=img.attr('src');
    assert.ok(src && src.startsWith('/images/'),locale+' invalid card asset: '+label);
    assert.ok(fs.existsSync(path.join(process.cwd(),'dist',src.slice(1))),locale+' missing image file: '+src);
    assert.ok(img.attr('alt')?.trim(),locale+' missing image alt: '+label);
  }
}
console.log('Homepage pricing and visible service cards have complete photo coverage in both languages.');
console.log('Bilingual homepage SSG parity passed: shared layout, photography, booking, services, FAQs and canonical/hreflang.');
