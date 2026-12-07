const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1400,height:900}});const errs=[];p.on('pageerror',e=>errs.push(String(e).slice(0,300)));
await p.goto('http://localhost:8765/preview-desktop.html',{waitUntil:'load'});await p.waitForTimeout(4000);
await p.evaluate(()=>{window.plSB=()=>({from:()=>({select(){return this},upsert(){return Promise.resolve({})},update(){return this},eq(){return this},then(f){return Promise.resolve({data:null}).then(f)}})});window.deskUid='u';sessionStorage.setItem('gate.plan.u','1');
 PL.pages=[{id:'a',title:'Daily',sort:1,blocks:[{t:'text',id:'t1',v:'hello there'},{t:'h',hs:'1',id:'h1',v:'Big heading'},{t:'text',id:'t2',v:''},{t:'toggle',id:'tg',v:'a toggle',items:[''],open:1,bg:'none'}]},{id:'b',title:'Reading list',sort:2,blocks:[]}];PL.tasks=[];PL.sects=[];PL.loaded=1;PL.cur='a';window.PL_LIVE=true;openPlanner();wins.plan.querySelector('[data-max]').click()});await p.waitForTimeout(1200);
await p.evaluate(()=>{const w=document.querySelector('#w_plan .plw');if(w&&w.classList.contains('browse')){const e=[...document.querySelectorAll('#w_plan .pltopr a')].find(a=>/Edit/.test(a.textContent));e&&e.click()}});await p.waitForTimeout(400);console.log('browse?',await p.evaluate(()=>document.querySelector('#w_plan .plw').classList.contains('browse')));
const ok=(c,m)=>console.log((c?'OK   ':'FAIL ')+m);const BL=()=>p.evaluate(()=>JSON.parse(JSON.stringify(plPage('a').blocks)));
const tb=p.locator('.plb[data-bid="t1"]');const bb=await tb.boundingBox();await p.mouse.move(bb.x+60,bb.y+8);await p.waitForTimeout(300);
const hb=await p.evaluate(()=>{const h=document.querySelector('.plb[data-bid="t1"]>.plbh'),ce=document.querySelector('.plb[data-bid="t1"] .plce'),r=h.getBoundingClientRect(),c=ce.getBoundingClientRect(),lh=parseFloat(getComputedStyle(ce).lineHeight)||24;return {op:getComputedStyle(h).opacity,left:r.right<=c.left+2,dy:Math.round((r.top+r.height/2)-(c.top+lh/2))}});
ok(hb.op==='1'&&hb.left&&Math.abs(hb.dy)<=3,'handle shows on hover, left of the text, centered on the first line '+JSON.stringify(hb));
await p.mouse.move(bb.x-30,bb.y+10);await p.waitForTimeout(250);ok(await p.evaluate(()=>getComputedStyle(document.querySelector('.plb[data-bid="t1"]>.plbh')).opacity)==='1','handle stays while moving onto it');
await p.screenshot({path:'/tmp/cs/ed0.png',clip:{x:200,y:60,width:800,height:400}});
// slash in empty block
await p.click('.plb[data-bid="t2"] .plce');await p.keyboard.type('/');await p.waitForTimeout(300);ok(await p.locator('.plxm').count()===1,'/ opens the menu');
ok((await p.$$eval('.plxm .plxmh',d=>d.map(x=>x.textContent))).slice(0,3).join()==='Basic blocks,Layout,Media','menu has sections');
await p.screenshot({path:'/tmp/cs/ed1.png'});
await p.keyboard.type('h2');await p.waitForTimeout(200);ok(/Heading 2/.test(await p.locator('.plxmi.on').innerText()),'typing filters to Heading 2');await p.screenshot({path:'/tmp/cs/ed2.png'});
await p.keyboard.press('Enter');await p.waitForTimeout(400);let L=await BL();ok(L[2].t==='h'&&L[2].hs==='2'&&!L[2].v,'Enter turns the empty line into Heading 2 '+JSON.stringify(L[2]));
// slash with text -> color
await p.click('.plb[data-bid="t1"] .plce');await p.keyboard.press('End');await p.keyboard.type('/red');await p.waitForTimeout(250);await p.screenshot({path:'/tmp/cs/ed3.png'});await p.keyboard.press('Enter');await p.waitForTimeout(400);L=await BL();ok(L[0].tc==='#d44c47'&&L[0].v==='hello there','/red makes the text red and removes /red '+JSON.stringify(L[0]));
// escape
await p.click('.plb[data-bid="t1"] .plce');await p.keyboard.press('End');await p.keyboard.type('/');await p.waitForTimeout(200);await p.keyboard.press('Escape');await p.waitForTimeout(200);ok(await p.locator('.plxm').count()===0,'Escape closes the menu');await p.keyboard.press('Backspace');await p.waitForTimeout(200);
// plus handle
await p.hover('.plb[data-bid="h1"]');await p.click('.plb[data-bid="h1"]>.plbh [data-b="plus"]');await p.waitForTimeout(500);ok(await p.locator('.plxm').count()===1,'+ makes a new line and opens the menu');
await p.keyboard.type('table');await p.waitForTimeout(250);await p.keyboard.press('Enter');await p.waitForTimeout(500);L=await BL();ok(L[2].t==='table'&&L.length===5,'+ then "table" puts a table under the heading');
// @ mention
await p.click('.plb[data-bid="t1"] .plce');await p.keyboard.press('End');await p.keyboard.type(' @read');await p.waitForTimeout(300);ok(await p.locator('.plxm.plat .plxmi').count()===1,'@ shows pages');await p.keyboard.press('Enter');await p.waitForTimeout(400);L=await BL();ok(/data-pg="b"/.test(L[0].h||''),'@ link saved');
await p.click('.plb[data-bid="t1"] a.plmen');await p.waitForTimeout(300);ok(await p.evaluate(()=>PL.cur)==='b','clicking the page link opens it');await p.evaluate(()=>{PL.cur='a';plDraw()});await p.waitForTimeout(300);
// selection bar
await p.evaluate(()=>{const ce=document.querySelector('.plb[data-bid="t1"] .plce');const r=document.createRange();r.setStart(ce.firstChild,0);r.setEnd(ce.firstChild,5);const s=getSelection();s.removeAllRanges();s.addRange(r)});await p.waitForTimeout(300);
ok((await p.locator('.plrtb').innerText()).replace(/\s+/g,' ').trim().startsWith('Text'),'highlight bar starts with Text ▾');await p.screenshot({path:'/tmp/cs/ed4.png'});
await p.click('.plrtb [data-turn]');await p.waitForTimeout(250);await p.screenshot({path:'/tmp/cs/ed5.png'});await p.click('.plrtc [data-tk="h1"]');await p.waitForTimeout(400);L=await BL();ok(L[0].t==='h'&&L[0].hs==='1','Turn into › Heading 1 works');
await p.evaluate(()=>{const ce=document.querySelector('.plb[data-bid="t1"] .plce');const r=document.createRange();r.setStart(ce.firstChild,0);r.setEnd(ce.firstChild,5);const s=getSelection();s.removeAllRanges();s.addRange(r)});await p.waitForTimeout(300);
await p.click('.plrtb [data-rcol]');await p.waitForTimeout(250);await p.screenshot({path:'/tmp/cs/ed6.png'});await p.click('.plrtc [data-hc="#fbf3db"]');await p.waitForTimeout(300);L=await BL();ok(/background/.test(L[0].h||''),'Yellow background on highlighted words');
ok(await p.evaluate(()=>{const a=document.querySelector('.pltga');return a.getBoundingClientRect().width>=22}),'toggle arrow is bigger');
console.log('errs',JSON.stringify(errs));await b.close()})();
