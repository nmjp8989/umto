import * as T from './vendor/three.module.min.js';
import {group,loft,shade,stroke} from './geometry.js?v=3';

// Profiles follow the 2D turban library and the casual parna in headwear/renderer.
// Rings give the outside radius and height of each successive cloth turn.
const profiles={
  parnaCasual:['parna',[1.13,1.16,1.12,1.01,.79,.47],.194],
  parnaTail:['parna',[1.13,1.17,1.15,1.076,.94,.73,.48],.17],
};
export function wrappedStyle(head,color,id,look={}){
  if(Object.hasOwn(cuts,id))return sculpt(group(head,id.startsWith('keski')?'keski':'turban',0,.84,-.055),color,id,look);
  const [family,widths,step]=profiles[id];
  const wrap=group(head,family,0,.84,-.055);
  const high=(widths.length-1)*step-.195;
  const offset=(u,t)=>{
    const x=Math.sin(u),f=Math.cos(u);
    const base=.259*f*(1-t);
    return base+.132*x*(1-t)+.093*f*(1-t);
  };
  // A continuous inner layer closes the gaps where pleats cross.
  loft(wrap,shade(color,.72),[[-.42,.93,.899],[-.16,1.095,1.022],[.21,1.105,1.04],
    [high*.69,.965,.923],[high,.55,.54],[high+.182,.015,.015]],
    (p,u,t)=>{p[1]+=.31*Math.cos(u)*(1-t)});
  widths.forEach((w,j)=>{
    const t=j/(widths.length-1);
    loft(wrap,shade(color,.85+.16*t+.055*(j%2)),
      [[-.205,.81,.81],[-.112,.976,.976],[-.054,1,1],[.044,1.003,1.003],[.133,.963,.963],[.21,.81,.81]],
      (p,u)=>{
        p[0]*=w;p[2]*=w*.954;
        p[1]+=-.195+step*j+offset(u,t);
      },96).name='Pleat '+j;
  });
  return wrap;
}
export const hasProfile=id=>Object.hasOwn(profiles,id)||Object.hasOwn(cuts,id);

import {outlines} from './outlines.js';
// Match each 2D outline to the skull. V pagg uses the Punjabi artwork's
// high central brow opening and diagonal fan of pleats.
const cuts={
  vPagg:['punjabiTurban',1.35,1.91,1.04],
  patialaDastaar:['patialaDastaar',1.38,1.95,.78],
  dumallaSlant:['dumalla',1.26,2.24,.62],
  dumallaBack:['dumalla',1.26,2.24,.62],
  dumallaTall:['dumalla',1.21,2.56,.65],
  dumallaRound:['dumalla',1.34,1.91,.61],
  turban:['dastaar',1.33,1.78,.7],
  dumalla:['dumalla',1.25,2.16,.71],
  golPagg:['keskiGol',1.29,1.8,.66],
  keskiCross:['keskiCross',1.19,1.64,.64],
  keskiRaised:['keskiRaised',1.2,1.92,.65]
};
function sculpt(wrap,color,id,look){
  const [source,width,height,rise]=cuts[id],v=id==='vPagg';
  const royal=id==='patialaDastaar',dum=source==='dumalla',slant=id==='dumallaSlant',rear=id==='dumallaBack';
  const rows=outlines[source].map(([r,c],i)=>[i/20,r*width,r*1.21,c*width*(royal?.56:v?.2:1)]);
  // Tuck the lower rim inward before closing it. A flat triangle fan across
  // a V-shaped rim otherwise leaves a strip of cloth across the fifty.
  if(v||royal)rows.unshift([-.05,.04,.04,0]);
  const under=loft(wrap,v||royal?(look.fiftyColour||'#e9e3d5'):shade(color,.53),
    [[-.48,.87,.85],[-.27,1.066,1.04],[.035,1.08,1.095],[.46,.97,.98],[.73,.58,.54],[.79,.02,.02]],
    (p,u,t)=>{p[1]+=.352*Math.cos(u)*(1-t)});
  under.name='Underwrap';
  const shell=loft(wrap,color,rows,(p,u,step)=>{
    const t=Math.max(0,p[1]),f=Math.max(0,Math.cos(u)),x=Math.sin(u);
    const back=Math.max(0,-Math.cos(u));
    const front=(v||royal)?Math.max(0,1-Math.abs(x)/(v?.56:.75))*f:f*f;
    const edge=rise*front-.32*back;
    // Pin the lower wrap to the skull. Above the temples, taper out the
    // forehead-to-nape slope before tilting the crown about a single axis.
    const lift=T.MathUtils.smoothstep(t,.11,.93);
    const axis=slant?x:rear?-Math.cos(u):0;
    const lean=-.19*axis*Math.sin(Math.PI*t);
    const level=(slant||rear)?T.MathUtils.smoothstep(t,.07,.64):0;
    const y=.36+height*t+edge*(1-t)*(1-level)+lean;
    const skew=dum?(slant?-.28:rear?0:id==='dumallaRound'?.045:.16)*x:source==='keskiCross'?.23*x*Math.cos(t*12):.045*x;
    let phase=(y-.46*front-skew)*(dum?4.65:5.9);
    if(v)phase=(y-1.4+Math.abs(p[0])*(x<0?1.16:.85)*f)*5.1;
    if(royal){
      // Broad, overlapping diagonal turns below an off-centre crest.
      const dx=p[0]-.28*t;
      phase=(y+f*(Math.abs(dx)*.67-.24*dx)*(1-.45*t))*4.45;
    }
    const wave=phase-Math.floor(phase);
    // Rounded leading edges and a shallow recessed seam on each turn.
    const ridge=(.036*Math.sin(Math.PI*wave)**.7-.014*Math.cos(2*Math.PI*wave)
      +.009*Math.sin(2*Math.PI*wave)+.004*Math.sin(9*u+5*t))*(1-t**6);
    const tuck=v||royal?Math.min(1,step*21):1;
    const nape=back*back*(1-t)**4;

    p[0]+=ridge*x+(slant?.56*lift:0);
    if(rear)p[2]-=.61*lift;
    p[1]=y-wrap.position.y-(1-tuck)*.08-.09*nape;
    p[2]+=(ridge+.075*f*(1-t))*Math.cos(u)+.048*nape;
  },168);
  shell.name='Pleat 0';
  if(dum&&look.shastar&&look.shastar!=='none')ornament(wrap,shell,look.shastar,height);
  return wrap;
}

// Decorative emblems follow the front of the selected cloth profile.
function ornament(wrap,shell,style,height){
  const badge=group(wrap,'Shastars');
  const y0=.36+height*.54-wrap.position.y;
  const ray=new T.Raycaster(),forward=new T.Vector3(0,0,-1);
  const silver='#e7edf2',gold='#f3bc55';
  function line(points,r,color){
    const path=points.map(([x,y])=>{
      ray.set(new T.Vector3(x,y+y0,2),forward);
      const hit=ray.intersectObject(shell,false)[0];
      return [x,y+y0,(hit?.point.z??1.13)+.028];
    });
    const part=stroke(badge,color,path,r,1);
    part.material.metalness=.33;
    part.material.roughness=.32;
  }
  function circle(radius,color){
    line(Array.from({length:25},(_,i)=>[radius*Math.cos(i*Math.PI/12),radius*Math.sin(i*Math.PI/12)]),.026,color);
  }
  if(style==='chakkar'||style==='double'){
    circle(.246,silver);
    if(style==='double')circle(.167,gold);
    return;
  }
  const color=style==='gold'?gold:silver;
  line([[-.36,.155],[-.29,-.08],[0,-.22],[.29,-.08],[.36,.155],[.25,-.005],[0,-.128],[-.25,-.005],[-.36,.155]],.024,color);
  line([[0,-.295],[0,.17],[0,.30]],.036,color);
  for(const side of [-1,1])line([[0,.024],[side*.065,.14],[0,.31]],.023,color);
  if(style==='set')circle(.36,gold);
}
