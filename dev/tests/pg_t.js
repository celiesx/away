const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1400,height:900}});const errs=[];p.on('pageerror',e=>errs.push(String(e).slice(0,200)));
await p.goto('http://localhost:8765/preview-desktop.html',{waitUntil:'load'});await p.waitForTimeout(4000);
await p.evaluate(()=>{const Q=t=>{const q={select(){return q},single(){return q},in(){return q},eq(){return q},delete(){return q},update(r){window._lastUp=r;return q},upsert(){return q},insert(r){q.r=r;return q},then(f,g){return Promise.resolve({data:q.r?Object.assign({id:'dup1'},q.r):null,error:null}).then(f,g)}};return q};
window.plSB=()=>({from:Q,auth:{getSession:async()=>({data:{session:{access_token:'x'}}})}});window.deskUid='u';sessionStorage.setItem('gate.plan.u','1');try{localStorage.setItem('pl.edit','0')}catch(e){}
PL.pages=[{id:'a',title:'notes page',sort:1,updated_at:new Date(Date.now()-3600e3).toISOString(),blocks:[{id:'x1',t:'text',h:'hello there friend'}]},{id:'b',title:'school',sort:2,blocks:[]}];PL.tasks=[];PL.sects=[];PL.money=[];PL.loaded=1;PL.cur='a';PL.edit=null;window.PL_LIVE=true;openPlanner();wins.plan.querySelector('[data-max]').click()});
await p.waitForTimeout(900);const ok=(c,m)=>console.log((c?'OK   ':'FAIL ')+m);
await p.hover('.pltitle');await p.waitForTimeout(250);await p.screenshot({path:'/tmp/cs/p1.png'});
ok((await p.$$eval('.pladdrow a',d=>d.map(x=>x.textContent))).join()==='Add icon,Add cover,Add comment','Add icon / Add cover / Add comment row');
await p.click('.pladdrow a:has-text("Add comment")');await p.waitForTimeout(250);await p.keyboard.type('remember the essay');await p.keyboard.press('Enter');await p.waitForTimeout(250);
ok(await p.evaluate(()=>PL.pages[0].opts.cmts[0].t==='remember the essay'&&!!document.querySelector('.plcmt p')),'comment saved and shown');
await p.click('[data-a="pfav"]');await p.waitForTimeout(200);ok(await p.evaluate(()=>PL.pages[0].fav===true),'star adds to favorites');
await p.click('[data-a="pmore"]');await p.waitForTimeout(250);await p.screenshot({path:'/tmp/cs/p2.png'});
ok((await p.$$eval('.plnm .plnmi b',d=>d.map(x=>x.textContent))).join('|')==='Copy page contents|Duplicate|Move to|Appearance & layout|Lock page|Move to Trash','page ··· menu');
await p.hover('.plnm .plnmi:has-text("Appearance")');await p.waitForTimeout(250);await p.click('.plnm[data-l="1"] .plnmi:has-text("Serif")');await p.waitForTimeout(200);ok(await p.evaluate(()=>PL.pages[0].font==='serif'),'font Serif');
await p.click('[data-a="pmore"]');await p.waitForTimeout(200);await p.hover('.plnm .plnmi:has-text("Appearance")');await p.waitForTimeout(250);await p.click('.plnm[data-l="1"] .plnmi:has-text("Small text")');await p.waitForTimeout(200);ok(await p.evaluate(()=>PL.pages[0].opts.small===true),'small text toggle');
await p.mouse.click(1300,800);await p.waitForTimeout(150);
await p.click('[data-a="pmore"]');await p.waitForTimeout(200);await p.click('.plnm .plnmi:has-text("Lock page")');await p.waitForTimeout(200);await p.mouse.click(1300,800);await p.waitForTimeout(200);ok(await p.evaluate(()=>!document.querySelector('.pleditb')&&!!document.querySelector('.pllkd')),'lock hides Edit and shows Locked');
await p.click('[data-a="pmore"]');await p.waitForTimeout(200);await p.click('[data-a="pmore"]');await p.waitForTimeout(200);ok(await p.locator('.plnm').count()===0,'··· again closes');
// sidebar
await p.hover('.plme');await p.click('.plcollapse');await p.waitForTimeout(350);await p.mouse.move(700,500);await p.waitForTimeout(200);await p.hover('.plsideopen');await p.waitForTimeout(350);await p.screenshot({path:'/tmp/cs/p3.png'});ok(await p.evaluate(()=>document.querySelector('.plw').classList.contains('peek')&&document.querySelector('.plside').getBoundingClientRect().width>200),'hover ☰ peeks the sidebar');
await p.mouse.move(900,600);await p.waitForTimeout(500);ok(await p.evaluate(()=>!document.querySelector('.plw').classList.contains('peek')),'moving away hides the peek');
await p.click('.plsideopen');await p.waitForTimeout(350);ok(await p.evaluate(()=>!document.querySelector('.plw').classList.contains('sideoff')),'click ☰ docks the sidebar');
console.log('errs',JSON.stringify(errs));await b.close()})();
