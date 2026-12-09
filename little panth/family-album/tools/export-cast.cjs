// Bake the shared Studio rig into portable story sprites. Pass the repository server's root URL.
const {chromium}=require('playwright-core');
const {writeFileSync}=require('node:fs');
const {join}=require('node:path');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/google-chrome',args:['--no-sandbox']});
 try{
  const page=await browser.newPage();
  await page.goto(process.argv[2],{waitUntil:'domcontentloaded'});
  await page.waitForFunction(()=>typeof newSceneActor==='function'&&typeof createSceneActor==='function'&&typeof sceneWithState==='function');
  const files=await page.evaluate(async()=>{
   const definitions={
    tinku:['kid-sidak',{shirt:'crew',shirtColour:'#a54c33',bodyType:'child'}],
    pinky:['kid-meher',{shirt:'kurtaChunni',shirtColour:'#b92f63',bottom:'salwar',trouserColour:'#594561'}],
    bhua:['adult-priya',{shirt:'kurtaChunni',shirtColour:'#236963',bottom:'salwar',trouserColour:'#1b4a45',headwear:'chunni',headwearColour:'#63ab97',hair:'lowBun',glasses:'rectangle',glassesColour:'#2b493d',brows:'arched'}],
    massi:['adult-anaya',{shirt:'kurtaChunni',shirtColour:'#a35038',bottom:'salwar',trouserColour:'#664529',headwear:'chunni',headwearColour:'#e6ac4f',head:'round',eyeStyle:'almond'}],
    mum:['adult-nisha',{shirt:'kurtaChunni',shirtColour:'#76495e',bottom:'salwar',trouserColour:'#503149',headwear:'chunni',headwearColour:'#ac7897',hair:'lowBun'}]
   };
   const files={};
   let serial=7200;
   for(const [id,[preset,appearance]] of Object.entries(definitions)){
    const actor=newSceneActor(preset,0);
    actor.view=id==='tinku'?'right':'front';
    Object.assign(actor.appearance,appearance,{visualStyle:'premium',framing:'full',pose:'relaxed'});
    const base=createSceneActor(actor,serial++);
    for(const pose of ['rest','explain','talk','happy']){
     if((id==='tinku'||id==='pinky')&&pose!=='rest')continue;
     const svg=base.svg.cloneNode(true);
     svg.setAttribute('xmlns','http://www.w3.org/2000/svg');
     svg.setAttribute('viewBox','100 100 1080 2300');
     svg.setAttribute('width','300');svg.setAttribute('height','639');
     const layers=Object.fromEntries([...svg.querySelectorAll('[data-scene-layer]')].map(e=>[e.dataset.sceneLayer,e]));
     const scope={querySelector:s=>svg.querySelector(s.replace(/#torso/g,'[data-scene-layer="torso"]')),querySelectorAll:s=>svg.querySelectorAll(s.replace(/#torso/g,'[data-scene-layer="torso"]'))};
     sceneWithState(actor,()=>{
      const p=reactionPose('smile',.72);
      if(pose==='explain'||pose==='talk'){
       const arms=restingBodyPose();
       arms.right=[-38,-61,16];
       setBodyArmPose(arms,{right:{shape:'open'}},scope);
      }
      const s=eval('state');
      const mouth=pose==='talk'?'A':'smile';
      const mouthLayer=layers.mouthGroup;
      mouthLayer.innerHTML=cameraMarkup('mouthGroup','<g transform="translate(627 '+(756+s.position)+') scale('+(s.width/100)+' 1)">'+mouthSvg(mouth)+'</g>');
      remapSceneRefs(mouthLayer,base.prefix);
      if(pose==='happy'){
       layers.eyeGroup.innerHTML=cameraMarkup('eyeGroup',animationEyesSvg(p));
       remapSceneRefs(layers.eyeGroup,base.prefix);
      }
     });
     const image=new Image();
     image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(svg));
     await image.decode();
     const canvas=document.createElement('canvas');canvas.width=300;canvas.height=639;
     canvas.getContext('2d').drawImage(image,0,0);
     files[id+'-'+pose]=canvas.toDataURL('image/webp',.91).split(',')[1];
    }
   }
   return files;
  });
  for(const [name,encoded] of Object.entries(files))writeFileSync(join(__dirname,'../art',name+'.webp'),Buffer.from(encoded,'base64'));
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1});
