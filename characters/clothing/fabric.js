'use strict';

// Response presets for garments that already have rigged attachment points.
const fabricMaterials=Object.freeze({
 auto:{label:'Auto drape'},
 light:{label:'Light · chiffon',swing:96,delay:.20,gravity:1.26},
 medium:{label:'Medium · cotton',swing:65,delay:.15,gravity:1.06},
 structured:{label:'Structured · brocade',swing:35,delay:.11,gravity:.70}
});
function fabricMaterial(piece){
 const key=state.fabricDrape;
 if(key!=='auto'&&Object.hasOwn(fabricMaterials,key))return fabricMaterials[key];
 if(piece==='chunni'){
  if(isHijab())return state.headwear==='wrappedHijab'?fabricMaterials.structured:fabricMaterials.medium;
  return fabricMaterials[state.chunniStyle==='phulkari'?'medium':'light'];
 }
 return fabricMaterials.medium;
}

// Split long curves before applying a nonlinear warp. Moving the handles
// of one long Bézier across different zones can fold the outline over itself.
function fabricPathSegments(source){
 const tokens=UmtoMotion.tokens(source);
 const out=[];
 let last,start;
 const blend=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
 const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
 function line(a,b){
  const steps=Math.ceil(distance(a,b)/18);
  for(let i=1;i<=steps;i++)out.push('L',a[0]+(b[0]-a[0])*i/steps,a[1]+(b[1]-a[1])*i/steps);
 }
 function cubic(a,b,c,d){
  if(distance(a,b)+distance(b,c)+distance(c,d)<=32){out.push('C',...b,...c,...d);return;}
  const ab=blend(a,b),bc=blend(b,c),cd=blend(c,d);
  const left=blend(ab,bc),right=blend(bc,cd),mid=blend(left,right);
  cubic(a,ab,left,mid);cubic(mid,right,cd,d);
 }
 for(let i=0;i<tokens.length;){
  const command=tokens[i++];
  if(command==='Z'){line(last,start);out.push('Z');last=start;continue;}
  const read=()=>[Number(tokens[i++]),Number(tokens[i++])];
  const a=read();
  switch(command){
   case 'M':out.push('M',...a);last=start=a;break;
   case 'L':line(last,a);last=a;break;
   case 'C':{const b=read(),c=read();cubic(last,a,b,c);last=c;break;}
   case 'Q':{
    const b=read(),handle=p=>[p[0]+(a[0]-p[0])*2/3,p[1]+(a[1]-p[1])*2/3];
    cubic(last,handle(last),handle(b),b);last=b;break;
   }
   default:throw Error('Unsupported fabric path: '+command);
  }
 }
 return out.join(' ');
}

function chunniFabricOffset(x,sourceY,pose,view,material){
 const progress=UmtoMotion.smooth((sourceY-1160)/680);
 const bias=view==='profileLeft'?-.75:UmtoMotion.clamp((x-50)/78,-1,1);
 const time=pose.fabricTime||0,phase=time*2.45-(sourceY-1160)*.004;
 const wind=isHijab()||state.chunniStyle==='tucked'?0:UmtoMotion.clamp((state.chunniWind||0)/100,-1,1);
 const breeze=material.swing*wind*(.41+.18*Math.sin(phase));
 if(pose.fabricWalk===undefined){
  const sway=(pose.fabricFollow||0)*material.swing*.13;
  return {x:progress*(sway+breeze+(4+bias*3)*Math.sin(phase)),
   y:progress*(2*Math.cos(phase)+(pose.fabricTalking?2.5:0)*Math.sin(phase*1.7))};
 }
 // Each panel responds a fraction of a stride after its shoulder moves. The
 // hem also responds to both footfalls, while the middle of the scarf lags less.
 const stride=2*Math.PI/1.2;
 const step=stride*(pose.fabricWalk-material.delay*(.35+.65*progress));
 const swing=material.swing*(.69*Math.sin(step+bias*.78)+.31*Math.sin(2*step-.7));
 const wash=bias*material.swing*.13*Math.sin(step+.6)*(1-progress*.4);
 return {x:progress*(swing+breeze+wash),y:progress*material.swing*(.13*Math.sin(2*step-.63)-.10*(swing/material.swing)**2)};
}

// Integrate the hanging span along an arc. Each section keeps its width as
// it turns away from the torso and settles towards vertical. The head and
// near shoulder remain on their normal rig transforms.
function bowedChunniPoint(x,y,span,centre,drop,pitch,material){
 const angle=pitch*Math.PI/180;
 const attachment=bowPoint(centre,y-span-drop,pitch);
 const bend=-angle*material.gravity*span/960;
 if(Math.abs(bend)<.001){
  const posed=bowPoint(x,y-drop,pitch);
  return {x:posed.x,y:posed.y+drop};
 }
 const midway=angle+bend/2;
 const chord=span*Math.sin(bend/2)/(bend/2);
 const across=x-centre;
 return {x:attachment.x-Math.sin(midway)*chord+across*Math.cos(angle+bend),
  y:attachment.y+drop+Math.cos(midway)*chord+across*Math.sin(angle+bend)};
}

// Once the hem reaches the floor, feed its remaining length along the floor
// beside the wearer. Keeping a little vertical thickness prevents a flat line.
function settleChunniOnFloor(x,y,side){
 const threshold=mathaGround-52;
 if(y<=threshold)return {x,y};
 const rest=52*Math.tanh((y-threshold)/52);
 return {x:x+side*(y-threshold-rest)*.8,y:threshold+rest};
}

// Geometry is bound once per rendered outfit, never to a mutable animation
// frame. A replacement actor or outfit gets a separate binding automatically.
const garmentBindings=new WeakMap();
function paintGarmentSurface(group,project){
 let binding=garmentBindings.get(group);
 if(!binding){
  if(!project)return;
  const paths=[...group.querySelectorAll('path[d]')].map(path=>[path,path.getAttribute('d')]);
  const marks=[...group.querySelectorAll('circle,ellipse')].map(mark=>[mark,mark.getAttribute('cx'),mark.getAttribute('cy')]);
  binding={paths,marks,active:false};
  garmentBindings.set(group,binding);
 }
 if(!project&&!binding.active)return;
 binding.active=!!project;
 for(const [path,source] of binding.paths)UmtoMotion.attr(path,'d',project?mapRigPath(source,project):source);
 for(const [mark,x,y] of binding.marks){
  const point=project?project(+x,+y):{x,y};
  UmtoMotion.attr(mark,'cx',point.x);UmtoMotion.attr(mark,'cy',point.y);
 }
}

// A chest displacement fades at the neck and waistband. The outer shoulder
// and the sleeve socket use the same elevation. Fabric below the waist has
// its own response according to mass, free length and distance from the seam.
function torsoDisplacement(flow,x,y,profile){
 const rib=UmtoMotion.smooth((y-960)/200)*UmtoMotion.smooth((1420-y)/240);
 const shoulder=UmtoMotion.smooth((y-949)/100)*UmtoMotion.smooth((1340-y)/200);
 const across=UmtoMotion.clamp((x-627)/260,-1,1);
 return {
  x:rib*(flow.curve*(profile?.42:1)+(x-627)*flow.ribs),
  y:shoulder*(flow.roll*across-flow.rise)
 };
}
function poseBodySurfaces(torso,pose){
 const {flow,waistPitch}=pose;
 const profile=useSideBodice(artworkView());
 const active=flow&&!waistPitch&&!pose.matha;
 for(const mount of torso.querySelectorAll('[data-scapula]')){
  if(!active){mount.removeAttribute('transform');continue;}
  const side=Number(mount.dataset.scapula);
  const x=profile?627:bodyCameraX(shoulderSocketX(side),cameraDirections[artworkView()]||0);
  const offset=torsoDisplacement(flow,x,BODY_RIG.shoulderY+48,profile);
  UmtoMotion.attr(mount,'transform',`translate(${offset.x} ${offset.y})`);
 }
 const groups=torso.querySelectorAll('[data-moving-garment]');
 if(!active){
  for(const group of groups)paintGarmentSurface(group,null);
  return;
 }
 const material=fabricMaterial('garment'),seated=!!torso.querySelector('[data-floor-posture]');
 const gait=flow.gait!==null;
 const reach=gait&&profile?bodyHeight()*Math.max(0,...[-1,1].map(side=>walkingStep(flow.gait,side,flow.stride).kneeForward)):0;
 for(const group of groups){
  const hem=Number(group.dataset.clothHem)||garmentTemplate().hem;
  const length=UmtoMotion.smooth((hem-1430)/530);
  const drape=(seated?.22:1)*length*material.swing/65;
  const legLayer=!group.closest('[data-upper-body]');
  const map=(x,y)=>{
   const rib=legLayer?{x:0,y:0}:torsoDisplacement(flow,x,y,profile);
   const free=UmtoMotion.smooth((y-1420)/Math.max(130,hem-1420));
   const bias=UmtoMotion.clamp((x-627)/310,-1,1);
   const knee=reach*UmtoMotion.smooth((y-1450)/270)*UmtoMotion.clamp((690-x)/280)*.88;
   const wave=free*drape*(flow.follow*26+flow.flutter*(1-free)*12);
   const lift=free*drape*(flow.flutter*(gait?9:4)+bias*flow.follow*6);
   return {x:x+rib.x+wave-knee,y:y+rib.y+lift};
  };
  paintGarmentSurface(group,map);
 }
}
