// Validate against the authoritative active bilingual route inventory and redirect policy.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const registry=JSON.parse(fs.readFileSync(path.join(root,'scripts/kcroc-master-keywords.json'),'utf8'));
const locale=fs.readFileSync(path.join(root,'src/utils/locale.ts'),'utf8');
const forward=locale.slice(locale.indexOf('export const ENGLISH_TO_ARABIC:'),locale.indexOf('export const ARABIC_TO_ENGLISH:'));
const reverse=locale.slice(locale.indexOf('export const ARABIC_TO_ENGLISH:'),locale.indexOf('export type SiteLocale'));
const readMap=s=>new Map([...s.matchAll(/'([^']+)':\s*'([^']+)'/g)].map(m=>[m[1],m[2]]));
const en=readMap(forward), ar=readMap(reverse);
assert.ok(en.size>0&&ar.size>0,'Missing bilingual route map');
const redirects=JSON.parse(fs.readFileSync(path.join(root,'vercel.json'),'utf8')).redirects;
const targets=new Set(redirects.map(r=>r.source));
for(const c of registry.clusters){
  const twin=en.get(c.owner)??ar.get(c.owner);
  assert.ok(twin,c.id+' missing active bilingual owner: '+c.owner);
  assert.equal(en.get(twin)??ar.get(twin),c.owner,c.id+' reciprocal language mapping');
  assert.ok(!targets.has(c.owner),c.id+' owner redirects: '+c.owner);
  assert.ok(!targets.has(twin),c.id+' twin redirects: '+twin);
}
for(const a of registry.consolidatedAreas){
  assert.equal(redirects.find(r=>r.source===a.retiredEnglishPath&&r.permanent===true)?.destination,a.englishOwner,a.area+' permanent consolidation');
  assert.equal(en.get(a.englishOwner),a.arabicOwner,a.area+' localized hub');
  for(const lang of ['en','ar']){
    const c=registry.clusters.find(x=>x.id==='loc-'+lang+'-'+a.area);
    assert.equal(c?.owner,lang==='en'?a.englishOwner:a.arabicOwner,a.area+' registry routing');
  }
}
console.log('Master keyword owner validation passed: '+registry.clusters.length+' clusters; '+registry.consolidatedAreas.length+' preserved location consolidations.');
