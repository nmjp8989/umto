const assert=require('node:assert/strict'),path=require('node:path');
const {pathToFileURL}=require('node:url');
const {chromium}=require(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES?process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES+'/playwright':'playwright');
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--no-zygote','--single-process','--use-gl=angle','--use-angle=swiftshader']});
 const page=await browser.newPage({viewport:{width:1440,height:1100}}),errors=[];page.on('pageerror',e=>errors.push(e.message));
 try{
  const url=pathToFileURL(path.resolve(__dirname,'../index.html')).href;
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto(url+'?story=water');
  await page.waitForSelector('#waterStage');
  const frames=await page.evaluate(()=>[6,9,13.5,15.5,17,6].map(t=>{
   const seek=document.querySelector('[aria-label="Scene time"]');
   seek.value=t;seek.dispatchEvent(new Event('input'));
   const stage=document.querySelector('[data-camera]'),glass=stage.querySelector('[data-glass]');
   const at=(el,y)=>UmtoInteraction.point(stage,el,0,y);
   const gap=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
   const hand=i=>at(stage.querySelector('[data-cast]>svg:nth-child('+i+') [data-rig-arm="1"] [data-rig-wrist]'),40);
   const grip=at(glass,-13),mouth=stage.querySelector('[data-cast]>svg:last-child [data-scene-layer="mouthGroup"]').getBoundingClientRect();
   const lip=new DOMPoint(mouth.left+mouth.width/2,mouth.top+mouth.height/2).matrixTransform(stage.getScreenCTM().inverse());
   return {level:glass.querySelector('[data-water]').transform.baseVal.consolidate().matrix.d,
    x:grip.x,y:grip.y,hands:t===13.5?[1,3].map(i=>gap(hand(i),grip)):[],sip:t===15.5?gap(at(glass,-34),lip):0};
  }));
  assert.deepEqual(frames[0],frames[5]);
  assert.equal(frames[0].level,0);assert.equal(frames[1].level,1);
  assert.ok(frames[2].hands.every(x=>x<14),JSON.stringify(frames[2]));
  assert.ok(frames[3].sip<12);assert.ok(Math.abs(frames[4].level-.44)<.01);
  await page.goto(url);await page.click('#scenesMode');
  const result=await page.evaluate(()=>{
   const api=UmtoSceneProps,[a,b]=scene.cast;
   a.action=b.action='idle';a.view=b.view='front';a.position=10;b.position=90;
   rebuildSceneCast();
   const id=api.add('glass');
   if(!api.attach(id,a.entityId,'rightHand'))throw Error('Attach failed');
   const pass=()=>api.pass(id,b.entityId,'leftHand');
   if(pass())throw Error('Passed out of reach');
   for(const [i,actor] of [a,b].entries())api.getState().actors[actor.entityId].x=Number(scene.nodes[i].svg.getAttribute("x"))+(i?-215:215);
   layoutSceneActors();
   const book=api.add('book');
   if(!api.attach(book,b.entityId,'leftHand')||pass())throw Error('Occupied hand');
   api.detach(book);
   if(!pass())throw Error(JSON.stringify(scene.nodes.map((n,i)=>UmtoInteraction.shoulder(sceneCanvas,n,i?-1:1))));
   return {id,to:b.entityId};
  });
  await page.waitForFunction(()=>document.querySelector('#propStatus').textContent.startsWith('Passed'),null,{timeout:6000});
  await page.reload();await page.click('#scenesMode');
  assert.deepEqual(await page.evaluate(id=>UmtoSceneProps.getState().objects[id].parent,result.id),{entity:result.to,anchor:'leftHand'});
  assert.deepEqual(errors,[]);
  console.log('Water story, contact, pass constraints and saved ownership passed');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
