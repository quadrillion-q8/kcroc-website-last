// Phase 8.4: audit actual prerendered links, not just source graph edges.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { load } from 'cheerio';
const host='https://www.computerrepairkuwait.com';
const root='dist';
const sitemap=load(fs.readFileSync(path.join(root,'sitemap.xml'),'utf8'),{xml:true});
const norm=p=>p.replace(/\/+$/,'')||'/';
const routes=[...new Set(sitemap('url > loc').toArray().map(el=>norm(new URL(sitemap(el).text()).pathname)))];
const known=new Set(routes);
const data=new Map();
const inbound=new Map(routes.map(r=>[r,new Set()]));
const contextualInbound=new Map(routes.map(r=>[r,new Set()]));
const navigationInbound=new Map(routes.map(r=>[r,new Set()]));
// Exclude explicitly marked navigation (including breadcrumbs) from body-link evidence.
// This is a structural heuristic, not a PageRank or ranking prediction.
const placement=($,el)=>$(el).closest('nav,[role="navigation"],[aria-label*="breadcrumb" i],[aria-label*="مسار التنقل"],[data-breadcrumb]').length?'navigation':'body';
const fixture=load('<main><nav aria-label="Breadcrumb"><a id="b" href="/ar">Home</a></nav><div role="navigation"><a id="n" href="/ar">Nav</a></div><p><a id="c" href="/ar">فني كمبيوتر</a></p><div aria-label="مسار التنقل"><a id="a" href="/ar">الرئيسية</a></div></main>');
for(const id of ['b','n','a'])assert.equal(placement(fixture,fixture('#'+id)[0]),'navigation');
assert.equal(placement(fixture,fixture('#c')[0]),'body');
const findings=[];
const ids = new Map();
const fragments = [];
const metadata = new Map();
function checkDocument($, route) {
  for (const selector of ['head title', 'head meta[name="description"]', 'head link[rel="canonical"]', 'main', 'h1']) {
    assert.equal($(selector).length, 1, route + ': expected one ' + selector);
  }
  for (const value of [$('head title').text(), $('head meta[name="description"]').attr('content')]) {
    const key = value?.trim().replace(/\s+/g, ' ').toLowerCase();
    assert.ok(key, route + ': empty metadata');
    assert.ok(!metadata.has(key), route + ': duplicate metadata with ' + metadata.get(key));
    metadata.set(key, route);
  }
  const canonical = $('head link[rel="canonical"]').attr('href');
  assert.equal(norm(canonical), norm(host + route), route + ': incorrect canonical');
  $('script[type="application/ld+json"]').each((_, el) => {
    assert.doesNotThrow(() => JSON.parse($(el).text()), route + ': invalid JSON-LD');
  });
  const headings = $('main h1, main h2, main h3').toArray();
  assert.equal(headings[0]?.name, 'h1', route + ': first main heading');
  assert.notEqual(headings[1]?.name, 'h3', route + ': skipped H2');
  ids.set(route, new Set($('[id]').toArray().map(el => $(el).attr('id'))));
  $('a[href*="#"]').each((_, el) => {
    const target = new URL($(el).attr('href'), host + route);
    const dest = norm(target.pathname);
    if (target.origin === host && known.has(dest) && target.hash) {
      fragments.push({ route, dest, id: decodeURIComponent(target.hash.slice(1)) });
    }
  });
}
const { redirects } = JSON.parse(fs.readFileSync('vercel.json','utf8'));
const redirectSources = new Set(redirects.map(r => r.source));
const legacyRepairs = [
  ['/services/battery-replacement', '/battery-replacement-kuwait'],
  ['/ai/macbook-repair-kuwait', '/macbook-repair-kuwait'],
  ['/laptop-repair-in-jleeb', '/location/farwaniya'],
  ['/laptop-repair-in-shuwaikh', '/location/kuwait-city'],
];
for (const [source, destination] of legacyRepairs) {
  const matches = redirects.filter(rule => rule.source === source);
  assert.equal(matches.length, 1, 'Expected one redirect for ' + source);
  assert.equal(matches[0].destination, destination, source);
  assert.equal(matches[0].permanent, true, source);
  assert.ok(known.has(destination) && !redirectSources.has(destination), 'Invalid final target ' + destination);
  assert.ok(!known.has(source), 'Legacy URL in sitemap ' + source);
  if (source.startsWith('/services/')) {
    const wildcard = redirects.findIndex(rule => rule.source === '/services/:serviceSlug');
    assert.ok(wildcard < 0 || redirects.indexOf(matches[0]) < wildcard, 'Generic service rule shadows ' + source);
  }
}
const internal=(value,base)=>{
  try {const u=new URL(value,host+base);return ['http:','https:'].includes(u.protocol)&&['www.computerrepairkuwait.com','computerrepairkuwait.com'].includes(u.hostname)?norm(u.pathname):null;} catch{return null;}
};
for(const route of routes){
  const slug=route.slice(1);
  const file=(route==='/'?['index.html']:[slug+'.html',slug+'/index.html']).map(p=>path.join(root,p)).find(p=>fs.existsSync(p));
  assert.ok(file,'Missing sitemap HTML '+route);
  const $=load(fs.readFileSync(file,'utf8'));
  checkDocument($, route);
  const links=[];
  $('main a[href]').each((_,el)=>{
    const href=$(el).attr('href');if(!href||href.startsWith('#'))return;
    const dest=internal(href,route);if(!dest||dest===route)return;
    const label=$(el).text().trim();
    const kind=placement($,el);
    links.push({dest,label,placement:kind});
    if(known.has(dest)){
      inbound.get(dest).add(route);
      (kind==='body'?contextualInbound:navigationInbound).get(dest).add(route);
    }
    else if(!/\.[a-z0-9]{1,8}$/i.test(dest)&&!dest.startsWith('/api/'))findings.push({from:route,to:dest,label,status:redirectSources.has(dest)?'redirect-source':'not-in-sitemap'});
  });
  data.set(route,links);
}
for (const {route, dest, id} of fragments) {
  assert.ok(ids.get(dest).has(id), route + ': missing destination ' + dest + '#' + id);
}
console.log('Verified document metadata, headings, JSON-LD and ' + fragments.length + ' fragment links.');
for (const [from, to] of [
  ['/location/mishref', '/location/bayan'],
  ['/ar/computer-repair-mishref', '/ar/computer-repair-bayan'],
]) {
  assert.ok(contextualInbound.get(to)?.has(from), from + ' missing contextual link to ' + to);
}
const required={
 '/ar/laptop-repair-kuwait':['/ar/laptop-plugged-in-not-charging','/guides/ar/bios-uefi-recovery-kuwait','/ar/laptop-overheating-kuwait','/ar'],
 '/ar/laptop-charging-port-repair-kuwait':['/ar/laptop-plugged-in-not-charging','/ar'],
 '/ar/laptop-screen-repair-kuwait':['/ar/laptop-screen-cracked-kuwait','/ar/laptop-black-screen-kuwait','/ar'],
 '/ar/laptop-hinge-repair-kuwait':['/ar/laptop-hinge-broken','/ar'],
 '/ar/laptop-keyboard-replacement-kuwait':['/ar/laptop-keyboard-not-working','/ar'],
 '/ar/near-me':['/ar','/ar/computer-repair-kuwait','/ar/laptop-repair-kuwait'],
 '/ar/computer-repair-hawalli':['/ar','/ar/near-me'],
};
for(const [from,targets] of Object.entries(required)){
  assert.ok(data.has(from),'Missing source '+from);
  for(const to of targets){
    assert.ok(known.has(to),'Target not in sitemap '+to);
    assert.ok(!redirectSources.has(to),'Target redirects '+to);
    assert.ok(data.get(from).some(x=>x.dest===to),from+' missing required main-content link '+to);
  }
}
// December 2026 visibility recovery: preserve diagnostic-to-specialist pathways
// in prerendered HTML, with descriptive visible anchors and canonical targets.
const diagnosticRecoveryEdges={
 '/ar/laptop-wont-turn-on':['/ar/laptop-charger-replacement-kuwait'],
 '/ar/laptop-plugged-in-not-charging':['/ar/laptop-charger-replacement-kuwait'],
 '/ar/laptop-overheating-kuwait':['/ar/laptop-fan-replacement-kuwait'],
 '/ar/windows-wont-boot-kuwait':['/ar/bios-repair-kuwait'],
 '/ar/blue-screen-of-death-bsod-fix-kuwait':['/ar/windows-installation-kuwait'],
 '/ar/spilled-water-on-laptop':['/ar/macbook-liquid-damage-repair-kuwait'],
 '/ar/laptop-keyboard-not-working':['/ar/macbook-keyboard-trackpad-replacement-kuwait'],
 '/ar/computer-freezing-crashing-kuwait':['/ar/pc-power-supply-replacement-kuwait','/ar/gaming-pc-cleaning-kuwait'],
};
for(const [from,targets] of Object.entries(diagnosticRecoveryEdges)){
 assert.ok(known.has(from),'Missing diagnostic recovery source '+from);
 for(const to of targets){
  assert.ok(known.has(to)&&!redirectSources.has(to),'Invalid diagnostic recovery target '+to);
  assert.ok(data.get(from)?.some(x=>x.dest===to&&x.placement==='body'&&/[\u0600-\u06ff]/.test(x.label)), 'Missing descriptive Arabic diagnostic body link '+from+' -> '+to);
 }
}
console.log('Arabic diagnostic recovery: '+Object.values(diagnosticRecoveryEdges).flat().length+' canonical body edges verified.');

// Phase 4C pilot: confirm the exact contextual links on the selected pages.
// Preserve the original required-main-link checks and keep navigation distinct.
const pilot = {
  '/ar/near-me':'/ar',
  '/ar/computer-repair-hawalli':'/ar',
  '/ar/locations':'/ar',
  '/ar/problems':'/ar/computer-repair-kuwait',
  '/ar/computer-repair-surra':'/ar/computer-repair-kuwait',
  '/ar/computer-repair-adailiya':'/ar/computer-repair-kuwait',
  '/ar/computer-repair-rumaithiya':'/ar/computer-repair-kuwait',
};
for (const [from,to] of Object.entries(pilot)) {
  assert.ok(known.has(from)&&known.has(to)&&!redirectSources.has(to),'Invalid pilot canonical route: '+from+' -> '+to);
  assert.ok(data.get(from)?.some(x=>x.dest===to&&x.placement==='body'&&x.label.trim()),'Missing pilot body link: '+from+' -> '+to);
}
console.log('Contextual authority pilot: '+Object.keys(pilot).length+' selected body edges verified.');

const priorityRoutes=['/ar','/ar/computer-repair-kuwait','/ar/computer-repair-hawalli','/ar/laptop-repair-kuwait','/','/laptop-repair-kuwait'];
const authorityByOwner=priorityRoutes.map(route=>{
  assert.ok(known.has(route),'Missing priority canonical route: '+route);
  const sources=[...inbound.get(route)].sort().map(from=>{
    const matches=data.get(from).filter(link=>link.dest===route);
    return {from,bodyAnchors:[...new Set(matches.filter(x=>x.placement==='body').map(x=>x.label))],navigationAnchors:[...new Set(matches.filter(x=>x.placement==='navigation').map(x=>x.label))]};
  });
  return {route,mainSourcePages:inbound.get(route).size,bodySourcePages:contextualInbound.get(route).size,navigationSourcePages:navigationInbound.get(route).size,navigationOnlySourcePages:sources.filter(x=>!x.bodyAnchors.length).length,sources};
});
const edges=map=>[...map.values()].reduce((a,s)=>a+s.size,0);
const report={version:2,pages:routes.length,uniqueMainEdges:edges(inbound),uniqueContextualEdges:edges(contextualInbound),uniqueNavigationEdges:edges(navigationInbound),requiredEdges:Object.values(required).flat().length,zeroContextualInbound:routes.filter(r=>!contextualInbound.get(r).size),inboundByPage:routes.map(r=>({route:r,sourcePages:contextualInbound.get(r).size,mainSourcePages:inbound.get(r).size,navigationSourcePages:navigationInbound.get(r).size})).sort((a,b)=>a.sourcePages-b.sourcePages),authorityByOwner,nonSitemapTargets:findings};
fs.writeFileSync('internal-link-audit.json',JSON.stringify(report,null,2)+'\n');
console.log('Phase 4B link audit: '+report.pages+' sitemap pages; '+report.uniqueMainEdges+' main edges; '+report.uniqueContextualEdges+' non-navigation body edges; '+report.uniqueNavigationEdges+' navigation edges; '+report.requiredEdges+' required main links passed; '+findings.length+' non-sitemap placements (report-only).');
for(const owner of authorityByOwner)console.log(owner.route+': '+owner.bodySourcePages+' body source pages; '+owner.navigationOnlySourcePages+' navigation-only source pages.');
