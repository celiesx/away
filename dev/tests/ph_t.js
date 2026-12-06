const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1400,height:900}});const errs=[];p.on('pageerror',e=>errs.push(String(e).slice(0,200)));
await p.goto('http://localhost:8765/preview-desktop.html',{waitUntil:'load'});await p.waitForTimeout(4000);
await p.evaluate(()=>{const Q=t=>{const q={select(){return q},single(){return q},in(){return q},eq(){return q},delete(){return q},update(){return q},upsert(){return Promise.resolve({})},insert(r){q.r=r;return q},then(f){return Promise.resolve({data:null,error:null}).then(f)}};return q};
window.plSB=()=>({from:Q,auth:{getSession:async()=>({data:{session:{access_token:'x'}}})}});window.plLoad=async()=>{PL.loaded=1;plDraw()};window.deskUid='u';sessionStorage.setItem('gate.plan.u','1');try{localStorage.setItem('pl.edit','1')}catch(e){};
const cols=[0,1,2,3,4,5];PL.pages=[{id:'e',title:'Empty',sort:1,blocks:[{id:'e1',t:'text',h:''}]},
{id:'w',title:'Week',sort:2,blocks:[{id:'c',t:'cols',r:[1,1,1,1,1,1]},...cols.map(i=>({id:'h'+i,t:'h',hs:'3',h:'wednesday ☆',tg:'c',tn:i})),...cols.map(i=>({id:'x'+i,t:'text',mk:'todo',h:'',tg:'c',tn:i})),{id:'t2',t:'text',h:''},{id:'c2',t:'cols',r:[.5,.5]},{id:'y',t:'text',h:'left',tg:'c2',tn:0}]},
{id:'d',title:'assignments',icon:'📚',cover:'x.png',wide:true,sort:3,blocks:[{id:'tb',t:'table',v:'',dbp:1,title:'assignments',cols:[{id:'a',n:'Task',ty:'title'}],rows:[{v:{a:'hw'}}]}]},
{id:'f',title:'Front',icon:'🦋',cover:'x.png',sort:4,blocks:[{id:'i1',t:'image',v:'x.png',fw:1},{id:'i2',t:'image',v:'x.png',w:150},{id:'em',t:'embed',raw:1,v:'https://example.com/',w:300,h:100,fw:1}]}];
PL.tasks=[];PL.sects=[];PL.loaded=1;PL.cur='e';window.PL_LIVE=true;openPlanner();const w=wins.plan;w.querySelector('[data-max]').click()});
await p.waitForTimeout(800);
const R=[];const ok=(c,m)=>R.push((c?'OK   ':'FAIL ')+m);
const ph=sel=>p.evaluate(s=>{const e=document.querySelector(s);return e?getComputedStyle(e,'::before').content:'none'},sel);
ok((await ph('.plblocks>.plb.btext .plce'))!=='none'&&(await ph('.plblocks>.plb.btext .plce'))!=='""','new empty page still shows "write something…"');
await p.evaluate(()=>{PL.cur='w';plDraw()});await p.waitForTimeout(400);
ok((await ph('.plccol .btext .plce'))==='""'||(await ph('.plccol .btext .plce'))==='none','empty list items hide the hint until you click');
await p.click('.plccol .btext .plce');await p.waitForTimeout(150);
ok(/list item/.test(await ph('.plccol .btext .plce:focus')),'clicking into one shows "list item"');
const m=await p.evaluate(()=>{const cs=document.querySelector('.plccs.many'),pg=document.querySelector('.plpg'),mn=document.querySelector('.plmain');const r=cs.getBoundingClientRect(),q=pg.getBoundingClientRect(),n=mn.getBoundingClientRect();const hs=[...cs.querySelectorAll('.bh .plce')].map(h=>h.getBoundingClientRect().height);return {l:r.left-n.left,rr:n.left+mn.clientWidth-r.right,w:r.width,pw:q.width,hs,two:document.querySelectorAll('.plccs:not(.many)').length,sw:mn.scrollWidth-mn.clientWidth}});
ok(m.w>m.pw&&Math.abs(m.l-m.rr)<2&&m.sw===0,'6 columns use the window width, even on both sides, no sideways scroll '+JSON.stringify([Math.round(m.l),Math.round(m.rr),m.sw]));
ok(Math.max(...m.hs)<Math.min(...m.hs)*1.5,'"wednesday ☆" stays on one line '+m.hs.map(Math.round));
ok(m.two===1,'2-column rows stay inside the page');
await p.evaluate(()=>{PL.cur='d';plDraw()});await p.waitForTimeout(400);
const d=await p.evaluate(()=>{const pg=document.querySelector('.plpg'),i=document.querySelector('.plic .pltxtic').getBoundingClientRect(),t=document.querySelector('.pltitle').getBoundingClientRect();return {c:pg.className,i:[i.left,i.top,i.bottom],t:[t.left,t.top,t.bottom],tt:getComputedStyle(document.querySelector('.pltbh')).display}});
ok(/dbp/.test(d.c)&&d.i[0]<d.t[0]&&Math.abs((d.i[1]+d.i[2])/2-(d.t[1]+d.t[2])/2)<6,'database page: icon sits left of the title '+JSON.stringify(d));
ok(d.tt==='none','database page: no second title over the table');
await p.hover('.plic');await p.waitForTimeout(150);
const d2=await p.evaluate(()=>document.querySelector('.pltitle').getBoundingClientRect().left);ok(Math.abs(d2-d.t[0])<1,'hovering the icon does not shift the title');
await p.evaluate(()=>{PL.cur='f';plDraw()});await p.waitForTimeout(400);
const f=await p.evaluate(()=>{const c=document.querySelector('.plcover').getBoundingClientRect(),i=document.querySelector('.plic .pltxtic').getBoundingClientRect(),el=document.elementFromPoint(i.left+i.width/2,i.top+8);const ims=[...document.querySelectorAll('.bimg img')].map(x=>Math.round(x.getBoundingClientRect().width)),bw=document.querySelector('.bimg').getBoundingClientRect().width,ifr=document.querySelector('.plweb iframe').getBoundingClientRect().width;return {top:i.top<c.bottom&&i.bottom>c.bottom,hit:el&&el.closest('.plic')?1:0,ims,bw:Math.round(bw),ifr:Math.round(ifr)}});
ok(f.top&&f.hit,'page icon shows on top of the cover edge');
ok(f.ims[0]===f.bw&&f.ims[1]===150&&f.ifr===f.bw,'fill-width picture and embed fill, sized picture keeps 150px '+JSON.stringify(f));
console.log(R.join('\n'));console.log('errs',JSON.stringify(errs));await b.close()})();
