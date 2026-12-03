'use strict';

// Side-profile Matha Tek choreography and floor contact.
const mathaGround=2239.36;
const toRadians=Math.PI/180;
function rotateForMatha(x,y,angle){
 const a=angle*toRadians;
 return {x:x*Math.cos(a)-y*Math.sin(a),y:x*Math.sin(a)+y*Math.cos(a)};
}
function solveMathaPitch(pivot,waist,kneelingDrop,coverPoints=[]){
 const preset=headPresets[state.head]||headPresets.balanced;
 const fit=.94*bodyShapeProfile().head*Math.max(75,Math.min(103,state.headSize??100))/100;
 const points=[{x:bodyHeadOffsetX()-154*preset.w*fit,y:-10-385*preset.h*fit},...coverPoints];
 const heightAt=angle=>{
  const leading=Math.max(...points.map(p=>rotateForMatha(p.x,p.y,angle-9).y));
  return waist+kneelingDrop+rotateForMatha(0,pivot-waist,angle).y+leading;
 };
 let low=-160,high=0;
 for(let i=0;i<16;i++){
  const middle=(high+low)/2;
  if(heightAt(middle)>mathaGround-4)low=middle;else high=middle;
 }
 return high;
}
function mathaHeadPlacement({bow,pivot,waist,drop,shift},endPitch){
 const waistPitch=endPitch*bow,neck=rotateForMatha(0,pivot-waist,waistPitch);
 return {x:neck.x+shift,y:waist+drop+neck.y-pivot,angle:waistPitch-9*bow,waistPitch};
}
function mathaTekPose(t,p){
 const fold=heldBeat(t,.20,1.90,5.63,6.94);
 // Lean as the knees bend, then deepen the bow over the planted hands.
 const lean=heldBeat(t,.27,1.65,5.35,6.75);
 const deepBow=heldBeat(t,1.85,3.85,4.65,5.68);
 const bow=.18*lean+.82*deepBow;
 const support=heldBeat(t,1.12,3.15,4.94,5.78);
 const pivot=bodyHeadPivot(),waist=profileWaistY(),kneelingDrop=bodyHeight()*438;
 const drop=kneelingDrop*fold,shift=18*fold;
 const endPitch=bow?solveMathaPitch(pivot,waist,kneelingDrop):0;
 const phase={bow,pivot,waist,kneelingDrop,fold,support,drop,shift,endPitch};
 const placement=mathaHeadPlacement(phase,endPitch);
 return Object.assign(p,placement,{eyes:bow>.93?'closed':'open',gazeY:72*support,
  postureOffset:drop,matha:{...phase,placement}});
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
const mathaShoePoints=new Map();
function mathaShoeSupport(shoe,jutti){
 if(!mathaShoePoints.has(jutti)){
  const points=[];
  for(const path of shoe.querySelectorAll('path[fill]:not([fill="none"])')){
   const length=path.getTotalLength();
   for(let i=0;i<64;i++)points.push(path.getPointAtLength(length*i/64));
  }
  mathaShoePoints.set(jutti,points);
 }
 return mathaShoePoints.get(jutti);
}
function paintMathaLegs(torso,{fold,drop,shift}){
 const lower=torso.querySelector('[data-lower-body]');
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
  legs.innerHTML=[-1,1].map(side=>`<g data-matha-leg="${side}">
   <path fill="none" stroke="#292528" stroke-opacity=".72" stroke-linecap="round" stroke-linejoin="round"/>
   <path fill="none" stroke="${bodyShade(skin?state.skinColour:state.trouserColour,side<0?.24:.02)}" stroke-linecap="round" stroke-linejoin="round"/>
   <g data-matha-shoe>${sideShoeSvg(garmentDesign().jutti)}</g></g>`).join('');
  lower.append(legs);
 }
 const radius=Math.max(34,cut.knee*.67),jutti=Boolean(garmentDesign().jutti);
 for(const leg of legs.children){
  const side=Number(leg.dataset.mathaLeg),offset=side<0?19:-13;
  const hip={x:610+offset+shift/bodyViewScale(),y:1450+drop/bodyHeight()};
  const knee={x:UmtoMotion.mix(619,455,fold)+offset,y:UmtoMotion.mix(1810,mathaGround-radius-1,fold)};
  const shoeHeight=.83*fit.foot,shoeWidth=.86*fit.foot;
  // Roll over the toe as the heel lifts. Rotating preserves the shoe width
  // through the kneeling transition and keeps its lowest point on the floor.
  const shoe=leg.querySelector('[data-matha-shoe]'),shoePitch=-168*fold;
  const a=shoePitch*toRadians,sin=Math.sin(a),cos=Math.cos(a);
  const shoeDepth=Math.max(...mathaShoeSupport(shoe,jutti).map(p=>-p.x*shoeWidth*sin+p.y*shoeHeight*cos));
  const ankle={x:UmtoMotion.mix(614,823,fold)+offset,y:mathaGround-shoeDepth};
  const start=`M${hip.x} ${hip.y} Q${hip.x-54*fold} ${(hip.y+knee.y)/2} ${knee.x} ${knee.y}`;
  const d=start+` Q${knee.x+51*fold} ${knee.y+26*fold} ${ankle.x} ${ankle.y}`;
  for(const [index,path] of [...leg.querySelectorAll(':scope > path')].entries()){
   path.setAttribute('d',d);path.setAttribute('stroke-width',2*radius+(index===0?7:0));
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
  arm.setAttribute('transform',arm.dataset.mathaSocket+` scale(${UmtoMotion.mix(1,1.12/bodyShapeProfile().profileDepth,weight)} 1)`);
  const matrix=rigLocalMatrix(arm,facing),toArm=matrix.inverse();
  const shoulder=new DOMPoint(0,48).matrixTransform(matrix);
  const waistX=627+p.matha.shift,waistY=profileWaistY()+p.matha.drop;
  const endShoulder=rotateForMatha(shoulder.x-waistX,shoulder.y-waistY,p.matha.endPitch-p.waistPitch);
  const reachX=waistX+endShoulder.x-63+side*16;
  const goal=new DOMPoint(reachX,mathaGround-23).matrixTransform(toArm);
  const x=goal.x,y=goal.y-48,a=BODY_RIG.upperArm-48,b=BODY_RIG.forearm;
  const distance=UmtoMotion.clamp(Math.hypot(x,y),90,a+b-2);
  const flex=Math.acos(UmtoMotion.clamp((distance**2-a*a-b*b)/(2*a*b),-1,1));
  const forward=new DOMPoint(-1,0).matrixTransform(toArm);
  const origin=new DOMPoint(0,0).matrixTransform(toArm);
  const palm=Math.atan2(origin.x-forward.x,forward.y-origin.y)/toRadians;
  const solve=bend=>{
   const lift=(Math.atan2(-x,y)-Math.atan2(b*Math.sin(bend),a+b*Math.cos(bend)))/toRadians;
   const elbow=bend/toRadians;
   return [((lift+540)%360)-180,elbow,((palm-lift-elbow+540)%360)-180];
  };
  // Pick the elbow branch by mirrored arm side. A cost comparison can
  // change branches between frames even though the target did not move.
  const angles=solve(side*flex);
  const shoulderAngle=UmtoMotion.mix(side*-4,angles[0],weight);
  poseRigArm(arm,[shoulderAngle,angles[1]*weight,angles[2]*weight],
   {pose:weight>.28?'open':'relaxed',view:'edge'},-1,false);
 }
}
