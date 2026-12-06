const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:+(process.env.W||1400),height:900}});const errs=[];p.on('pageerror',e=>errs.push(String(e).slice(0,200)));
await p.goto('http://localhost:8765/preview-desktop.html',{waitUntil:'load'});await p.waitForTimeout(4000);
await p.evaluate(()=>{window.deskUid='u';window.plLoad=async()=>{PL.loaded=1;PL.pages=PL.pages||[];plDraw()};sessionStorage.setItem('gate.plan.'+(window.deskUid||''),'1')});
const R=[];const ok=(c,m)=>R.push((c?'OK   ':'FAIL ')+m);
const icons=await p.evaluate(()=>[...document.querySelectorAll('*')].filter(e=>e.children.length<3&&/^Planner$/.test((e.textContent||'').trim())).map(e=>e.className+'|'+e.tagName).slice(0,6));
console.log('ICONS',JSON.stringify(icons));
const ic=p.locator('.di, .dicon, .icon').filter({hasText:/^Planner$/}).first();
if(await ic.count()){await ic.dblclick();}else{await p.locator('text="Planner"').first().dblclick()}
await p.waitForTimeout(1500);
const st=await p.evaluate(()=>({newp:!!document.querySelector('#w_plan .plw'),gate:!!document.querySelector('[id*="gate"]:not([hidden])'),wins:Object.keys(wins).filter(k=>/plan/.test(k))}));
ok(st.newp||st.wins.includes('plan'),'desktop Planner icon opens the new planner '+JSON.stringify(st));
await p.locator('#w_plan [data-x], #w_plan .wb[data-x]').first().click().catch(()=>{});await p.waitForTimeout(400);
await p.evaluate(()=>{const s=[...document.querySelectorAll('.smi,#sm *')].find(e=>/^Planner$/.test((e.textContent||'').trim()));window._smi=s&&s.className});
const st2=await p.evaluate(()=>{appWin('plan');return !!document.querySelector('#w_plan .plw')});ok(st2,'anything that opens the Planner app (start menu, taskbar) gets the new one');
const wr=await p.evaluate(()=>{const r=wins.plan.getBoundingClientRect();return [r.left,r.right,innerWidth]});ok(wr[0]>=0&&wr[1]<=wr[2],'planner window fits inside the screen '+JSON.stringify(wr));
console.log(R.join('\n'));console.log('errs',JSON.stringify(errs));await b.close()})();
