const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1400,height:900}});const errs=[];p.on('pageerror',e=>errs.push(String(e).slice(0,200)));
await p.goto('http://localhost:8765/preview-desktop.html',{waitUntil:'load'});await p.waitForTimeout(4000);
await p.evaluate(()=>{const Q=t=>{const q={select(){return q},single(){return q},in(){return q},eq(){return q},delete(){return q},update(){return q},upsert(){return q},insert(r){q.r=r;return q},then(f,g){return Promise.resolve({data:null,error:null}).then(f,g)}};return q};
window.plSB=()=>({from:Q,auth:{getSession:async()=>({data:{session:{access_token:'x'}}})}});window.deskUid='u';sessionStorage.setItem('gate.plan.u','1');try{localStorage.setItem('pl.edit','1')}catch(e){}
const d=n=>{const x=new Date();x.setDate(x.getDate()+n);return plDay(x)};
PL.pages=[{id:'a',title:'Tasks',sort:1,blocks:[{id:'tb',t:'table',v:'Assignments',cols:[{id:'n',n:'Name',ty:'title'},{id:'s',n:'Status',ty:'select',st:1,o:[{n:'Not started',c:'gray'},{n:'In progress',c:'blue'},{n:'Done',c:'green'}]},{id:'d',n:'Due',ty:'date'}],rows:[{v:{n:'essay',s:'Not started',d:d(2)}},{v:{n:'quiz',s:'Done'}}]}]}];PL.tasks=[];PL.sects=[];PL.money=[];PL.loaded=1;PL.cur='a';window.PL_LIVE=true;openPlanner();wins.plan.querySelector('[data-max]').click()});
await p.waitForTimeout(900);const ok=(c,m)=>console.log((c?'OK   ':'FAIL ')+m);const B=()=>p.evaluate(()=>PL.pages[0].blocks[0]);
await p.click('[data-tt="settings"]');await p.waitForTimeout(200);await p.click('.plnm .plnmi:has-text("Conditional color")');await p.waitForTimeout(250);
await p.hover('.plnm .plnmi:has-text("New color setting")');await p.waitForTimeout(250);await p.click('.plnm[data-l="1"] .plnmi:has-text("Due")');await p.waitForTimeout(300);
let r=await p.evaluate(()=>[...document.querySelectorAll('.pltb tr')].map(t=>t.style.background));ok(r.filter(Boolean).length===1,'Due is not empty colours 1 row green '+JSON.stringify(r));await p.screenshot({path:'/tmp/cs/c1.png'});
await p.click('[data-tt="settings"]');await p.waitForTimeout(200);await p.click('.plnm .plnmi:has-text("Edit properties")');await p.waitForTimeout(250);await p.screenshot({path:'/tmp/cs/c2.png'});
await p.hover('.plnm .plnmi:has-text("Status")');await p.waitForTimeout(300);await p.screenshot({path:'/tmp/cs/c3.png'});
const inp=p.locator('.plnm[data-l="1"] .plnmin').last();await inp.click();await inp.type('Waiting');await inp.press('Enter');await p.waitForTimeout(250);r=await B();ok(r.cols[1].o.some(o=>o.n==='Waiting'),'add an option from Edit properties');
await p.mouse.click(1300,800);await p.waitForTimeout(150);await p.click('[data-tt="settings"]');await p.waitForTimeout(200);await p.click('.plnm .plnmi:has-text("Lock database")');await p.waitForTimeout(200);await p.mouse.click(1300,800);await p.waitForTimeout(200);
ok(await p.evaluate(()=>getComputedStyle(document.querySelector('.pltbnew2')).display==='none'),'lock hides New');
console.log('errs',JSON.stringify(errs));await b.close()})();
