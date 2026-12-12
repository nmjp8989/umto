// Run with CHROMIUM_PATH set to an installed Chromium or with Playwright's browser.
const {chromium}=require(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES?process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES+'/playwright':'playwright');
const path=require('node:path'),{pathToFileURL}=require('node:url');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
 try{
  const page=await browser.newPage();
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto(pathToFileURL(path.resolve(__dirname,'../index.html')).href);
  await page.addScriptTag({path:path.resolve(__dirname,'../characters/asset-grid-rig.js')});
  const catalog=await page.evaluate(()=>({
   styles:Object.keys(CHARACTER_VISUAL_STYLES),types:Object.keys({...BODY_PROFILES,...CHARACTER_BASES}),
   actions:assetGridRig.animations.map(([key])=>key)
  }));
  // A clip can be previewed, interrupted by a bow, then scrubbed backwards.
  // Check the actual clothing paths, including trims, on the same SVG.
  await page.evaluate(()=>{
   const actor=newSceneActor('adult-harpreet',1);
   actor.view='profileLeft';actor.action='walk';
   const node=createSceneActor(actor,1);
   const sample=(key,t)=>{
    actor.action=key;
    assetGridRig.paint({actor,node,part:'animation',key},key,t);
    return [...node.layers.torso.querySelectorAll('[data-moving-garment] path[d]')]
     .map(path=>path.getAttribute('d')).join('|');
   };
   const start=sample('walk',.31);
   if(!start||start===sample('walk',1.04))throw Error('Garment failed to respond to walking');
   sample('idle',.72);
   sample('mathaTek',3.6);
   if(start!==sample('walk',.31))throw Error('Garment changed after seeking');
  });
  let frames=0;
  for(const style of catalog.styles){
   const count=await page.evaluate(({style,types,actions})=>{
    let n=0;
    const views=['front','left','right','profileLeft','profileRight'];
    const samples=['adult-harpreet','sikh-young-woman','adult-marcus','kid-meher','adult-jun'];
    for(const [i,type] of types.entries()){
     // Reuse each skeleton within a posture, like the timeline player.
     const nodes=new Map();
     for(const [j,key] of actions.entries()){
      const view=assetGridRig.isProfileOnly(key)?views[3+i%2]:views[(i+j)%5];
      const posture=isFloorPosture(key)?key:['walk','dance','mathaTek'].includes(key)?key:'stand';
      const id=view+posture;
      if(!nodes.has(id)){
       const actor=newSceneActor(posture==='mathaTek'?'adult-harpreet':samples[i%samples.length],1);
       actor.view=view;actor.action=posture;
       Object.assign(actor.appearance,{visualStyle:style,bodyType:type,pose:'relaxed'});
       const node=createSceneActor(actor,++n);
       if(node.svg.dataset.visualStyle!==style||!node.svg.querySelector('[data-body-shape="'+type+'"]'))throw Error('Fallback '+style+' '+type);
       nodes.set(id,{actor,node,part:'animation',key});
      }
      const card=nodes.get(id);
      card.actor.action=key;
      const {svg,layers}=card.node;
      const duration=animationDuration(key);
      for(const time of [0,duration*.24,duration*.58,duration*.96]){
       try{
        assetGridRig.paint(card,key,time);
        if(/NaN|Infinity|undefined/.test(svg.outerHTML))throw Error('Non-finite or missing value');
        if(layers.torso.querySelectorAll('[data-rig-arm]').length!==2||layers.torso.querySelectorAll('[data-rig-leg]').length!==2)throw Error('Missing limb');
        if(key==='walk'){
         let support=0;
         for(const leg of layers.torso.querySelectorAll('[data-rig-leg]')){
          const side=Number(leg.dataset.rigLeg);
          const step=walkingStep(time,side);
          const foot=leg.querySelector('[data-rig-foot]');
          const point=new DOMPoint(0,111).matrixTransform(rigLocalMatrix(foot,svg.querySelector('[data-character-facing]')||svg));
          if(step.stance){
           if(Math.abs(point.y-mathaGround)>1.5)throw Error('Sole at '+point.y);
           support++;
          }
         }
         if(!support)throw Error('No supporting leg');
        }
       }catch(e){throw Error([style,type,view,key,time,e.message].join(' '));}
      }
     }
    }
    return types.length*actions.length*4;
   },{style,...catalog});
   frames+=count;
   console.log(style,count);
  }
  assert.deepEqual(errors,[]);
  console.log('PASS',catalog.types.length,'builds',catalog.actions.length,'actions',catalog.styles.length,'styles',frames,'frames');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
