const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1400,height:950}});const errs=[];p.on('pageerror',e=>errs.push(String(e).slice(0,200)));
await p.goto('http://localhost:8765/preview-desktop.html',{waitUntil:'load'});await p.waitForTimeout(4000);
await p.evaluate(()=>{const d=n=>{const x=new Date();x.setDate(x.getDate()+n);return plDay(x)};
const T={id:'t1',t:'table',title:'Subscriptions',cols:[{id:'n',n:'Name',ty:'title'},{id:'d',n:'Next bill',ty:'date'},{id:'w',n:'Weeks left',ty:'weeks'},{id:'c',n:'Cost',ty:'number'},{id:'a',n:'Active',ty:'check'},{id:'i',n:'Done?',ty:'done'}],rows:[{v:{n:'Spotify',d:d(20),c:'11.99',a:true}},{v:{n:'Netflix',d:d(3),c:'15.49',a:false}},{v:{n:'iCloud',d:d(-8),c:'2.99',a:true}},{v:{}}]};
window.SAVED=0;window.plSavePage=()=>{SAVED++};window.plLoad=async()=>{PL.loaded=1;plDraw()};window.deskUid='u';sessionStorage.setItem('gate.plan.u','1');try{localStorage.setItem('pl.edit','1')}catch(e){};
PL.pages=[{id:'p',title:'p',layout:1,blocks:[T,{id:'s1',t:'stats'}]}];PL.tasks=[];PL.loaded=1;PL.cur='p';window.PL_LIVE=true;openPlanner()});
await p.waitForTimeout(1500);const ok=(n,v)=>console.log((v?'OK   ':'FAIL ')+n);
const wk=await p.evaluate(()=>[...document.querySelectorAll('.btable td.tddl')].map(t=>t.innerText.trim()).slice(0,3));ok('weeks left: '+wk.join(' | '),wk[0]==='2 weeks left'&&wk[1]==='this week'&&wk[2]==='1 week ago');
const dn=await p.evaluate(()=>[...document.querySelectorAll('.btable td.tddn')].slice(0,3).map(t=>t.querySelector('rect').getAttribute('fill')));ok('done icons follow the tick: '+dn,dn[0]==='#6aa86b'&&dn[1]==='#e48d96'&&dn[2]==='#6aa86b');
let st=await p.evaluate(()=>[...document.querySelectorAll('.plstl')].map(x=>x.innerText.trim()));ok('stats (every row): '+st.join(' / '),st[0]==='You have 3 active subscriptions'&&st[1]==='Your monthly cost is $30.47'&&st[2]==='Your yearly cost is $365.64');
await p.hover('.bstats');await p.evaluate(()=>{const el=document.querySelector('.bstats').closest('[data-i]')||document.querySelector('.bstats');});
// use the ··· option: count only ticked
await p.evaluate(()=>{const b=PL.pages[0].blocks[1];const o=PL_BOPT.stats(b,PL.pages[0]);o.find(x=>/Active ticked/.test(x[0]))[1]()});await p.waitForTimeout(300);
st=await p.evaluate(()=>[...document.querySelectorAll('.plstl')].map(x=>x.innerText.trim()));ok('stats (only Active ticked): '+st.join(' / '),st[0]==='You have 2 active subscriptions'&&st[1]==='Your monthly cost is $14.98'&&st[2]==='Your yearly cost is $179.76');
await p.click('[data-stz="0"]');await p.keyboard.press('End');await p.keyboard.type(' right now');await p.keyboard.press('Enter');await p.waitForTimeout(200);
ok('editing the words saves',await p.evaluate(()=>PL.pages[0].blocks[1].L[0].z===' active subscriptions right now'&&SAVED>0));
ok('menu lists Stats box',await p.evaluate(()=>PL_BLOCKS.some(x=>x[0]==='stats')));
await p.screenshot({path:'/home/claude/ss/stats.png',clip:await p.evaluate(()=>{const a=document.querySelector('.btable').getBoundingClientRect(),c=document.querySelector('.bstats').getBoundingClientRect();return {x:a.x-10,y:a.y-10,width:a.width+20,height:c.bottom-a.y+20}})});
console.log('errs',JSON.stringify(errs));await b.close()})();
