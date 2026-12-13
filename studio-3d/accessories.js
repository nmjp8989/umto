import * as T from './vendor/three.module.min.js';
import {group,stroke,oval,mesh,shade} from './geometry.js?v=3';
import {jhumka} from './portrait.js?v=8';
import {fitVest} from './builds.js?v=19';

function ring(parent,x,y,z,r,w,color){
  const band=mesh(parent,color,new T.TorusGeometry(r,w,10,48),x,y,z);
  band.material.metalness=.32;
  band.material.roughness=.28;
  return band;
}
export function spectacles(head,c){
  const type=c.glasses;
  if(!type||type==='none')return;
  const frame=group(head,'frames',0,.123,0);
  const color=type==='round'?'#976538':'#241f2c';
  for(const s of [-1,1]){
    const mid=(c.female?.439:.418)+.067*(c.eyeSpacing||0);
    const curve=type==='square'?.53:1;
    const power=x=>Math.sign(x)*Math.abs(x)**curve;
    const lens=Array.from({length:33},(_,i)=>{
      const a=Math.PI*i/16,x=s*(mid+.363*power(Math.cos(a)));
      return [x,(type==='round'?.292:.226)*power(Math.sin(a)),1.204-.32*x*x];
    });
    stroke(frame,color,lens,type==='round'?.019:.034,1);
    if(type==='shades'){
      const glass=oval(frame,'#282c39',mid*s,0,1.12,.37,.224,.048);
      glass.rotation.y=s*.27;
    }
    stroke(frame,color,[lens[0],[s*1.025,.029,.688],[s*1.087,.066,.12],[s*1.08,-.032,-.128]],.024,1);
  }
  stroke(frame,color,[[-.132,.02,1.2],[0,.077,1.233],[.132,.02,1.2]],.024,1);
}
export function earrings(head,c){
  const type=c.earrings??(c.female?'jhumka':'none');
  if(type==='none')return;
  for(const s of [-1,1]){
    const x=1.1*s,y=-.382-.032*(c.earSize||0);
    if(type==='jhumka')jhumka(head,c,s);
    else if(type==='stud')oval(head,'#efc063',x,y,.15,.067,.067,.05);
    else ring(head,x,y-.117,.112,.127,.02,'#f9ce74');
  }
}
export function jewellery(upper,c,b){
  if(!c.necklace||c.necklace==='none')return;
  const chain=group(upper,'necklace'),beads=c.necklace==='pearls';
  const path=Array.from({length:33},(_,i)=>{
    const t=i/16-1;
    return [.61*t,5.39+.88*t*t,.826-.388*t*t];
  });
  if(c.necklace==='khanda'){
    const silver='#ece5da';
    stroke(chain,silver,path.map(([x,y,z])=>[x,y-.67,z+.103]),.016,1);
    ring(chain,0,4.595,.894,.105,.014,silver);
    stroke(chain,silver,[[0,4.396,.89],[0,4.595,.9],[0,4.738,.898]],.026,.51);
    for(const s of [-1,1])stroke(chain,silver,[[s*.063,4.43,.893],[-s*.128,4.538,.9],[-s*.136,4.693,.9]],.018,.36);
    fitVest(chain,b);
    return;
  }
  stroke(chain,'#edb853',path,.023,1);
  if(beads)for(const point of path)oval(chain,'#fff1de',...point,.062,.062,.062);
  else oval(chain,'#f6c96c',0,5.29,.848,.116,.147,.044);
  fitVest(chain,b);
}
export function kara(parent,style){
  if(!style||style==='none')return;
  ring(parent,0,.2,0,.227,.035,style==='steel'?'#c9d4df':'#efb64d').rotation.x=Math.PI/2;
}
