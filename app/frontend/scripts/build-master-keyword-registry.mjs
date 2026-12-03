#!/usr/bin/env node
// Private working output only: no source exports or generated report belong in Git.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const dir=path.dirname(fileURLToPath(import.meta.url));
const registry=JSON.parse(fs.readFileSync(path.join(dir,'kcroc-master-keywords.json'),'utf8'));
const filters=JSON.parse(fs.readFileSync(path.join(dir,'kcroc-gsc-query-policy.json'),'utf8'));
const re=p=>new RegExp(p.replace(/^\(\?i\)/,''),'iu');
const aliases=new Map();
for(const cluster of registry.clusters){
  assert.match(cluster.owner,/^\/(?!\/)/);
  for(const q of cluster.aliases){
    assert.ok(!aliases.has(q),'Duplicate alias: '+q);
    aliases.set(q,cluster);
  }
}
const review=new Set(registry.manualReview);
const extra=re(registry.additionalExclusionPattern);
function classify(q){
  const ps=Object.values(filters.segments);
  const excluded=ps.some(p=>re(p.exclude).test(q))||extra.test(q);
  const mixed=ps.some(p=>re(p.mixed).test(q));
  if(mixed||review.has(q)||ps.some(p=>re(p.review).test(q)))return {status:'review',reason:'Mixed or ambiguous intent; no owner assigned'};
  if(excluded)return {status:'exclude',reason:'Unsupported service or authorization/hours intent; no owner assigned'};
  const c=aliases.get(q);
  return c?{status:'candidate',cluster:c.id,priority:c.priority,owner:c.owner,reason:'Curated candidate; verify actual landing page'}:{status:'review',reason:'Unmapped; manual intent and route review required'};
}
function parseCsv(s){
  s=s.replace(/^\uFEFF/,'');
  const rows=[]; let row=[],cell='',quoted=false;
  for(let i=0;i<s.length;i++){const c=s[i];if(quoted){if(c==='"'&&s[i+1]==='"'){cell+='"';i++;}else if(c==='"')quoted=false;else cell+=c;}
    else if(c==='"')quoted=true;else if(c===','){row.push(cell);cell='';}
    else if(c==='\n'){row.push(cell);rows.push(row);row=[];cell='';}else if(c!=='\r')cell+=c;}
  assert.ok(!quoted,'Unclosed CSV quote');if(row.length||cell){row.push(cell);rows.push(row);}
  const header=rows.shift();return rows.filter(r=>r.some(Boolean)).map(r=>{assert.equal(r.length,header.length,'CSV column count');return Object.fromEntries(header.map((h,i)=>[h,r[i]]));});
}
function combine(gsc,gbp){
  const rows=new Map();
  function get(q){assert.ok(q,'Missing query');if(!rows.has(q))rows.set(q,{query:q,gsc:[],gbp:[],...classify(q)});return rows.get(q);}
  for(const r of gsc){assert.ok('Top queries' in r&&'Impressions' in r&&'Clicks' in r&&'Position' in r&&'CTR' in r,'Wrong GSC CSV');get(r['Top queries']).gsc.push(r);}
  for(const r of gbp){assert.ok('keyword' in r&&'searches' in r,'Wrong GBP CSV');get(r.keyword).gbp.push(r);}
  return [...rows.values()];
}
if(process.argv.includes('--test')){
  assert.equal(classify('فني كمبيوتر').owner,'/ar/computer-repair-kuwait');
  assert.equal(classify('تصليح كمبيوتر').owner,'/ar/computer-repair-kuwait');
  assert.equal(classify('thermal paste').status,'review');
  assert.equal(classify('فني كمبيوتر الكويت ٢٤ ساعة').status,'exclude');
  assert.equal(classify('data recovery').status,'exclude');
  assert.equal(classify('تصليح كمبيوتر بالمنزل').status,'exclude');
  assert.equal(classify('تصليح شاشة لابتوب').owner,'/ar/laptop-screen-repair-kuwait');
  const gs=parseCsv('Top queries,Clicks,Impressions,CTR,Position\n"line, one\nline two",0,2,0%,5\n');
  const bs=parseCsv('rank,keyword,searches\n1,"line, one\nline two",<15\n2,"line, one\nline two",15\n');
  const out=combine(gs,bs);assert.equal(out.length,1);assert.equal(out[0].gbp.length,2);assert.equal(out[0].gbp[0].searches,'<15');
  console.log('Master registry fixture checks passed; '+aliases.size+' curated aliases.');
}else{
  const [g,b,o]=process.argv.slice(2);assert.ok(g&&b&&o,'Usage: node build-master-keyword-registry.mjs Queries.csv GBP.csv /private/output.json');
  assert.ok(!fs.existsSync(o),'Output already exists; choose a new path');
  const outputPath=path.resolve(o);const repoRoot=path.resolve(dir,'../../..');
  assert.ok(!outputPath.startsWith(repoRoot+path.sep),'Private output must be outside the repository');
  const gsc=parseCsv(fs.readFileSync(g,'utf8')),gbp=parseCsv(fs.readFileSync(b,'utf8')),rows=combine(gsc,gbp);
  const report={policyVersion:registry.version,gscRows:gsc.length,gbpRows:gbp.length,distinctQueries:rows.length,exactOverlap:rows.filter(r=>r.gsc.length&&r.gbp.length).length,rows};
  fs.writeFileSync(outputPath,JSON.stringify(report,null,2)+'\n',{flag:'wx',mode:0o600});
  console.log(JSON.stringify({gscRows:report.gscRows,gbpRows:report.gbpRows,distinctQueries:report.distinctQueries,exactOverlap:report.exactOverlap,byStatus:Object.fromEntries(['candidate','exclude','review'].map(s=>[s,rows.filter(r=>r.status===s).length]))},null,2));
}
