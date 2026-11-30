import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {load} from 'cheerio';
const origin='https://www.computerrepairkuwait.com';
for(const route of ['battery-replacement-kuwait','ar/laptop-battery-replacement-kuwait']){
 const file=['dist/'+route+'.html','dist/'+route+'/index.html'].find(existsSync);assert.ok(file,route);
 const $=load(readFileSync(file,'utf8'));const main=$('main').text();
 assert.equal($('main h1').length,1);assert.equal($('link[rel=canonical]').attr('href'),origin+'/'+route);
 assert.match(main,/15\s*(KD|د\.ك)/);assert.match(main,/25\s*(KD|د\.ك)/);
 assert.match(main,/free installation|التركيب مجاني/i);
 const nodes=$('script[type="application/ld+json"]').toArray().flatMap(el=>{const j=JSON.parse($(el).text());return j['@graph']??[j]});
 const service=nodes.find(n=>n['@type']==='Service'&&n['@id']===origin+'/'+route+'#service');assert.ok(service,route+' Service schema');
 const offers=Array.isArray(service.offers)?service.offers:[service.offers];
 assert.deepEqual(offers.map(o=>o.priceSpecification?.minPrice).sort((a,b)=>a-b),[15,25]);
 if(!route.startsWith('ar/')){assert.equal($('[data-battery-excellence]').length,1);assert.equal($('[data-battery-excellence] .bex-grid a[href^="https://wa.me/"]').length,6);}
}
console.log('Bilingual laptop battery pricing, diagnosis and schema passed.');
