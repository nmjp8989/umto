import * as T from './vendor/three.module.min.js';
import {loft,oval,group,shade,stroke} from './geometry.js?v=3';

// Continuous cheek, nose, philtrum and jaw surface. The rings hold the
// silhouette in profile while the front relief follows the face sliders.
export function portrait(head,c){
  const skin=c.skinColour;
  const face=loft(head,skin,[
    [-1.061,.025,.04,0,.597],[-1.034,.253,.343,0,.465],[-.97,.453,.555,0,.343],
    [-.851,.638,.714,0,.259],[-.68,.813,.84,0,.152],[-.49,.945,.953,0,.036],
    [-.36,1.003,.989,0,.012],[-.31,1.022,.995,0,.007],[-.262,1.04,1.002],
    [-.188,1.052,1.005],[-.046,1.058,.991],[.12,1.052,.977],[.315,1.044,.998],
    [.61,1.032,.993],[1.03,.93,.826],[1.36,.54,.55],[1.46,.05,.05]
  ],(p,u)=>{
    const [x,y]=p,front=Math.max(0,Math.cos(u));
    if(!front)return;
    const a=Math.abs(x),w=c.noseWidth;
    const bell=(x,y)=>Math.exp(-x*x-y*y);
    const ridge=bell(x/(.153*w),(y+.066)/.334)*(.098+.035*c.noseBridge);
    const tip=.146*bell(x/(.193*w),(y+.22)/.156);
    const wing=.075*bell((a-.165*w)/(.083*w),(y+.275)/.065);
    const socket=.049*bell((a-.44)/.315,(y-.116)/.163);
    const cheek=.028*bell((a-.57)/.31,(y+.24)/.21);
    const lipGroove=.013*bell(x/.043,(y+.404)/.086);
    p[2]+=front*(ridge+tip+wing+cheek-socket-lipGroove);
  },160);
  face.name='portrait';
  for(const s of [-1,1]){
    const nostril=oval(head,shade(skin,.31),s*.133*c.noseWidth,-.307,1.143,.042*c.noseWidth,.014,.022);
    nostril.rotation.z=s*.22;
  }
  return face;
}

export function jhumka(head,c,s){
  const metal=c.trimColour;
  const ear=group(head,'earring',s*1.087,-.373,.153);
  const jewel=shade(metal,1.45);
  oval(ear,metal,0,0,0,.053,.069,.047);
  oval(ear,jewel,0,.013,.035,.029,.035,.018);
  stroke(ear,metal,[[0,0,0],[0,-.057,.007],[0,-.115,0]],.012,.7);
  loft(ear,metal,[[-.215,.126,.126],[-.196,.128,.128],[-.18,.107,.107],[-.123,.078,.078],[-.091,.021,.021]]);
  for(let i=0;i<12;i++){
    const a=i*Math.PI/6;
    oval(ear,'#ffe1a0',.11*Math.sin(a),-.238,.11*Math.cos(a),.019,.023,.019);
  }
}
