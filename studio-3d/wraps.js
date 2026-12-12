import {group,loft,shade} from './geometry.js?v=3';

// Profiles follow the 2D turban library and the casual parna in headwear/renderer.
// Rings give the outside radius and height of each successive cloth turn.
const profiles={
  patialaDastaar:['turban',[1.15,1.254,1.304,1.32,1.29,1.22,1.09,.91,.61],.153],
  dumalla:['turban',[1.13,1.21,1.24,1.24,1.22,1.19,1.16,1.12,1.04,.86,.54],.16],
  parnaCasual:['parna',[1.13,1.16,1.12,1.01,.79,.47],.194],
  parnaTail:['parna',[1.13,1.17,1.15,1.076,.94,.73,.48],.17],
  keskiCross:['keski',[1.126,1.19,1.185,1.15,1.05,.91,.7,.43],.157],
  keskiRaised:['keski',[1.12,1.16,1.17,1.155,1.12,1.06,.997,.872,.65,.37],.155]
};
export function wrappedStyle(head,color,id){
  const [family,widths,step]=profiles[id];
  const wrap=group(head,family,0,.84,-.055);
  const high=(widths.length-1)*step-.195;
  const offset=(u,t)=>{
    const x=Math.sin(u),f=Math.cos(u);
    const base=.259*f*(1-t);
    if(id==='patialaDastaar')return base+.12*x+.54*Math.abs(x)*Math.max(0,f)*(1-.48*t);
    if(id==='keskiCross')return base+.216*x*(Math.round(t*7)%2?1:-1)*(1-.46*t);
    if(family==='parna')return base+.132*x*(1-t)+.093*f*(1-t);
    return base+.119*Math.sin(u+5*t)*(1-.4*t);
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
  if(id==='parnaTail'){
    loft(wrap,color,[[-1.98,.165,.055,-.66,-.939],[-1.75,.203,.06,-.68,-.89],
      [-1.32,.154,.059,-.575,-.889],[-.88,.104,.092,-.62,-.928],[-.71,.176,.131,-.61,-.925],[-.55,.084,.091,-.61,-.855]],
      (p,u,t)=>{p[1]+=.084*Math.sin(u)*(1-t);p[2]+=.026*Math.sin(5*u)});
  }
  return wrap;
}
export const hasProfile=id=>Object.hasOwn(profiles,id);
