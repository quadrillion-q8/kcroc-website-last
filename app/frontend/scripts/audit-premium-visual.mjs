// Run after starting the built site or against a Vercel preview:
// node scripts/audit-premium-visual.mjs https://preview.example.com
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import chromium from '@sparticuz/chromium';
import puppeteer from 'puppeteer-core';
const base = process.argv[2];
assert.ok(base && /^https?:\/\//.test(base),'Pass a preview or local site URL');
const browser = await puppeteer.launch({args:chromium.args,executablePath:process.env.CHROME_PATH||await chromium.executablePath(),headless:true});
const failures=[];
await fs.mkdir('premium-visual-evidence',{recursive:true});
try {
 // Verify both MacBook screen quote paths without starting a call or sending a message.
 for (const locale of ['en','ar']) {
   const prefix = locale === 'ar' ? '/ar' : '';
   const route = prefix + '/macbook-screen-replacement-kuwait';
   const page = await browser.newPage();
   try {
     for (const width of [360,390,768,1024,1440]) {
       await page.setViewport({width,height:900});
       await page.goto(new URL(route,base).href,{waitUntil:'domcontentloaded'});
       await page.waitForSelector('[data-service-entity="srv-macbook-screen"]');
       await page.evaluate(() => document.fonts.ready);
       const result = await page.evaluate(() => {
         const hero = document.querySelector('[data-service-entity="srv-macbook-screen"]');
         const controls = [...hero.querySelectorAll('a')];
         return {
           overflow: document.documentElement.scrollWidth - innerWidth,
           actions: controls.map(a => [a.dataset.serviceAction,a.getAttribute('href')]),
           fits: controls.every(a => {
             const r = a.getBoundingClientRect();
             return r.left >= -1 && r.right <= innerWidth + 1 && r.height >= 43;
           })
         };
       });
       await page.screenshot({path:'premium-visual-evidence/macbook-screen-'+locale+'-'+width+'.png'});
       const links = Object.fromEntries(result.actions);
       const wa = new URL(links.whatsapp);
       if (result.overflow > 1 || !result.fits || links.booking !== prefix+'/book' ||
           links.call !== 'tel:+96555301913' || wa.origin !== 'https://wa.me' ||
           wa.pathname !== '/96555301913' || !wa.searchParams.get('text')) {
         failures.push({route,width,result});
       }
       console.log(JSON.stringify({route,width,quoteControls:result.fits,overflow:result.overflow}));
     }
   } finally { await page.close(); }
 }
 // Simulate an old HTML document whose Arabic route chunk has expired.
 // Block automatic reload so a second attempt cannot hide a broken fallback.
 const recovery = await browser.newPage();
 try {
   let failedChunks = 0;
   await recovery.evaluateOnNewDocument(() => {
     sessionStorage.setItem('kcroc:chunk-reload-attempted', '1');
     sessionStorage.setItem('kcroc:route-error-reload-at', String(Date.now()));
   });
   await recovery.setRequestInterception(true);
   recovery.on('request', request => {
     if (/\/ArabicCommercialPage-[^/]+\.js(?:\?|$)/.test(request.url())) {
       failedChunks++;
       return void request.abort('failed');
     }
     void request.continue();
   });
   await recovery.goto(new URL('/ar/laptop-screen-repair-kuwait', base).href, {waitUntil:'networkidle2'});
   assert.ok(failedChunks > 0, 'A real Arabic page chunk was blocked');
   await recovery.waitForSelector('main [data-screen-cost-guide-ar] a[href^="https://wa.me/"]', {visible: true});
   assert.match(await recovery.$eval('main h1', element => element.textContent), /شاشة/);
   assert.equal(await recovery.$$eval('[role="alert"]', elements => elements.filter(element =>
     /Updating the site|needs a refresh|Reload for the latest page/i.test(element.textContent) && !element.closest('[data-nosnippet]')
   ).length), 0, 'Recovery messages must be excluded from snippets');
 } finally {
   await recovery.close();
 }
 const page=await browser.newPage();
 // Use the centre of the visible control, away from sticky headers and
 // bottom bars. Wait for a real pointer target after layout changes.
 async function centreControl(tab, selector) {
   await tab.waitForSelector(selector, {visible:true,timeout:10000});
   await tab.$eval(selector, el => el.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'}));
   await tab.waitForFunction(sel => {
     const el = document.querySelector(sel);
     if (!el || el.disabled) return false;
     const rect = el.getBoundingClientRect();
     return el.contains(document.elementFromPoint(rect.x+rect.width/2, rect.y+rect.height/2));
   }, {timeout:10000}, selector);
 }

 const locationCount = 28; // 27 pickup areas and the Hawalli lab
 // Atlas smoke: exercise the hydrated filters as well as the initial layout.
 for(const width of [360,768,1440]){
  await page.setViewport({width,height:900,deviceScaleFactor:1});
  for(const route of ['/locations','/ar/locations']){
   const locale=route.startsWith('/ar')?'ar':'en';
   let stage='load';
   const expectCount = async count => {
     await page.waitForFunction(expected => document.querySelector('[data-atlas-result-count]')?.getAttribute('data-atlas-result-count') === String(expected), {timeout:10000}, count);
   };
   const reset = async () => {
     await centreControl(page,'.atlas-reset');
     await page.locator('.atlas-reset').setTimeout(10000).click();
     await expectCount(locationCount);
     assert.ok(await page.evaluate(() => document.querySelector('#atlas-query').value === '' && document.querySelector('#atlas-governorate').value === 'all'), 'Both filters should clear');
   };
   try {
    await page.goto(new URL(route,base).href,{waitUntil:'networkidle2',timeout:60000});
    await page.waitForSelector('[data-atlas-locale="'+locale+'"]');
    const layout=await page.evaluate(()=>{
     const root=document.querySelector('[data-atlas-locale]');
     const links=[...root.querySelectorAll('[data-directory-item]')];
     const photo=root.querySelector('[data-atlas-workshop] img');
     return {count:links.length,physical:links.filter(e=>e.dataset.atlasPhysical==='true').length,
       dir:getComputedStyle(root).direction,overflow:document.documentElement.scrollWidth-document.documentElement.clientWidth,
       shortLinks:links.filter(e=>e.getBoundingClientRect().height<44).length,
       photo:!!photo,photoFit:photo?getComputedStyle(photo).objectFit:null};
    });
    if(layout.count!==locationCount||layout.physical!==1||layout.dir!==(locale==='ar'?'rtl':'ltr')||layout.overflow>2||layout.shortLinks||!layout.photo||layout.photoFit!=='contain')failures.push({route,width,error:'Atlas layout regression',layout});
    await page.screenshot({path:'premium-visual-evidence/atlas-'+locale+'-'+width+'.png',fullPage:true});
    for (const slug of ['jabriya','bayan','rumaithiya']) {
      const expectedPath = (locale === 'ar' ? '/ar/computer-repair-' : '/location/') + slug;
      const href = await page.$eval('[data-directory-item="' + slug + '"]', link => link.getAttribute('href'));
      assert.equal(href, expectedPath, route + ' localized pickup link');
    }
    stage='search alias';
    await centreControl(page,'#atlas-query');
    await page.type('#atlas-query',locale==='ar'?'شرق':'Sharq');
    await expectCount(1);
    const matched=await page.$$eval('[data-directory-item]',els=>els.filter(e=>e.getClientRects().length>0).map(e=>e.getAttribute('data-directory-item')));
    if(matched.length!==1||matched[0]!=='kuwait-city')failures.push({route,width,error:'Atlas search alias',matched});
    stage='reset after alias';
    await reset();
    stage='governorate';
    await page.select('#atlas-governorate','ahmadi');
    await expectCount(5);
    stage='empty state';
    await centreControl(page,'#atlas-query');
    await page.type('#atlas-query','zz-no-match-zz');
    await expectCount(0);
    await page.waitForSelector('[data-atlas-empty]',{visible:true,timeout:10000});
    stage='reset after empty results';
    await reset();
    console.log(JSON.stringify({route,width,atlas:layout,search:'passed',filter:'passed',reset:'passed',empty:'passed'}));
   } catch (error) {
     const state = await page.evaluate(() => ({
       query:document.querySelector('#atlas-query')?.value,
       governorate:document.querySelector('#atlas-governorate')?.value,
       count:document.querySelector('[data-atlas-result-count]')?.getAttribute('data-atlas-result-count'),
       active:document.activeElement?.id,
     })).catch(()=>null);
     failures.push({route,width,stage,state,error:'Atlas interaction test: '+String(error)});
   }
  }
 }

 // Exercise the existing GA4 handoff without opening WhatsApp or sending
 // analytics traffic. Only the local preview can receive network requests.
 const board = await browser.newPage();
 try {
   await board.setRequestInterception(true);
   board.on('request', request => {
     const url = new URL(request.url());
     if (url.origin === new URL(base).origin || url.protocol === 'data:' || url.protocol === 'blob:') void request.continue();
     else void request.abort();
   });
   for (const width of [360,1440]) {
     await board.setViewport({width,height:900,deviceScaleFactor:1});
     for (const ar of [false,true]) {
       const route = (ar ? '/ar' : '') + '/motherboard-repair-kuwait';
       const action = '[data-service-entity="srv-motherboard"] a[data-service-action="whatsapp"]';
       try {
         await board.goto(new URL(route,base).href,{waitUntil:'networkidle2',timeout:60000});
         const original = await board.$eval(action,a=>a.href);
         const options = await board.$$eval('[data-board-enquiry] option',items=>items.map(el=>[el.value,el.textContent]));
         assert.equal(options.length,7);
         for (const [value,label] of [...options.slice(1),options[0],options[1]]) {
           await board.select('[data-board-enquiry]',value);
           const dest = new URL(await board.$eval(action,a=>a.href));
           assert.equal(dest.origin+dest.pathname,'https://wa.me/96555301913');
           if (value) assert.ok(dest.searchParams.get('text').includes(label),label);
           else assert.equal(dest.href,original);
         }
         await centreControl(board,action);
         await board.screenshot({path:'premium-visual-evidence/motherboard-'+(ar?'ar':'en')+'-'+width+'.png'});
         await board.$eval(action,el=>el.addEventListener('click',ev=>ev.preventDefault(),{once:true}));
         const events = () => board.evaluate(()=>Array.from(window.dataLayer||[]).filter(x=>x[0]==='event'&&x[1]==='whatsapp_click').map(x=>x[2]));
         assert.equal((await events()).length,0,'Choosing a symptom should not count as an enquiry');
         await board.click(action);
         const clicks = await events();
         assert.equal(clicks.length,1,'Expected exactly one GA4 WhatsApp handoff');
         assert.equal(clicks[0].cta_name,'service_hero_whatsapp_srv-motherboard'+(ar?'_ar':''));
         assert.equal(clicks[0].language,ar?'ar':'en');
         assert.ok(!JSON.stringify(clicks).includes('wa.me/'),'No message URL in event');
         console.log(JSON.stringify({route,width,symptoms:6,whatsappEvents:1}));
       } catch (error) { failures.push({route,width,error:'Motherboard enquiry: '+String(error)}); }
     }
   }
 } finally { await board.close(); }

 for(const width of [360,390,768,1024,1440,1920]){
  await page.setViewport({width,height:900,deviceScaleFactor:1});
  for(const [route,expected] of [['/blog/laptop-temperatures-kuwait-safe-cpu-gpu-temperatures',10],['/blog/why-is-my-laptop-so-slow',10],['/blog/intel-core-ultra-vs-amd-ryzen-ai',7]]){
   await page.goto(new URL(route,base).href,{waitUntil:'networkidle2',timeout:60000});
   const layout=await page.evaluate(()=>{
    const root=document.querySelector('[data-kcroc-contextual-editorial]');
    if(!root)return {error:'Missing contextual editorial shell'};
    const heroElement=root.querySelector('[data-kcroc-editorial-hero]');
    const bodyElement=root.querySelector('[data-kcroc-editorial-panel="article-body"]');
    if(!heroElement||!bodyElement)return {error:'Missing hero or body'};
    const hero=heroElement.getBoundingClientRect();
    const body=bodyElement.getBoundingClientRect();
    const centered=[...root.querySelectorAll('[data-kcroc-editorial-section]:not([data-kcroc-contextual-pair]) > [data-kcroc-section-copy]')].map(copy=>{
     const c=copy.getBoundingClientRect(),p=copy.parentElement.getBoundingClientRect();
     return Math.abs(c.left+c.width/2-p.left-p.width/2);
    });
    const author=root.querySelector('[data-kcroc-editorial-author]');
    return {alignment:bodyElement.contains(heroElement)?0:Math.abs(hero.left-body.left)+Math.abs(hero.right-body.right),centered,author:author?getComputedStyle(author).backgroundColor:null,overflow:document.documentElement.scrollWidth-innerWidth};
   });
   if(layout.error||layout.alignment>4||layout.centered.some(n=>n>4)||layout.overflow>2||layout.author!=='rgb(255, 255, 255)')failures.push({route,width,layout});
   // Exercise real scrolling and the one native disclosure, not only source markup.
   const sticky = await page.evaluate(async () => {
    const toc = document.querySelector('[data-kcroc-intelligent-sticky="true"]');
    const summary = toc?.querySelector('summary');
    const header = document.querySelector('header[data-premium-chrome="header"]');
    const links = [...(toc?.querySelectorAll('ol a[href^="#"]') ?? [])];
    if (!toc || !summary || !header || links.length < 3) return {error:'Missing sticky navigation or heading links'};
    const id = links[Math.floor(links.length / 2)].getAttribute('href').slice(1);
    const target = document.getElementById(id);
    if (!target) return {error:'Missing target heading'};
    const settle = () => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    target.scrollIntoView({block:'start',behavior:'instant'});
    await settle();
    const headerBottom = header.getBoundingClientRect().bottom;
    const top = toc.getBoundingClientRect().top;
    const targetTop = target.getBoundingClientRect().top;
    const active = toc.querySelector('[aria-current="location"]')?.getAttribute('href');
    summary.click();
    await settle();
    const ol = toc.querySelector('ol');
    const listHeight = ol.getBoundingClientRect().height;
    const listBottom = ol.getBoundingClientRect().bottom;
    const open = toc.open;
    summary.click();
    await settle();
    return {top,headerBottom,targetTop,active,expected:'#'+id,open,closed:!toc.open,listHeight,listBottom,viewport:innerHeight,position:getComputedStyle(toc).position};
   });
   if(sticky.error||sticky.position!=='sticky'||Math.abs(sticky.top-sticky.headerBottom-8)>4||sticky.targetTop<sticky.top+40||sticky.active!==sticky.expected||!sticky.open||!sticky.closed||sticky.listBottom>sticky.viewport||sticky.listHeight<=0)failures.push({route,width,sticky});
   // Check real rendered image geometry, including the standalone article.
   const imageFrames=await page.evaluate(async()=>{
    const images=[...document.querySelectorAll('[data-kcroc-contextual-visual] img,[data-kcroc-editorial-hero-image] img')];
    return Promise.all(images.map(async img=>{
     img.loading='eager';
     await img.decode().catch(()=>{});
     const style=getComputedStyle(img), box=img.getBoundingClientRect();
     const px=v=>parseFloat(v)||0;
     const w=box.width-px(style.borderLeftWidth)-px(style.borderRightWidth)-px(style.paddingLeft)-px(style.paddingRight);
     const h=box.height-px(style.borderTopWidth)-px(style.borderBottomWidth)-px(style.paddingTop)-px(style.paddingBottom);
     const native=img.naturalWidth/img.naturalHeight;
     const ratio=w/h;
     const diagram=img.getAttribute('src')?.endsWith('.svg')||img.dataset.kcrocVisualKind==='diagram';
     const mismatch=Math.abs(ratio/native-1);
     const hero=img.closest('[data-kcroc-editorial-hero-image]');
     const frame=hero?.getBoundingClientRect();
     return {src:img.getAttribute('src'),loaded:img.naturalWidth>0,fit:style.objectFit,mismatch,diagram,heroGap:frame?Math.abs(frame.width-box.width):0,padding:px(style.paddingLeft)+px(style.paddingRight)+px(style.paddingTop)+px(style.paddingBottom)};
    }));
   });
   for(const image of imageFrames){
    if(!image.loaded||image.padding>1||image.heroGap>4||!['cover','contain'].includes(image.fit)||!Number.isFinite(image.mismatch)||image.mismatch>(image.diagram ? .03 : .04))failures.push({route,width,error:'Editorial image frame regression',image});
   }
   const pairs=await page.$$('[data-kcroc-contextual-pair="true"]');
   if(pairs.length!==expected)failures.push({route,width,error:'Wrong contextual image count',actual:pairs.length,expected});
   for(const pair of pairs){
    await pair.evaluate(el=>el.scrollIntoView({block:'start',behavior:'instant'}));
    const result=await pair.evaluate(async el=>{
     const copy=el.querySelector('[data-kcroc-section-copy]');
     const figure=el.querySelector('[data-kcroc-contextual-visual]');
     const image=figure.querySelector('img');
     await image.decode().catch(()=>{});
     const c=copy.getBoundingClientRect(),f=figure.getBoundingClientRect();
     return {id:el.getAttribute('data-kcroc-editorial-section'),layout:el.getAttribute('data-kcroc-visual-layout'),loaded:image.naturalWidth>0,side:f.left>=c.right-2||f.right<=c.left+2,stack:f.top>=c.bottom-2,centered:Math.abs(f.left+f.width/2-(el.getBoundingClientRect().left+el.getBoundingClientRect().width/2))<=4,imageWidth:f.width,overflow:document.documentElement.scrollWidth-document.documentElement.clientWidth};
    });
    if(!result.loaded||result.overflow>2||!['inline','rail'].includes(result.layout)||(width>=1024&&result.layout==='rail'?!result.side:!result.stack)||(result.layout==='inline'&&!result.centered)||(width>=1440&&result.imageWidth<300))failures.push({route,width,result});
    await page.screenshot({path:'premium-visual-evidence/contextual-'+route.split('/').pop()+'-'+width+'-'+result.id+'.png'});
   }
  }
 }

 // Signature standalone layouts: exercise native navigation and geometry on real pages.
 for(const width of [390,1440]){
  await page.setViewport({width,height:900,deviceScaleFactor:1});
  for(const route of ['/blog/laptop-buying-guide-kuwait-2026','/blog/ar/laptop-buying-guide-kuwait-2026','/guides/bios-uefi-recovery-kuwait','/guides/ar/bios-uefi-recovery-kuwait','/guides/laptop-battery-warning-signs','/guides/why-is-my-laptop-so-hot','/blog/ar/how-often-clean-laptop-replace-thermal-paste-kuwait','/blog/laptop-repair-kuwait-2026','/blog/gaming-pc-cooling','/guides/dell-laptop-overheating','/guides/ar/dell-laptop-overheating','/guides/gamebar-presence-writer-fix','/guides/windows-10-end-of-support']){
   await page.goto(new URL(route,base).href,{waitUntil:'networkidle2',timeout:60000});
   const result=await page.evaluate(async()=>{
    const root=document.querySelector('[data-kcroc-signature-editorial]'),toc=root?.querySelector('[data-signature-toc]');if(!root||!toc)return {error:'Missing signature shell or TOC'};
    const links=[...toc.querySelectorAll('a[href^="#"]')];const target=document.getElementById(links[Math.floor(links.length/2)]?.getAttribute('href')?.slice(1));if(!target)return {error:'Missing target'};
    target.scrollIntoView({block:'start',behavior:'instant'});await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
    const summary=toc.querySelector('summary');summary.click();await new Promise(r=>requestAnimationFrame(r));const open=toc.open;summary.click();
    const geometry=await Promise.all([...root.querySelectorAll('[data-signature-visual] img, [data-signature-hero-image] img, img[data-signature-hero-image]')].map(async img=>{img.loading='eager';await img.decode().catch(()=>{});const b=img.getBoundingClientRect(),style=getComputedStyle(img);return {src:img.getAttribute('src'),loaded:img.naturalWidth>0,fit:style.objectFit,ratio:Math.abs((b.width/b.height)/(img.naturalWidth/img.naturalHeight)-1)};}));
    return {open,closed:!toc.open,position:getComputedStyle(toc).position,top:toc.getBoundingClientRect().top,header:document.querySelector('header[data-premium-chrome="header"]')?.getBoundingClientRect().bottom,overflow:document.documentElement.scrollWidth-innerWidth,geometry};
   });
   if(result.error||!result.open||!result.closed||result.position!=='sticky'||Math.abs(result.top-result.header-8)>5||result.overflow>2||result.geometry.some(x=>!x.loaded||!['cover','contain'].includes(x.fit)||!Number.isFinite(x.ratio)||x.ratio>.04))failures.push({route,width,signature:result});
   await page.screenshot({path:'premium-visual-evidence/signature-'+route.slice(1).replaceAll('/','-')+'-'+width+'.png'});
  }
 }
 for(const width of [390,1440]){
  await page.setViewport({width,height:900,deviceScaleFactor:1});
  for(const route of ['/msi-laptop-repair-kuwait','/ar/brands/msi-laptop-repair-kuwait','/location/kuwait-city','/ar/computer-repair-kuwait-city','/pricing','/ar/pricing']){
   await page.goto(new URL(route,base).href,{waitUntil:'networkidle2',timeout:60000});
   const result=await page.evaluate(()=>{
    const main=document.querySelector('main#main-content');
    if(!main)return {error:'Missing main landmark'};
    const parse=s=>(s.match(/[\d.]+/g)||[]).map(Number);
    const luminance=rgb=>rgb.slice(0,3).map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4}).reduce((sum,v,i)=>sum+v*[.2126,.7152,.0722][i],0);
    const background=el=>{
     for(let p=el;p;p=p.parentElement){
      const c=parse(getComputedStyle(p).backgroundColor);
      if(c.length>=3&&(c.length===3||c[3]===1))return c;
     }
     return [9,12,15];
    };
    const targets=[...main.querySelectorAll('[data-premium-model-chip],[data-brand-model],[data-location-problem-link] > span:not([aria-hidden]),[data-location-brand-link] > span,[data-location-problem-link]:not(:has(span:not([aria-hidden]))),[data-location-brand-link]:not(:has(span)),[data-premium-light-card] > span,[data-premium-light-card] > h3,[data-premium-light-card] > p,[data-premium-conversion] [data-premium-action],[data-pricing-visual] :is([data-premium-action],h1,h2,dt,dd),[data-brand-content] [aria-labelledby="core-repair-pillars"] a > span')].filter(el=>el.getClientRects().length);
    const contrast=targets.map(el=>{
     const a=luminance(parse(getComputedStyle(el).color)),b=luminance(background(el));
     return {label:el.textContent.trim().slice(0,90),ratio:(Math.max(a,b)+.05)/(Math.min(a,b)+.05)};
    });
    const gaps=[...main.querySelectorAll('[data-brand-content] > section + section,[data-kcroc-rollout^="location-"] > section[data-kcroc-editorial-panel] + section[data-kcroc-editorial-panel],[data-kcroc-rollout^="location-"] > div > section[data-kcroc-editorial-panel] + section[data-kcroc-editorial-panel]')].map(el=>el.getBoundingClientRect().top-el.previousElementSibling.getBoundingClientRect().bottom);
    return {premium:main.getAttribute('data-kcroc-premium'),contrast,gaps,overflow:document.documentElement.scrollWidth-innerWidth};
   });
   const pricing=route==='/pricing'||route==='/ar/pricing';
   if(result.error||result.premium!=='true')failures.push({route,width,error:result.error||'Wrong premium scope'});
   if(!result.error){
    if(result.contrast.length<2)failures.push({route,width,error:'Missing contrast targets'});
    if(!pricing&&result.gaps.length<1)failures.push({route,width,error:'Missing adjacent section spacing targets'});
    for(const c of result.contrast)if(c.ratio<4.5)failures.push({route,width,contrast:c});
    for(const gap of result.gaps)if(gap<20)failures.push({route,width,gap});
    if(result.overflow>2)failures.push({route,width,overflow:result.overflow});
   }
   if(!pricing&&!result.error){
    const name=route.replace(/^\//,'').replaceAll('/','-');
    const selectors=route.includes('msi-laptop')?['[data-premium-model-chip]','[data-premium-conversion]']:['[data-location-problem-link],[data-premium-light-card]','[data-location-brand-link],[data-premium-light-card]:nth-child(2)'];
    for(const [i,selector] of selectors.entries()){
     const target=await page.$(selector);
     if(!target)continue;
     await target.evaluate(el=>el.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'}));
     await page.screenshot({path:'premium-visual-evidence/'+name+'-'+width+'-'+i+'.png'});
    }
   }
   console.log(JSON.stringify({route,width,...result}));
  }
 }
 // Specialist thermal-page browser QA at both standard viewports and both languages.
 for(const width of [390,1440]){
  await page.setViewport({width,height:900,deviceScaleFactor:1});
  for(const route of ['/laptop-cleaning-thermal-paste-kuwait','/ar/laptop-cleaning-thermal-paste-kuwait']){
   await page.goto(new URL(route,base).href,{waitUntil:'networkidle2',timeout:60000});
   const result=await page.evaluate(()=>{
    const root=document.querySelector('[data-repair-expansion="laptop-cleaning-thermal-paste-kuwait"]');
    if(!root)return {error:'Thermal service layout missing'};
    const imgs=[...root.querySelectorAll('img[data-kcroc-service-photo]')].map(img=>img.getAttribute('src'));
    const cssTable=root.querySelector('.kcroc-thermal-table-scroll');
    const qa=[...root.querySelectorAll('details[data-kcroc-faq-item]')];
    const h1=[...root.querySelectorAll('h1')];
    const segments=[...root.querySelectorAll('[data-thermal-section]')].map(el=>el.getAttribute('data-thermal-section'));
    const modules=[...root.querySelectorAll('[data-thermal-module]')].map(el=>el.getAttribute('data-thermal-module'));
    const bg=el=>{
     for(let parent=el;parent;parent=parent.parentElement){
      const v=getComputedStyle(parent).backgroundColor;
      if(v&&v!=='rgba(0, 0, 0, 0)'&&v!=='transparent')return v;
     }
     return 'rgb(255, 255, 255)';
    };
    const rgb=s=>(s.match(/[\d.]+/g)||[]).map(Number);
    const lum=c=>c.slice(0,3).map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4}).reduce((sum,v,i)=>sum+v*[.2126,.7152,.0722][i],0);
    const contrast=['.kcroc-thermal-climate-grid p','.kcroc-thermal-table tbody td','.kcroc-thermal-price-primary p','.kcroc-thermal-price-value','.kcroc-thermal-extra-card p','.kcroc-thermal-scope-grid li','.kcroc-thermal-prep-grid li','.kcroc-thermal-fast-brief p','.kcroc-repair-faq-question'].map(sel=>{
     const el=root.querySelector(sel);if(!el)return {sel,ratio:0};
     const f=lum(rgb(getComputedStyle(el).color)),b=lum(rgb(bg(el)));
     return {sel,ratio:(Math.max(f,b)+.05)/(Math.min(f,b)+.05)};
    });
    return {dir:root.getAttribute('dir'),h1:h1.length,faqs:qa.length,images:imgs,segments,modules,
      tableOverflow:cssTable?cssTable.scrollWidth>cssTable.clientWidth:false,
      pageOverflow:document.documentElement.scrollWidth-window.innerWidth,contrast};
   });
   if(result.error||result.dir!==(route.startsWith('/ar/')?'rtl':'ltr')||result.h1!==1||result.faqs!==12||result.images?.length!==2||new Set(result.images).size!==2||result.segments?.length!==3||result.modules?.length!==5||result.pageOverflow>2){
    failures.push({route,width,error:'Thermal-page layout/RTL/FAQ/image/overflow regression',result});
   }
   for(const c of result.contrast||[])if(c.ratio<4.5)failures.push({route,width,error:'Thermal-page text contrast',contrast:c});
   const target=await page.$('.kcroc-thermal-table-scroll');
   if(target){
    await target.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));
    await page.screenshot({path:'premium-visual-evidence/thermal-'+(route.startsWith('/ar/')?'ar':'en')+'-'+width+'.png'});
   }
   console.log(JSON.stringify({route,width,thermalPageVisual:result}));
  }
 }
 // Service Expansion 2.0 Phase 1B: check each commercial twin in a real browser.
 for(const width of [390,768,1440]){
  await page.setViewport({width,height:900,deviceScaleFactor:1});
  for(const slug of ['windows-installation-kuwait','macbook-keyboard-trackpad-replacement-kuwait','gaming-pc-cleaning-kuwait','laptop-charger-replacement-kuwait']){
   for(const prefix of ['','/ar']){
    const route=prefix+'/'+slug;
    await page.goto(new URL(route,base).href,{waitUntil:'networkidle2',timeout:60000});
    const result=await page.evaluate(async()=>{
     const root=document.querySelector('[data-expansion-premium-layout="true"]');
     if(!root)return {error:'Missing premium service layout'};
     const images=await Promise.all([...root.querySelectorAll('img[data-kcroc-service-photo]')].map(async img=>{
      img.loading='eager';await img.decode().catch(()=>{});
      const box=img.getBoundingClientRect();
      return {src:img.getAttribute('src'),loaded:img.naturalWidth>0,ratioError:Math.abs((box.width/box.height)/(img.naturalWidth/img.naturalHeight)-1)};
     }));
     const faq=root.querySelector('details[data-kcroc-faq-item]');
     const summary=faq?.querySelector('summary');
     let faqWorks=false;
     if(summary){const initial=faq.open;summary.click();const changed=faq.open!==initial;summary.click();faqWorks=changed&&faq.open===initial;}
     return {dir:root.getAttribute('dir'),images,overflow:document.documentElement.scrollWidth-innerWidth,h1:root.querySelectorAll('h1').length,faqWorks,
      scenarios:root.querySelectorAll('[data-expansion-premium="decision"] article').length,
      handover:root.querySelectorAll('[data-expansion-premium="handover"] article').length};
    });
    if(result.error||result.dir!==(prefix?'rtl':'ltr')||result.h1!==1||result.overflow>2||!result.faqWorks||result.scenarios!==3||result.handover!==4||result.images?.length!==3||new Set(result.images?.map(x=>x.src)).size!==3||result.images?.some(x=>!x.loaded||!Number.isFinite(x.ratioError)||x.ratioError>.05))failures.push({route,width,expansion:result});
    for(const [label,selector] of [['hero','.kcroc-repair-hero'],['decision','[data-expansion-premium="decision"]'],['handover','[data-expansion-premium="handover"]']]){
     const target=await page.$(selector);
     if(target){await target.evaluate(el=>el.scrollIntoView({block:'start',behavior:'instant'}));await page.screenshot({path:'premium-visual-evidence/expansion-'+route.slice(1).replaceAll('/','-')+'-'+width+'-'+label+'.png'});}
    }
    console.log(JSON.stringify({route,width,expansion:result}));
   }
  }
 }
 // Phase 7G.2: verify actual shared chrome on both home languages.
 for(const width of [390,1440]){
  await page.setViewport({width,height:900,deviceScaleFactor:1});
  for(const route of ['/','/ar']){
   await page.goto(new URL(route,base).href,{waitUntil:'networkidle2',timeout:60000});
   // Expand hidden service cards to verify the hydrated DOM as well as SSG.
   const expand=await page.$('button[aria-controls="homepage-services-grid"]');
   if(expand){
    await page.waitForFunction(()=>!!document.querySelector('button[aria-controls="homepage-services-grid"]'));
    await expand.evaluate(el=>el.click());
    await page.waitForFunction(()=>document.querySelector('button[aria-controls="homepage-services-grid"]')?.getAttribute('aria-expanded')==='true',{timeout:10000});
    const coverage=await page.evaluate(()=>{
      const cards=[...document.querySelectorAll('#homepage-services-grid a')];
      const gridCount=document.querySelectorAll('#homepage-services-grid a').length;
      const missing=cards.filter(card=>card.querySelectorAll('img').length!==1).map(card=>card.getAttribute('href'));
      const googleMark='img[src="/images/google-g-full-color.webp"][alt=""]:not([srcset])';
      const heroMarks=document.querySelectorAll('[data-home-locale] [aria-labelledby="home-hero-heading"] a[href="#google-reviews"] '+googleMark);
      const reviewMarks=document.querySelectorAll('[data-home-locale] #google-reviews .google-reviews-badge '+googleMark);
      const repeatedGoogleAttribution=heroMarks.length===1&&reviewMarks.length===1&&!heroMarks[0].closest('picture')?heroMarks[0]:null;
      const images=[...document.querySelectorAll('[data-home-locale] img')].filter(img=>img!==repeatedGoogleAttribution).map(img=>(img.getAttribute('src')||'').split(/[?#]/)[0].replace(/\.w\d+(?=\.[a-z]+$)/i,'')).filter(Boolean);
      const repeated=images.filter((src,i)=>images.indexOf(src)!==i);
      return {gridCount,missing,repeated:[...new Set(repeated)]};
    });
    if(coverage.gridCount<15||coverage.missing.length||coverage.repeated.length)failures.push({route,width,error:'Expanded homepage card photography',coverage});
    console.log(JSON.stringify({route,width,homepagePhotoCoverage:coverage}));
    await expand.evaluate(el=>el.click());
   }else failures.push({route,width,error:'Missing homepage services expansion control'});
   const header=await page.evaluate(()=>{
    const el=document.querySelector('header[data-premium-chrome="header"]');
    const footer=document.querySelector('footer[data-premium-chrome="footer"]');
    const booking=el?.querySelector('[data-premium-header-booking]');
    const sub=booking?.querySelector('[data-premium-booking-subtitle]');
    const rgb=s=>(s.match(/[\d.]+/g)||[]).map(Number);
    const lum=a=>a.slice(0,3).reduce((sum,v,i)=>{v/=255;return sum+(v<=.04045?v/12.92:((v+.055)/1.055)**2.4)*[.2126,.7152,.0722][i]},0);
    let contrast=null,foreground=null,backgroundColor=null,backgroundImage=null;
    if(sub&&booking?.getClientRects().length){
      foreground=getComputedStyle(sub).color;
      backgroundColor=getComputedStyle(booking).backgroundColor;
      backgroundImage=getComputedStyle(booking).backgroundImage;
      const fg=rgb(foreground),bg=rgb(backgroundColor);
      if(fg.length>=3&&bg.length>=3&&(bg.length===3||bg[3]===1)&&backgroundImage==='none'){
        const a=lum(fg),b=lum(bg);
        contrast=(Math.max(a,b)+.05)/(Math.min(a,b)+.05);
      }
    }
    return {present:!!el,footer:!!footer,href:booking?.getAttribute('href'),contrast,foreground,backgroundColor,backgroundImage,rtl:el?.getAttribute('dir'),overflow:el?el.scrollWidth-el.clientWidth:999};
   });
   if(!header.present||!header.footer||header.href!==(route==='/ar'?'/ar/book':'/book')||header.overflow>2|| (route==='/ar'&&header.rtl!=='rtl'))failures.push({route,width,header});
   if(width===1440&&(!Number.isFinite(header.contrast)||header.contrast<4.5))failures.push({route,width,error:'Header booking contrast',header});
   if(width===390){
    // The drawer mounts on demand. aria-controls only exists while its target is mounted.
    const toggle='header[data-premium-chrome="header"] button.kc-burger[aria-haspopup="dialog"]';
    const trigger=await page.waitForSelector(toggle,{visible:true,timeout:10000});
    assert.equal(await trigger.evaluate(el=>el.getAttribute('aria-expanded')),'false',route+' menu initially closed');
    await trigger.click();
    const drawer=await page.waitForSelector('dialog#mobile-nav-panel[open][data-premium-chrome="mobile-menu"]',{visible:true,timeout:10000});
    await drawer.evaluate(el=>Promise.all(el.getAnimations().map(animation=>animation.finished)));
    assert.ok(await drawer.evaluate(el=>el.scrollWidth<=el.clientWidth+2),route+' drawer horizontal overflow');
    assert.ok(await trigger.evaluate(el=>el.getAttribute('aria-expanded')==='true' &&
      el.getAttribute('aria-controls')==='mobile-nav-panel' &&
      document.getElementById('mobile-nav-panel')?.contains(document.activeElement)),route+' menu state and focus');
    await page.screenshot({path:'premium-visual-evidence/home-'+(route==='/ar'?'ar':'en')+'-mobile-menu.png'});
    await page.keyboard.press('Escape');
    await page.waitForFunction(selector=>!document.querySelector('#mobile-nav-panel[open]') &&
      document.activeElement?.matches(selector+'[aria-expanded="false"]'),{timeout:10000},toggle);
   }else{
    const trigger=await page.$('header nav button[aria-controls^="mega-menu-"]');
    if(!trigger){failures.push({route,width,error:'Missing desktop mega menu trigger'});continue;}
    await trigger.evaluate(el=>el.click());
    await page.waitForSelector('[data-premium-chrome="mega-menu"]',{timeout:10000});
    await page.screenshot({path:'premium-visual-evidence/home-'+(route==='/ar'?'ar':'en')+'-mega-menu.png'});
    await page.keyboard.press('Escape');
   }
   console.log(JSON.stringify({route,width,chrome:header}));
  }
 }
}finally{await browser.close();}
assert.equal(failures.length,0,JSON.stringify(failures,null,2));
console.log('Premium visual smoke checks passed.');
