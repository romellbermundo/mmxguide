const {chromium}=require('playwright'),assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const server=http.createServer((req,res)=>{
 const pathname=new URL(req.url,'http://localhost').pathname;
 const name=pathname.slice('/mmxguide/'.length)||'index.html';
 if(!pathname.startsWith('/mmxguide/') || !/^(?:[a-z0-9-]+\/)*[a-z0-9-]+\.[a-z]+$/.test(name) ||
    !fs.existsSync(path.join(root,name)) || !fs.statSync(path.join(root,name)).isFile()){
   res.writeHead(404);return res.end();
 }
 res.setHeader('Content-Type',({css:'text/css',js:'text/javascript',png:'image/png',svg:'image/svg+xml',webp:'image/webp',webmanifest:'application/manifest+json',html:'text/html; charset=utf-8'})[name.split('.').pop()]||'text/plain');
 res.end(fs.readFileSync(path.join(root,name)));
});
async function run(){
 const browser=await chromium.launch(process.env.MMX_BROWSER?{executablePath:process.env.MMX_BROWSER}:{});
 try{
 const context=await browser.newContext({viewport:{width:375,height:812}}),p=await context.newPage(),errors=[];
 p.on('response',r=>{if(r.status()>=400) errors.push(r.status()+' '+r.url())});
 p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(8000);
 const url='http://127.0.0.1:'+server.address().port+'/mmxguide/';
 await p.goto(url);
 const initial=await p.evaluate(()=>performance.getEntriesByType('resource').map(r=>new URL(r.name).pathname));
 assert.equal(initial.filter(n=>n.endsWith('.webp')).length,1,'Only one banner on first visit');
 assert.ok(!initial.some(n=>/\/portraits\/x[2-8]\/.*\.png$/.test(n)),'No hidden boss images at startup');
 await p.evaluate(()=>navigator.serviceWorker.ready);
 const cached=await p.evaluate(async()=> {
   const cache=await caches.open((await caches.keys()).find(k=>k.startsWith('mmxguide-offline-')));
   return (await cache.keys()).map(req=>new URL(req.url).pathname).sort();
 });
 const assets=JSON.parse(fs.readFileSync(path.join(root,'sw.js'),'utf8').match(/const assets = (\[[\s\S]*?\]);/)[1]);
 assert.deepEqual(cached,assets.map(src=>new URL(src,url).pathname).sort());
 await p.waitForFunction(()=>!!navigator.serviceWorker.controller);
 const toggleAll=()=>p.locator('.boss-clear,.collect-toggle').evaluateAll(nodes=>nodes.forEach(n=>n.click()));
 await toggleAll();
 await p.reload();
 assert.equal(await p.locator('[aria-pressed="true"]').count(),261);
 await toggleAll();
 await p.reload();
 assert.equal(await p.locator('[aria-pressed="true"]').count(),0);
 await p.evaluate(()=>{location.hash='x6'});
 await p.locator('[data-select-game="x6"][aria-current="page"]').waitFor();
 const game=i=>p.locator('[data-select-game="x'+i+'"]').click();
 const boss=p.locator('.game-panel:not([hidden]) .boss-clear').first(),item=p.locator('.game-panel:not([hidden]) .collect-toggle').first();
 for(let i=1;i<=8;i++){await game(i);await boss.click();await item.click()}
 assert.equal(await p.locator('.boss-clear,.collect-toggle').count(),261);
 assert.equal(await p.locator('[aria-pressed="true"]').count(),16);
 assert.equal(await p.locator('.transfer,#backup-file,#offline-note').count(),0);
 assert.equal(await p.locator('.cheat .cheat-art').count(),27);
 await context.setOffline(true);
 await p.goto(url+'index.html?offline=1#x3');await p.reload();assert.equal(await p.locator('[aria-current="page"]').innerText(),'X3');
 const reopened=await context.newPage();
 await reopened.goto(url+'?offline=1#x7');
 assert.equal(await reopened.locator('[aria-current="page"]').innerText(),'X7');
 await reopened.close();
 await p.goto(url+'?offline=1#x1');
 const logoPath=await p.locator('.wordmark image').getAttribute('href');
 assert.equal(logoPath,'./assets/branding/mega-man-x.svg');
 await p.evaluate(async src=>{
   const img=new Image();
   img.src=src;
   await img.decode();
   if(img.naturalWidth!==1144||img.naturalHeight!==400) throw Error('Offline SVG dimensions');
   const xml=await (await fetch(src)).text();
   const svg=new DOMParser().parseFromString(xml,'image/svg+xml');
   if(!svg.querySelector('path')||svg.querySelector('text,image,parsererror')) throw Error('Expected pure vector logo');
 },logoPath);
 for(const width of [320,360,375,390,412,1280]){
 await p.setViewportSize({width,height:812});
 for(let i=1;i<=8;i++){
 await game(i);assert.equal(await item.getAttribute('aria-pressed'),'true');assert.equal(await boss.getAttribute('aria-pressed'),'true');
 const banner=p.locator('header img:visible');
 assert.equal(await banner.count(),1);
 assert.equal(await banner.getAttribute('data-banner'),'x'+i);
 assert.equal(await banner.getAttribute('src'),'./assets/banners/x'+i+'.webp');
 await banner.evaluate(el=>el.decode());
 await p.locator('.game-panel:not([hidden]) img').evaluateAll(images=>Promise.all(images.map(img=>img.decode())));
 assert.equal(await banner.evaluate(el=>el.naturalWidth),1296);
 if(process.env.MMX_PREVIEW && width===320){
   await p.screenshot({path:process.env.MMX_PREVIEW+'/small-x'+i+'.png',fullPage:true});
 }
 if(process.env.MMX_PREVIEW && (width===375 || i===4)){
   if(width===375) await p.screenshot({path:process.env.MMX_PREVIEW+'/cards-x'+i+'.png',fullPage:true});
   await p.locator('header').screenshot({path:process.env.MMX_PREVIEW+'/x'+i+'-'+width+'.png'});
 }
 // The invisible touch area must work all the way to its edges.
 const missed=await p.locator('.game-panel:not([hidden]) .tip-key').evaluateAll(buttons=>{
   const misses=[];
   for(const key of buttons){
     key.scrollIntoView({block:'center',behavior:'instant'});
     const r=key.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
     for(const [dx,dy] of [[-16,0],[16,0],[0,-16],[0,16]]){
       if(document.elementFromPoint(x+dx,y+dy)!==key) misses.push([key.title,dx,dy]);
     }
   }
   window.scrollTo({top:0,behavior:'instant'});
   return misses;
 });
 assert.deepEqual(missed,[],'Tap edges at '+width+' on X'+i+': '+JSON.stringify(missed));
 const secrets=p.locator('.game-panel:not([hidden]) .cheats');
 const invalidSecrets=await secrets.locator('.cheat').evaluateAll(cards=>cards.filter(card=>{
   const img=card.querySelector('img'),title=card.querySelector('strong');
   return !img || !img.naturalWidth || img.width!==img.naturalWidth || img.height!==img.naturalHeight ||
     img.getBoundingClientRect().right>title.getBoundingClientRect().left || card.scrollWidth>card.clientWidth;
 }).map(card=>card.innerText));
 assert.deepEqual(invalidSecrets,[],'Secret art X'+i+' at '+width);
 if(process.env.MMX_PREVIEW && (width===320 || width===375 || width===1280)){
   await secrets.screenshot({path:process.env.MMX_PREVIEW+'/secrets-x'+i+'-'+width+'.png'});
 }
 const portraitErrors=await p.locator('.game-panel:not([hidden]) .boss-art').evaluateAll(images=>images.filter(img=>{
   const css=getComputedStyle(img);
   return css.borderRadius!=='3px'||css.boxShadow==='none'||css.width!=='28px'||css.height!=='31px'||css.objectFit!=='contain';
 }).map(img=>img.getAttribute('src')));
 assert.deepEqual(portraitErrors,[],'Portrait framing on X'+i+' at '+width);
 const bad=await p.evaluate(()=>{const panel=document.querySelector('.game-panel:not([hidden])');
 return [...panel.querySelectorAll('img')].some(e=>!e.naturalWidth)||document.documentElement.scrollWidth>innerWidth||[...panel.querySelectorAll('.route')].some(s=>new Set([...s.querySelectorAll('.stage')].map(e=>e.offsetLeft)).size!==2)});
 assert.equal(bad,false,'X'+i+' at '+width);
 }}
 const keys=p.locator('.tip-key');
 assert.equal(await keys.count(),106);
 assert.equal(await p.locator('.strategy:visible').count(),0);
 assert.equal(await p.locator('.fight-tip').count(),4);
 for(let i=1;i<=8;i++){
   await game(i);
   const targets=p.locator('.game-panel:not([hidden]) .tip-key');
   for(const button of [targets.first(),targets.last()]){
     const tip=p.locator('#'+await button.getAttribute('aria-controls'));
     await button.click();assert.ok(await tip.isVisible());
     assert.equal(await button.getAttribute('aria-expanded'),'true');
     await button.click();assert.ok(await tip.isHidden());
     await button.press('Enter');assert.ok(await tip.isVisible());
     await button.press('Escape');assert.ok(await tip.isHidden());
   }
   assert.equal(await boss.getAttribute('aria-pressed'),'true');
 }
 assert.deepEqual(errors,[]);console.log('PASS: 261 controls, saved marks, 27 illustrated secrets, offline navigation, images, tips and two columns for X1–X8 at 320/360/375/390/412/1280.');
 }finally{await browser.close()}
}
server.listen(0,'127.0.0.1',()=>run().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close()));
