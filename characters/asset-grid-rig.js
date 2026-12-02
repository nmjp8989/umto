'use strict';
// Runs in the studio's document so each card uses the same rig as a scene actor.
(()=>{
 const groups={
  headwear:['Headwear',headwearNames],hair:['Hair',catalogs.hair],shirt:['Tops',topNames],
  dress:['Dresses',dressNames],bottom:['Bottoms',catalogs.bottom],shoe:['Footwear',{sneaker:'Sneakers',jutti:'Jutti'}],
  head:['Head shape',headPresets],bodyType:['Character base',CHARACTER_BASES],
  eyeStyle:['Eyes',eyeStyles],brows:['Brows',catalogs.brows],nose:['Noses',catalogs.nose],ears:['Ears',catalogs.ears],
  mouthStyle:['Lips',mouthStyles],mouth:['Mouth poses',mouthNames],glasses:['Glasses',catalogs.glasses],
  beard:['Beards',beardNames],moustache:['Moustaches',moustacheNames],facialHair:['Beard and moustache sets',facialHairLooks],
  handPose:['Hands',catalogs.handPose],handSurface:['Hand views',catalogs.handSurface]
 };
 let serial=1000;
 function build(person,part,key,action,view='profileLeft',bodyType){
  const actor=newSceneActor(person||(bodyType?'base-'+bodyType:'kid-meher'),0),look=actor.appearance;
  actor.view=view;actor.action=action;
  if(part==='shoe'){
   look.shirt=key==='jutti'?'formalAchkan':'crew';
   Object.assign(look,WARDROBE[look.shirt].outfitDefaults||{});
  }else if(part!=='animation'){
   look[part==='dress'?'shirt':part]=key;
   if(part==='hair')look.headwear='none';
   if(part==='bottom'&&WARDROBE[look.shirt]?.template==='dress')look.shirt='crew';
   if(part==='shirt'||part==='dress')Object.assign(look,WARDROBE[key]?.outfitDefaults||{});
   if(part==='facialHair'){
    look.beard=facialHairLooks[key].beard;look.moustache=facialHairLooks[key].moustache;
   }
   if(part==='beard')look.moustache='none';
   if(part==='moustache')look.beard='none';
   if(part==='handPose'||part==='handSurface'){
    look.gestureSide=1;look.handPose=part==='handPose'?key:'auto';look.handSurface=part==='handSurface'?key:'auto';
    look.armPose=action==='stand'&&key!=='auto'?'present':'rest';
   }
  }
  if(bodyType)look.bodyType=bodyType;
  const node=createSceneActor(actor,++serial);
  if((part==='handPose'||part==='handSurface')&&key!=='auto'){
   const arm=node.scope.querySelector('#torso [data-rig-arm="1"]');
   if(part==='handPose')arm.dataset.previewHandPose=key;
   else arm.dataset.previewHandView=key;
  }
  node.svg.setAttribute('overflow','hidden');
  const angle={front:'Front',left:'Left ¾',right:'Right ¾',profileLeft:'Left profile',profileRight:'Right profile'};
  node.svg.setAttribute('aria-label',(part==='animation'?'Animation':groups[part][0])+' · '+key+' · '+angle[view]);
  const {headFrames,floorDrop}=sceneWithState(actor,()=>{
   // Use the extremes of the bow so close-ups stay framed throughout the loop.
   const headFrames=[new DOMMatrix()];
   if(action==='bow'||action==='mathaTek'){
    const group=document.createElementNS(node.svg.namespaceURI,'g');
    group.setAttribute('transform',reactionHeadTransform(reactionPose(action,action==='bow'?1.12:4),'face'));
    headFrames.push(group.transform.baseVal.consolidate().matrix);
   }
   return {headFrames,floorDrop:floorPostureOffset(action)};
  });
  return {actor,node,part,key,headFrames,floorDrop};
 }
 function paint(card,action,t){
  if(action==='stand'&&!['handPose','handSurface'].includes(card.part))return;
  const {node,actor,part,key}=card;
  sceneWithState(actor,()=>{
   const p=reactionPose(action,t);
   if(action==='walk'){
    p.y=-3*(1-Math.cos(t*Math.PI*4/1.2));p.mouth='smile';
   }
   if(part==='mouth'){p.mouth=key;p.mouthFrom=key;p.mouthMix=1}
   if(part==='brows')p.brows=key;
   if(action==='walk')poseWalking(t,node.scope);
   if(action==='dance')poseDanceSteps(t,node.scope);
   if(action!=='walk'&&!p.matha?.fold)setBodyArmPose(p.arms||restingBodyPose(),p.hands||{},node.scope);
   if(action!=='stand'){
    paintSceneActorFace(node,p);
    node.layers.torso.setAttribute('transform','translate(0 '+p.body+')');
   }
   // poseRigArm updates the existing contour and lines. Their paint servers
   // were namespaced once when the scene actor was created.
  });
 }
 const actions=[['stand','Standing'],['talk','Talking'],...headshotAnimations.map(([key,label])=>[key,label])];
 // Include the scene-only actions and additional hand performances supported by the rig.
 const gallery=new Map([...Object.entries(sceneActions),...actions]);
 gallery.delete('stand');
 for(const [key,label] of Object.entries({blink:'Blink',victory:'Victory sign',thumbsUp:'Thumbs up',stop:'Stop gesture',fistPump:'Fist pump',welcome:'Welcome',okay:'OK sign',pinch:'Pinching',countOne:'Count one'}))gallery.set(key,label);
 const lead=['talk','walk','mathaTek','nod','shake','explain'];
 const animations=[...new Set([...lead,...gallery.keys()])].map(key=>[key,gallery.get(key)]);
 window.assetGridRig={
  people:premadeCharacters.map(({id,name})=>[id,name]),
  bodyTypes:Object.entries(CHARACTER_BASES).map(([key,{label}])=>[key,label]),
  groups:Object.entries(groups).map(([part,[label,options]])=>({part,label,options:Object.entries(options).map(([key,value])=>[key,typeof value==='string'?value:value.label||key])})),
  actions,animations,duration:animationDuration,
  isProfileOnly:action=>action==='mathaTek',
  build,paint,
  setFacing(card,view){
   card.actor.view=view;
   applyFacing(card.node.svg,view);
  }
 };
})();
