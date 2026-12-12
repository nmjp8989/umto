import {group,loft,shade} from './geometry.js?v=3';

// Profiles follow the 2D turban library and the casual parna in headwear/renderer.
// Rings give the outside radius and height of each successive cloth turn.
const profiles={
  parnaCasual:['parna',[1.13,1.16,1.12,1.01,.79,.47],.194],
  parnaTail:['parna',[1.13,1.17,1.15,1.076,.94,.73,.48],.17],
};
export function wrappedStyle(head,color,id){
  if(Object.hasOwn(cuts,id))return sculpt(group(head,id.startsWith('keski')?'keski':'turban',0,.84,-.055),color,id);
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
  shahiPagg:['patialaDastaar',1.43,2.03,.77],
  turban:['dastaar',1.33,1.78,.7],
  dumalla:['dumalla',1.25,2.16,.71],
  golPagg:['keskiGol',1.29,1.8,.66],
  keskiCross:['keskiCross',1.19,1.64,.64],
  keskiRaised:['keskiRaised',1.2,1.92,.65]
};
function sculpt(wrap,color,id){
  const [source,width,height,rise]=cuts[id],v=id==='vPagg';
  const rows=outlines[source].map(([r,c],i)=>[i/20,r*width,r*1.21,c*width]);
  // Dark underwrap fills the opening above the hairline.
  loft(wrap,shade(color,.53),[[-.48,.87,.85],[-.27,1.066,1.04],[.035,1.08,1.095],[.46,.97,.98],[.73,.58,.54],[.79,.02,.02]],
    (p,u,t)=>{p[1]+=.352*Math.cos(u)*(1-t)});
  const shell=loft(wrap,color,rows,(p,u,t)=>{
    const f=Math.max(0,Math.cos(u)),x=Math.sin(u),a=Math.abs(x);
    const front=v||source==='patialaDastaar'?Math.max(0,1-a/.94):f*f;
    const edge=rise*front-.32*Math.max(0,-Math.cos(u));
    const y=.36+height*t+edge*(1-t);
    const skew=source==='dumalla'?.16*x:source==='keskiCross'?.23*x*Math.cos(t*12):.045*x;
    const phase=v?(y-1.4+(p[0]<0?-p[0]*1.16:p[0]*.85))*5.1:
      (y-.46*front-skew)*5.9;
    const wave=phase-Math.floor(phase);
    const ridge=(.026*Math.sin(Math.PI*wave)**.6-.016*Math.cos(2*Math.PI*wave))*(1-t**6);
    p[0]+=ridge*x;
    p[1]=y-wrap.position.y;
    p[2]+=(ridge+.075*f*(1-t))*Math.cos(u);
  },168);
  shell.name='Pleat 0';
  return wrap;
}
