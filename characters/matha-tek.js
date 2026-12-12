'use strict';

// Side-profile Matha Tek choreography and floor contact.
const mathaGround=2239.36;
const toRadians=Math.PI/180;
function rotateForMatha(x,y,angle){
 const a=angle*toRadians;
 return {x:x*Math.cos(a)-y*Math.sin(a),y:x*Math.sin(a)+y*Math.cos(a)};
}
// Two spinal links share the hip pivot. Express the rib cage as a
// correction to its former rigid transform so clothing and sockets agree.
function mathaSpine(pitch,pivot,waist){
 const lower=(pivot-waist)*.38;
 const pelvis=rotateForMatha(0,lower,pitch*.74);
 const rigid=rotateForMatha(0,lower,pitch);
 return {x:pelvis.x-rigid.x,y:pelvis.y-rigid.y};
}
function solveMathaPitch(pivot,waist,kneelingDrop,coverPoints=[]){
 const preset=headPresets[state.head]||headPresets.balanced;
 const fit=.94*bodyShapeProfile().head*Math.max(75,Math.min(103,state.headSize??100))/100;
 const head=styleHeadScale(state.visualStyle);
 const points=[{x:bodyHeadOffsetX()-154*preset.w*fit*head.w,y:-10-385*preset.h*fit*head.h},...coverPoints];
 const heightAt=angle=>{
  const leading=Math.max(...points.map(p=>rotateForMatha(p.x,p.y,angle-9).y));
  return waist+kneelingDrop+mathaSpine(angle,pivot,waist).y+rotateForMatha(0,pivot-waist,angle).y+leading;
 };
 let low=-160,high=0;
 for(let i=0;i<16;i++){
  const middle=(high+low)/2;
  if(heightAt(middle)>mathaGround-4)low=middle;else high=middle;
 }
 return high;
}
// Sample independent joint curves directly in seconds. No accumulated
// velocity or previous frame is required when the timeline is scrubbed.
function mathaBeat(t,start,peak,release,end){
 const ease=x=>{x=UmtoMotion.clamp(x);return x*x*x*(10+x*(6*x-15));};
 return ease((t-start)/(peak-start))*(1-ease((t-release)/(end-release)));
}
function mathaHeadPlacement({bow,pivot,waist,drop,shift,nod},endPitch){
 const waistPitch=endPitch*bow,neck=rotateForMatha(0,pivot-waist,waistPitch);
 const spine=mathaSpine(waistPitch,pivot,waist);
 return {spine,x:neck.x+shift+spine.x,y:waist+drop+neck.y+spine.y-pivot,angle:waistPitch-9*bow-nod,waistPitch};
}
function mathaTekPose(t,p){
 const fold=mathaBeat(t,.15,1.96,5.48,7.02);
 const lean=mathaBeat(t,.03,1.17,5.98,7.02);
 const settle=mathaBeat(t,1.07,1.85,5.6,6.16);
 const deep=mathaBeat(t,1.69,3.91,4.62,5.92);
 const bow=.26*lean-.12*settle+.86*deep;
 const support=mathaBeat(t,.56,3.03,5.02,6.68);
 const nod=(8*lean+5*settle)*(1-deep);
 const pivot=bodyHeadPivot(),waist=profileWaistY(),kneelingDrop=bodyHeight()*438;
 // Sit the hips toward the heels, then transfer weight toward the palms.
 const drop=kneelingDrop*fold,shift=fold*(18+bodyHeight()*(58*settle-36*lean)*(1-deep));
 const endPitch=bow?solveMathaPitch(pivot,waist,kneelingDrop):0;
 const phase={bow,pivot,waist,kneelingDrop,fold,support,drop,shift,endPitch,nod,deep};
 const placement=mathaHeadPlacement(phase,endPitch);
 return Object.assign(p,placement,{eyes:'open',blink:mathaBeat(t,2.45,2.83,5.17,5.55),
  gazeY:72*lean,postureOffset:drop,matha:{...phase,placement}});
}
const mathaHeadwearFit=new WeakMap();
function fitMathaHeadwear(p,front){
 const phase=p.matha;
 if(!phase?.bow||!front?.firstElementChild||!state.headwear||state.headwear==='none'||state.headwear==='headband')return;
 let fit=mathaHeadwearFit.get(front);
 if(!fit||fit.art!==front.firstElementChild){
  const samples=[];
  for(const path of front.querySelectorAll('path[fill]:not([fill="none"])')){
   if(path.closest('defs'))continue;
   const matrix=rigLocalMatrix(path,front);
   const length=path.getTotalLength();
   for(let i=0;i<24;i++){
    const sample=path.getPointAtLength(length*i/24);
    const point=new DOMPoint(sample.x,sample.y).matrixTransform(matrix);
    if(point.y<phase.pivot-190)samples.push({x:point.x-627,y:point.y-phase.pivot});
   }
  }
  fit={art:front.firstElementChild,pitch:solveMathaPitch(phase.pivot,phase.waist,phase.kneelingDrop,samples)};
  mathaHeadwearFit.set(front,fit);
 }
 const placement=mathaHeadPlacement(phase,fit.pitch);
 // Correct only the floor fit. Preserve the face and any authored motion
 // mixed into this pose by a timeline clip.
 for(const key of ['x','y','angle'])p[key]+=placement[key]-phase.placement[key];
 p.waistPitch=placement.waistPitch;
 p.matha={...phase,placement,endPitch:fit.pitch};
}
const mathaShoePoints=new WeakMap();
function mathaShoeSupport(shoe){
 if(!mathaShoePoints.has(shoe)){
  const points=[];
  for(const path of shoe.querySelectorAll('path[fill]:not([fill="none"])')){
   const length=path.getTotalLength();
   for(let i=0;i<64;i++)points.push(path.getPointAtLength(length*i/64));
  }
  mathaShoePoints.set(shoe,points);
 }
 return mathaShoePoints.get(shoe);
}
// Round the ends along the bone tangent. Adjacent pieces overlap at
// the same kneecap, so the joint can fold without a pinched inside edge.
function mathaLimb(start,end,top,bottom,belly){
 const dx=end.x-start.x,dy=end.y-start.y,length=Math.hypot(dx,dy)||1;
 const at=(along,across)=>[start.x+(dx*along+dy*across)/length,
  start.y+(dy*along-dx*across)/length].map(n=>n.toFixed(2)).join(' ');
 return `M${at(0,top)} C${at(length*.32,top+belly)} ${at(length*.72,bottom+belly*.46)} ${at(length,bottom)}
 A${bottom} ${bottom} 0 0 1 ${at(length,-bottom)}
 C${at(length*.68,-bottom-belly*.65)} ${at(length*.36,-top-belly*.38)} ${at(0,-top)}
 A${top} ${top} 0 0 1 ${at(0,top)}Z`;
}
function paintMathaLegs(torso,{fold,drop,shift}){
 const lower=torso.querySelector('[data-lower-body]');
 const shadow=torso.querySelector('[data-ground-shadow]');
 if(shadow){
  if(fold)shadow.setAttribute('transform',`translate(580 0) scale(${1+fold*.34} 1) translate(-580 0)`);
  else shadow.removeAttribute('transform');
 }
 if(!lower)return;
 let legs=lower.querySelector('[data-matha-legs]');
 const clip=torso.querySelector('[data-leg-occlusion]');
 if(!fold){
  if(legs){legs.remove();for(const child of lower.children)child.removeAttribute('visibility');}
  const pelvis=torso.querySelector('[data-rig-pelvis]');
  if(pelvis)pelvis.removeAttribute('visibility');
  if(clip?.dataset.mathaRest){clip.setAttribute('d',clip.dataset.mathaRest);delete clip.dataset.mathaRest;}
  return;
 }
 const fit=bodyShapeProfile(),cut=bodyBottomProfile();
 const skin=cut.length||cut.skirt;
 if(!legs){
  for(const child of lower.children)child.setAttribute('visibility','hidden');
  torso.querySelector('[data-rig-pelvis]')?.setAttribute('visibility','hidden');
  if(clip){clip.dataset.mathaRest=clip.getAttribute('d');clip.setAttribute('d','M-1000 1340 H2254 V4000 H-1000Z');}
  legs=document.createElementNS(torso.namespaceURI,'g');legs.dataset.mathaLegs='';
  // Cancel the standing rig's shin foreshortening. Work in hip-to-floor units.
  legs.setAttribute('transform','translate(0 1450) scale(1 1.08695652173913) translate(0 -1450)');
  legs.innerHTML=[-1,1].map(side=>{
   const tint=colour=>bodyShade(colour,side<0?.18:.02);
   const colour=tint(skin?state.skinColour:state.trouserColour);
   return `<g data-matha-leg="${side}" fill="${colour}">
    <path data-thigh=""/><path data-calf=""/>
    ${cut.length?`<path data-shorts fill="${tint(state.trouserColour)}"/>`:''}
    <g data-matha-shoe>${sideShoeSvg(garmentDesign().jutti)}</g></g>`;
  }).join('');
  lower.append(legs);
 }
 const radius=Math.max(34,cut.knee*.67);
 for(const leg of legs.children){
  const side=Number(leg.dataset.mathaLeg);
  const origin=bodyCameraX(627,-1);
  const lateral=(bodyCameraX(627+side*cut.hip,-1)-origin)/cut.hip;
  const offset=UmtoMotion.mix(lateral*bodyAnkleX()*.56,side<0?19:-13,fold);
  const hip={x:610+offset+shift/bodyViewScale(),y:1450+drop/bodyHeight()};
  // The knees travel forward before the hips settle. Stagger the two
  // sides slightly while preserving both contact poses.
  const roll=fold+side*.042*Math.sin(Math.PI*fold);
  const arc=Math.sin(Math.PI*roll);
  const knee={x:UmtoMotion.mix(origin,455,roll)+offset-100*arc,
   y:UmtoMotion.mix(1800,mathaGround-radius-4,roll)+38*arc};
  const shoeHeight=UmtoMotion.mix(.92*Math.max(1,fit.foot/fit.height),.83*fit.foot,roll);
  const shoeWidth=UmtoMotion.mix(Math.abs(lateral),.86,roll)*fit.foot;
  // Roll over the toe as the heel lifts. Rotating preserves the shoe width
  // through the kneeling transition and keeps its lowest point on the floor.
  const shoe=leg.querySelector('[data-matha-shoe]'),shoePitch=-155*UmtoMotion.smooth(roll*.95);
  const a=shoePitch*toRadians,sin=Math.sin(a),cos=Math.cos(a);
  const shoeDepth=Math.max(...mathaShoeSupport(shoe).map(p=>-p.x*shoeWidth*sin+p.y*shoeHeight*cos));
  const ankle={x:UmtoMotion.mix(origin,823,roll)+offset+22*arc,y:mathaGround-shoeDepth};
  const thigh=Math.max(radius*1.17,Math.min(cut.hip*.45,96));
  const cuff=Math.min(radius*.91,cut.cuff*.77,Math.max(18,shoeDepth-3));
  leg.querySelector('[data-thigh]').setAttribute('d',mathaLimb(hip,knee,thigh,radius,9));
  leg.querySelector('[data-calf]').setAttribute('d',mathaLimb(knee,ankle,radius,cuff,15));
  const shorts=leg.querySelector('[data-shorts]');
  if(shorts){
   const fraction=UmtoMotion.clamp(cut.length/400,.25,.85);
   const hem={x:UmtoMotion.mix(hip.x,knee.x,fraction),y:UmtoMotion.mix(hip.y,knee.y,fraction)};
   shorts.setAttribute('d',mathaLimb(hip,hem,thigh+4,radius+10,12));
  }
  UmtoMotion.attr(shoe,'transform',`translate(${ankle.x} ${ankle.y}) rotate(${shoePitch}) scale(${-shoeWidth} ${shoeHeight})`);
 }
}
function supportMathaHands(torso,p){
 const root=torso.ownerSVGElement;
 // Solve in canonical left-profile units so the same joints work in the
 // editor, a mirrored scene, and still artwork assembled before layout.
 const facing=root.querySelector('[data-character-facing]')||root;
 // Solve from the shoulder sockets after pitching the torso. The two palms
 // stay on the floor while the remaining bend brings the forehead down.
 for(const arm of torso.querySelectorAll('[data-rig-arm]')){
  const side=Number(arm.dataset.rigArm),weight=p.matha.support;
  arm.dataset.mathaSocket||=arm.getAttribute('transform');
  // Restore the reach lost to the narrow side projection when weight goes
  // onto the hands. The socket and wrist solve share this space.
  arm.setAttribute('transform',arm.dataset.mathaSocket+` scale(${UmtoMotion.mix(1,(side<0?1.32:1.12)/bodyShapeProfile().profileDepth,weight)} 1)`);
  const matrix=rigLocalMatrix(arm,facing),toArm=matrix.inverse();
  const shoulder=new DOMPoint(0,48).matrixTransform(matrix);
  const waistX=627+p.matha.shift,waistY=profileWaistY()+p.matha.drop;
  const {spine}=p.matha.placement;
  const endSpine=mathaSpine(p.matha.endPitch,p.matha.pivot,p.matha.waist);
  const endShoulder=rotateForMatha(shoulder.x-waistX-spine.x,shoulder.y-waistY-spine.y,p.matha.endPitch-p.waistPitch);
  const reachX=627+18+endSpine.x+endShoulder.x-63+side*16;
  const goal=new DOMPoint(reachX,mathaGround-23).matrixTransform(toArm);
  const forward=new DOMPoint(-1,0).matrixTransform(toArm);
  const origin=new DOMPoint(0,0).matrixTransform(toArm);
  const palm=Math.atan2(origin.x-forward.x,forward.y-origin.y)/toRadians;
  const {angles,reach}=solveArmTarget(goal.x,goal.y-48,side,palm);
  const rest=relaxedArm(side,'profileLeft');
  const lead=1-(1-weight)**1.45;
  const prepare=4*weight*(1-weight);
  const shoulderAngle=UmtoMotion.mix(rest[0],angles[0],lead)+side*prepare*7;
  const bend=UmtoMotion.mix(rest[1],angles[1],weight)+side*prepare*17;
  const wrist=UmtoMotion.mix(rest[2],angles[2],weight*weight);
  // A small amount of foreshortening is released as the palm takes
  // weight. The shoulder remains fixed even on narrow projected builds.
  const extension=1+(reach-1)*UmtoMotion.smooth((p.matha.deep-.49)/.42);
  // Convert the remaining wrist clearance to palm-local coordinates.
  // The two sides have opposite handedness and different depth scales.
  const angle=palm*toRadians;
  const down=Math.abs(matrix.b*Math.cos(angle)+matrix.d*Math.sin(angle));
  const width=.78*extension*(garmentDesign().wovenSuit?1.13:1);
  const plane=weight>.58?UmtoMotion.clamp(20/(width*down),18,43):0;
  poseRigArm(arm,[shoulderAngle,bend,wrist],
   {pose:plane?'open':'relaxed',view:'edge',plane},-1,false);
  if(extension!==1){
   const shoulderJoint=arm.querySelector('[data-rig-shoulder]');
   shoulderJoint.setAttribute('transform',`translate(0 48) scale(${extension}) translate(0 -48) `+shoulderJoint.getAttribute('transform'));
  }
 }
}
