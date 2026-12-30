// Website-wide non-offered-service regression guard. This runs after SSG
// to check rendered copy, schema and links as well as the route inventory.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { load } from 'cheerio';

const root = process.cwd();
const dist = path.join(root, 'dist');
const domain = 'https://www.computerrepairkuwait.com';
const bannedSlugs = [
  'virus-malware-removal-kuwait', 'laptop-wifi-not-connecting',
];
const forbiddenPaths = new Set(bannedSlugs.flatMap(slug => ['/' + slug, '/ar/' + slug]));
const failures = [];
const { redirects } = JSON.parse(fs.readFileSync('vercel.json', 'utf8'));
for (const {source, destination} of redirects) {
  const target = new URL(destination, domain);
  if (target.origin === domain && forbiddenPaths.has(target.pathname.replace(/\/+$/, ''))) {
    failures.push(source + ': redirects to retired offering ' + target.pathname);
  }
}
const exists = relative => fs.existsSync(path.join(root,relative));
function htmlFor(url) {
  const p = url.replace(/^\//,'');
  const paths = p ? [p + '.html', p + '/index.html'] : ['index.html'];
  const file = paths.map(s => path.join(dist,s)).find(fs.existsSync);
  assert.ok(file, 'Missing required commercial route: ' + url);
  return load(fs.readFileSync(file,'utf8'));
}
function walk(dir) {
  return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e => {
    const file=path.join(dir,e.name);
    return e.isDirectory()?walk(file):(e.name.endsWith('.html')?[file]:[]);
  });
}
const pages=walk(dist);
assert.ok(pages.length>0,'Static pages must exist');
for (const file of pages) {
  const url='/' + path.relative(dist,file).replaceAll(path.sep,'/').replace(/(?:\/)?index\.html$/,'').replace(/\.html$/,'');
  const $=load(fs.readFileSync(file,'utf8'));
  $('main a[href],footer a[href],header a[href]').each((_,el)=>{
    const raw=$(el).attr('href');
    if(!raw)return;
    try {
      const resolved=new URL(raw,domain);
      if(['www.computerrepairkuwait.com','computerrepairkuwait.com'].includes(resolved.hostname)
        && forbiddenPaths.has(resolved.pathname.replace(/\/$/,'')))
        failures.push(url+': links to retired offering '+resolved.pathname);
    } catch {}
  });
  $('script[type="application/ld+json"]').each((_,node)=>{
    let schema;
    try {schema=JSON.parse($(node).text());} catch {return;}
    const stack=[schema];
    while(stack.length){
      const value=stack.pop();
      if(!value||typeof value!=='object')continue;
      if(Array.isArray(value)){stack.push(...value);continue;}
      const types=Array.isArray(value['@type'])?value['@type']:[value['@type']];
      if(types.includes('Offer')||types.includes('Service')||types.includes('Product')){
        const name=typeof value.name==='string'?value.name:'';
        if(/(?:virus|malware)\s*(?:&|and)?\s*(?:removal|cleaning)|(?:إزالة|تنظيف)\s*(?:ال)?فيروسات/i.test(name))
          failures.push(url+': unsupported service schema '+name);
      }
      stack.push(...Object.values(value));
    }
  });
}
const en=htmlFor('/pricing'), ar=htmlFor('/ar/pricing');
assert.ok(en('main').text().includes('Laptop Cooling Fan Replacement'),'New real repair must appear on English pricing');
assert.ok(ar('main').text().includes('تبديل مروحة اللابتوب'),'New real repair must appear on Arabic pricing');
assert.ok(!/Virus\s*(?:&|and)\s*Malware Removal/i.test(en('main').text()),'Virus removal offered on English pricing');
assert.ok(!/إزالة الفيروسات والبرامج الضارة/.test(ar('main').text()),'Virus removal offered on Arabic pricing');
const excludedFaqCopy = /\b(?:virus(?:es)?|malware|ransomware|(?:data|file)[\s-]+(?:recovery|rescue|extraction)|standalone (?:gpu|graphics[\s-]card) repair)\b|فيروسات|برامج ضارة|(?:استعادة|استرجاع) (?:ال)?(?:بيانات|ملفات)|كروت شاشة مستقلة/i;
for (const [route, supportedDevices] of [
  ['/faq', /Windows laptops.*MacBooks.*desktop PCs.*complete gaming PCs/],
  ['/ar/faq', /ويندوز.*الماك بوك.*الكمبيوتر المكتبي.*كمبيوتر الألعاب الكاملة/],
]) {
  const $ = htmlFor(route);
  const faqText = $('main').text();
  const scopeAnswer = $('main details[id="virus-removal"]').children('div, p').first().text().trim();
  assert.match(scopeAnswer, supportedDevices, route + ': FAQ must explain supported repair scope at the existing anchor');
  assert.doesNotMatch(faqText, excludedFaqCopy, route + ': excluded service in FAQ copy');
  const structuredData = $('script[type="application/ld+json"]').toArray().flatMap(node => {
    const schema = JSON.parse($(node).text());
    return schema['@graph'] ?? [schema];
  });
  const answers = structuredData.filter(schema => schema['@type'] === 'FAQPage')
    .flatMap(schema => schema.mainEntity.map(question => question.acceptedAnswer.text));
  assert.ok(answers.includes(scopeAnswer), route + ': FAQ schema must match the rendered answer');
  assert.doesNotMatch(answers.join(' '), excludedFaqCopy, route + ': excluded service in FAQ schema');
}
const sitemap=fs.readFileSync(path.join(root,'public/sitemap.xml'),'utf8');
for(const p of forbiddenPaths) assert.ok(!sitemap.includes('<loc>'+domain+p+'</loc>'),'Excluded page found in sitemap: '+p);
const graph=fs.readFileSync(path.join(root,'src/data/graph.ts'),'utf8');
for(const id of ['problem-malware','problem-wifi-fail','page-ar-problem-virus-malware-removal-kuwait','page-ar-problem-laptop-wifi-not-connecting']){
  const i=graph.indexOf("'"+id+"': {");
  assert.ok(i>=0,'Expected historical graph record: '+id);
  assert.match(graph.slice(i,i+330),/isActive: false/,'Retired graph record reactivated: '+id);
}
if(failures.length) throw new Error('Forbidden service offers / dead links:\n'+failures.slice(0,30).join('\n'));
console.log('KCROC excluded-service guard passed: '+pages.length+' prerendered pages scanned; no retired service offers, CTAs, links, or sitemap entries.');
