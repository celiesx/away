const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1400,height:900}});const errs=[];p.on('pageerror',e=>errs.push(String(e).slice(0,300)));
await p.goto('http://localhost:8765/preview-desktop.html',{waitUntil:'load'});await p.waitForTimeout(4000);
await p.evaluate(()=>{const now=Date.now(),iso=t=>new Date(t).toISOString();
 const DB={channels:[{id:'c1',name:'sexy deadlines',created_at:iso(now-864e5),created_by:'me',color:'#7fbfba',tags:['work','jokes'],topic:'we say sexy when stuff is tight. its a thing now',rules:'be nice, no spam',views:12,keep:true,announce:'happy birthday doro!!',announce_at:iso(now-3600e3)}],
  messages:[{id:1,channel:'c1',sender:'u2',body:'ok this is so real https://open.spotify.com/track/4uLU6hMCjMI75M1A2tKUQC',created_at:iso(now-7200e3)},{id:2,channel:'c1',sender:'me',body:'lmaooo',created_at:iso(now-3600e3),style:{re:{id:1,uid:'u2',sn:'doro',b:'ok this is so real'}}}],
  board_subs:[{channel:'c1',member:'u2',created_at:iso(now-5e6)},{channel:'c1',member:'me',created_at:iso(now-5e6)}],board_seen:[{channel:'c1',member:'u2',seen_at:iso(now-60e3)},{channel:'c1',member:'me',seen_at:iso(now-9e6)}],pins:[],
  profiles:[{id:'me',sn:'monica',theme:{ac:'#d0679a'}},{id:'u2',sn:'doro',theme:{ac:'#558cf1'},bio:'hi im doro',last_seen:iso(now-60e3)}]};
 window._DB=DB;window._ins=[];
 const Q=t=>{let rows=(DB[t]||[]).slice(),op='sel',payload=null,single=0;const q={select(){return q},eq(k,v){rows=rows.filter(r=>r[k]===v);return q},in(k,v){rows=rows.filter(r=>v.includes(r[k]));return q},not(){rows=rows.filter(r=>r.channel);return q},order(){return q},limit(){return q},maybeSingle(){single=1;return q},single(){single=1;return q},
  insert(r){op='ins';payload=r;return q},update(r){op='upd';payload=r;return q},delete(){op='del';return q},
  then(f,g){let data=single?rows[0]||null:rows;if(op==='ins'){const r=Object.assign({id:t==='channels'?'c'+(DB[t].length+1):DB[t].length+10,created_at:new Date().toISOString()},payload);(DB[t]=DB[t]||[]).push(r);window._ins.push([t,r]);data=single?r:[r]}
   if(op==='upd'){rows.forEach(r=>Object.assign(r,payload));data=single?rows[0]:rows}if(op==='del'){DB[t]=DB[t].filter(r=>!rows.includes(r));data=null}return Promise.resolve({data,error:null}).then(f,g)}};return q};
 window.deskSb={from:Q,rpc:(n,a)=>{window._rpc=(window._rpc||[]).concat([n]);return Promise.resolve({data:null,error:null})},channel:()=>({on(){return this},subscribe(){return this}}),removeChannel(){},storage:{from:()=>({upload:async()=>({data:{},error:null}),createSignedUrl:async()=>({data:{signedUrl:'data:,'}})})},auth:{getSession:async()=>({data:{session:null}})}};
 window.deskUid='me';MEPROF={sn:'monica',id:'me'};});
await p.evaluate(()=>{try{openAway()}catch(e){console.log(e)}});await p.waitForTimeout(1500);
await p.evaluate(()=>goUrl('away://boards'));await p.waitForTimeout(800);await p.screenshot({path:'/tmp/cs/bv0.png'});
const ok=(c,m)=>console.log((c?'OK   ':'FAIL ')+m);
ok(await p.locator('[data-bv="c1"]').count()===1,'boards list shows the board');
await p.click('[data-bv="c1"]');await p.waitForTimeout(900);await p.screenshot({path:'/tmp/cs/bv1.png'});
ok(await p.locator('.bvmsg').count()===2,'2 messages show');
ok(await p.locator('.bvre').count()===1,'reply quote shows');
await p.fill('.bvin','hello board');await p.keyboard.press('Enter');await p.waitForTimeout(600);ok(await p.evaluate(()=>_ins.some(x=>x[0]==='messages'&&x[1].body==='hello board'&&x[1].channel==='c1')),'sending saves a message');
ok(await p.locator('.bvmsg').count()===3,'new message shows');
await p.hover('.bvmsg >> nth=0');await p.click('.bvmsg >> nth=0 >> [data-re]');await p.waitForTimeout(400);ok(await p.locator('.bvrep').count()===1,'reply bar shows');
await p.fill('.bvin','yes');await p.keyboard.press('Enter');await p.waitForTimeout(600);ok(await p.evaluate(()=>{const m=_ins.filter(x=>x[0]==='messages').at(-1)[1];return m.style&&m.style.re&&m.style.re.uid==='u2'}),'reply saves who it replies to');
await p.click('.bvpl');await p.waitForTimeout(300);ok((await p.$$eval('.bvplm button',d=>d.map(x=>x.textContent))).join()==='File,Voice message,Emotes','+ menu: File, Voice message, Emotes');
ok(await p.evaluate(()=>document.querySelector('.bvpl').classList.contains('on')),'+ turns into the red x');
await p.click('.bvpl');await p.waitForTimeout(200);ok(await p.locator('.bvplm').count()===0,'clicking + again closes it');
await p.click('[data-drop="act"]');await p.waitForTimeout(300);await p.screenshot({path:'/tmp/cs/bv2.png'});ok(/here right now/.test(await p.locator('.bvdrop').innerText()),'activity drops down with here right now');
await p.click('[data-drop="act"]');await p.waitForTimeout(200);ok(await p.locator('.bvdrop').count()===0,'activity folds back up on second click');
await p.click('.bvwho >> nth=1');await p.waitForTimeout(300);ok(await p.locator('.bvr .bvprof').count()===1,'clicking a name opens their profile in the right panel');await p.click('[data-unwho]');await p.waitForTimeout(200);ok(await p.locator('.bvprof').count()===0,'‹ board info goes back');await p.click('#bInfo');await p.waitForTimeout(200);ok(await p.locator('.bvr').count()===0,'Info hides the right panel');await p.click('#bInfo');await p.waitForTimeout(200);ok(await p.locator('.bvr').count()===1,'Info brings it back');
await p.click('[data-sub]');await p.waitForTimeout(500);ok(await p.evaluate(()=>!_DB.board_subs.some(x=>x.member==='me')),'star unsubscribes');
ok(await p.evaluate(()=>{const o=document.querySelector('#pageOv');return o.scrollWidth<=o.clientWidth+1}),'nothing runs off sideways');
await p.evaluate(()=>{_DB.channels[0].private=true;_DB.channels[0].created_by='u2';_DB.board_members=[]});await p.evaluate(()=>bvLoad('c1'));await p.waitForTimeout(500);
ok(await p.locator('.bvlock [data-join]').count()===1&&await p.locator('.bvin').count()===0,'private board: ask to join, no messages or box');
await p.click('[data-join]');await p.waitForTimeout(300);ok(await p.evaluate(()=>(_rpc||[]).includes('request_join')),'ask to join sends the request');
await p.evaluate(()=>goUrl('away://boards'));await p.waitForTimeout(500);await p.click('[data-mk]');await p.waitForTimeout(300);
await p.fill('.bvnew [name=name]','lounge');await p.check('.bvnew [name=priv]');await p.click('[data-save]');await p.waitForTimeout(800);
ok(await p.evaluate(()=>{const r=_ins.filter(x=>x[0]==='channels').at(-1);return r&&r[1].private===true&&!('created_by' in r[1])}),'new private board saves without created_by');
console.log('errs',JSON.stringify(errs));await b.close()})();
