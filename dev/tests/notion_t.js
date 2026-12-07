const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1400,height:900}});const errs=[];p.on('pageerror',e=>errs.push(String(e).slice(0,200)));
await p.goto('http://localhost:8765/preview-desktop.html',{waitUntil:'load'});await p.waitForTimeout(4000);
await p.evaluate(()=>{const Q=t=>{const q={select(){return q},single(){return q},in(){return q},eq(){return q},delete(){return q},update(){return q},upsert(){return Promise.resolve({})},insert(r){q.r=r;return q},then(f){return Promise.resolve({data:null,error:null}).then(f)}};return q};
window.plSB=()=>({from:Q,auth:{getSession:async()=>({data:{session:{access_token:'x'}}})}});window.plLoad=async()=>{PL.loaded=1;plDraw()};window.deskUid='u';sessionStorage.setItem('gate.plan.u','1');try{localStorage.setItem('pl.edit','1')}catch(e){};try{localStorage.removeItem('pl.edit')}catch(e){}
PL.pages=[{id:'a',title:'journal',sort:1,layout:3,blocks:[{id:'x1',t:'text',h:'left side'},{id:'x2',t:'text',h:'right side'},{id:'x3',t:'text',h:'third line'}]}];PL.tasks=[];PL.sects=[];PL.money=[];PL.loaded=1;PL.cur='a';window.PL_LIVE=true;openPlanner();wins.plan.querySelector('[data-max]').click()});
await p.waitForTimeout(800);const R=[];const ok=(c,m)=>console.log((c?'OK   ':'FAIL ')+m);
const vis=s=>p.evaluate(s=>[...document.querySelectorAll(s)].filter(x=>{const r=x.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(x).visibility!=='hidden'&&getComputedStyle(x).opacity!=='0'}).length,s);
await p.hover('.plb[data-bid=x1]');await p.waitForTimeout(150);
ok(await vis('.plbh')===0&&await vis('.pladdb')===0&&await vis('.pllay')===0,'browse mode (default): no handles, no "+ add a block", no layout row');
ok(await p.evaluate(()=>!document.querySelector('.pllay [data-lay]')),'the "layout 1/2/3 columns" options are gone');
await p.click('.plb[data-bid=x3] .plce');await p.keyboard.press('End');await p.keyboard.type(' typed');await p.waitForTimeout(300);
ok(await p.evaluate(()=>/third line typed/.test(PL.pages[0].blocks[2].h||PL.pages[0].blocks[2].v||document.querySelector('.plb[data-bid=x3] .plce').innerText)),'you can still type in browse mode');
await p.click('.pleditb');await p.waitForTimeout(300);
ok(await p.evaluate(()=>document.querySelector('.pleditb').textContent.trim()==='Done'&&!document.querySelector('.plw').classList.contains('browse')),'Edit switches to editing, button says Done');
await p.hover('.plb[data-bid=x1]');await p.waitForTimeout(150);
const hb=await p.evaluate(()=>{const h=document.querySelector('.plb[data-bid=x1]>.plbh'),r=h.getBoundingClientRect(),br=h.parentElement.getBoundingClientRect();return {left:r.right<=br.left+2,items:[...h.children].map(a=>a.dataset.b)}});
ok(hb.left&&hb.items.join()==='plus,drag','hovering shows just + and ⋮⋮ on the left, like Notion '+JSON.stringify(hb));
const y0=await p.evaluate(()=>document.querySelector('.plb[data-bid=x2]').getBoundingClientRect().top);await p.hover('.plb[data-bid=x1]');await p.waitForTimeout(150);const y1=await p.evaluate(()=>document.querySelector('.plb[data-bid=x2]').getBoundingClientRect().top);ok(y0===y1,'hovering doesn\'t shift anything');
await p.click('.plb[data-bid=x1]>.plbh [data-b=drag]');await p.waitForTimeout(200);
const menu=await p.evaluate(()=>document.querySelector('.plnm')&&document.querySelector('.plnm').innerText);ok(/Delete/.test(menu||'')&&/Duplicate/.test(menu)&&/Move up/.test(menu),'clicking ⋮⋮ opens the block menu');
await p.mouse.click(1300,850);await p.waitForTimeout(150);
await p.hover('.plb[data-bid=x1]');await p.click('.plb[data-bid=x1]>.plbh [data-b=plus]');await p.waitForTimeout(200);await p.waitForTimeout(300);await p.locator('.plxm .plxmi',{has:p.locator('.plxmt',{hasText:/^To-do list$/})}).first().dispatchEvent('mousedown');await p.waitForTimeout(300);
ok(await p.evaluate(()=>PL.pages[0].blocks[1].id!=='x2'),'+ adds a new block right under that one');
// drag x3 to the right side of x1 -> columns
await p.hover('.plb[data-bid=x3] .plce');await p.waitForTimeout(150);const g=await p.evaluate(()=>{const b=document.querySelector('.plb[data-bid=x3]');const h=b.querySelector(':scope>.plbh [data-b=drag]').getBoundingClientRect(),t=document.querySelector('.plb[data-bid=x1]').getBoundingClientRect();return {hx:h.left+h.width/2,hy:h.top+h.height/2,tx:t.right-10,ty:t.top+t.height/2}});
await p.mouse.move(g.hx,g.hy);await p.mouse.down();await p.mouse.move(g.hx+10,g.hy-5,{steps:3});console.log('DRG',await p.evaluate(()=>[!!document.querySelector('.drg'),getComputedStyle(document.querySelector('.plbdl')||document.body).display]));await p.mouse.move(g.tx,g.ty,{steps:12});await p.waitForTimeout(150);console.log('LN',await p.evaluate(()=>{const l=document.querySelector('.plbdl');return l&&l.style.cssText}));await p.mouse.up();await p.waitForTimeout(400);
const col=await p.evaluate(()=>{const B=PL.pages[0].blocks,C=B.find(z=>z.t==='cols');return C&&{r:C.r,kids:B.filter(z=>z.tg===C.id).map(z=>z.id+':'+z.tn)}});
ok(col&&col.kids.includes('x1:0')&&col.kids.includes('x3:1'),'dragging a block to the right edge of another makes 2 columns '+JSON.stringify(col));
// resize
await p.mouse.move(700,60);const hz=await p.evaluate(()=>{const h=document.querySelector('.plccrz').getBoundingClientRect();return {x:h.left+h.width/2,y:h.top+h.height/2}});console.log('HZ',JSON.stringify(hz),await p.evaluate(()=>{const h=document.querySelector('.plccrz').getBoundingClientRect();const el=document.elementFromPoint(h.left+h.width/2,h.top+h.height/2);return el&&el.className}));
await p.mouse.move(hz.x,hz.y);await p.mouse.down();await p.mouse.move(hz.x+120,hz.y,{steps:8});await p.mouse.up();await p.waitForTimeout(200);
const rr=await p.evaluate(()=>PL.pages[0].blocks.find(z=>z.t==='cols').r);ok(rr[0]>rr[1]+0.15,'dragging the line between columns resizes them '+JSON.stringify(rr));
// drag x3 back out below x2 -> columns go away
await p.hover('.plb[data-bid=x3] .plce');await p.waitForTimeout(150);const g2=await p.evaluate(()=>{const b=document.querySelector('.plb[data-bid=x3]');const h=b.querySelector(':scope>.plbh [data-b=drag]').getBoundingClientRect(),t=document.querySelector('.plb[data-bid=x2]').getBoundingClientRect();return {hx:h.left+h.width/2,hy:h.top+h.height/2,tx:t.left+t.width/2,ty:t.bottom-3}});
await p.mouse.move(g2.hx,g2.hy);await p.mouse.down();await p.mouse.move(g2.hx+5,g2.hy+8,{steps:3});await p.mouse.move(g2.tx,g2.ty,{steps:12});await p.mouse.up();await p.waitForTimeout(400);
ok(await p.evaluate(()=>!PL.pages[0].blocks.some(z=>z.t==='cols')&&PL.pages[0].blocks.every(z=>!z.tg)),'moving it back out leaves one column, so the columns go away like Notion');
const off=await p.evaluate(()=>{const m=document.querySelector('.plmain');return m.scrollWidth-m.clientWidth});ok(off===0,'nothing runs off sideways');
await p.click('.pleditb');await p.waitForTimeout(200);ok(await p.evaluate(()=>document.querySelector('.plw').classList.contains('browse')),'Done goes back to browse');
console.log(R.join('\n'));console.log('errs',JSON.stringify(errs));await b.close()})();
