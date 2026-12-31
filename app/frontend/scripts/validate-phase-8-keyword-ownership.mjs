import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { load } from 'cheerio';
const expectations = {
  "/ar": "تصليح كمبيوتر ولابتوب في الكويت | استلام مجاني | KCROC",
  "/ar/computer-repair-kuwait": "فني كمبيوتر بالكويت | تصليح بالورشة واستلام مجاني | KCROC",
  "/laptop-repair-kuwait": "Laptop Repair Kuwait | Board-Level Lab & Free Pickup | KCROC",
  "/ar/computer-repair-hawalli": "فني كمبيوتر في حولي | تصليح لابتوب بشارع ابن خلدون | KCROC"
};
const domain='https://www.computerrepairkuwait.com';
for(const [route,title] of Object.entries(expectations)){
  const slug=route.slice(1);
  const html=[slug+'.html',slug+'/index.html'].map(f=>path.join('dist',f)).find(f=>fs.existsSync(f));
  assert.ok(html,'Missing prerendered route '+route);
  const $=load(fs.readFileSync(html,'utf8'));
  assert.equal($('head title').text(),title,route+' search title');
  assert.equal($('link[rel="canonical"]').attr('href'),domain+route,route+' canonical');
  assert.equal($('main h1').length,1,route+' main H1');
  assert.ok($('head meta[name="description"]').attr('content')?.length,route+' description');
  assert.ok($('head link[hreflang="ar-KW"]').length && $('head link[hreflang="en-KW"]').length,route+' reciprocal alternate entries');
  if(route==='/ar')assert.ok($('main h1').text().includes('مختبر KCROC لتصليح الكمبيوتر واللابتوب'));
  if(route==='/ar/computer-repair-kuwait')assert.match($('main h1').text(), /تصليح كمبيوتر في الكويت/);
}
const config=JSON.parse(fs.readFileSync('vercel.json','utf8'));
assert.ok(config.redirects.some(r=>r.source==='/&'&&r.destination==='/'&&r.permanent===true),'Missing exact malformed homepage redirect');
const sitemap=fs.readFileSync('dist/sitemap.xml','utf8');
assert.ok(!sitemap.includes(domain+'/&amp;</loc>'),'Malformed route present in sitemap');
console.log('Phase 8.2 keyword ownership, canonical, locale and redirect checks passed.');

// Confirm the pre-rendered links before hydration, without contacting WhatsApp.
for (const arabic of [false, true]) {
  const prefix = arabic ? '/ar' : '';
  const routes = [
    [prefix || '/', '[aria-labelledby="home-hero-heading"] a[href^="https://wa.me/"]', arabic ? 'استلام' : 'pickup'],
    [arabic ? '/ar/computer-repair-hawalli' : '/location/hawalli', '[data-location-action="whatsapp"]', arabic ? 'بحولي' : 'Hawalli'],
    ...['Acer', 'ASUS', 'Dell', 'HP', 'Lenovo', 'MSI'].map(brand => [
      (arabic ? '/ar/brands/' : '/') + brand.toLowerCase() + '-laptop-repair-kuwait',
      '[data-service-action="whatsapp"]', brand
    ]),
  ];
  for (const [route, selector, context] of routes) {
    const slug = route.slice(1) || 'index';
    const file = [slug + '.html', slug + '/index.html'].map(name => path.join('dist', name)).find(name => fs.existsSync(name));
    assert.ok(file, 'Missing repair landing page ' + route);
    const $ = load(fs.readFileSync(file, 'utf8'));
    const href = $(selector).first().attr('href');
    assert.ok(href, route + ' missing WhatsApp action');
    const url = new URL(href);
    assert.equal(url.origin + url.pathname, 'https://wa.me/96555301913', route);
    const message = url.searchParams.get('text') || '';
    assert.ok(message.toLowerCase().includes(context.toLowerCase()), route + ' repair context');
    assert.match(message, arabic ? /الموديل.*(العطل|المشكلة).*منطق/ : /model.*(problem|symptoms).*area/i, route);
    const sticky = $('.kcroc-mobile-sticky-cta a[href^="https://wa.me/"]').attr('href');
    if (sticky) assert.equal(sticky, href, route + ' mobile repair context');
  }
}
