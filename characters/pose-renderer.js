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
 const blink=Math.round((p.blink||0)*10)/10;
 const eyesKey=[p.eyes,gazeX,gazeY,p.wink,blink].join(':');
 const cache=node.faceParts||(node.faceParts={});
 const update=(id,key,art)=>{
  if(cache[id]===key)return;
  const layer=layers[id];
  layer.innerHTML=cameraMarkup(id,art());
  if(prefix)remapSceneRefs(layer,prefix);
  cache[id]=key;
 };
 update('eyeGroup',eyesKey,()=>animationEyesSvg({eyes:p.eyes,wink:p.wink,gazeX,gazeY,blink}));
 update('eyebrowGroup',p.brows,()=>browSvg(p.brows));
 const step=Math.round((p.mouthMix??1)*12)/12,from=step===1?p.mouth:(p.mouthFrom||p.mouth),mouthKey=[p.mouth,from,step].join(':');
 poseSpeechJaw(layers.face,p.mouth,from,step);
 update('mouthGroup',mouthKey,()=>mouthGroupMarkup(p.mouth,from,step));
 update('beardGroup',mouthKey,()=>jawBeardSvg(p.mouth,from,step));
 update('moustacheGroup',mouthKey,()=>moustacheSvg(state.moustache,undefined,p.mouth,from,step));
 const braid=layers.hairBack.querySelector('[data-profile-braid]');
 const loose=!braid&&(profileLooseHair.has(state.hair)||tailHairStyles.has(state.hair));
 for(const id of reactionHeadIds){
  let transform=reactionHeadTransform(p,id);
  // Keep the fringe registered at the forehead. Sway the back art around
  // its crown root, with a smaller degree of motion than the head itself.
  if(id==='hairBack'&&loose&&p.hairFollow){
   transform+=` rotate(${p.hairFollow.toFixed(2)} 627 ${520+bodyHeadShift()})`;
  }
  UmtoMotion.attr(layers[id],'transform',transform);
 }
 if(braid){
  // The profile braid's local drawing is reflected inside the head.
  const angle=UmtoMotion.clamp(p.angle*.33-(p.hairFollow||0),-32,32);
  UmtoMotion.attr(braid,'transform',`rotate(${angle.toFixed(2)} 454 646)`);
 }
 poseChunniDrape(layers,p,bodyOffset+(p.postureOffset||0));
}
