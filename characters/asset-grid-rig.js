'use strict';
// Runs in the studio's document so each card uses the same rig as a scene actor.
(()=>{
 const groups={
  headwear:['Headwear',headwearNames],hair:['Hair',catalogs.hair],shirt:['Tops',topNames],
  dress:['Dresses',dressNames],bottom:['Bottoms',catalogs.bottom],shoe:['Footwear',{sneaker:'Sneakers',jutti:'Jutti'}],
  head:['Head shape',headPresets],bodyType:['Body shape',BODY_PROFILES],
  eyeStyle:['Eyes',eyeStyles],brows:['Brows',catalogs.brows],nose:['Noses',catalogs.nose],ears:['Ears',catalogs.ears],
  mouthStyle:['Lips',mouthStyles],mouth:['Mouth poses',mouthNames],glasses:['Glasses',catalogs.glasses],
  beard:['Beards',beardNames],moustache:['Moustaches',moustacheNames],facialHair:['Beard and moustache sets',facialHairLooks],
  handPose:['Hands',catalogs.handPose],handSurface:['Hand views',catalogs.handSurface]
 };
 let serial=1000;
 function build(person,part,key,action){
  const actor=newSceneActor(person,0),look=actor.appearance;
  actor.view='profileLeft';actor.action=action;
  if(part==='shoe'){
   look.shirt=key==='jutti'?'formalAchkan':'crew';
   Object.assign(look,WARDROBE[look.shirt].outfitDefaults||{});
  }else{
   look[part==='dress'?'shirt':part]=key;
   if(part==='hair')look.headwear='none';
   if(part==='bottom'&&WARDROBE[look.shirt]?.template==='dress')look.shirt='crew';
   if(part==='shirt'||part==='dress')Object.assign(look,WARDROBE[key]?.outfitDefaults||{});
   if(part==='facialHair'){
    look.beard=facialHairLooks[key].beard;look.moustache=facialHairLooks[key].moustache;
   }
   if(part==='beard')look.moustache='none';
   if(part==='moustache')look.beard='none';
   if(part==='handPose'||part==='handSurface'){look.gestureSide=1;look.armPose='present';}
  }
  const node=createSceneActor(actor,++serial);
  node.svg.setAttribute('overflow','hidden');
  node.svg.setAttribute('aria-label',groups[part][0]+' · '+key);
  const floorDrop=sceneWithState(actor,()=>floorPostureOffset(action));
  return {actor,node,part,key,floorDrop};
 }
 function paint(card,action,t){
  if(action==='stand'&&!['handPose','handSurface'].includes(card.part))return;
  const {node,actor,part,key}=card;
  sceneWithState(actor,()=>{
   const p=reactionPose(action==='talk'?'explain':action,t);
   if(action==='walk'){
    p.y=-3*(1-Math.cos(t*Math.PI*4/1.2));p.mouth='smile';
   }
   if(action==='talk')Object.assign(p,UmtoMotion.speechPose(['closed','EE','A','O','U','MBP'],t,7));
   if(part==='mouth'){p.mouth=key;p.mouthFrom=key;p.mouthMix=1}
   if(part==='brows')p.brows=key;
   if(action==='walk'||action==='dance')poseWalking(action==='walk'?t:t*.7,node.scope);
   if(action!=='walk')setBodyArmPose(p.arms||restingBodyPose(),p.hands||{},node.scope);
   // Preserve the chosen hand even when an action specifies a different gesture.
   if(part==='handPose'||part==='handSurface'){
    const arm=node.scope.querySelector('#torso [data-rig-arm="1"]');
    if(arm){
     const angles=(p.arms||restingBodyPose()).right||[-18,-30,0];
     poseRigArm(arm,angles,{pose:state.handPose==='auto'?'relaxed':state.handPose,view:state.handSurface==='auto'?'edge':state.handSurface},-1);
    }
   }
   if(action!=='stand'){
    paintSceneActorFace(node,p);
    node.layers.torso.setAttribute('transform','translate(0 '+p.body+')');
   }
   for(const hand of node.svg.querySelectorAll('[data-hand-action]'))remapSceneRefs(hand,node.prefix);
  });
 }
 window.assetGridRig={
  people:premadeCharacters.map(({id,name})=>[id,name]),
  groups:Object.entries(groups).map(([part,[label,options]])=>({part,label,options:Object.entries(options).map(([key,value])=>[key,typeof value==='string'?value:value.label||key])})),
  actions:[['stand','Standing'],['talk','Talking'],...headshotAnimations.map(([id,label])=>[id,label])],
  build,paint
 };
})();
