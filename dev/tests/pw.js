const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1300,height:800}});const errs=[];p.on('pageerror',e=>errs.push(String(e).slice(0,300)));
await p.goto('http://localhost:8765/preview-desktop.html',{waitUntil:'load'});await p.waitForTimeout(6000);
await p.evaluate(()=>{window.deskUid='u-me';sessionStorage.setItem('gate.mail.u-me','1');DOCO.N=[];DOCO.L=[];openDoco()});await p.waitForTimeout(1200);
const r=async()=>p.evaluate(()=>{const w=wins.doco;if(!w)return 'closed';const r=w.getBoundingClientRect();return [Math.round(r.width),Math.round(r.height),w.className,!!document.querySelector('#w_gate_mail')].join(' ')});
console.log('handler',await p.evaluate(()=>{const a=document.querySelector('#w_doco .ampw');return [typeof a.onclick,typeof a.onmousedown, a.parentElement.className, document.querySelectorAll('#w_doco .ampw').length].join(' ')}));console.log('before',await r());const pw=await p.$('#w_doco .ampw');console.log('pw',!!pw, pw&&await pw.boundingBox());
// what element is actually on top at its center?
console.log('top el',await p.evaluate(()=>{const a=document.querySelector('#w_doco .ampw').getBoundingClientRect();const e=document.elementFromPoint(a.x+a.width/2,a.y+a.height/2);return e.tagName+'.'+e.className+' '+(e.dataset?JSON.stringify(e.dataset):'')}));
await pw.click();await p.waitForTimeout(800);console.log('after',await r(), await p.evaluate(()=>Object.keys(wins).filter(k=>wins[k]).join(',')));
await p.screenshot({path:'/home/claude/ss/pw.png'});console.log('errs',JSON.stringify(errs));await b.close()})();
