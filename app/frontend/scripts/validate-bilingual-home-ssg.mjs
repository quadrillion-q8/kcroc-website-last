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
  const heroImage = hero.find('figure img');
  assert.equal(heroImage.length, 1);
  assert.equal(heroImage.attr('src'), '/images/laptop-motherboard-diagnostic-bench-repair.webp');
  assert.equal(heroImage.attr('srcset'), '/images/laptop-motherboard-diagnostic-bench-repair.w480.webp 480w, /images/laptop-motherboard-diagnostic-bench-repair.webp 1000w');
  assert.equal(heroImage.attr('width'), '1000');
  assert.equal(heroImage.attr('height'), '750');
  assert.equal(hero.find(`a[href="${bookingPath}"]`).text().trim(), bookingLabel);
  assert.equal(hero.find('a[href^="https://wa.me/96555301913?text="]').text().trim(), whatsappLabel);
  const reviewLink = hero.find('a[href="#google-reviews"]');
  assert.equal(reviewLink.length, 1);
  assert.equal(reviewLink.find('span[dir="ltr"] img[src="/images/google-g-full-color.webp"][alt=""]').length, 1);
  assert.match(reviewLink.find('bdi').first().text(), /^[1-5](?:\.\d)?$/);
  const reviewVolume = reviewLink.find('bdi').last().text();
  assert.match(reviewVolume, /^[1-9]\d*0\+$/);
  assert.ok(Number.parseInt(reviewVolume, 10) >= 170);
  assert.equal(reviewLink.find('time').length, 0);
  assert.equal(reviewLink.find('[aria-hidden="true"]').first().text(), '★');
  assert.equal(home.find('section#google-reviews[aria-labelledby="homepage-reviews-title"]').length, 1);
  assert.equal(hero.find('a[href="/ar"]').length, 0);
  assert.equal(hero.find('a[href="/ar/computer-repair-kuwait"]').length, bookingPath === '/ar/book' ? 1 : 0);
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
assert.equal(ar('link[hreflang="en-KW"]').attr('href'), 'https://www.computerrepairkuwait.com/');
assert.equal(en('link[hreflang="ar-KW"]').attr('href'), 'https://www.computerrepairkuwait.com/ar');
assert.equal(enHome.find('#ar-local-heading').length, 0);
assert.equal(arHome.find('#ar-local-heading').parent().find('a[href^="/ar/"]').length, 8);

for (const [locale, $, booking, pricing] of [
  ['en', en, '/book', '/pricing'],
  ['ar', ar, '/ar/book', '/ar/pricing'],
]) {
  const home = $('[data-home-locale="' + locale + '"]');
  const hero = home.find('section[aria-labelledby="home-hero-heading"] figure img');
  const preload = $('link[rel="preload"][as="image"]').filter((_, el) => $(el).attr('imagesrcset') === hero.attr('srcset'));
  assert.equal(preload.length, 1, locale + ' missing responsive hero preload');
  assert.equal(preload.attr('imagesizes'), hero.attr('sizes'));

  const pricingSection = home.find('section[aria-labelledby="homepage-pricing-title"]');
  assert.equal(pricingSection.find('tbody tr').length, 7, locale + ' featured repair price count');
  assert.equal(pricingSection.find('details').length, 0);
  assert.equal(pricingSection.find('a[href="' + pricing + '"]').length, 1);
  assert.equal(pricingSection.find('a[href^="https://wa.me/96555301913?text="]').length, 1);
  const batteryPrice = pricingSection.find('[data-home-pricing-service="srv-battery"] td').text().trim();
  const screenPrice = pricingSection.find('[data-home-pricing-service="srv-screen"] td').text().trim();
  assert.match(batteryPrice, locale === 'ar' ? /15.*25.*شامل التركيب/ : /15.*25.*installation included/);
  assert.match(screenPrice, locale === 'ar' ? /أجرة العمل.*30.*الشاشة/ : /Labour.*30.*panel/);
  if (locale === 'ar') {
    assert.equal(pricingSection.find('[data-home-pricing-service="srv-keyboard"] td bdi[dir="ltr"]').text(), '10–20');
  }

  const reviews = home.find('section[aria-labelledby="homepage-reviews-title"]');
  assert.equal(reviews.find('figure blockquote[cite]').length, 3);
  const mark = reviews.find('img[src="/images/google-g-full-color.webp"]');
  assert.equal(mark.length, 1);
  assert.equal(mark.attr('alt'), '');
  assert.equal(reviews.find('figure img').length, 0, 'Keep Google branding outside the rating cards');
  const ratings = reviews.find('figure [role="img"]');
  assert.equal(ratings.length, 3);
  for (const rating of ratings.toArray()) {
    const label = $(rating).attr('aria-label');
    assert.match(label, locale === 'ar' ? /^[1-5] من 5$/ : /^[1-5] out of 5$/);
    assert.equal($(rating).find('svg[aria-hidden="true"]').length, 5);
    assert.equal($(rating).find('svg.fill-current').length, Number(label[0]));
  }
  assert.equal(reviews.find('blockquote q[lang="' + locale + '"]').length, 3);
  assert.equal(reviews.find('a[href="' + booking + '"]').length, 1);
  assert.equal(reviews.find('a[href^="https://wa.me/96555301913?text="]').length, 1);

  for (const card of home.find('#homepage-services-grid a').toArray()) {
    const img = $(card).find('img');
    const label = $(card).attr('href');
    assert.equal(img.length, 1, locale + ' missing card photograph: ' + label);
    const src = img.attr('src');
    assert.ok(src && src.startsWith('/images/'), locale + ' invalid card asset: ' + label);
    assert.ok(fs.existsSync(path.join(process.cwd(), 'dist', src.slice(1))), locale + ' missing image file: ' + src);
    assert.ok(img.attr('alt')?.trim(), locale + ' missing image alt: ' + label);
  }
}
console.log('Bilingual homepage SSG checks passed: hero photo and preload, prices, reviews, booking, service photos, FAQs and canonical/hreflang.');
