const assert=require('node:assert/strict');
const {chromium}=require(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES?process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES+'/playwright':'playwright');
const {pathToFileURL}=require('node:url');const path=require('node:path');
(async()=>{const browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),args:['--no-sandbox']});const p=await browser.newPage();const errors=[];p.on('pageerror',e=>errors.push(e.message));await p.goto(pathToFileURL(path.resolve(__dirname,'../index.html')).href);
await p.addScriptTag({path:path.resolve(__dirname,'chunni-regression.js')});
await p.addScriptTag({path:path.resolve(__dirname,'../characters/asset-grid-rig.js')});
const result=await p.evaluate(async()=>{
  // Explicit woven outfit fixture, independent of the evolving picker catalogue.
  const woven=scenePreset('sikh-young-woman');
  premadeCharacters.push({...woven,id:'test-woven',changes:{...woven.changes,shirt:'wovenKameez',bottom:'salwar',headwear:'chunni',chunniStyle:'everyday'}});
  // Premium Toon uses flat fills, hard-edged shadows, and inked expressions.
  const premiumBefore={...state},premiumView=cameraView;
  try{
   Object.assign(state,{visualStyle:'premium',skinColour:'#925b3c',hairColour:'#252126',shirtColour:'#287fd2',trouserColour:'#34465d',shirt:'crew',bottom:'jeans',framing:'full',pose:'relaxed'});
   for(const view of ['front','left','profileLeft']){
    cameraView=view;render(true);
    for(const [id,base] of [['skinFill',state.skinColour],['hairFill',state.hairColour],['shirtFill',state.shirtColour]]){
     const colours=[...svg.querySelectorAll('#'+id+' stop')].map(n=>n.getAttribute('stop-color'));
     if(colours.length!==3||colours.some(colour=>colour!==base))throw Error('Premium Toon lost its flat base colour: '+id);
    }
    for(const surface of svg.querySelectorAll('[data-sleeve-surface],[data-leg-surface]')){
     const match=surface.getAttribute('style')?.match(/url\(\s*['"]?#([^'")\s]+)['"]?\s*\)/);
     const stops=match&&svg.querySelectorAll('#'+match[1]+' stop');
     if(!stops||stops.length!==4||stops[1].getAttribute('offset')!==stops[2].getAttribute('offset')||
        stops[1].getAttribute('stop-color')===stops[2].getAttribute('stop-color'))throw Error('Missing hard-edged fabric shadow '+view);
    }
    const actor=createSceneActor({id:'current',appearance:{...state},view,action:'walk',position:50},900);
    for(const surface of actor.svg.querySelectorAll('[data-sleeve-surface],[data-leg-surface]')){
     const match=surface.getAttribute('style')?.match(/url\(\s*['"]?#([^'")\s]+)['"]?\s*\)/);
     if(!match||!match[1].startsWith(actor.prefix)||!actor.svg.querySelector('#'+match[1]))throw Error('Unscoped Premium Toon gradient');
    }
    if(svg.querySelector('#sharedBodyInk feGaussianBlur')||svg.querySelector('#armInk feGaussianBlur'))throw Error('Soft body outline returned');
    if(svg.querySelector('#face path[stroke-width]:not([opacity])')?.getAttribute('stroke-width')!==(view==='profileLeft'?'9.5':'10.5'))throw Error('Premium Toon face silhouette is too heavy');
    if(svg.querySelector('#sharedBodyInk feMorphology')?.getAttribute('radius')!=='4.8')throw Error('Unexpected Premium Toon outline');
    if(svg.querySelector('#armInk feMorphology')?.getAttribute('radius')!=='2.6'||svg.querySelector('[data-hand-lines]')?.getAttribute('stroke-width')!=='2.8')throw Error('Premium Toon hand ink is too heavy');
    for(const eyes of ['open','wide','happy','left','right','closed']){
     const markup=eyesSvg(eyes);
     if(markup.includes('NaN')||markup.includes('prem-eye-')===(eyes==='closed'))throw Error('Invalid Premium Toon eyes '+eyes);
    }
    for(const mouth of Object.keys(mouthCues)){
     const markup=view==='profileLeft'?profileMouthSvg(mouth,mouth,1):mouthSvg(mouth);
     if(!markup.includes(characterStyle().ink)||markup.includes('NaN')||markup.includes('undefined'))throw Error('Invalid Premium Toon mouth '+mouth);
    }
   }
  }finally{Object.assign(state,premiumBefore);cameraView=premiumView;render(true);}
  {
  // Premium Toon Pop uses warm highlights, cel shadows, and inked expressions.
  const premiumBefore={...state},premiumView=cameraView;
  try{
   Object.assign(state,{visualStyle:'premiumPop',skinColour:'#925b3c',hairColour:'#252126',shirtColour:'#287fd2',trouserColour:'#34465d',shirt:'crew',bottom:'jeans',framing:'full',pose:'relaxed'});
   for(const view of ['front','left','profileLeft']){
    cameraView=view;render(true);
    for(const [id,base] of [['skinFill',state.skinColour],['hairFill',state.hairColour],['shirtFill',state.shirtColour]]){
     const colours=[...svg.querySelectorAll('#'+id+' stop')].map(n=>n.getAttribute('stop-color'));
     if(colours.length!==6||colours[2]!==base||new Set(colours).size<4)throw Error('Premium Toon Pop lost its lit palette: '+id);
    }
    for(const surface of svg.querySelectorAll('[data-sleeve-surface],[data-leg-surface]')){
     const match=surface.getAttribute('style')?.match(/url\(\s*['"]?#([^'")\s]+)['"]?\s*\)/);
     const stops=match&&svg.querySelectorAll('#'+match[1]+' stop');
     if(!stops||stops.length!==6||stops[3].getAttribute('offset')!=='77%'||stops[4].getAttribute('offset')!=='79%'||
        stops[3].getAttribute('stop-color')===stops[4].getAttribute('stop-color'))throw Error('Missing hard-edged fabric shadow '+view);
    }
    const actor=createSceneActor({id:'current',appearance:{...state},view,action:'walk',position:50},900);
    for(const surface of actor.svg.querySelectorAll('[data-sleeve-surface],[data-leg-surface]')){
     const match=surface.getAttribute('style')?.match(/url\(\s*['"]?#([^'")\s]+)['"]?\s*\)/);
     if(!match||!match[1].startsWith(actor.prefix)||!actor.svg.querySelector('#'+match[1]))throw Error('Unscoped Premium Toon Pop gradient');
    }
    if(svg.querySelector('#sharedBodyInk feGaussianBlur')||svg.querySelector('#armInk feGaussianBlur'))throw Error('Soft body outline returned');
    if(svg.querySelector('#face path[stroke-width]:not([opacity])')?.getAttribute('stroke-width')!==(view==='profileLeft'?'8.5':'9'))throw Error('Premium Toon Pop face silhouette is too heavy');
    if(svg.querySelector('#sharedBodyInk feMorphology')?.getAttribute('radius')!=='4.8')throw Error('Unexpected Premium Toon Pop outline');
    if(svg.querySelector('#armInk feMorphology')?.getAttribute('radius')!=='2.6'||svg.querySelector('[data-hand-lines]')?.getAttribute('stroke-width')!=='2.8')throw Error('Premium Toon Pop hand ink is too heavy');
    for(const eyes of ['open','wide','happy','left','right','closed']){
     const markup=eyesSvg(eyes);
     if(markup.includes('NaN')||markup.includes('prem-eye-')===(eyes==='closed'))throw Error('Invalid Premium Toon Pop eyes '+eyes);
    }
    for(const mouth of Object.keys(mouthCues)){
     const markup=view==='profileLeft'?profileMouthSvg(mouth,mouth,1):mouthSvg(mouth);
     if(!markup.includes(characterStyle().ink)||markup.includes('NaN')||markup.includes('undefined'))throw Error('Invalid Premium Toon Pop mouth '+mouth);
    }
   }
  }finally{Object.assign(state,premiumBefore);cameraView=premiumView;render(true);}
  }
  // The comic variants change the drawing in the cloned actor as well as the studio.
  const looks=[['clearLine','4.5'],['sundayComics','11'],['physicalComedy','7']];
  for(const [visualStyle,radius] of looks)for(const view of ['front','left','profileLeft','profileRight']){
   const actor=newSceneActor('kid-meher',902);
   Object.assign(actor,{view,action:'walk'});
   Object.assign(actor.appearance,{visualStyle,shirt:'crew',bottom:'jeans',mouth:'laugh',eyes:'wide'});
   const {svg:sample,layers}=createSceneActor(actor,902);
   if(sample.dataset.visualStyle!==visualStyle||!layers.eyeGroup.querySelector(`clipPath[id*="${visualStyle}-eye-"]`)||
      sample.querySelector('feMorphology')?.getAttribute('radius')!==radius||
      layers.mouthGroup.innerHTML.includes('NaN'))throw Error('Incomplete drawing in '+visualStyle+' '+view);
   const sleeve=layers.torso.querySelector('[data-sleeve-surface]');
   if(!sleeve||Boolean(sleeve.style.fill)===(visualStyle==='clearLine'))throw Error('Unexpected fabric treatment '+visualStyle);
  }
  // Switching a visual style must not replace geometry or change another actor's palette.
  const visualBefore={...state},visualView=cameraView;
  try{
   Object.assign(state,{visualStyle:'premium',skinColour:'#925b3c',hairColour:'#252126',shirtColour:'#287fd2',trouserColour:'#34465d',shirt:'crew',bottom:'jeans',framing:'full',pose:'relaxed'});
   for(const view of ['front','left','profileLeft']){
    cameraView=view;state.visualStyle='premium';render(true);
    const geometry=()=>[...svg.querySelectorAll('#torso path:not([opacity]):not([data-hand-accent])')].map(p=>p.getAttribute('d')).join('|');
    const before=geometry(),base=svg.querySelector('#skinFill stop').getAttribute('stop-color');
    state.visualStyle='cinematic';render(true);
    if(svg.dataset.visualStyle!=='cinematic'||geometry()!==before)throw Error('Cinematic style altered rig geometry '+view);
    if(svg.querySelector('#skinFill stop').getAttribute('stop-color')===base||svg.querySelectorAll('#skinFill stop').length!==7||svg.querySelectorAll('#premiumBodice stop').length!==7)throw Error('Cinematic lighting missing '+view);
    const actor=createSceneActor({id:'current',appearance:{...state,visualStyle:'premium'},view,action:'walk',position:50},901);
    if(actor.svg.dataset.visualStyle!=='premium'||actor.svg.querySelector('#'+actor.prefix+'skinFill stop').getAttribute('stop-color')!==base||state.visualStyle!=='cinematic')throw Error('Visual styles leaked between actors');
   }
  }finally{Object.assign(state,visualBefore);cameraView=visualView;render(true);}
 // Verify support, forward knee bend, opposite steps, and seamless loop boundaries.
 for(const side of [-1,1])for(let i=0;i<=120;i++){
  const t=i/100,g=walkingStep(t,side),next=walkingStep(t+.00001,side);
  if(g.stance&&g.lift!==0)throw Error('Supporting foot lifted');
  if(g.kneeForward*g.down-g.kneeDown*g.forward < -1e-6)throw Error('Knee bent backwards');
  if(Math.abs(next.forward-g.forward)>1||Math.abs(next.lift-g.lift)>1)throw Error('Gait discontinuity');
  const loop=walkingStep(t+1.2,side);if(Math.abs(loop.forward-g.forward)>1e-8)throw Error('Loop seam');
  if(!g.stance&&!walkingStep(t,-side).stance)throw Error('Both feet airborne');
 }
 state.gazeX=0;state.gazeY=0;
 for(const view of ['left','front','right']){cameraView=view;const g=eyeGaze('open');if(g.x!==cameraDirections[view]*.8)throw Error('Gaze does not follow face');for(const style of Object.keys(eyeStyles)){state.eyeStyle=style;render();if(document.querySelector('#eyeGroup').innerHTML.includes('NaN'))throw Error('Invalid eye geometry');}if(eyeGaze('left').x!==-1||eyeGaze('right').x!==1)throw Error('Explicit look lost');}
 const version=document.title.match(/v(\d+)/)?.[1];if(!version||!document.querySelector('.appbar').textContent.includes(version))throw Error('Build label mismatch');
 const socketCheck=()=>{for(const arm of document.querySelectorAll('#torso [data-rig-arm]')){const fixed=new DOMPoint(0,48).matrixTransform(arm.getCTM()),moving=new DOMPoint(0,48).matrixTransform(arm.querySelector('[data-rig-shoulder]').getCTM());if(Math.hypot(fixed.x-moving.x,fixed.y-moving.y)>.001)throw Error('Shoulder left socket');}};
 const sample=document.createElementNS(svg.namespaceURI,'g');svg.append(sample);
 const noseCenter=()=>{
  const mark=sample.querySelector('circle');
  return new DOMPoint(627,694).matrixTransform(mark.getCTM()).matrixTransform(sample.getCTM().inverse()).x;
 };
 const noseMark='<circle cx="627" cy="694" r="1"/>';
 for(const view of ['front','left','right']){
  const turn=cameraDirections[view];
  sample.innerHTML=projectCameraMarkup('noseGroup',noseMark,view);
  const center=noseCenter();
  const depth=(center-cameraX(627,turn))*turn;
  if(turn?(depth<8||depth>16):Math.abs(center-627)>.01)throw Error('Nose is off the facial centerline in '+view);
  state.noseW=140;
  sample.innerHTML=adjustedFeatureSvg('noseGroup',projectCameraMarkup('noseGroup',noseMark,view),view);
  if(Math.abs(noseCenter()-center)>.01)throw Error('Nose width shifts its center in '+view);
 }
 state.noseW=100;
 for(const covering of ['tuckedChunni','patka']){
  sample.innerHTML=headwearSvg(covering,'#55496c');
  const shapes=[...sample.querySelectorAll('path[fill="#55496c"]')];
  if(shapes.length!==1)throw Error('Detached fabric on '+covering);
  const shape=shapes[0],box=shape.getBBox();
  if(box.x<5||box.x+box.width>107||box.y+box.height>94||!shape.isPointInFill(new DOMPoint(52,31)))throw Error('Head covering left the skull on '+covering);
 }
 // The floor rig must tuck the near thigh inside even the shortest shirt.
 const originalLook={shirt:state.shirt,bottom:state.bottom,bodyType:state.bodyType};
 state.bottom='jeans';
 for(const shirt of ['crew','camisole'])for(const bodyType of ['child','rounded','tall'])for(const pose of ['sit','kneel']){
  Object.assign(state,{shirt,bodyType});
  sample.innerHTML=floorRigSvg(pose,'profileLeft');
  const garment=sample.querySelector('[data-moving-garment]');
  const waist=new DOMPoint(610,1385).matrixTransform(garment.getScreenCTM());
  const atWaist=path=>path.isPointInFill(waist.matrixTransform(path.getScreenCTM().inverse()));
  const cloth=[...garment.querySelectorAll('path')].some(atWaist);
  const thigh=[...sample.querySelectorAll('[data-rig-leg="1"] > path')].some(atWaist);
  if(!cloth||!thigh)throw Error('Open waist on left profile: '+[shirt,bodyType,pose].join(' '));
 }
 Object.assign(state,originalLook);
 sample.remove();
 // Check visible joints in the assembled left profile, including the garment clip.
 const beforeProfile={...state},previousView=cameraView;
 try{
  cameraView='profileLeft';
  Object.assign(state,{framing:'full',pose:'relaxed',armPose:'rest',bodyType:'child',bottom:'churidar'});
  for(const shirt of ['kurti','formalAchkan','maxiDress']){
   state.shirt=shirt;render();
   const clip=document.querySelector('#torso [data-leg-occlusion]');
   for(let frame=0;frame<12;frame++){
    poseWalking(frame/10);
    for(const knee of document.querySelectorAll('#torso [data-rig-knee]')){
     const joint=new DOMPoint(0,0).matrixTransform(knee.getScreenCTM());
     const point=joint.matrixTransform(knee.closest('[clip-path]').getScreenCTM().inverse());
     if(!clip.isPointInFill(point))throw Error('Clipped profile knee '+shirt+' at '+frame);
    }
   }
  }
  for(const key of ['talk','explain','explainLeft','explainRight','explainAlternate','point','wave']){
   for(const time of [.72,1.35,2.02]){
    const pose=reactionPose(key,time);
    setBodyArmPose(pose.arms,pose.hands||{});
    for(const arm of document.querySelectorAll('#torso [data-rig-arm]')){
     const wrist=arm.querySelector('[data-rig-wrist]');
     const x=new DOMPoint(0,0).matrixTransform(wrist.getScreenCTM()).x;
     const socket=new DOMPoint(0,48).matrixTransform(arm.getScreenCTM()).x;
     if(x>socket+.03)throw Error('Profile wrist behind shoulder during '+key+' at '+time);
    }
   }
  }
 }finally{Object.assign(state,beforeProfile);cameraView=previousView;render();}
 // These performances must retain a visible iris between blinks.
 for(const key of ['nod','shake','listen','smile','laugh','calm','delight','bow','stretch']){
  const card=assetGridRig.build('kid-meher','animation',key,key);
  for(const t of [.17,.64,1.48,2.36]){
   assetGridRig.paint(card,key,t);
   if(!card.node.layers.eyeGroup.querySelector('circle'))throw Error('Missing profile iris: '+key+' at '+t);
  }
 }
 const clap=assetGridRig.build('kid-meher','animation','clap','clap');
 document.body.append(clap.node.svg);
 try{
  const palmGap=t=>{
   assetGridRig.paint(clap,'clap',t);
   const [a,b]=[...clap.node.svg.querySelectorAll('[data-rig-wrist]')].map(joint=>
    new DOMPoint(0,51).matrixTransform(joint.getCTM()).matrixTransform(clap.node.svg.getCTM().inverse()));
   return Math.hypot(a.x-b.x,a.y-b.y);
  };
  if(palmGap(.54)<60||palmGap(.82)>24||palmGap(1.09)<60)throw Error('Profile clap lost contact or separation');
 }finally{clap.node.svg.remove();}
 // Folded poses share a neck anchor. The bow rotates the body around the waist
 // while leaving both feet in their standing positions.
 for(const action of ['sit','kneel','bow']){
  const card=assetGridRig.build('kid-meher','animation',action,action);
  const {svg:preview,layers}=card.node;
  document.body.append(preview);
  try{
   const feet=()=>[...preview.querySelectorAll('[data-rig-foot]')].map(foot=>
    new DOMPoint(0,110).matrixTransform(foot.getCTM()).matrixTransform(preview.getCTM().inverse()));
   const start=feet();
   const clip=preview.querySelector('[data-leg-occlusion]'),standingClip=clip?.getAttribute('d');
   assetGridRig.paint(card,action,1.3);
   const m=layers.face.transform.baseVal.consolidate().matrix;
   if(action==='bow'){
    if(Math.atan2(m.b,m.a)>-Math.PI/5)throw Error('Profile bow too shallow');
    for(const time of [.22,.45,.80,1.3,2.2,2.7]){
     assetGridRig.paint(card,action,time);
     if(clip.isPointInFill(new DOMPoint(690,1440))||!clip.isPointInFill(new DOMPoint(610,1490))||!clip.isPointInFill(new DOMPoint(627,1700)))throw Error('Bow exposed the rear trouser edge or clipped the leg at '+time);
    }
   }else if(Math.abs(Math.hypot(m.a,m.b)-1)>.001)throw Error('Profile floor pose changed the head size');
   if(feet().some((foot,i)=>Math.hypot(foot.x-start[i].x,foot.y-start[i].y)>.002))throw Error('Feet moved during '+action);
   if(action==='bow'){
    assetGridRig.paint(card,action,3);
    if(clip.getAttribute('d')!==standingClip)throw Error('Bow did not restore the standing trouser contour');
   }
  }finally{preview.remove();}
 }
 // Building a cast member must leave the live editor's animated layers in place.
 const editorFace=svg.querySelector('#face'),editorArt=editorFace.firstElementChild;
 const editorTorso=svg.querySelector('#torso [data-body-rig]');
 editorFace.setAttribute('transform','rotate(4 627 900)');
 const isolated=newSceneActor('adult-harpreet',960);
 isolated.view='profileRight';
 isolated.appearance.visualStyle='cinematic';
 createSceneActor(isolated,960);
 if(editorFace.firstElementChild!==editorArt||svg.querySelector('#torso [data-body-rig]')!==editorTorso||
    editorFace.getAttribute('transform')!=='rotate(4 627 900)')throw Error('Actor creation reset the live editor');
 editorFace.removeAttribute('transform');

 for(const [preset,view] of [
  ['kid-meher','profileLeft'],['adult-harpreet','profileLeft'],['kid-sidak','profileRight']
 ]){
  const mat=assetGridRig.build(preset,'animation','mathaTek','mathaTek',view);
  const {svg:preview,layers}=mat.node;
  document.body.append(preview);
  try{
   const facing=preview.querySelector('[data-character-facing]')||preview;
   const local=(element,x,y)=>new DOMPoint(x,y).matrixTransform(element.getScreenCTM()).matrixTransform(facing.getScreenCTM().inverse());
   assetGridRig.paint(mat,'mathaTek',0);
   if(preview.querySelector('[data-matha-legs]'))throw Error('Matha Tek did not start standing');
   assetGridRig.paint(mat,'mathaTek',1.75);
   if(preview.querySelectorAll('[data-matha-leg]').length!==2)throw Error('Matha Tek omitted the kneeling step');
   const pivot=sceneWithState(mat.actor,bodyHeadPivot);
   const kneeling=local(layers.face,627,pivot);
   for(const time of [.8,1.10,1.22,1.38,1.75,2.7,4.15,5.3,6.2]){
    assetGridRig.paint(mat,'mathaTek',time);
    for(const shoe of preview.querySelectorAll('[data-matha-shoe]')){
     const origin=local(shoe,0,0),toe=local(shoe,140,0);
     if(Math.hypot(toe.x-origin.x,toe.y-origin.y)<54)throw Error('Matha Tek shoe collapsed during rotation');
     let ground=-Infinity;
     for(const path of shoe.querySelectorAll('path[fill]:not([fill="none"])')){
      const length=path.getTotalLength();
      for(let i=0;i<50;i++){
       const p=path.getPointAtLength(length*i/50);
       ground=Math.max(ground,local(shoe,p.x,p.y).y);
      }
     }
     if(Math.abs(ground-mathaGround)>4)throw Error('Matha Tek shoe lost floor contact');
    }
   }
   // Scrub backwards into the bowed hold and verify the pose is still stable.
   assetGridRig.paint(mat,'mathaTek',4.15);
   const bowed=local(layers.face,627,pivot);
   if(bowed.x>=kneeling.x-200||bowed.y<=kneeling.y)throw Error('Matha Tek did not bow forward and down');
   const palms=[...preview.querySelectorAll('[data-rig-wrist]')].map(hand=>local(hand,0,0));
   assetGridRig.paint(mat,'mathaTek',4.52);
   for(const [i,hand] of [...preview.querySelectorAll('[data-rig-wrist]')].entries()){
    const wrist=local(hand,0,0);
    if(Math.abs(wrist.y-(mathaGround-23))>12||Math.hypot(wrist.x-palms[i].x,wrist.y-palms[i].y)>2)throw Error('Matha Tek hands left their planted hold');
   }
   const braid=layers.hairBack.querySelector('[data-profile-braid]');
   if(braid&&Number(braid.getAttribute('transform').match(/-?[0-9.]+/)[0])===0)throw Error('Profile braid did not follow the bow');
   assetGridRig.paint(mat,'mathaTek',7.05);
   if(preview.querySelector('[data-matha-legs]')||preview.querySelector('[data-matha-socket]'))throw Error('Matha Tek did not return to standing');
  }finally{preview.remove();}
 }
 const bowPoster=animationPoster('mathaTek',968);
 document.body.append(bowPoster);
 try{
  const hands=[...bowPoster.querySelectorAll('[data-rig-wrist]')];
  for(const hand of hands){
   const wrist=new DOMPoint(0,0).matrixTransform(rigLocalMatrix(hand,bowPoster.querySelector('[data-character-facing]')||bowPoster));
   if(Math.abs(wrist.y-(mathaGround-23))>12)throw Error('Detached Matha Tek poster lost its planted hands');
  }
 }finally{bowPoster.remove();}
 // Check every legacy and picker build against both palm targets in Pop.
 for(const type of new Set([...Object.keys(BODY_PROFILES),...Object.keys(CHARACTER_BASES)])){
  const actor=newSceneActor('adult-harpreet',970);
  actor.view='profileLeft';
  Object.assign(actor.appearance,{bodyType:type,visualStyle:'premiumPop'});
  const node=createSceneActor(actor,970);
  sceneWithState(actor,()=>{
   const neutral=restingBodyPose('front');
   if(neutral.left[1]<5||neutral.right[1]<5)throw Error('Locked resting elbow '+type);
   for(const time of [4.2,1.25,4.51,7.1]){
    const pose=reactionPose('mathaTek',time);
    if(!pose.matha.fold)setBodyArmPose(restingBodyPose(),{},node.scope);
    paintCharacterFrame(node,pose);
    if(/NaN|Infinity/.test(node.svg.outerHTML))throw Error('Invalid frame '+type+' '+time);
    if(time>=4&&time<4.6){
     for(const wrist of node.svg.querySelectorAll('[data-rig-wrist]')){
      const point=new DOMPoint(0,0).matrixTransform(rigLocalMatrix(wrist,node.svg));
      const palm=wrist.querySelector('[data-arm-skin]');
      const plane=palm.getAttribute('d').match(/L([\d.]+) 39 Q/);
      if(!plane)throw Error('Missing supporting palm '+type);
      for(const along of [39,126]){
       const contact=new DOMPoint(+plane[1],along).matrixTransform(rigLocalMatrix(palm,node.svg));
       if(Math.abs(contact.y-(mathaGround-3))>5)throw Error('Palm plane '+type+' '+contact.y);
      }
      if(Math.abs(point.y-(mathaGround-23))>3)throw Error('Unplanted palm '+type+' '+point.y);
     }
    }
   }
  });
 }
 // Body depth varies with the build, and both cameras use the same head fit.
 const proportions={};
 for(const type of Object.keys(BODY_PROFILES)){
  const side=assetGridRig.build('adult-harpreet','bodyType',type,'stand','profileLeft');
  const front=assetGridRig.build('adult-harpreet','bodyType',type,'stand','front');
  const rigScale=card=>card.node.svg.querySelector('[data-body-rig]').transform.baseVal.getItem(0).matrix.a;
  const ratio=rigScale(side)/rigScale(front);
  if(ratio<.8)throw Error('Body is flattened in profile: '+type);
  const headFit=card=>card.node.layers.face.querySelector('[data-head-fit]').transform.baseVal.getItem(2).matrix.d;
  if(Math.abs(headFit(side)-headFit(front))>.001)throw Error('Head fit differs across cameras: '+type);
  proportions[type]={ratio,head:headFit(front)};
 }
 if(!(proportions.slim.ratio<proportions.classic.ratio&&proportions.classic.ratio<proportions.broad.ratio&&proportions.broad.ratio<proportions.rounded.ratio))throw Error('Body shapes lost their distinct profile depths');
 if(proportions.toddler.head>=proportions.child.head)throw Error('Toddler head fit is oversized');
 // Both cameras must paint identical fitted parts and joints at the same time.
 // The right actor carries one reflection outside those animated layers.
 function comparableLayer(layer,prefix){
  let markup=layer.outerHTML.replaceAll(prefix,'');
  // The two instances have different serial numbers. Preserve the
  // order and all references, including the iris gradients and chin clip.
  const ids=[...layer.querySelectorAll('defs [id]')].map(el=>el.id.replaceAll(prefix,''));
  const refs=ids.map((id,i)=>[id,id.replace(/-\d+(?=-iris$|$)/,'-local'+i)]);
  for(const [id,stable] of refs.sort((a,b)=>b[0].length-a[0].length))markup=markup.replaceAll(id,stable);
  return markup;
 }
 for(const [person,part,key,action] of [
  ['kid-meher','hair','indianWaves','talk'],['adult-harpreet','headwear','patialaDastaar','shake'],
  ['adult-omar','beard','sikhTapered','nod'],['kid-meher','dress','hanbok','walk'],
  ['adult-harpreet','shirt','formalAchkan','explainHeart'],['kid-meher','headwear','chunni','kneel'],
  ['kid-meher','headwear','chunni','bow'],['adult-harpreet','animation','clap','clap'],
  ['adult-harpreet','shirt','formalAchkan','bow'],['kid-meher','animation','sit','sit']
 ]){
  const left=assetGridRig.build(person,part,key,action,'profileLeft');
  const right=assetGridRig.build(person,part,key,action,'profileRight');
  const mirror=right.node.svg.querySelector('[data-character-facing]');
  if(left.node.svg.querySelector('[data-character-facing]')||mirror?.getAttribute('transform')!=='translate(1254 0) scale(-1 1)')throw Error('Missing profile reflection '+key);
  for(const t of [.26,.74,1.43]){
   for(const card of [left,right])assetGridRig.paint(card,action,t);
   for(const id of ['torso',...reactionHeadIds]){
    const a=left.node.layers[id],b=right.node.layers[id];
    if(!mirror.contains(b)||comparableLayer(a,left.node.prefix)!==comparableLayer(b,right.node.prefix))throw Error('Different profile artwork: '+[person,action,id,t].join(' '));
   }
  }
 }
 // A resting far wrist can overlap the trousers in projection during Explain Right.
 // Keep the arm behind the whole lower body while the near hand remains visible.
 for(const view of ['left','right','profileLeft','profileRight']){
  const far=cameraDirections[artworkView(view)];
  for(const action of ['explainRight','walk','bow','sit','kneel','mathaTek']){
   if(!view.startsWith('profile')&&action==='mathaTek')continue;
   const card=assetGridRig.build('kid-oliver','animation',action,action,view);
   const {torso}=card.node.layers;
   const lower=torso.querySelector('[data-lower-body]');
   const farLayer=torso.querySelector('[data-far-arm-layer]');
   const farArm=farLayer?.querySelector('[data-rig-arm]');
   const upper=torso.querySelector('[data-upper-body]');
   const nearArm=upper?.querySelector('[data-rig-arm]');
   for(const time of [0,1.12,2.1,3.1,6.85]){
    assetGridRig.paint(card,action,time);
    if(!farArm||Number(farArm.dataset.rigArm)!==far||Number(nearArm?.dataset.rigArm)!==-far||
       !(farArm.compareDocumentPosition(lower)&Node.DOCUMENT_POSITION_FOLLOWING)||
       !(lower.compareDocumentPosition(nearArm)&Node.DOCUMENT_POSITION_FOLLOWING)){
     throw Error('Arm depth order changed in '+view+' '+action+' at '+time);
    }
    if(farLayer.getAttribute('transform')!==upper.getAttribute('transform'))throw Error('Far shoulder lost torso motion in '+action+' '+time);
   }
  }
 }
 // The original chunni keeps its fitted side drape in both mirrored views.
 for(const view of ['profileLeft','profileRight']){
  const preset='sikh-bride';
  for(const action of ['nod','walk','sit','kneel']){
   const card=assetGridRig.build(preset,'animation',action,action,view);
   const {svg:preview,layers}=card.node;
   document.body.append(preview);
   try{
    const drape=layers.torso.querySelector('[data-profile-chunni-drape]');
    if(!drape)throw Error('Missing side-profile chunni '+preset);
    const head=layers.headwearFront.querySelector('[data-chunni-edge="head"]');
    const edges=['near','far'].map(side=>drape.querySelector('[data-chunni-edge="'+side+'"]'));
    const screenPoint=(path,distance)=>{
     const p=path.getPointAtLength(distance);
     return new DOMPoint(p.x,p.y).matrixTransform(path.getScreenCTM());
    };
    for(const t of [0,.34,.76,1.34,2.2]){
     assetGridRig.paint(card,action,t);
     for(const [i,edge] of edges.entries()){
      const a=screenPoint(head,i?head.getTotalLength():0),b=screenPoint(edge,0);
      if(Math.hypot(a.x-b.x,a.y-b.y)>.12)throw Error('Detached profile chunni edge '+[preset,view,action,t,i].join(' '));
     }
    }
    if(edges[1].getBBox().height<=edges[0].getBBox().height*1.12)throw Error('Profile chunni needs unequal hanging ends');
   }finally{preview.remove();}
  }
 }
 // Compare the same beard across cameras, including the stretched mouth cues.
 for(const [preset,beard,moustache] of [
  ['sikh-grandfather','sikhLong','sikhFull'],['elder-baldev','tied','sikhFull'],['adult-harpreet','sikhTapered','sikhCurled']
 ]){
  const depths=[];
  for(const view of ['front','left','right','profileLeft','profileRight']){
   const actor=newSceneActor(preset,993);
   actor.view=view;
   if(actor.appearance.beard!==beard||actor.appearance.moustache!==moustache)throw Error('Incorrect beard and moustache pairing '+preset);
   const {svg:preview,layers,prefix}=createSceneActor(actor,993);
   document.body.append(preview);
   try{sceneWithState(actor,()=>{
    const reference=preview.querySelector('[data-character-facing]')||preview;
    const depth=()=>{
     const strokes=[...layers.beardGroup.querySelectorAll('[data-beard-silhouette]')];
     if(!strokes.length)throw Error('Missing fitted beard '+preset+' '+view);
     return Math.max(...strokes.map(el=>{
      const box=el.getBBox(),point=new DOMPoint(box.x,box.y+box.height);
      return point.matrixTransform(el.getScreenCTM()).matrixTransform(reference.getScreenCTM().inverse()).y;
     }));
    };
    const neutral=depth();depths.push(neutral);
    const node={layers,prefix};
    for(const mouth of ['A','O','smile','MBP']){
     paintCharacterFrame(node,{...reactionPose('neutral',0),mouth,mouthFrom:'closed',mouthMix:.8});
     if(Math.abs(depth()-neutral)>12||/NaN|undefined/.test(layers.beardGroup.innerHTML+layers.moustacheGroup.innerHTML))throw Error('Beard changes fit during speech '+preset+' '+view);
     if(!layers.moustacheGroup.querySelector('path')||!layers.mouthGroup.querySelector('path'))throw Error('Moustache or mouth lost while speaking '+preset+' '+view);
    }
   });}finally{preview.remove();}
  }
  if(Math.max(...depths)-Math.min(...depths)>15)throw Error('Beard length changes with angle '+preset);
 }
 // Beard roots meet both ear bases in front and the exposed ear in profile.
 for(const beard of ['sikhLong','sikhTapered','tied','sikhCoiled','sikhRinglets','curly','wavy']){
  for(const view of ['front','profileLeft','profileRight']){
   const actor=newSceneActor('adult-harpreet',994);
   actor.view=view;
   Object.assign(actor.appearance,{beard,moustache:beard==='sikhCoiled'?'sikhTightCurl':'sikhSwept'});
   const {svg:preview,layers}=createSceneActor(actor,994);
   preview.setAttribute('width',540);preview.setAttribute('height',920);
   document.body.append(preview);
   try{
    const earPaths=view==='front'?[layers.earLeft.querySelector('path'),layers.earRight.querySelector('path')]:
     [layers.face.querySelector('[data-profile-ear] path')];
    const hair=layers.beardGroup.querySelector('[data-beard-silhouette]');
    if(!hair||!layers.moustacheGroup.querySelector('path'))throw Error('New facial hair missing '+beard+' '+view);
    const toHair=hair.getScreenCTM().inverse(),beardBox=hair.getBoundingClientRect();
    for(const ear of earPaths){
     const earBox=ear.getBoundingClientRect(),toEar=ear.getScreenCTM().inverse();
     let contact=0,exposed=0;
     for(let y=earBox.top+.5;y<earBox.bottom;y+=.7)for(let x=earBox.left+.5;x<earBox.right;x+=.7){
      const sample=new DOMPoint(x,y);
      if(!ear.isPointInFill(sample.matrixTransform(toEar)))continue;
      if(x>=beardBox.left&&x<=beardBox.right&&y>=beardBox.top&&y<=beardBox.bottom&&hair.isPointInFill(sample.matrixTransform(toHair)))contact++;
      else exposed++;
     }
     if(!contact||exposed<contact)throw Error('Beard root misses or covers its ear '+beard+' '+view+' '+contact+'/'+exposed);
    }
   }finally{preview.remove();}
  }
 }
 // Idle is an anchored, seekable loop on different builds and camera views.
 for(const [person,view,hair] of [
  ['kid-meher','profileRight','indianSideBraid'],['adult-harpreet','front','crop'],
  ['test-woven','left','indianWaves'],['kid-meher','front','indianWaves']
 ]){
  const card=assetGridRig.build(person,'animation','idle','idle',view);
  card.actor.appearance.hair=hair;
  card.node=createSceneActor(card.actor,974);
  const {svg:preview,layers}=card.node;
  document.body.append(preview);
  try{
   const feet=()=>[...preview.querySelectorAll('[data-rig-foot]')].map(foot=>
    new DOMPoint(0,110).matrixTransform(foot.getScreenCTM()).matrixTransform(preview.getScreenCTM().inverse()));
   const sample=time=>{
    assetGridRig.paint(card,'idle',time);
    return [layers.face.getAttribute('transform'),layers.hairBack.getAttribute('transform'),
     layers.torso.querySelector('[data-upper-body]').getAttribute('transform'),
     layers.hairBack.querySelector('[data-profile-braid]')?.getAttribute('transform')];
   };
   const start=sample(0),anchor=feet(),sampled=sample(1.82);
   if(start[0]===sampled[0]||start[2]===sampled[2])throw Error('Idle body looks frozen '+person+' '+view);
   if((sampled[3]&&start[3]===sampled[3])||(view==='front'&&hair==='indianWaves'&&start[1]===sampled[1]))throw Error('Idle hair lost its overlap');
   if(feet().some((foot,i)=>Math.hypot(foot.x-anchor[i].x,foot.y-anchor[i].y)>.002))throw Error('Idle feet drift');
   sample(1.24);
   if(layers.eyeGroup.querySelector('circle'))throw Error('Idle blink did not close');
   sample(1.55);
   if(!layers.eyeGroup.querySelector('circle'))throw Error('Idle blink did not reopen');
   if(JSON.stringify(sample(UmtoMotion.idleDuration))!==JSON.stringify(start)||
      JSON.stringify(sample(1.82))!==JSON.stringify(sampled))throw Error('Idle does not loop or seek deterministically');
  }finally{preview.remove();}
 }
 // The organic poses keep projected area while changing width and height.
 const squash=assetGridRig.build('test-woven','animation','idle','idle','profileRight');
 document.body.append(squash.node.svg);
 try{
  for(const action of ['idle','walk','surprise','laugh']){
   const extents=[];
   for(const t of [0,.14,.23,.38,.56,.72,.92,1.42,2.4]){
    assetGridRig.paint(squash,action,t);
    const {torso,face}=squash.node.layers;
    const upper=torso.querySelector('[data-upper-body]').transform.baseVal.consolidate()?.matrix;
    if(upper){
     const determinant=upper.a*upper.d-upper.b*upper.c;
     if(Math.abs(determinant-1)>.00001||Math.abs(upper.d-1)>.024)throw Error('Torso squash changed volume or exceeded its limit '+action);
     extents.push(upper.d);
    }
    const head=face.transform.baseVal.consolidate().matrix;
    if(Math.abs(head.a*head.d-head.b*head.c-1)>.00001)throw Error('Head squash changed volume '+action);
   }
   if(!extents.some(n=>n<1)||!extents.some(n=>n>1))throw Error('Missing squash or stretch '+action);
  }
 }finally{squash.node.svg.remove();}
 // Harjit's new garment has its own cut in every view and keeps custom colours.
 for(const view of ['front','left','right','profileLeft','profileRight']){
  const actor=newSceneActor('test-woven',973);
  Object.assign(actor,{view,action:'idle'});
  Object.assign(actor.appearance,{shirtColour:'#534f83',headwearColour:'#d8908a',trouserColour:'#e5d9c6'});
  const node=createSceneActor(actor,973);
  document.body.append(node.svg);
  try{sceneWithState(actor,()=>{
   const {torso,headwearFront}=node.layers;
   const bodice=torso.querySelector('[data-woven-kameez]');
   const drape=headwearFront.querySelector('[data-woven-chunni]');
   const fabric=drape?.querySelector('[data-chunni-fabric]');
   if(!bodice?.querySelector('[fill="#534f83"]')||fabric?.getAttribute('fill')!=='#d8908a'||
      !torso.querySelector('[data-leg-surface][fill="#e5d9c6"]')){
    throw Error('Woven suit colours missing in '+view);
   }
   const profile=view.startsWith('profile');
   const covered=profile
    ?[[63,30],[87,121],[84,174],[102,201],[111,318],[32,219]]
    :[[53,30],[0,160],[107,166],[55,218],[56,242],[-26,292],[126,287]];
   const openings=profile?[[34,83],[55,267]]:[[53,81],[51,287]];
   for(const [action,time] of [['idle',0],['idle',1.18],['nod',.45],['surprise',.38],['walk',.52],['kneel',1.3]]){
    const pose=reactionPose(action,time);
    paintCharacterFrame(node,pose);
    const drapes=node.svg.querySelectorAll('[data-chunni-fabric], [data-chunni-shoulders]');
    if(drapes.length!==1||drapes[0]!==fabric||!fabric.hasAttribute('data-chunni-source')){
     throw Error('Woven chunni must stay in one deformable piece '+view+' '+action);
    }
    const inFabric=([x,y])=>{
     const turn=profile?0:cameraDirections[view];
     const depth=turn*UmtoMotion.smooth((y-130)/80)*(1-UmtoMotion.smooth((y-259)/96));
     const p=chunniPoint(x+depth*((x-50)*turn<0?-9:-4),y+depth*(x-50)*.12,pose,pose.postureOffset||0);
     return fabric.isPointInFill(new DOMPoint(p.x,p.y));
    };
    if(!covered.every(inFabric)||openings.some(inFabric)){
     throw Error('Woven chunni lost shoulder coverage or obscured the face '+view+' '+action);
    }
   }
  });}finally{node.svg.remove();}
 }
 // Each style and border colour work with the same stable attachments.
 const fabricActor=newSceneActor('test-woven',974);
 fabricActor.view='profileRight';
 sceneWithState(fabricActor,()=>{
  const calm=reactionPose('idle',.8);
  const anchor=chunniPoint(90,170,calm),hem=chunniPoint(105,326,calm);
  state.chunniWind=90;
  const windyAnchor=chunniPoint(90,170,calm),windyHem=chunniPoint(105,326,calm);
  if(Math.hypot(anchor.x-windyAnchor.x,anchor.y-windyAnchor.y)>.001||
     Math.abs(hem.x-windyHem.x)<1)throw Error('Chunni wind must move only free cloth');
  const walkA=reactionPose('walk',.17),walkB=reactionPose('walk',.47);
  if(walkA.fabricFollow===walkB.fabricFollow||!reactionPose('talk',.8).fabricTalking)throw Error('Chunni follow-through missing');
  const bow=reactionPose('mathaTek',4.2);
  const foldedArt=document.createElementNS('http://www.w3.org/2000/svg','g');
  for(const style of ['everyday','phulkari','elegant']){
   Object.assign(state,{chunniStyle:style,chunniBorderColour:'#abedf3'});
   foldedArt.innerHTML=wovenChunniSvg('profileLeft');
   if(foldedArt.firstElementChild.dataset.wovenChunni!==style||!foldedArt.querySelector('[stroke="#abedf3"]')||
      !!foldedArt.querySelector('[data-chunni-embroidery]')!==(style==='phulkari'))throw Error('Chunni style or custom border missing');
   const source=foldedArt.querySelector('[data-chunni-fabric]').getAttribute('d');
   if(/NaN|Infinity/.test(chunniPath(source,bow,bow.body)))throw Error('Matha tek chunni path is invalid');
  }
 });
 // Inspect the actual filled path across descent, contact and recovery.
 const bowCard=assetGridRig.build('test-woven','animation','mathaTek','mathaTek','profileRight');
 document.body.append(bowCard.node.svg);
 try{sceneWithState(bowCard.actor,()=>{
  const fabric=bowCard.node.layers.headwearFront.querySelector('[data-chunni-fabric]');
  for(const time of [0,.6,1.55,2.5,3.3,4,4.8,5.35,6.25,7.1]){
   const pose=reactionPose('mathaTek',time);
   paintCharacterFrame(bowCard.node,pose,pose.body);
   const tail=chunniPoint(112,320,pose,(pose.body||0)+(pose.postureOffset||0));
   if(!fabric.isPointInFill(new DOMPoint(tail.x,tail.y)))throw Error('Chunni tail folded out of its fill at '+time);
   const length=fabric.getTotalLength();
   for(let sample=0;sample<160;sample++){
    const point=fabric.getPointAtLength(length*sample/160);
    if(210+point.y*5>mathaGround+1)throw Error('Chunni hem passed the floor at '+time);
   }
  }
  const travel=(material,x,y)=>{
   state.fabricDrape=material;
   const positions=Array.from({length:12},(_,i)=>chunniPoint(x,y,reactionPose('walk',i*.1)).x);
   return Math.max(...positions)-Math.min(...positions);
  };
  const light=travel('light',111,326),structured=travel('structured',111,326);
  if(light<21||light<structured*1.9||
     Math.abs(travel('light',90,170)-travel('structured',90,170))>.001){
   throw Error('Fabric weights must change hem travel while leaving the shoulder pinned');
  }
 });}finally{bowCard.node.svg.remove();}
 const chunni=await checkChunniDrape();
 for(const hair of ['indianSilky','indianWaves','indianPonytail','indianSideBraid','indianTwinBraids','indianJasmine'])for(const view of ['front','left','right','profileLeft']){state.hair=hair;cameraView=view;render();if(!document.querySelector('#frontHair path'))throw Error('Missing long hair');}
 if(premadeCharacters.filter(p=>p.id.startsWith('india-')).length!==8)throw Error('Indian presets missing');
 feature='hair';for(const section of ['girls','boys','all']){hairSection=section;drawDesigns();if(!document.querySelector('[data-hair-section="'+section+'"][aria-pressed="true"]'))throw Error('Hair filter broken');}
 // The same filled skin path must contain the wrist, the hand and a point
 // well up the forearm, including when the hand rolls independently.
 state.shirt='linenTunic';state.framing='full';
 for(const view of ['front','left','right']){
  cameraView=view;render();
  const arms=[...document.querySelectorAll('#torso [data-rig-arm]')];
  for(const pose of ['relaxed','wave','open','point','fist'])for(const bend of [-48,0,52]){
   const spec={pose,view:pose==='relaxed'?'edge':'palm'};
   setBodyArmPose({left:[-12,-87,bend],right:[8,-35,-bend]},{left:spec,right:spec});
   for(const arm of arms){
    const skin=arm.querySelector('[data-arm-skin]'),elbow=arm.querySelector('[data-rig-elbow]'),wrist=arm.querySelector('[data-rig-wrist]');
    const contains=(joint,x,y)=>skin.isPointInFill(new DOMPoint(x,y).matrixTransform(joint.getCTM()).matrixTransform(skin.getCTM().inverse()));
    if(!contains(elbow,0,48)||!contains(wrist,0,26))throw Error('Forearm or palm disconnected '+pose);
    for(const y of [-8,0,8])for(const x of [-10,0,10])if(!contains(wrist,x,y))throw Error('Wrist gap '+pose+' '+bend);
   }
  }
 }
 // One fitted outline covers the bend and the cuff, without round elbow caps.
 state.shirt='crew';
 for(const view of ['front','left','right']){
  cameraView=view;render();
  for(const angle of [-145,-103,-45,0,45,103,145]){
   setBodyArmPose({left:[-35,angle,14],right:[-28,-angle,-14]});
   for(const arm of document.querySelectorAll('#torso [data-rig-arm]')){
    const surface=arm.querySelector('[data-sleeve-surface]'),elbow=arm.querySelector('[data-rig-elbow]');
    if(!surface||arm.querySelectorAll('[data-sleeve-surface]').length!==1)throw Error('Split sleeve outline');
    for(const y of [0,22,100,BODY_RIG.forearm-10]){
     const point=new DOMPoint(0,y).matrixTransform(elbow.getCTM()).matrixTransform(surface.getCTM().inverse());
     if(!surface.isPointInFill(point))throw Error('Sleeve left a gap at '+view+' '+angle+' '+y);
    }
   }
  }
 }
 const styles=Object.keys(WARDROBE);let checks=0;
 for(const shirt of styles)for(const view of ['front','left','right'])for(const framing of ['head','full']){
  state.shirt=shirt;cameraView=view;state.framing=framing;render();
  const legSurfaces=[...document.querySelectorAll('#torso [data-leg-surface]')];
  const geometry=()=>JSON.stringify([...document.querySelectorAll('#torso path')].filter(n=>!n.closest('[data-hand-action], [data-sleeve-surface]')).map(n=>n.getAttribute('d')));
  const original=geometry();const nodes=[...document.querySelectorAll('#torso [data-rig-arm]')];
  for(const time of [0,.2,1,2.8,3.5]){poseHeadshotArms(reactionPose('wave',time));socketCheck();if(geometry()!==original)throw Error('Geometry changed '+shirt);if(nodes.some(n=>!n.isConnected))throw Error('Rig replaced mid-animation');checks++;}
  if(framing==='full'){for(const time of Array.from({length:24},(_,i)=>i*.05)){poseWalking(time);socketCheck();if(document.getElementById('torso').innerHTML.includes('NaN'))throw Error('Invalid gait');
   for(const leg of document.querySelectorAll('#torso [data-rig-leg]')){
    const side=+leg.dataset.rigLeg,g=walkingStep(time,side),turn=cameraDirections[view],x=standingKneeX(bodyBottomProfile(),bodyAnkleX()),cloth=leg.querySelector('[data-leg-surface]');
    const knee=new DOMPoint(x+turn*side*.72*g.kneeForward,g.kneeDown);
    if(!legSurfaces.includes(cloth)||!cloth.isPointInFill(knee))throw Error('Uncovered knee '+shirt+' '+view);
    if(leg.querySelectorAll('[data-leg-surface]').length!==1)throw Error('Duplicate trouser segment');
   }
   const rig=document.querySelector('#torso [data-body-rig]'),fills=[...document.querySelectorAll('#torso [data-leg-surface],#torso [data-rig-pelvis] path')].filter(p=>p.getAttribute('fill')===state.trouserColour);
   for(const dx of [-90,-45,0,45,90])for(const y of [1450,1500,1550]){
    const point=new DOMPoint(bodyCameraX(627+dx,cameraDirections[view]),y).matrixTransform(rig.getCTM());
    if(!fills.some(path=>path.isPointInFill(point.matrixTransform(path.getCTM().inverse()))))throw Error('Hip coverage gap '+view+' '+time+' '+dx+' '+y);
   }
   for(const arm of nodes)if(arm.querySelector('[data-action-hand]').dataset.actionHand!=='relaxed')throw Error('Walking lost relaxed hand');}render();if(document.querySelector('#torso [data-rig-hip]').hasAttribute('transform'))throw Error('Gait reset failed');}
  if(nodes.length!==2)throw Error('Expected exactly two arms');
  if(framing==='full'&&document.querySelectorAll('#torso [data-rig-knee]').length!==2)throw Error('Leg joint missing');
 }
 state.framing='head';cameraView='front';render();poseHeadshotArms(reactionPose('explain',1));
 if(document.querySelectorAll('#torso [data-hand-action][display="inline"] [data-action-hand="palmUp"]').length!==1||document.querySelectorAll('#torso [data-hand-action][display="inline"] [data-action-hand="point"]').length!==1)throw Error('Explaining hand states lost');

 state.pose='relaxed';state.armPose='rest';
 for(const key of ['wave','explain','point','shrug','celebrate','thumbsUp','stop','welcome','countOne','bow','dance']){
  const sample=time=>{
   const p=reactionPose(key,time);
   return ['left','right'].flatMap(side=>{
    const [shoulder,elbow,wrist]=p.arms[side];
    return [shoulder,elbow,wrist+(p.hands?.[side]?.roll??0)];
   });
  };
  for(let i=0;i<360;i++){
   const pose=sample(i/100),next=sample((i+1)/100);
   if(pose.some((angle,j)=>Math.abs(angle-next[j])>6))throw Error('Arm snaps during '+key+' at '+i/100);
   if(Math.abs(pose[1])>135||Math.abs(pose[4])>135||Math.abs(pose[2])>38||Math.abs(pose[5])>38)throw Error('Overturned joint during '+key);
  }
  const rest=Object.values(restingBodyPose()).flat();
  for(const time of [0,.01,2.99,3.6]){
   if(sample(time).some((angle,j)=>Math.abs(angle-rest[j])>.35))throw Error('Gesture misses resting pose in '+key);
  }
 }

 scene.cast=[newSceneActor('kid-sidak',0),newSceneActor('kid-meher',1)];
 scene.cast.forEach(actor=>{actor.action='talk';});
 scene.alternate=true;
 rebuildSceneCast();
 const sceneElbows=time=>{
  paintScene(time);
  return scene.nodes.map(node=>node.svg.querySelector('[data-rig-arm="-1"] [data-rig-elbow]').transform.baseVal.getItem(0).angle);
 };
 const neutral=scene.cast.map(actor=>sceneWithState(actor,()=>restingBodyPose().left[1]));
 const firstTurn=sceneElbows(1),secondTurn=sceneElbows(3.4);
 if(firstTurn[0]>-50||Math.abs(firstTurn[1]-neutral[1])>.001||secondTurn[1]>-50||Math.abs(secondTurn[0]-neutral[0])>.001)throw Error('A listener gestured during the other speaker’s turn');
 for(const time of [2.39,2.41]){
  if(sceneElbows(time).some((angle,i)=>Math.abs(angle-neutral[i])>1))throw Error('Arms snap at a speaker handoff');
 }

 WARDROBE.testDesign={label:'Test',template:'short',neck:'v',pocket:true};state.shirt='testDesign';render();if(!document.querySelector('[data-garment="testDesign"]'))throw Error('Registry addition failed');delete WARDROBE.testDesign;render();if(!document.querySelector('[data-garment="crew"]'))throw Error('Removed design fallback failed');
 return {styles:styles.length,checks,templates:Object.keys(GARMENT_TEMPLATES).length,chunni};
});assert.deepEqual(errors,[]);console.log('PASS',result);await browser.close();})().catch(e=>{console.error(e);process.exit(1)});
