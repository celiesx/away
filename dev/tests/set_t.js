const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1100,height:800},deviceScaleFactor:2});const errs=[];p.on('pageerror',e=>errs.push(String(e).slice(0,200)));
await p.goto('http://localhost:8765/preview-desktop.html',{waitUntil:'load'});await p.waitForTimeout(4000);
await p.evaluate(()=>openSettings());await p.waitForTimeout(800);
const shots=[];const R=[];const ok=(c,m)=>R.push((c?'OK   ':'FAIL ')+m);
const ref=await p.evaluate(()=>{const s=getComputedStyle(document.querySelector('#w_set .sped'));return [s.backgroundImage.slice(0,40),s.borderTopColor,s.borderRadius,s.fontSize]});
for(const t of ['gen','snd','prv','misc']){await p.click('#w_set .sptabs [data-t='+t+']');await p.waitForTimeout(400);
 const bs=await p.evaluate(()=>[...document.querySelectorAll('#w_set .sppane button')].map(x=>{const s=getComputedStyle(x);return x.textContent.trim()+'|'+[s.backgroundImage.slice(0,40),s.borderTopColor,s.borderRadius,s.fontSize].join(',')}));
 const bad=bs.filter(x=>x.split('|')[1]!==ref.join(','));ok(!bad.length,t+' tab: every button matches Edit profile… '+(bad.length?JSON.stringify(bad):bs.length+' buttons'));
 await p.locator('#w_set').screenshot({path:'/tmp/set_'+t+'.png'})}
console.log(R.join('\n'));console.log('errs',JSON.stringify(errs));await b.close()})();
