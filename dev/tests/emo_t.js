const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1100,height:700}});const errs=[];p.on('pageerror',e=>errs.push(String(e).slice(0,200)));
await p.goto('http://localhost:8765/preview-desktop.html',{waitUntil:'load'});await p.waitForTimeout(4000);
await p.evaluate(()=>{window.EMOTES=[{name:'a',data:EXT.cursor}];const w=document.createElement('div');w.style.cssText='position:fixed;left:300px;top:200px;width:500px;height:300px;background:#fff';w.innerHTML='<div class="vclog" style="height:200px"></div><div class="vccomp" style="position:absolute;bottom:10px;left:10px;right:10px;display:flex"><input style="flex:1"><button>Send</button></div>';document.body.append(w)});
await p.waitForTimeout(500);
const R=[];const ok=(c,m)=>R.push((c?'OK   ':'FAIL ')+m);
await p.click('.vcplus');await p.waitForTimeout(200);await p.click('.implm [data-a=e]');await p.waitForTimeout(200);
const pos=await p.evaluate(()=>{const m=document.querySelector('.kaogrid'),b=document.querySelector('.vcplus').getBoundingClientRect();return m&&{m:m.getBoundingClientRect().toJSON(),b:b.toJSON()}});
ok(pos&&Math.abs(pos.m.left-pos.b.left)<10&&(Math.abs(pos.m.bottom-pos.b.top)<10||Math.abs(pos.m.top-pos.b.bottom)<10),'emote picker opens right by the + button '+JSON.stringify(pos&&[Math.round(pos.m.left),Math.round(pos.m.top),Math.round(pos.b.left),Math.round(pos.b.top)]));
// move mouse onto the picker slowly like a person, wait, it should still be open
await p.mouse.move(pos.b.left+5,pos.b.top+5);await p.mouse.move(pos.m.left+20,pos.m.top+30,{steps:8});await p.waitForTimeout(1500);
ok(await p.locator('.kaogrid').count()===1,'stays open while you use it');
await p.locator('.kaogrid button:has-text("Kaomoji")').click();await p.waitForTimeout(200);ok(await p.locator('.kaogrid').count()===1,'switching tabs keeps it open');
await p.locator('.kaogrid .kgbody div').first().click();await p.waitForTimeout(200);
ok((await p.inputValue('.vccomp input')).length>0&&await p.locator('.kaogrid').count()===0,'picking one puts it in the message and closes');
await p.click('.vcplus');await p.click('.implm [data-a=e]');await p.waitForTimeout(200);await p.mouse.click(1000,650);await p.waitForTimeout(200);ok(await p.locator('.kaogrid').count()===0,'click elsewhere closes it');
console.log(R.join('\n'));console.log('errs',JSON.stringify(errs));await b.close()})();
