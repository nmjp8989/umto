import {femaleBuilds} from './simran.js?v=19';
import * as T from './vendor/three.module.min.js';

// Lengths pivot at the hips and shoulders. Widths are independent so a
// larger chest does not inflate the wrists, boots or face.
export const builds={
  stocky:{label:'Powerful',legs:.88,trunk:1,hips:1.13,waist:1.12,belly:1.18,chest:1.26,depth:1.23,arm:1.29},
  wiry:{label:'Wiry',legs:.97,trunk:.94,hips:.84,waist:.71,belly:.76,chest:.87,depth:.86,arm:.86},
  lean:{label:'Long lean',legs:1.23,trunk:1.09,hips:.84,waist:.72,belly:.76,chest:.86,depth:.83,arm:.83},
  strong:{label:'Tall strong',legs:1.19,trunk:1.13,hips:1.08,waist:1.04,belly:1.08,chest:1.28,depth:1.23,arm:1.31},
  broad:    {label:'Broad',     legs:1,    trunk:1,    hips:1,   waist:1,   belly:1,   chest:1,   depth:1,   arm:1},
  slim:     {label:'Slim',      legs:1.04, trunk:1,    hips:.85, waist:.76, belly:.78, chest:.84, depth:.85, arm:.83},
  tall:     {label:'Tall',      legs:1.22, trunk:1.12, hips:.93, waist:.89, belly:.86, chest:.96, depth:.92, arm:.93},
  compact:  {label:'Compact',   legs:.81,  trunk:.88,  hips:.94, waist:.94, belly:.99, chest:.91, depth:.94, arm:.95},
  athletic: {label:'Athletic',  legs:1.07, trunk:1.02, hips:.94, waist:.84, belly:.91, chest:1.16,depth:1.14,arm:1.17},
  muscular: {label:'Muscular',  legs:1,    trunk:1.03, hips:1.04,waist:.96, belly:1,   chest:1.31,depth:1.31,arm:1.39},
  stout:    {label:'Stout',     legs:.89,  trunk:.96,  hips:1.14,waist:1.24,belly:1.41,chest:1.09,depth:1.15,arm:1.11},
  xl:       {label:'XL',        legs:.98,  trunk:1.06, hips:1.31,waist:1.45,belly:1.68,chest:1.24,depth:1.28,arm:1.23}
};

export function proportions(c){
  let b=c.female?(femaleBuilds[c.bodyType]||femaleBuilds.classic):(builds[c.bodyType]||builds.broad);
  if(c.youth==='teen')b={...b,legs:b.legs*.96,trunk:b.trunk*.97};else if(c.youth)b={...b,legs:b.legs*(c.youth==="baby"?.58:.82),trunk:b.trunk*(c.youth==="baby"?.72:.91)};
  const hip=4*b.legs,shoulder=hip+1.76*b.trunk;
  const span=b.chest*c.build;
  const reach=(b.trunk*.66+b.legs*.34);
  const spread=Math.max(0,b.hips*(c.female?1.34:1.28)+.24*b.arm-1.49*span,b.waist*1.14+.31*b.arm-1.46*span);
  const angle=.009+spread/1.58;
  return {...b,female:c.female,span,hip,shoulder,reach,angle,
    rise:hip-4+2.3*(b.trunk-1),
    wristX:1.304*span+.222*b.arm+2.31*reach*Math.sin(angle),
    wristY:shoulder-2.31*reach*Math.cos(angle)};
}

// Fit every seam, button and pocket in the same coordinate system as the vest.
export function fitVest(torso,b){
  torso.updateWorldMatrix(true,true);
  const toLocal=torso.matrixWorld.clone().invert();
  const point=new T.Vector3();
  torso.traverse(part=>{
    if(!part.isMesh)return;
    const matrix=toLocal.clone().multiply(part.matrixWorld),inverse=matrix.clone().invert();
    const geo=part.geometry,p=geo.attributes.position;
    const pocket=part.parent.name==='vest pockets';
    for(let i=0;i<p.count;i++){
      point.fromBufferAttribute(p,i).applyMatrix4(matrix);
      const y=point.y,upper=T.MathUtils.smoothstep(y,4.56,5.83);
      const hem=T.MathUtils.smoothstep(y,3.93,4.56);
      const neck=T.MathUtils.smoothstep(y,5.98,6.36);
      const blend=(a,b,t)=>a+(b-a)*t;
      const width=blend(blend(b.hips,b.waist,hem),b.span,upper);
      // Round the abdomen across the waistband instead of creating a ridge at the buttons.
      const fullness=Math.exp(-(((y-4.68)/.91)**2));
      const depth=b.belly>1?blend(blend(b.hips,b.depth,upper),b.belly,fullness):
        blend(blend(b.hips,b.belly,hem),b.depth,upper);
      point.x*=blend(width,1,neck);
      if(pocket)point.x-=Math.sign(point.x)*Math.max(0,width-1)*.18;
      point.z*=blend(depth,1,neck);
      point.z+=Math.max(0,b.belly-1)*.23*fullness*(1-neck);
      point.y=b.hip+(Math.min(6.3,y)-4)*(y<4?b.legs:b.trunk)+Math.max(0,y-6.3);
      point.applyMatrix4(inverse);
      p.setXYZ(i,point.x,point.y,point.z);
    }
    geo.computeVertexNormals();
  });
}
