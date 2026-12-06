const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1800,height:1100},deviceScaleFactor:1});const errs=[];p.on('pageerror',e=>errs.push(String(e).slice(0,200)));
await p.goto('http://localhost:8765/preview-desktop.html',{waitUntil:'load'});await p.waitForTimeout(6000);
await p.evaluate(()=>{window.deskUid='u-me';sessionStorage.setItem('gate.plan.u-me','1');window.plLoad=async()=>{PL.loaded=1;plDraw()};window.plSavePage=()=>{};window.plTaskSet=async(t,o)=>{Object.assign(t,o);plDraw()};
const d=n=>{const x=new Date();x.setDate(x.getDate()+n);return plDay(x)};PL.tasks=[{id:'a',title:'criterion D',day:d(0),done:false,cls:'theater',tag:'formative',tagc:'purple'},{id:'b',title:'essay',day:d(1),done:true}];
const tb={id:'tt',t:'table',v:'my interests',view:'gallery',gsz:'s'};tb.cols=[{id:'n',n:'Name',ty:'title'},{id:'d',n:'Date',ty:'date'},{id:'t',n:'Tag',ty:'select',o:[{n:'art',c:'pink'},{n:'life',c:'green'}]},{id:'k',n:'Done',ty:'check'},{id:'im',n:'Cover',ty:'image'}];
tb.rows=[{v:{n:'ux design',t:'art'}},{v:{n:'life skills',t:'life'}},{v:{n:'travel'}}];
PL.pages=[{id:'p',title:'p',layout:1,blocks:[tb,{id:'cb',t:'calb',v:'',st:'status'}]}];PL.loaded=1;PL.cur='p';window.PL_LIVE=true;openPlanner()});
await p.waitForTimeout(1200);await p.evaluate(()=>{const w=document.querySelector('#w_plan');w.style.width='1780px';w.style.left='5px';w.style.height='1080px';w.style.top='5px'});
const R=[];const ok=(n,v)=>{R.push((v?'OK   ':'FAIL ')+n);console.log((v?'OK   ':'FAIL ')+n)};const B=()=>p.evaluate(()=>PL.pages[0].blocks[0]);const menu=()=>p.evaluate(()=>[...document.querySelectorAll('.ctxm,.ctx,.ctxmenu,[class*=ctx] a,[class*=ctx] div')].map(x=>x.textContent).join('|').slice(0,300));
const closeMenus=async()=>{await p.keyboard.press('Escape');await p.mouse.click(1700,1050);await p.waitForTimeout(150)};
// gallery: »
await p.click('.btable [data-tt="tabs"]');await p.waitForTimeout(150);ok('» shows view tabs',await p.evaluate(()=>!!document.querySelector('.plgalw.tabs .pltvs a')));
await p.click('.btable .pltvs [data-tv="table"]');await p.waitForTimeout(150);ok('view tab switches to Table',(await B()).view==='table');
// table view: ⌄ menu
await p.click('.btable [data-tvd]');await p.waitForTimeout(150);const m1=await p.evaluate(()=>document.body.innerText.includes('Gallery view')&&document.body.innerText.includes('List view'));ok('⌄ opens view menu',m1);await closeMenus();
// filter
await p.click('.btable [data-tt="filter"]');await p.waitForTimeout(150);ok('filter menu opens',await p.evaluate(()=>document.body.innerText.includes('Tag: art')));
await p.evaluate(()=>{const it=[...document.querySelectorAll('body div,body a,body span')].find(x=>x.children.length===0&&x.textContent.trim()==='Tag: art');it&&it.click()});await p.waitForTimeout(150);
ok('filter applies (1 row shown)',await p.evaluate(()=>document.querySelectorAll('.pltb [data-topen]').length===1));
await p.click('.btable [data-tt="filter"]');await p.evaluate(()=>{const it=[...document.querySelectorAll('body div,body a,body span')].find(x=>x.children.length===0&&/show everything/.test(x.textContent));it&&it.click()});await p.waitForTimeout(150);
ok('filter clears',await p.evaluate(()=>document.querySelectorAll('.pltb [data-topen]').length===3));
// sort
await p.click('.btable [data-tt="sort"]');await p.evaluate(()=>{const it=[...document.querySelectorAll('body div,body a,body span')].find(x=>x.children.length===0&&x.textContent.trim()==='Name ↓');it&&it.click()});await p.waitForTimeout(150);
ok('sort Name ↓',await p.evaluate(()=>document.querySelector('.pltb [data-tx]').textContent==='ux design'));
// automations
await p.click('.btable [data-tt="auto"]');await p.evaluate(()=>{const it=[...document.querySelectorAll('body div,body a,body span')].find(x=>x.children.length===0&&/when Done is ticked/.test(x.textContent));it&&it.click()});await p.waitForTimeout(150);
await p.evaluate(()=>{const i=document.querySelector('.pltb [data-tk]');i.click()});await p.waitForTimeout(150);ok('⚡ tick Done fills date',await p.evaluate(()=>PL.pages[0].blocks[0].rows.some(r=>r.v.k&&r.v.d)));
// search
await p.click('.btable [data-tt="search"]');await p.waitForTimeout(100);await p.keyboard.type('trav');await p.waitForTimeout(200);ok('search filters',await p.evaluate(()=>document.querySelectorAll('.pltb [data-topen]').length===1));await p.keyboard.press('Escape');await p.waitForTimeout(150);
// expand
await p.click('.btable [data-tt="expand"]');await p.waitForTimeout(200);ok('expand opens big',await p.evaluate(()=>!!document.querySelector('.plbig .pltb')));await p.click('.plbig .plrowx');await p.waitForTimeout(150);
// settings
await p.click('.btable [data-tt="settings"]');await p.evaluate(()=>{const it=[...document.querySelectorAll('body div,body a,body span')].find(x=>x.children.length===0&&/show Date/.test(x.textContent));it&&it.click()});await p.waitForTimeout(150);ok('settings hides a column',(await B()).cols.find(c=>c.id==='d').hide===true);
// New + ⌄
const n0=(await B()).rows.length;await p.click('.btable .pltbnew2 [data-tnr]');await p.waitForTimeout(150);ok('New adds row',(await B()).rows.length===n0+1);
await p.click('.btable [data-tnm]');await p.waitForTimeout(150);ok('New ⌄ menu opens',await p.evaluate(()=>document.body.innerText.includes('New column')));await closeMenus();
// OPEN
await p.click('.pltb [data-topen]');await p.waitForTimeout(200);ok('OPEN shows row page',await p.evaluate(()=>!!document.querySelector('.plrowpg .plrowt')));await p.click('.plrowx');await p.waitForTimeout(150);
// gallery + New page card, list, board
await p.evaluate(()=>{PL.pages[0].blocks[0].view='gallery';plDraw()});await p.waitForTimeout(150);const g0=(await B()).rows.length;await p.click('.plgadd');await p.waitForTimeout(150);ok('gallery + New page adds',(await B()).rows.length===g0+1);
await p.evaluate(()=>{PL.pages[0].blocks[0].view='list';plDraw()});ok('list view draws',await p.evaluate(()=>document.querySelectorAll('.pltlr').length>2));
await p.evaluate(()=>{PL.pages[0].blocks[0].view='board';plDraw()});ok('board view draws',await p.evaluate(()=>document.querySelectorAll('.plbdc').length>=2));
// calendar tabs
for(const v of ['week','month']){await p.click('.bcalb [data-cbv="'+v+'"]');await p.waitForTimeout(150);ok('calendar '+v+' tab',await p.evaluate(v=>document.querySelector('.bcalb .plcbtabs a.on').dataset.cbv===v&&document.querySelectorAll('.bcalb .plcbd').length===(v==='week'?7:document.querySelectorAll('.bcalb .plcbd').length),v))}
await p.click('.bcalb .more');await p.waitForTimeout(150);ok('1 more… → Today',await p.evaluate(()=>document.querySelectorAll('.bcalb .plcbd').length===1));
await p.click('.bcalb [data-cb="1"]');await p.waitForTimeout(100);ok('› moves forward',await p.evaluate(()=>!document.querySelector('.bcalb .plcbd.td')));await p.click('.bcalb [data-cb="0"]');await p.waitForTimeout(100);ok('Today comes back',await p.evaluate(()=>!!document.querySelector('.bcalb .plcbd.td')));
await p.click('.bcalb [data-cbv="month"]');await p.waitForTimeout(150);await p.click('.bcalb [data-cbd="a"]');await p.waitForTimeout(150);ok('status click flips',await p.evaluate(()=>PL.tasks[0].done===true));
await p.click('.bcalb .plcbe[data-t="a"] b');await p.waitForTimeout(200);ok('event opens menu with icon/class/tag',await p.evaluate(()=>!!document.querySelector('.plevm .plevic')&&!!document.querySelector('.plevm .cl')));
await p.evaluate(()=>{const a=document.querySelector('.plevm [data-evi="✓"]');a&&a.click()});await p.waitForTimeout(150);ok('event icon set',await p.evaluate(()=>PL.tasks[0].icon==='✓'));await closeMenus();
await p.click('.bcalb [data-cb="open"]');await p.waitForTimeout(200);ok('Open in Calendar goes to calendar',await p.evaluate(()=>PL.cur==='cal'));
console.log('errors',errs);await b.close()})();
