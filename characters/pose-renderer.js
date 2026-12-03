'use strict';

// Resolve SVG joint transforms in rig units, before layout or CSS sizing.
function rigLocalMatrix(element,ancestor){
 let matrix=new DOMMatrix();
 for(let layer=element;layer&&layer!==ancestor;layer=layer.parentElement){
  const transforms=layer.transform?.baseVal;
  if(!transforms?.numberOfItems)continue;
  let local=new DOMMatrix();
  for(let i=0;i<transforms.numberOfItems;i++)local=local.multiply(transforms.getItem(i).matrix);
  matrix=local.multiply(matrix);
 }
 return matrix;
}

// Apply one resolved pose to the same layers in every preview and scene.
function paintCharacterFrame(node,p,bodyOffset=0){
 const {layers,prefix}=node;
 fitMathaHeadwear(p,layers.headwearFront);
 if(bodyOffset||layers.torso.hasAttribute('data-frame-offset')){
  if(bodyOffset){UmtoMotion.attr(layers.torso,'transform',`translate(0 ${bodyOffset.toFixed(3)})`);layers.torso.dataset.frameOffset='';}
  else{layers.torso.removeAttribute('transform');delete layers.torso.dataset.frameOffset;}
 }
 poseProfileWaist(layers.torso,p);
 const gazeX=Math.round((p.gazeX||0)/3)*3,gazeY=Math.round((p.gazeY||0)/3)*3;
 const eyesKey=[p.eyes,gazeX,gazeY,p.wink].join(':');
 const cache=node.faceParts||(node.faceParts={});
 const update=(id,key,art)=>{
  if(cache[id]===key)return;
  const layer=layers[id];
  layer.innerHTML=cameraMarkup(id,art());
  if(prefix)remapSceneRefs(layer,prefix);
  cache[id]=key;
 };
 update('eyeGroup',eyesKey,()=>animationEyesSvg({eyes:p.eyes,wink:p.wink,gazeX,gazeY}));
 update('eyebrowGroup',p.brows,()=>browSvg(p.brows));
 const step=Math.round((p.mouthMix??1)*12)/12,from=step===1?p.mouth:(p.mouthFrom||p.mouth),mouthKey=[p.mouth,from,step].join(':');
 update('mouthGroup',mouthKey,()=>mouthGroupMarkup(p.mouth,from,step));
 update('beardGroup',mouthKey,()=>jawBeardSvg(p.mouth,from,step));
 update('moustacheGroup',mouthKey,()=>moustacheSvg(state.moustache,undefined,p.mouth,from,step));
 for(const id of reactionHeadIds)UmtoMotion.attr(layers[id],'transform',reactionHeadTransform(p,id));
 const braid=layers.hairBack.querySelector('[data-profile-braid]');
 if(braid){
  // The source braid is mirrored inside the profile drawing. Let it lag the
  // head tilt around the crown attachment instead of moving like a rigid spike.
  const angle=UmtoMotion.clamp(p.angle*.33,-32,32);
  UmtoMotion.attr(braid,'transform',`rotate(${angle.toFixed(2)} 454 646)`);
 }
 poseChunniDrape(layers,p,bodyOffset+(p.postureOffset||0));
}
