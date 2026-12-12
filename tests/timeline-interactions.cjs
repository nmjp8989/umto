// Serve repository root and set UMTO_URL to its origin before running this check.
const {chromium}=require(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES?process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES+'/playwright':'playwright');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
 try{
  const p=await browser.newPage({viewport:{width:1550,height:980}});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  const url=(process.env.UMTO_URL||'http://127.0.0.1:8199')+'/timeline/';
  const ready=()=>p.waitForSelector('#loading',{state:'hidden',timeout:9000});
  const seek=f=>p.evaluate(f=>{
   const s=document.getElementById('seek');s.value=f;s.dispatchEvent(new Event('input'));
   return [...document.querySelectorAll('#interaction-front [data-item]')].map(g=>[g.dataset.item,g.getAttribute('transform')]);
  },f);
  await p.goto(url+'?story=seed-choice');await ready();
  assert.equal(await p.locator('.scene-card').count(),7);
  await p.locator('.scene-name').nth(3).click({timeout:3000});
  assert.match(await p.locator('#lanes').innerText(),/Gurmeet Singh/);
  const before=await seek(248),after=await seek(320);
  const x=items=>parseFloat(items.find(([key])=>key==='seeds')[1].split('(')[1]);
  assert(x(after)<x(before)-10);
  for(const f of [253,267,276,291,298]){
   const items=await seek(f);
   assert.equal(items.filter(([key])=>key==='seeds').length,1);
   assert.equal(await p.locator('#interaction-note').innerText(),'');
  }
  assert(Math.abs(x(await seek(320))-x(after))<.05);
  assert(Math.abs(x(await seek(248))-x(before))<.05);
  await p.goto(url);await ready();
  const clips=['pick-apple','eat-apple','set-down','pick-glass','sip-water','set-down','pick-tray','set-down','open-door','close-door']
    .map((kind,i)=>({kind,start:i*48,length:48,view:i>=8?'profileRight':'front',id:'clip-'+i}));
  const project={version:2,scenes:[{id:'actions',name:'Actions',set:'raster-village-home-interior',frames:540,camera:[],
    actors:[{preset:'adult-arjan',id:'a',x:640,view:'front',clips}]}]};
  await p.locator('#file').setInputFiles({name:'legacy.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(project))});
  await p.waitForSelector('#stage[data-scene="actions"]',{timeout:4000});
  for(const [i,key] of ['apple','apple','apple','glass','glass','glass','tray','tray'].entries()){
   const items=await seek(i*48+27);
   assert(items.some(a=>a[0]===key),key);
   assert(!JSON.stringify(items).includes('NaN'));
  }
  await seek(75);
  assert.equal(await p.locator('#interaction-front [data-bitten]').getAttribute('display'),'inline');
  await seek(17);
  assert.equal(await p.locator('#interaction-front [data-bitten]').getAttribute('display'),'none');
  await seek(425);
  const door=()=>p.locator('#interaction-back [data-leaf]').getAttribute('transform');
  const open=await door();await seek(478);assert.notEqual(await door(),open);
  await seek(490);
  await p.locator('.track-name').filter({hasText:'Gurmeet Singh'}).click();
  await p.click('#tab-interactions');await p.fill('#library-search','pick up seeds');
  await p.locator('.library-card').first().click();
  assert.equal(await p.inputValue('#action'),'pick-seeds');
  await p.click('#undo');await p.click('#redo');
  await p.reload();await ready();await seek(525);
  assert.equal(await p.locator('#interaction-front [data-item="seeds"]').count(),1);
  assert.deepEqual(errors,[]);
  console.log('PASS: pilot, handoff, seek, clip controls, legacy name migration, undo, redo and reload');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
