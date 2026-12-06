const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1400,height:900}});const errs=[];p.on('pageerror',e=>errs.push(String(e).slice(0,200)));
await p.goto('http://localhost:8765/preview-desktop.html',{waitUntil:'load'});await p.waitForTimeout(4000);
await p.evaluate(()=>{const Q=t=>{const q={select(){return q},single(){return q},in(){return q},eq(){return q},delete(){return q},update(){return q},upsert(){return Promise.resolve({})},insert(r){q.r=r;return q},then(f){return Promise.resolve({data:q.r?Object.assign({id:'n'+Date.now()},q.r):null,error:null}).then(f)}};return q};
window.plSB=()=>({from:Q,auth:{getSession:async()=>({data:{session:{access_token:'x'}}})}});window.plLoad=async()=>{PL.loaded=1;plDraw()};window.deskUid='u';sessionStorage.setItem('gate.plan.u','1');
const td=plDay();PL.pages=[{id:'a',title:'fall semester',sort:1,blocks:[{id:'tb',t:'table',cols:[{id:'n',n:'Assignment',ty:'title'},{id:'d',n:'Due',ty:'date'},{id:'c',n:'Class',ty:'select',o:[{n:'spanish',c:'pink'}]}],rows:[{v:{n:'essay 1',d:td,c:'spanish'}}]}]}];
PL.tasks=[{id:'1',title:'study group',day:td,at:'10:00',till:'11:30',colour:0},{id:'2',title:'dentist',day:td,at:'14:00',till:'15:00',colour:2},{id:'3',title:'mom bday',day:td,colour:1}];PL.labels=['home','work','school'];PL.sects=[];PL.money=[];PL.loaded=1;PL.cur='cal';PL.cview='week';window.PL_LIVE=true;openPlanner();wins.plan.querySelector('[data-max]').click()});
await p.waitForTimeout(900);await p.screenshot({path:'/tmp/cs/week.png'});
await p.evaluate(()=>{PL.cview='month';plDraw()});await p.waitForTimeout(400);await p.screenshot({path:'/tmp/cs/month.png'});
console.log('errs',JSON.stringify(errs));await b.close()})();
