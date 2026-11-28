// Run against a local build or Vercel preview: node scripts/audit-hp-brand-visual.mjs <base-url>
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import chromium from '@sparticuz/chromium';
import puppeteer from 'puppeteer-core';
const base=process.argv[2];
assert.ok(base && /^https?:\/\//.test(base),'Pass a preview or local site URL');
const browser=await puppeteer.launch({args:chromium.args,executablePath:process.env.CHROME_PATH||await chromium.executablePath(),headless:true});
const failures=[];
await fs.mkdir('hp-brand-visual-evidence',{recursive:true});
try {
 const page=await browser.newPage();
 for(const width of [375,768,1440]){
  await page.setViewport({width,height:900,deviceScaleFactor:1});
  for(const [lang,route] of [['en','/hp-laptop-repair-kuwait'],['ar','/ar/brands/hp-laptop-repair-kuwait']]){
   await page.goto(new URL(route,base).href,{waitUntil:'networkidle2',timeout:60000});
   await page.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.querySelectorAll('[data-brand-id="brand-hp"] img')].map(img=>{img.loading='eager';return img.decode().catch(()=>{});}));});
   const result=await page.evaluate(({lang,width})=>{
    const root=document.querySelector('[data-brand-id="brand-hp"]');
    if(!root)return ['missing HP root'];
    const errors=[];
    const rgb=s=>(s.match(/[\d.]+/g)||[]).map(Number);
    const lum=c=>c.slice(0,3).map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4;}).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0);
    const bg=el=>{for(let n=el;n;n=n.parentElement){const c=rgb(getComputedStyle(n).backgroundColor);if(c.length===3||c[3]===1)return c;}return [255,255,255];};
    const check=(el,label)=>{const a=lum(rgb(getComputedStyle(el).color)),b=lum(bg(el));const ratio=(Math.max(a,b)+.05)/(Math.min(a,b)+.05);if(!Number.isFinite(ratio)||ratio<4.5)errors.push(label+' contrast '+ratio.toFixed(2));};
    if(document.documentElement.scrollWidth>innerWidth+2)errors.push('page horizontal overflow');
    if(lang==='ar'&&getComputedStyle(root).direction!=='rtl')errors.push('Arabic direction');
    const tables=[...root.querySelectorAll('[data-kcroc-readable-table]')];
    if(lang==='en'&&tables.length!==2)errors.push('missing HP tables');
    for(const table of tables){for(const el of table.querySelectorAll('th,td'))check(el,el.textContent.trim().slice(0,60));const scroll=table.closest('[data-brand-table-scroll]');if(!scroll||scroll.tabIndex!==0||scroll.getBoundingClientRect().right>innerWidth+2)errors.push('table scroll region');}
    for(const grid of root.querySelectorAll('[data-brand-grid="4"],[data-brand-grid="8"]')){
     const cols=getComputedStyle(grid).gridTemplateColumns.split(' ').length;
     const expected=width>=1100&&grid.dataset.brandGrid==='4'?4:width>=768?2:1;
     if(cols!==expected)errors.push('adaptive grid '+grid.dataset.brandGrid+': '+cols+' vs '+expected);
    }
    const solo=root.querySelector('[data-brand-resources="solo"]');
    if(solo){const card=solo.querySelector('[data-brand-hardware-evidence]');if(!card||Math.abs(card.getBoundingClientRect().width-solo.getBoundingClientRect().width)>4)errors.push('orphaned hardware card');}
    const imgs=[...root.querySelectorAll('img')];if(imgs.some(i=>!i.naturalWidth))errors.push('unloaded image');
    if(new Set(imgs.map(i=>i.getAttribute('src'))).size!==imgs.length)errors.push('duplicate image');
    const faq=root.querySelector('details[data-kcroc-faq-item]');if(!faq)errors.push('missing FAQ');else{if(faq.open)errors.push('FAQ initially open');const summary=faq.querySelector('summary');check(summary,'FAQ question');faq.open=true;const answer=faq.querySelector('p');if(answer)check(answer,'FAQ answer');faq.open=false;}
    return errors;
   },{lang,width});
   if(result.length)failures.push({lang,width,errors:result});
   await page.screenshot({path:'hp-brand-visual-evidence/'+lang+'-'+width+'.png',fullPage:true});
  }
 }
} finally {await browser.close();}
assert.deepEqual(failures,[],'HP visual audit failures: '+JSON.stringify(failures));
console.log('HP EN/AR visual checks passed at 375, 768, 1440px.');
