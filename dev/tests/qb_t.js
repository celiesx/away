const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1400,height:900}});const errs=[];p.on('pageerror',e=>errs.push(String(e).slice(0,200)));
await p.goto('http://localhost:8765/preview-desktop.html',{waitUntil:'load'});await p.waitForTimeout(4000);
await p.evaluate(()=>{const Q=t=>{const q={select(){return q},single(){return q},in(){return q},eq(){return q},delete(){return q},update(){return q},upsert(){return Promise.resolve({})},insert(r){q.r=r;return q},then(f){return Promise.resolve({data:null,error:null}).then(f)}};return q};
window.plSB=()=>({from:Q,auth:{getSession:async()=>({data:{session:{access_token:'x'}}})}});window.plLoad=async()=>{PL.loaded=1;plDraw()};window.deskUid='u';sessionStorage.setItem('gate.plan.u','1');try{localStorage.setItem('pl.edit','1')}catch(e){};
PL.pages=[{id:'q',title:'quote test',sort:1,font:'mono',blocks:[{id:'t0',t:'text',h:'hello'}]},{id:'mw',title:'Monthly Wrap',icon:'✿',sort:2,blocks:[]}];PL.tasks=[];PL.sects=[];PL.loaded=1;PL.cur='q';window.PL_LIVE=true;openPlanner();wins.plan.querySelector('[data-max]').click()});
await p.waitForTimeout(800);
const R=[];const ok=(c,m)=>R.push((c?'OK   ':'FAIL ')+m);
const menuPick=async txt=>{await p.waitForTimeout(150);if(await p.locator('.plxm').count()){const it=p.locator('.plxm .plxmi',{has:p.locator('.plxmt',{hasText:new RegExp('^'+txt.replace(/[()+.]/g,'\\$&')+'$')})}).first();await it.dispatchEvent('mousedown');return}await p.waitForSelector('.ctxm, .ctx, .menu98',{timeout:3000}).catch(()=>{});const it=p.locator('text="'+txt+'"').last();await it.click()};
// add a quote box from the page's + add a block
await p.locator('.plpg > .pladdb').first().click();await p.waitForTimeout(200);
const hasQ=await p.locator('text="Quote box (holds stuff)"').count();ok(hasQ>0,'"Quote box (holds stuff)" is in the add menu, next to the old Quote ('+await p.locator('text="Quote"').count()+')');
await menuPick('Quote box (holds stuff)');await p.waitForTimeout(400);
ok(await p.locator('.bqbox .plqx').count()===1,'quote box shows up on the page');
await p.keyboard.type('To-do');await p.waitForTimeout(200);
// add a block inside it
await p.hover('.plqx');await p.locator('.plqxin > .pladdb').click();await p.waitForTimeout(200);
const inMenu=await p.evaluate(()=>[...document.querySelectorAll('body > div')].filter(d=>getComputedStyle(d).position==='fixed'||getComputedStyle(d).position==='absolute').map(d=>d.innerText).filter(s=>/Quote box/.test(s)).pop()||'');
ok(!/\bTabs\b/.test(inMenu)&&/columns/i.test(inMenu),'inside the box: Columns allowed, Tabs not');
await menuPick('Text');await p.waitForTimeout(300);await p.keyboard.type('prep for interview on 18th');
await p.hover('.plqx');await p.locator('.plqxin > .pladdb').click();await p.waitForTimeout(200);await menuPick('Toggle list');await p.waitForTimeout(300);
const st=await p.evaluate(()=>{const pg=PL.pages[0],q=pg.blocks.find(x=>x.t==='qbox');return {q:q&&q.h,kids:pg.blocks.filter(x=>x.tg===q.id).map(x=>x.t),inside:document.querySelectorAll('.plqxin > .plb').length,top:document.querySelectorAll('.plblocks > .plb').length}});
ok(st.kids.join()==='text,toggle'&&st.inside===2&&st.top===2,'blocks added inside stay inside '+JSON.stringify(st));
// colour: pink line + words
await p.hover('.plqxt');await p.locator('.bqbox > .plbh [data-b="drag"]').click();await p.waitForTimeout(200);await menuPick('pink line + words');await p.waitForTimeout(300);
const c1=await p.evaluate(()=>{const q=document.querySelector('.plqx');return [getComputedStyle(q).borderLeftColor,getComputedStyle(q.querySelector('.plqxt')).color,getComputedStyle(q.querySelector('.plqxin .plce')||q).color]});
ok(c1[0]==='rgb(193, 76, 138)'&&c1[1]==='rgb(193, 76, 138)','pink: line and quote words go pink '+c1);
await p.hover('.plqxt');await p.locator('.bqbox > .plbh [data-b="drag"]').click();await p.waitForTimeout(200);await menuPick('green background');await p.waitForTimeout(300);
const c2=await p.evaluate(()=>getComputedStyle(document.querySelector('.plqx')).backgroundColor);ok(c2==='rgb(237, 243, 236)','background colour works '+c2);
// menu closes on second click and click elsewhere
await p.hover('.plqxt');await p.locator('.bqbox > .plbh [data-b="drag"]').click();await p.waitForTimeout(200);const m1=await p.locator('text="bigger words"').count();await p.mouse.click(700,800);await p.waitForTimeout(200);const m2=await p.locator('text="bigger words"').count();
ok(m1===1&&m2===0,'options menu closes when clicking elsewhere');
// only the hovered inner block shows its bar
await p.hover('.plqxin > .plb >> nth=0');await p.waitForTimeout(150);
const bars=await p.evaluate(()=>[...document.querySelectorAll('.plbh')].filter(x=>getComputedStyle(x).display!=='none'&&getComputedStyle(x).opacity!=='0').map(x=>x.parentElement.className));
ok(bars.length===1&&/btext/.test(bars[0]),'hovering an inner line shows only its own controls '+JSON.stringify(bars));
// remove inner block
await p.locator('.plqxin > .plb >> nth=0').hover();await p.locator('.plqxin > .plb >> nth=0').locator(':scope>.plbh [data-b="drag"]').click();await p.waitForTimeout(200);await p.locator('.plnm >> text="Delete"').click();await p.waitForTimeout(300);
ok(await p.evaluate(()=>document.querySelectorAll('.plqxin > .plb').length)===1,'× removes a block from inside the box');
// nothing runs off
const off=await p.evaluate(()=>{const m=document.querySelector('.plmain');return m.scrollWidth-m.clientWidth});ok(off===0,'nothing runs off sideways');
// old quote still works
await p.locator('.plpg > .pladdb').first().click();await p.waitForTimeout(200);await menuPick('Quote');await p.waitForTimeout(300);await p.keyboard.type('old style');
ok(await p.evaluate(()=>getComputedStyle(document.querySelector('.bquote .plce')).fontStyle)==='italic','old Quote still there, still the italic one');
// note box (callout) holds stuff
await p.locator('.plpg > .pladdb').first().click();await p.waitForTimeout(200);await menuPick('Callout');await p.waitForTimeout(300);await p.keyboard.type('lucky girl syndrome');
const cbg0=await p.evaluate(()=>getComputedStyle(document.querySelector('.bcall .plcalw')).backgroundColor);
await p.hover('.plcalt');await p.waitForTimeout(150);await p.locator('.plcalin > .pladdb').click();await p.waitForTimeout(200);
const cm=await p.evaluate(()=>[...document.querySelectorAll('body > div')].map(d=>d.innerText).filter(s=>/Quote box/.test(s)).pop()||'');
ok(/columns/i.test(cm)&&!/\bTabs\b/.test(cm),'inside the note box: Columns allowed, Tabs not');
await menuPick('2 columns');await p.waitForTimeout(300);
await p.locator('.plcalin .plccol >> nth=0').hover();await p.locator('.plcalin .plccol >> nth=0').locator(':scope > .pladdb').click();await p.waitForTimeout(200);await menuPick('To-do list');await p.waitForTimeout(300);
await p.locator('.plcalin .plccol >> nth=1').hover();await p.locator('.plcalin .plccol >> nth=1').locator(':scope > .pladdb').click();await p.waitForTimeout(200);await menuPick('Quote box (holds stuff)');await p.waitForTimeout(300);await p.keyboard.type('math assessments');
const nest=await p.evaluate(()=>{const c=document.querySelector('.bcall'),pg=PL.pages[0],cal=pg.blocks.find(x=>x.t==='callout');return {cols:c.querySelectorAll('.plccol').length,todo:c.querySelectorAll('.plccol')[0].querySelectorAll(':scope>.plb').length,qb:c.querySelectorAll('.plccol')[1].querySelectorAll('.bqbox').length,inBg:c.querySelector('.plcalw').contains(c.querySelector('.plccs')),calT:cal&&cal.h,top:document.querySelectorAll('.plblocks > .plb').length,childBg:getComputedStyle(c.querySelector('.plccol .plb')).backgroundColor}});
ok(nest.cols===2&&nest.todo===1&&nest.qb===1&&nest.inBg,'note box holds 2 columns: to-do list left, quote box right, all inside the coloured box '+JSON.stringify(nest));
ok(cbg0!=='rgba(0, 0, 0, 0)','note box keeps its background '+cbg0);
await p.waitForTimeout(300);
await p.screenshot({path:'/tmp/claude-0/-home-claude/7749d2aa-cc8c-54ea-b1f8-bf449c2ad739/scratchpad/qb.png'});
const off2=await p.evaluate(()=>{const m=document.querySelector('.plmain');return m.scrollWidth-m.clientWidth});ok(off2===0,'still nothing runs off sideways');
await p.hover('.plcalin .plccol >> nth=1 >> .plqxt');await p.waitForTimeout(200);
const vis=await p.evaluate(()=>[...document.querySelectorAll('.pladdb')].filter(a=>getComputedStyle(a).opacity!=='0'&&getComputedStyle(a).display!=='none'&&a.closest('.plpg')&&a.getBoundingClientRect().height>0&&a.closest('.bcall')).map(a=>a.parentElement.className));
ok(vis.length===1&&/plqxin/.test(vis[0]),'hovering a box inside a column shows only that box\'s "+ add a block" '+JSON.stringify(vis));
console.log(R.join('\n'));console.log('errs',JSON.stringify(errs));await b.close()})();
