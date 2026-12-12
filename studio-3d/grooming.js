import {group,loft,oval,stroke,shade} from './geometry.js?v=3';
import {strands} from './hair.js';

export function haircut(head,c){
  if(!c.cut||c.cut==='bald')return;
  const hair=group(head,'haircut'),color=c.beardColour;
  const swept=c.cut==='swept',curl=c.cut==='curls';
  // Continuous hairline from the forehead over each ear to the nape.
  loft(hair,shade(color,.86),[[0,.94,.9],[.06,1.076,1.035],[.25,1.096,1.039],
    [.5,1.053,1.012],[.73,.913,.876],[.91,.571,.57],[1,.01,.01]],(p,u)=>{
    const h=p[1],front=Math.cos(u),side=Math.sin(u);
    const edge=.12+.74*front-.16*Math.max(0,-front)+.045*Math.sin(4*u);
    p[1]=edge+(1.56-edge)*h+.19*side*side*Math.sin(Math.PI*h);
    p[2]-=.09*h;
  },96);
  for(const s of [-1,1])oval(hair,color,s*1.014,.12,.238,.078,.268,.124);
  if(c.cut==='quiff'||c.cut==='fringe'){
    const quiff=c.cut==='quiff';
    const locks=Array.from({length:29},(_,i)=>{
      const u=i/14-1,x=.82*u,h=1-u*u;
      const path=quiff?
        [[x,.86-.22*u*u,1-.42*u*u],[x,1.12+.32*h,1.05-.43*u*u],
         [x*.91+.12,1.33+.45*h,.58],[x*.77+.16,1.26+.22*h,-.22]]:
        [[x*.67,1.45,.28],[x*.92,1.19,.86-.32*u*u],
         [x,.92,1.03-.35*u*u],[x+.05,.66+.07*Math.cos(i*1.6)-.08*u,1.04-.4*u*u]];
      return {path,width:quiff?.14:.094,tone:1.12+.24*Math.cos(i*2)};
    });
    strands(hair,color,c.cut,locks);
  }
  if(c.cut==='crop'){
    const locks=[];
    for(let i=0;i<42;i++){
      const a=(i-20.5)*.032,x=Math.sin(a),z=Math.cos(a);
      locks.push({path:[[.81*x,1.39,.65*z],[.96*x,1.22,.942*z],[1.04*x,.97,1.022*z],
        [1.07*x-.035,.089+.74*z+.032*Math.sin(i*4),1.021*z]],width:.057,tone:1.28+.37*Math.cos(3*i)});
    }
    strands(hair,color,'crop fringe',locks);
  }
  if(curl){
    for(let j=0;j<5;j++)for(let i=0;i<16-j*2;i++){
      const a=2*Math.PI*(i+j*.37)/(16-j*2),r=Math.cos(j*.33);
      oval(hair,shade(color,.9+.19*Math.sin(i*7+j)),r*Math.sin(a),.81+.73*Math.sin(j*.33)+.065*Math.sin(i*5),r*.94*Math.cos(a),.254,.266,.26);
    }
  }else if(swept){
    const locks=[];
    for(let i=0;i<26;i++){
      const t=i/25;
      const path=[[.71,.91+.31*t,.66-.36*t],[.42,1.12+.44*t,1.012-.6*t],
        [-.22,1.12+.55*t,1.05-.69*t],[-.77,.91+.51*t,.728-.62*t],[-1.02,.42+.52*t,.31-.48*t]];
      locks.push({path,width:.14,tone:1.05+.21*Math.cos(i*1.9)});
    }
    strands(hair,color,'swept fringe',locks);
  }
}

export function dastar(head,color){
  const wrap=group(head,'turban',0,.84,-.05);
  loft(wrap,shade(color,.68),[[-.35,.974,.92],[.12,1.13,1.048],[.69,.965,.91],[1.03,.58,.56],[1.13,.01,.01]],
    (p,u,t)=>{p[1]+=.318*Math.cos(u)*(1-t)});
  for(let j=0;j<7;j++){
    const w=1.24-.021*(j-2.4)**2;
    loft(wrap,shade(color,.86+.038*j),[[-.178,.91,.91],[-.095,.99,.99],[0,1,1],[.096,.98,.98],[.19,.88,.88]],(p,u)=>{
      const x=Math.sin(u),f=Math.cos(u);
      p[0]*=w;p[2]*=w*.94;
      p[1]+=-.213+.184*j+(.198-.039*j)*f+(.36-.031*j)*Math.abs(x)*Math.max(0,f)+.061*x;
    },104);
  }
  return wrap;
}

export function styledMoustache(head,c,side){
  const curled=c.moustache==='handlebar',s=side;
  const path=[[.004,-.438,1.072],[.136,-.42,1.1],[.296,-.454,1.04],[.447,-.472,.976]];
  if(c.moustache==='walrus')path.push([.49,-.566,.91]);
  if(c.moustache==='chevron')path[3]=[.398,-.514,.968];
  if(c.moustache==='dali')path.push([.62,-.399,.89],[.76,-.188,.816]);
  if(curled)path.push([.586,-.416,.939],[.618,-.323,.921],[.56,-.308,.953]);
  return stroke(head,c.beardColour,path.map(([x,y,z])=>[x*s,y,z]),({walrus:.115,chevron:.081,dali:.037})[c.moustache]??(curled?.071:.041),.045);
}
