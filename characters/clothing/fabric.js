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
 if(piece==='chunni')return fabricMaterials[state.chunniStyle==='phulkari'?'medium':'light'];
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
 const wind=UmtoMotion.clamp((state.chunniWind||0)/100,-1,1);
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
