// Run against a working preview or local build: node scripts/audit-hawalli-workshop-visual.mjs <base-url>
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import chromium from '@sparticuz/chromium';
import puppeteer from 'puppeteer-core';
const base=process.argv[2];
assert.ok(base && /^https?:\/\//.test(base),'Pass a working preview or local URL');
const browser=await puppeteer.launch({args:chromium.args,executablePath:process.env.CHROME_PATH||await chromium.executablePath(),headless:true});
const failures=[];
await fs.mkdir('hawalli-visual-evidence',{recursive:true});
try{
 const page=await browser.newPage();
 for(const width of [375,768,1440]){
  await page.setViewport({width,height:900,deviceScaleFactor:1});
  for(const [lang,route] of [['en','/location/hawalli'],['ar','/ar/computer-repair-hawalli']]){
   await page.goto(new URL(route,base).href,{waitUntil:'networkidle2',timeout:60000});
   await page.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.querySelectorAll('[data-flagship-workshop] img')].map(img=>{img.loading='eager';return img.decode().catch(()=>{});}));});
   const errors=await page.evaluate(({lang,width})=>{
    const root=document.querySelector('[data-flagship-workshop="5"]');
    if(!root)return ['missing flagship shell'];
    const errors=[];
    const rgb=s=>(s.match(/[\d.]+/g)||[]).map(Number);
    const lum=c=>c.slice(0,3).map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4;}).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0);
    const bg=el=>{for(let n=el;n;n=n.parentElement){const c=rgb(getComputedStyle(n).backgroundColor);if(c.length===3||c[3]===1)return c;}return [255,255,255];};
    const check=(el,label)=>{const a=lum(rgb(getComputedStyle(el).color)),b=lum(bg(el));const ratio=(Math.max(a,b)+.05)/(Math.min(a,b)+.05);if(!Number.isFinite(ratio)||ratio<4.5)errors.push(label+' contrast '+ratio.toFixed(2));};
    if(document.documentElement.scrollWidth>innerWidth+2)errors.push('horizontal overflow');
    if(lang==='ar'&&getComputedStyle(root).direction!=='rtl')errors.push('Arabic direction');
    for(const el of root.querySelectorAll('[data-hawalli-service] :is(h3,h4,p),[data-hawalli-ar-service] :is(h3,h4,p),[data-hawalli-problem],[data-hawalli-ar-problem],[data-hawalli-brand],[data-hawalli-ar-brand],[data-hawalli-area],[data-hawalli-ar-area],blockquote p,[data-hawalli-map-panel] :is(address,p,button,a),table th,table td')){
     if(el.getClientRects().length&&el.textContent.trim())check(el,el.textContent.trim().slice(0,50));
    }
    for(const grid of root.querySelectorAll('[data-hawalli-grid]')){
     const bounds=grid.getBoundingClientRect(),rows=new Map();
     for(const item of grid.children){const box=item.getBoundingClientRect();const key=Math.round(box.top);const row=rows.get(key)||[];row.push(box);rows.set(key,row);}
     for(const row of rows.values())if(Math.abs(Math.min(...row.map(x=>x.left))-bounds.left)>5||Math.abs(Math.max(...row.map(x=>x.right))-bounds.right)>5)errors.push('unbalanced grid '+grid.dataset.hawalliGrid);
    }
    const images=[...root.querySelectorAll('img')];if(images.some(img=>!img.naturalWidth))errors.push('unloaded image');
    if(new Set(images.map(img=>img.getAttribute('src'))).size!==images.length)errors.push('duplicate image URL');
    const map=root.querySelector('[data-hawalli-map-panel]');
    if(!map||map.querySelector('iframe')||!map.querySelector('[data-hawalli-directions]'))errors.push('map fallback or initial embed');
    const faq=root.querySelector('details[data-kcroc-faq-item]');if(faq){const summary=faq.querySelector('summary');check(summary,'FAQ question');faq.open=true;const answer=faq.querySelector('p');if(answer)check(answer,'FAQ answer');faq.open=false;}else errors.push('missing FAQ');
    return errors;
   },{lang,width});
   const toggle=await page.$('[data-hawalli-map-panel] button[aria-controls="hawalli-map-embed"]');
   if(toggle){await toggle.click();try{await page.waitForSelector('#hawalli-map-embed iframe',{timeout:5000});}catch{errors.push('map iframe did not mount');}await toggle.click();}else errors.push('missing map toggle');
   if(errors.length)failures.push({lang,width,errors});
   await page.screenshot({path:'hawalli-visual-evidence/'+lang+'-'+width+'.png',fullPage:true});
  }
 }
}finally{await browser.close();}
assert.deepEqual(failures,[],'Hawalli visual checks failed: '+JSON.stringify(failures));
console.log('Hawalli EN/AR visual checks passed at 375, 768 and 1440px. External map tiles still require manual verification.');
