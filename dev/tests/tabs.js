const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const c=await b.newContext();const errs=[];
const A=await c.newPage(),B=await c.newPage();for(const p of [A,B]){p.on('pageerror',e=>errs.push(String(e)));await p.goto('http://localhost:8765/ss/_tabs.html')}
await A.evaluate(()=>localStorage.clear());
// both tabs start their timers; A has just done a full load, B too (like opening two tabs)
await A.evaluate(()=>{S.lastSync=S.lastFull=Date.now()-200000;tabSet('full',Date.now());tabSet('light',Date.now()-200000);start()});
await B.evaluate(()=>{S.lastSync=S.lastFull=Date.now()-200000;start()});
await A.waitForTimeout(7000);
const a=await A.evaluate(()=>calls.slice()),bb=await B.evaluate(()=>calls.slice());
console.log('A did',JSON.stringify(a),'B did',JSON.stringify(bb));
console.log('B got the new message from A:',await B.evaluate(()=>S.msgs.length), 'A has',await A.evaluate(()=>S.msgs.length));
console.log('errors',JSON.stringify(errs));await b.close()})();
