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
  await page.waitForSelector('#turnaround canvas');
  const resultPixels=await page.evaluate(()=>{
   const canvas=document.querySelector('#turnaround canvas'),slider=document.querySelector('#turnaround input');
   function seek(value){
    slider.value=value;slider.dispatchEvent(new Event('input'));
    const pixels=canvas.getContext('2d').getImageData(0,0,canvas.width,canvas.height).data;
    let hash=0;
    for(let i=0;i<pixels.length;i+=16)hash=Math.imul(hash^pixels[i],16777619);
    return hash;
   }
   const frames=Array.from({length:32},(_,i)=>seek(Math.round(i*11.25)));
   return [new Set(frames).size,seek(359)!==frames[0],seek(0)===frames[0]];
  });
  assert.deepEqual(resultPixels,[32,true,true]);
  await page.click('#turnaround [data-prev]');
  assert.match(await page.textContent('#turnaround output'),/315°/);
  await page.click('#turnaround [data-play]');
  await page.waitForFunction(()=>Number(document.querySelector('#turnaround input').value)<30);
  await page.click('#turnaround [data-play]');
  const paused=await page.inputValue('#turnaround input');
  await page.waitForTimeout(100);
  assert.equal(await page.inputValue('#turnaround input'),paused);
  const stage=await page.locator('.turn-stage').boundingBox();
  await page.mouse.move(stage.x+5,stage.y+25);await page.mouse.down();
  await page.mouse.move(stage.x+stage.width*.25+5,stage.y+25);await page.mouse.up();
  assert.ok(Math.abs(Number(await page.inputValue('#turnaround input'))-Number(paused)-90)<2);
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
