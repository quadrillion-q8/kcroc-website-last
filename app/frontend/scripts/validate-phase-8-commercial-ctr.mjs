import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { load } from 'cheerio';
const domain='https://www.computerrepairkuwait.com';
const targets={
  "/": {
    "title": "Computer & Laptop Repair Shop in Kuwait | KCROC Hawalli",
    "description": "PC won’t start or laptop won’t charge? Visit our Hawalli shop or book free pickup across Kuwait. Free initial check, upfront quote and 30-day repair warranty."
  },
  "/ar": {
    "title": "تصليح كمبيوتر ولابتوب في الكويت | استلام مجاني | KCROC",
    "description": "تدور على فني كمبيوتر؟ مرّ علينا بمختبر KCROC بحولي أو احجز استلام وتوصيل مجاني بكل الكويت. الفحص الأولي مجاني ونعطيك السعر قبل التصليح وضمان 30 يوم عليه."
  },
  "/ar/computer-repair-hawalli": {
    "title": "فني كمبيوتر في حولي | تصليح لابتوب بشارع ابن خلدون | KCROC",
    "description": "تبي تصلّح كمبيوترك أو لابتوبك؟ مرّنا بشارع ابن خلدون، مجمع الملا، السرداب، محل 19. نفتح كل يوم من 10 الصبح لي 10 بالليل. الفحص الأولي والاستلام مجاناً."
  },
  "/ar/brands/hp-laptop-repair-kuwait": {
    "title": "تصليح لابتوب HP في الكويت | صيانة مستقلة بحولي | KCROC",
    "description": "خلص ضمان لابتوب HP؟ نصلّح أجهزة OMEN وVictus وPavilion بمختبرنا المستقل بحولي. مو مركز معتمد من HP. الاستلام مجاني وبعض التصليحات تبدأ من 15 د.ك."
  },
  "/laptop-liquid-damage-repair-kuwait": {
    "title": "Laptop Liquid Damage Repair Kuwait – Free Diagnosis",
    "description": "Spilled water or coffee on your laptop? Turn it off and unplug the charger. Free pickup and diagnosis in Kuwait. Repairs from 35 KWD after you approve the quote."
  },
  "/ar/laptop-liquid-damage-repair-kuwait": {
    "title": "تصليح لابتوب بعد انسكاب السوائل في الكويت – فحص مجاني",
    "description": "انكب ماي أو قهوة على اللابتوب؟ طفّه وافصل الشاحن ولا تشغّله للتجربة. الاستلام والفحص مجاناً في الكويت. التصليح يبدأ من 35 د.ك بعد موافقتك على السعر."
  },
  "/laptop-screen-repair-kuwait": {
    "title": "Laptop Screen Repair Kuwait | Labour from 30 KWD | KCROC",
    "description": "Cracked, flickering or black laptop screen? Replacement labour starts at 30 KWD; the compatible panel is quoted separately. Free diagnosis, Kuwait-wide pickup and a full quote before repair."
  },
  "/ar/laptop-screen-repair-kuwait": {
    "title": "تبديل وتصليح شاشة اللابتوب في الكويت | استلام مجاني | KCROC",
    "description": "شاشة اللابتوب مكسورة أو فيها خطوط؟ أجرة تبديل الشاشة من 30 د.ك، وسعر الشاشة منفصل حسب الموديل. نفحص الكابل والإضاءة أول. استلام وتوصيل مجاني بكل الكويت."
  },
  "/battery-replacement-kuwait": {
    "title": "Laptop Battery Replacement Kuwait | From 15 KD | KCROC",
    "description": "Windows laptop battery replacement cost in Kuwait: external removable batteries from 15 KD and internal from 25 KD, with free installation. We check battery health, charging and model fit before confirming availability and your quote. Free pickup and delivery."
  },
  "/hp-laptop-repair-kuwait": {
    "title": "HP Laptop Repair in Kuwait | Independent Service | KCROC",
    "description": "Out-of-warranty HP OMEN, Victus, Pavilion or EliteBook? Our Hawalli lab is independent and not HP-authorized. Free pickup. Selected repairs from 15 KWD."
  },
  "/lenovo-laptop-repair-kuwait": {
    "title": "Lenovo Laptop Service & Repair Kuwait | Independent Lab | KCROC",
    "description": "Independent Lenovo laptop repair in Kuwait—not Lenovo-authorized. ThinkPad, Legion, IdeaPad, Yoga and LOQ diagnosis. Selected repairs from 15 KWD where applicable, free diagnosis, pickup and a quote before work."
  },
  "/location/hawalli": {
    "title": "Computer Repair Shop in Hawalli | Ibn Khaldoun St | KCROC",
    "description": "Bring your laptop or PC to Al Mullah Complex, Basement Shop 19, Ibn Khaldoun St, Hawalli. Open daily 10 AM–10 PM. Free initial check and pickup."
  },
  "/location/salmiya": {
    "title": "Laptop & Computer Repair in Salmiya | Free Pickup | KCROC",
    "description": "Laptop or PC won’t start? Book free pickup and return in Salmiya, Bidaa or Salwa. We check your device at our Hawalli lab and quote before repair."
  },
  "/location/farwaniya": {
    "title": "Computer & Laptop Repair Farwaniya | Free Pickup | KCROC",
    "description": "Laptop won’t start or charge in Farwaniya, Khaitan, Riggae or Ardiya? Free pickup to our Hawalli lab, free initial diagnosis and a quote before repair."
  },
  "/ar/computer-repair-jahra": {
    "title": "تصليح كمبيوتر ولابتوب الجهراء | استلام مجاني | KCROC",
    "description": "تحتاج تصليح كمبيوتر أو لابتوب بالجهراء؟ استلام وتوصيل مجاني من الجهراء والمناطق المجاورة، وفحص أولي مجاني في مختبر KCROC بحولي."
  },
  "/ar/computer-repair-salmiya": {
    "title": "تصليح لابتوب وكمبيوتر في السالمية | استلام مجاني | KCROC",
    "description": "تحتاج فني كمبيوتر بالسالمية؟ نستلم جهازك ونردّه لك مجاناً بالسالمية والبدع وسلوى. نفحصه في مختبر KCROC بحولي ونعطيك السعر قبل التصليح."
  }
};
for (const [route, expected] of Object.entries(targets)) {
  const slug=route.slice(1)||'index';
  const file=[slug+'.html',slug+'/index.html'].map(p=>path.join('dist',p)).find(p=>fs.existsSync(p));
  assert.ok(file, 'Missing SSG '+route);
  const $=load(fs.readFileSync(file,'utf8'));
  assert.equal($('head title').text(),expected.title,route+' title');
  assert.equal($('head meta[name="description"]').attr('content'),expected.description,route+' description');
  assert.equal($('head link[rel="canonical"]').attr('href'),domain+route,route+' canonical');
  assert.equal($('main h1').length,1,route+' single H1');
  assert.ok($('head link[hreflang="en-KW"]').length && $('head link[hreflang="ar-KW"]').length,route+' bilingual alternates');
  assert.ok(!/noindex/i.test($('head meta[name="robots"]').attr('content')||''), route+' remains indexable');
}
assert.match(targets['/battery-replacement-kuwait'].description,/Windows laptop battery replacement cost in Kuwait/);
assert.match(targets['/battery-replacement-kuwait'].description,/external removable batteries from 15 KD and internal from 25 KD, with free installation/);
assert.match(targets['/battery-replacement-kuwait'].description,/battery health, charging and model fit/);
assert.match(targets['/hp-laptop-repair-kuwait'].description,/not HP-authorized/);
assert.match(targets['/lenovo-laptop-repair-kuwait'].description,/not Lenovo-authorized/);
assert.match(targets['/location/farwaniya'].description,/free pickup to our Hawalli lab/i);
assert.doesNotMatch(targets['/location/farwaniya'].description,/Open 10.?10/i);
assert.match(targets['/location/hawalli'].description,/Basement Shop 19.*10 AM–10 PM/);
for(const route of ['/ar/computer-repair-jahra','/ar/computer-repair-salmiya'])assert.ok(targets[route].description.includes('مختبر KCROC بحولي'));
assert.match(targets['/location/salmiya'].description,/our Hawalli lab/);
const findSSG=(route)=>{
  const slug=route.slice(1);
  const file=[slug+'.html',slug+'/index.html'].map(p=>path.join('dist',p)).find(p=>fs.existsSync(p));
  assert.ok(file, 'Missing SSG '+route);
  return load(fs.readFileSync(file,'utf8'));
};
const $screen=findSSG('/laptop-screen-repair-kuwait');
const $screenAR=findSSG('/ar/laptop-screen-repair-kuwait');
assert.equal($screen('[data-screen-cost-guide]').length,1,'English page has one visible pricing explainer');
assert.equal($screenAR('[data-screen-cost-guide-ar]').length,1,'Arabic page has one visible pricing explainer');
assert.match($screen('[data-screen-cost-guide]').text(),/How much does laptop screen repair cost in Kuwait/i);
assert.match($screen('[data-screen-cost-guide]').text(),/30 KWD/);
assert.match($screen('[data-screen-cost-guide]').text(),/priced separately/i);
assert.match($screen('[data-screen-cost-guide]').text(),/HP laptop screen replacement cost/i);
assert.match($screenAR('[data-screen-cost-guide-ar]').text(),/كم سعر تصليح شاشة اللابتوب في الكويت/);
assert.match($screenAR('[data-screen-cost-guide-ar]').text(),/30 د\.ك/);
assert.ok($screen('[data-screen-cost-guide] a[href^="https://wa.me/"]').length,'English quote CTA is functional');
assert.ok($screenAR('[data-screen-cost-guide-ar] a[href^="https://wa.me/"]').length,'Arabic quote CTA is functional');
assert.ok($screen('[data-screen-cost-guide] a[href="/macbook-screen-replacement-kuwait"]').length,'MacBook screen intent is routed separately');
assert.equal($screen('head link[rel="canonical"]').attr('href'),domain+'/laptop-screen-repair-kuwait');
assert.equal($screenAR('head link[rel="canonical"]').attr('href'),domain+'/ar/laptop-screen-repair-kuwait');
for (const $page of [$screen, $screenAR]) {
  const items = $page('details[data-kcroc-faq-item]');
  assert.equal(items.length, 8, 'Eight screen FAQs are prerendered');
  for (const item of items.toArray()) {
    assert.ok($page(item).text().trim().length > $page(item).find('summary').text().trim().length, 'FAQ answer is present before interaction');
  }
  assert.doesNotMatch($page('main').text(), /Updating the site|This page needs a refresh/i);
}
const faqText=$screen('details[data-kcroc-faq-item]').text();
assert.match(faqText,/HP laptop screen replacement cost/i);
assert.match(faqText,/Acer laptop cracked screen/i);
assert.match(faqText,/OLED, Full HD and laptop touch screens/i);
assert.match(faqText,/screen repair near me/i);
console.log('Laptop screen query intent: bilingual visible pricing, WhatsApp quotes, brand/panel FAQs and canonical URLs passed.');

console.log(`Phase 8.3: ${Object.keys(targets).length} CTR target snippets, canonical URLs, hreflang, single H1 and truthful business qualifiers passed.`);

for (const [route, phrase] of Object.entries({
  '/location/surra': 'Jabriya', '/ar/computer-repair-surra': 'الجابرية',
  '/location/salmiya': 'Bidaa', '/ar/computer-repair-salmiya': 'البدع',
  '/location/jabriya': 'Jabriya', '/ar/computer-repair-jabriya': 'الجابرية',
  '/location/bayan': 'Bayan', '/ar/computer-repair-bayan': 'بيان',
  '/location/rumaithiya': 'Rumaithiya', '/ar/computer-repair-rumaithiya': 'الرميثية',
  '/laptop-repair-kuwait': 'Charging light', '/ar/laptop-repair-kuwait': 'متى بدأ العطل',
  '/motherboard-repair-kuwait': 'original board', '/ar/motherboard-repair-kuwait': 'لمبة الشحن',
  '/desktop-pc-repair-kuwait': 'desktop tower', '/ar/desktop-pc-repair-kuwait': 'كمبيوتر مكتبي كامل',
  '/gaming-pc-repair-kuwait': 'complete gaming PC', '/ar/gaming-pc-repair-kuwait': 'وقت اللعب'
})) {
  const slug = route.slice(1);
  const file = [slug+'.html',slug+'/index.html'].map(p=>path.join('dist',p)).find(p=>fs.existsSync(p));
  assert.ok(file, 'Missing SSG '+route);
  const $ = load(fs.readFileSync(file, 'utf8'));
  const links = $('main a[href^="https://wa.me/"]').toArray();
  assert.ok(links.some(link => {
    const url = new URL($(link).attr('href'));
    return url.pathname === '/96555301913' && url.searchParams.get('text')?.includes(phrase);
  }), route+' missing bilingual repair or pickup prompt');
}

for (const prefix of ['', '/ar']) {
  const route = prefix + '/computer-repair-kuwait';
  const $ = load(fs.readFileSync(path.join('dist', route + '.html'), 'utf8'));
  const links = $('main [data-laptop-power-links] a');
  assert.deepEqual(links.map((_, el) => $(el).attr('href')).get(), [
    prefix + '/laptop-wont-turn-on',
    prefix + '/laptop-plugged-in-not-charging'
  ], route + ' must distinguish no power from a charging fault in the current language');
}
