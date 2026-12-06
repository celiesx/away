const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message+' | '+(e.stack||'').split('\n').slice(1,3).join(' ')));
await p.goto('http://localhost:8765/preview-desktop.html');await p.waitForTimeout(4000);console.log(errs);await b.close()})()
