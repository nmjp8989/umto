const { chromium }=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path'),{pathToFileURL}=require('node:url');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--no-sandbox']});
 try{
  const page=await browser.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});
  const errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  await page.goto(pathToFileURL(path.resolve(__dirname,'../index.html')).href);
  const before=await page.evaluate(()=>JSON.stringify([state,cameraView]));
  await page.click('#turnaroundButton');
  assert.equal(await page.textContent('#turnaround output'),'0° · Front');
  await page.click('#turnaround [data-prev]');
  assert.match(await page.textContent('#turnaround output'),/315°/);
  await page.click('#turnaround [data-play]');
  await page.waitForFunction(()=>document.querySelector('#turnaround output').textContent.startsWith('0°'));
  await page.click('#turnaround [data-play]');
  await page.keyboard.press('ArrowLeft');
  const file=page.waitForEvent('download');
  await page.click('#turnaround [data-sheet]');
  assert.equal((await file).suggestedFilename(),'Umto-Turnaround.png');
  await page.keyboard.press('Escape');
  assert.equal(await page.evaluate(()=>JSON.stringify([state,cameraView])),before);
  const result=await page.evaluate(()=>{
   const types=Object.keys({...BODY_PROFILES,...CHARACTER_BASES}),wraps=Object.keys(catalogs.headwear);
   const styles=Object.keys(CHARACTER_VISUAL_STYLES),hair=Object.keys(catalogs.hair);
   let checks=0;
   for(let i=0;i<wraps.length+hair.length;i++){
    const actor=newSceneActor(['sikh-wedding-guest','sikh-parna-builder','adult-harpreet','base-male'][i%4],1);
    Object.assign(actor.appearance,{bodyType:types[i%types.length],visualStyle:styles[i%styles.length],
     headwear:wraps[i]||'none',hair:hair[i-wraps.length]||'bald'});
    for(const index of [3,4,5]){
     const root=turnaroundFrame(actor.appearance,index);
     if(!root.dataset.rearView||root.querySelector('[data-scene-layer="eyeGroup"] path')||
       /NaN|Infinity|undefined/.test(root.outerHTML))throw Error('Invalid rear view '+i+' '+index);
     const ids=new Set([...root.querySelectorAll('[id]')].map(n=>n.id));
     for(const [,id] of root.outerHTML.matchAll(/url\(#([^)]+)\)/g)){
      if(!ids.has(id))throw Error('Missing reference '+id+' at '+i);
     }
     checks++;
    }
   }
   return {checks,types:types.length,styles:styles.length,hair:hair.length,wraps:wraps.length};
  });
  assert.deepEqual(errors,[]);console.log('PASS',result);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
