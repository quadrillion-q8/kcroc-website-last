import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {load} from 'cheerio';
const read=p=>{const s=p.slice(1), files=[s+'.html',s+'/index.html'].map(x=>path.join(process.cwd(),'dist',x));const file=files.find(x=>fs.existsSync(x));assert.ok(file,p);return load(fs.readFileSync(file,'utf8'));};
const ids=['dell','hp','lenovo','asus','acer','msi'];
const directory=read('/ar/brands'),en=read('/brands');
assert.equal(directory('[data-brand-card]').length,6);assert.deepEqual(directory('[data-brand-card]').map((_,x)=>directory(x).attr('data-brand-card')).get(),en('[data-brand-card]').map((_,x)=>en(x).attr('data-brand-card')).get());
assert.equal(directory('main a[href="/ar/macbook-repair-kuwait"]').length,1);
for(const id of ids){
 const route='/ar/brands/'+id+'-laptop-repair-kuwait',e='/'+id+'-laptop-repair-kuwait',a=read(route),b=read(e),m=a('main');
 assert.equal(m.find('h1').length,1,route);
 assert.equal(m.find('[data-brand-id="brand-'+id+'"]').length,1,route);
 assert.ok(m.find('[data-brand-model]').length>=5,route+' model families');
 assert.equal(m.find('[data-brand-family-guidance="brand-'+id+'"]').length,1,route+' family guidance');
 assert.equal(m.find('[data-brand-family-check]').length,3,route+' static family checks');
 assert.equal(m.find('[data-brand-family-check] h3 bdi').length,3,route+' bidirectional family names');
 assert.equal(m.find('[data-brand-family-check] p').length,3,route+' visible diagnostic explanations');
 assert.equal(m.find('nav [aria-current="page"]').length,1,route+' breadcrumb current page');
 assert.ok(m.find('[data-brand-issue]').length>=3,route+' diagnostic coverage');
 assert.ok(m.find('[data-brand-service]').length>=5,route+' service discovery');
 assert.ok(m.find('[data-brand-faq]').length>=6,route+' localized FAQ');
 assert.equal(m.find('[data-brand-diagnostic-prep="brand-'+id+'"]').length,1,route+' diagnostic preparation');
 assert.equal(m.find('[data-brand-diagnostic-prep] a[href="/ar/gallery"]').length,1,route+' localized gallery');
 assert.equal(b('main [data-service-action="booking"]').attr('href'),'/book',e);
 assert.equal(b('main [data-service-action="pricing"]').attr('href'),'/pricing',e);
 assert.ok(b('main [data-service-action="whatsapp"]').attr('href')?.includes('wa.me/'),e);
 assert.equal(m.find('[data-service-action="booking"]').attr('href'),'/ar/book',route);
 assert.equal(m.find('[data-service-action="pricing"]').attr('href'),'/ar/pricing',route);
 assert.ok(m.find('[data-service-action="whatsapp"]').attr('href')?.includes('wa.me/'),route);
 assert.ok(m.find('img[alt]').length>=1,route);
 assert.ok(m.find('a[href="/ar/computer-repair-hawalli"]').length>=1,route);
 assert.equal(a('link[rel="canonical"]').attr('href'),'https://www.computerrepairkuwait.com'+route,route);
 assert.equal(b('link[rel="canonical"]').attr('href'),'https://www.computerrepairkuwait.com'+e,e);
 assert.equal(directory('[data-brand-card="brand-'+id+'"]').attr('href'),route,route+' directory destination');
}
console.log('Brand bilingual parity: six manufacturer counterparts and shared directory; localized repair relationships, symptoms, models, FAQ, photos and conversion links verified.');


// HP Signature Brand reference: protect explicit surfaces, semantic tables,
// keyboard-scrollable regions, resource composition and consolidated service areas.
const hp=read('/hp-laptop-repair-kuwait'), hpAr=read('/ar/brands/hp-laptop-repair-kuwait');
for(const $ of [hp,hpAr]){
 const root=$('[data-brand-id="brand-hp"]');
 assert.equal(root.length,1,'HP brand shell');
 assert.equal(root.find('[data-brand-content][data-kcroc-surface="light"]').length,1,'HP light content surface');
 const images=root.find('img[src]').map((_,el)=>$(el).attr('src')).get();
 assert.equal(new Set(images).size,images.length,'HP unique content images');
}
assert.equal(hp('[data-kcroc-readable-table]').length,2,'HP fault matrix and pricing table');
assert.equal(hp('[data-brand-table-scroll][role="region"][tabindex="0"]').length,2,'Keyboard table scroll');
assert.equal(hp('[data-brand-grid="4"]').length>=1,true,'Four-stage workflow');
assert.equal(hp('[data-brand-hardware-evidence]').length,1,'Hardware evidence');
assert.equal(hp('[aria-labelledby="brand-service-areas"]').length,1,'Consolidated HP location section');
assert.equal(hp('[aria-labelledby="lenovo-kuwait"]').length,0,'No duplicate HP location section');
assert.ok(hp('[data-brand-content] a[href="/near-me"]').length>=1,'Preserved nearby repair link');
console.log('HP Signature Brand reference markup validated (rendered browser checks still required).');
