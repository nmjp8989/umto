import {group,loft,shade} from './geometry.js?v=3';

// Profiles follow the 2D turban library and the casual parna in headwear/renderer.
// Rings give the outside radius and height of each successive cloth turn.
const profiles={
  vPagg:['turban',[1.17,1.265,1.31,1.33,1.31,1.26,1.16,1.01,.79,.51],.146],
  golPagg:['turban',[1.16,1.245,1.284,1.275,1.216,1.116,.95,.712,.435],.146],
  shahiPagg:['turban',[1.16,1.26,1.34,1.386,1.35,1.28,1.18,1.05,.875,.613],.16],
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
    const front=Math.max(0,f);
    if(id==='vPagg')return base+front*(.94*Math.abs(x)-.105)*(1-.53*t);
    if(id==='golPagg')return base+.094*f*(1-t)+.042*x;
    if(id==='shahiPagg')return base+.25*x*(1-.42*t)+.36*front*Math.abs(x+.28);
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
  return wrap;
}
export const hasProfile=id=>Object.hasOwn(profiles,id);
