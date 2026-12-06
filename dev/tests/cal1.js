const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1400,height:900}});const errs=[];p.on('pageerror',e=>errs.push(String(e).slice(0,200)));
await p.goto('http://localhost:8765/preview-desktop.html',{waitUntil:'load'});await p.waitForTimeout(4000);
await p.evaluate(()=>{let n=0;const Q=t=>{const q={select(){return q},single(){return q},in(){return q},eq(){return q},delete(){return q},update(){return q},upsert(){return q},insert(r){q.r=r;return q},then(f,g){return Promise.resolve({data:q.r?Object.assign({id:'n'+(++n)},q.r):null,error:null}).then(f,g)}};return q};
window.plSB=()=>({from:Q,auth:{getSession:async()=>({data:{session:{access_token:'x'}}})}});window.plLoad=async()=>{PL.loaded=1;plDraw()};window.deskUid='u';sessionStorage.setItem('gate.plan.u','1');
const td=plDay();PL.pages=[{id:'a',title:'fall semester',sort:1,blocks:[{id:'tb',t:'table',cols:[{id:'n',n:'Assignment',ty:'title'},{id:'d',n:'Due',ty:'date'},{id:'c',n:'Class',ty:'select',o:[{n:'spanish',c:'pink'}]}],rows:[{v:{n:'essay 1',d:td,c:'spanish'}}]}]}];
PL.tasks=[{id:'1',title:'study group',day:td,at:'10:00',till:'11:30',colour:0},{id:'2',title:'dentist',day:td,at:'14:00',till:'15:00',colour:1},{id:'3',title:'mom bday',day:td,colour:1}];PL.labels=['school','work'];PL.sects=[];PL.money=[];PL.loaded=1;PL.cur='cal';PL.cview='week';PL.anc=null;window.PL_LIVE=true;openPlanner();wins.plan.querySelector('[data-max]').click()});
await p.waitForTimeout(900);const R=[];const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);await p.screenshot({path:'/tmp/cs/w1.png'});
// drag create in Mon column
const col=await p.evaluate(()=>{const d=document.querySelectorAll('.plwkd')[1].getBoundingClientRect();return {x:d.left+d.width/2,y:d.top}});
await p.mouse.move(col.x,col.y+34*3+5);await p.mouse.down();await p.mouse.move(col.x,col.y+34*4,{steps:4});await p.mouse.move(col.x,col.y+34*5+3,{steps:4});await p.screenshot({path:'/tmp/cs/drag.png'});await p.mouse.up();await p.waitForTimeout(300);
let r=await p.evaluate(()=>{const t=PL.tasks[PL.tasks.length-1];const m=document.querySelector('.plevm.apl');return {t:t.title,at:t.at,till:t.till,pop:!!m,foc:document.activeElement&&document.activeElement.className}});ok(r.t==='New Event'&&r.at==='10:00'&&r.till==='12:00'&&r.pop&&r.foc==='ti','drag 10–12 makes New Event + popover with title focused '+JSON.stringify(r));
await p.screenshot({path:'/tmp/cs/pop.png'});
await p.keyboard.type('chem lab');await p.keyboard.press('Enter');await p.waitForTimeout(100);
await p.click('.plevm .plds');await p.waitForTimeout(250);await p.screenshot({path:'/tmp/cs/pop2.png'});await p.click('.plevm .cl');await p.keyboard.type('chem');await p.click('.plevm .no');await p.keyboard.type('bring goggles');
await p.mouse.click(700,850);await p.waitForTimeout(200);
r=await p.evaluate(()=>{const t=PL.tasks[PL.tasks.length-1];return [t.title,t.cls,t.note,!!document.querySelector('.plevm')]});ok(r[0]==='chem lab'&&r[1]==='chem'&&r[2]==='bring goggles'&&!r[3],'title/class/notes saved, closes on outside click '+JSON.stringify(r));
// click event opens, click again closes
const ev=p.locator('.plblk[data-t="1"]');await ev.click();await p.waitForTimeout(150);ok(await p.locator('.plevm.apl').count()===1,'click event opens info');
await ev.click();await p.waitForTimeout(150);ok(await p.locator('.plevm.apl').count()===0,'clicking it again closes');
await ev.click();await p.waitForTimeout(150);
const pos=await p.evaluate(()=>{const m=document.querySelector('.plevm').getBoundingClientRect(),e=document.querySelector('.plblk[data-t="1"]').getBoundingClientRect();return {ml:m.left,er:e.right,inv:m.bottom<=innerHeight&&m.right<=innerWidth}});ok(pos.ml>pos.er&&pos.inv,'popover sits beside event, on screen '+JSON.stringify(pos));
// all-day toggle
await p.click('.plevm .plds');await p.waitForTimeout(250);await p.click('.plevm .plchk');await p.waitForTimeout(100);r=await p.evaluate(()=>{const t=PL.tasks.find(x=>x.id==='1');return [t.at,getComputedStyle(document.querySelector('.plevm .a')).display]});ok(r[0]==null&&r[1]==='none','all-day tick clears times '+JSON.stringify(r));
await p.click('.plevm .plchk');await p.waitForTimeout(100);r=await p.evaluate(()=>{const t=PL.tasks.find(x=>x.id==='1');return [t.at,t.till]});ok(r[0]==='10:00'&&r[1]==='11:30','untick puts times back '+JSON.stringify(r));
// calendar picker
await p.click('.plevm .plcsq');await p.waitForTimeout(150);const items=await p.$$eval('.mdrop div',d=>d.map(x=>x.textContent.trim()));ok(items.join()==='✓ school,work','calendar picker lists named calendars '+items);
await p.click('.mdrop div:has-text("work")');await p.waitForTimeout(150);r=await p.evaluate(()=>[PL.tasks.find(x=>x.id==='1').colour,!!document.querySelector('.plevm')]);ok(r[0]===1&&r[1],'picked work, popover still open '+r);
await p.keyboard.press('Escape');await p.waitForTimeout(100);ok(await p.locator('.plevm').count()===0,'Escape closes');
// right click empty slot
await p.mouse.click(col.x+150,col.y+34*8+5,{button:'right'});await p.waitForTimeout(150);const cm=await p.$$eval('.mdrop div',d=>d.map(x=>x.textContent));ok(cm.join()==='New Event,New All-Day Event','right-click empty: '+cm);
await p.click('.mdrop div:has-text("New Event")');await p.waitForTimeout(300);r=await p.evaluate(()=>{const t=PL.tasks[PL.tasks.length-1];return [t.at,t.till]});ok(r[0]==='15:00','right-click New Event at 3pm '+r);await p.keyboard.press('Escape');
// double click empty
await p.mouse.dblclick(col.x+300,col.y+34*12+5);await p.waitForTimeout(300);r=await p.evaluate(()=>{const t=PL.tasks[PL.tasks.length-1];return [t.at,t.till]});ok(r[0]==='19:00'&&r[1]==='20:00','double-click makes 1h event '+r);await p.keyboard.press('Escape');
// right click event
await p.click('.plblk[data-t="2"]',{button:'right'});await p.waitForTimeout(150);const em=await p.$$eval('.mdrop div',d=>d.map(x=>x.textContent.trim()));ok(em.includes('Delete')&&em.includes('Duplicate'),'right-click event menu '+em);await p.mouse.click(700,860);
// table event shows
ok(await p.locator('.plwka [data-tb]').count()===1,'table row "essay 1" shows in all-day');
await p.click('.plwka [data-tb]');await p.waitForTimeout(150);await p.screenshot({path:'/tmp/cs/tbpop.png'});ok(await p.locator('.plevm.tb').count()===1,'table event info opens');await p.keyboard.press('Escape');
// quick event
await p.click('.plqev');await p.waitForTimeout(150);await p.screenshot({path:'/tmp/cs/qe.png'});await p.keyboard.type('lunch with mia tomorrow at 1pm');await p.keyboard.press('Enter');await p.waitForTimeout(300);
r=await p.evaluate(()=>{const t=PL.tasks[PL.tasks.length-1],d=new Date();d.setDate(d.getDate()+1);return [t.title,t.day===plDay(d),t.at,t.till]});ok(r[0]==='lunch with mia'&&r[1]&&r[2]==='13:00'&&r[3]==='14:00','quick event parsed '+JSON.stringify(r));await p.keyboard.press('Escape');
await p.click('.plqev');await p.waitForTimeout(100);await p.click('.plqev');await p.waitForTimeout(100);ok(await p.locator('.plevm.qe').count()===0,'+ again closes quick event');
// sidebar calendars
await p.screenshot({path:'/tmp/cs/w2.png'});
await p.click('[data-a="caladd"]');await p.waitForTimeout(150);await p.keyboard.type('gym');await p.keyboard.press('Enter');await p.waitForTimeout(150);r=await p.evaluate(()=>PL.labels.slice());ok(r[2]==='gym','+ Add calendar → named gym '+r);
await p.dblclick('.plcalr[data-ci="1"] span');await p.keyboard.type('job');await p.keyboard.press('Enter');await p.waitForTimeout(100);ok(await p.evaluate(()=>PL.labels[1]==='job'),'double-click renames');
// month
await p.evaluate(()=>{PL.cview='month';plDraw()});await p.waitForTimeout(300);await p.screenshot({path:'/tmp/cs/m1.png'});
const cell=await p.evaluate(()=>{const d=new Date();d.setDate(d.getDate()+3);const c=document.querySelector('.plmd[data-k="'+plDay(d)+'"]').getBoundingClientRect();return {x:c.left+c.width/2,y:c.bottom-12}});
await p.mouse.dblclick(cell.x,cell.y);await p.waitForTimeout(300);r=await p.evaluate(()=>{const t=PL.tasks[PL.tasks.length-1];return [t.title,t.at,!!document.querySelector('.plevm.apl')]});ok(r[0]==='New Event'&&r[1]==null&&r[2],'month double-click → all-day New Event '+r);
await p.screenshot({path:'/tmp/cs/m2.png'});await p.keyboard.press('Escape');
console.log(R.join('\n'));console.log('errs',JSON.stringify(errs));await b.close()})();
