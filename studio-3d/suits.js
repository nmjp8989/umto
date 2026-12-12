import * as T from './vendor/three.module.min.js';
import {group,loft,oval,stroke,shade} from './geometry.js?v=3';
import {fitVest} from './builds.js?v=6';

export function salwar(leg,c,s){
  const patiala=c.suit==='patiala',loose=patiala||c.suit==='salwar';
  const width=patiala?.587:loose?.493:c.suit==='straight'?.39:.3;
  const cloth=c.trouserColour;
  const pants=loft(leg,cloth,[[.29,.212,.25,s*.1],[.46,loose?.26:width,.31,s*.1],
    [.65,loose?width*.87:width,width*.92,s*.097],[.88,width,width,s*.086],
    [1.22,width*.98,width*.99,s*.079],[1.84,width,width*1.07,s*.057,.03],
    [2.09,width*.99,width*1.09,s*.04,.065],[2.42,width,width,s*.03],
    [3.31,.505,.54],[3.81,.48,.52]],(p,u,t)=>{
      const fold=loose?(.036+.017*Math.sin(8*t))*Math.sin(10*u+4*t*s)+
        .045*Math.sin(42*t+2.2*Math.cos(u+s)):.012*Math.sin(8*u);
      const amt=fold*Math.min(1,t*7);
      const tucked=1-(patiala?.43:.24)*T.MathUtils.smoothstep(p[1],patiala?2.36:1.94,patiala?3.22:2.78);
      p[0]*=tucked;
      p[2]*=tucked;
      p[0]+=amt*Math.sin(u);p[2]+=amt*Math.cos(u);
    });
  return pants;
}
export function jutti(foot,c){
  loft(foot,shade(c.shoeColour,.56),[[.03,.312,.63,0,.195],[.073,.345,.674,0,.2],[.111,.33,.676,0,.21]]);
  loft(foot,c.shoeColour,[[.09,.341,.667,0,.21],[.19,.345,.675,0,.216],[.278,.311,.578,0,.171],[.325,.246,.36,0,.024]]);
  oval(foot,c.skinColour,0,.298,.04,.228,.159,.317);
  for(const s of [-1,1])stroke(foot,c.trimColour,[[0,.17,.918],[s*.09,.257,.773],[s*.198,.303,.555],[s*.29,.269,.33]],.025,.42);
  oval(foot,c.trimColour,0,.276,.71,.065,.05,.071);
}
export function sleeves(parent,c,s){
  const short=c.suit==='patiala',y=short?-.73:-1.48;
  const rows=[[y,.322,.326,s*.23],[y+.16,.345,.353,s*.23],[-.42,.359,.391,s*.136],
    [-.08,.391,.421,s*.048],[.15,.339,.352,-s*.013],[.29,.221,.26,-s*.082],[.342,.07,.08,-s*.08]];
  loft(parent,c.shirtColour,rows);
  loft(parent,c.trimColour,[[y-.022,.325,.335,s*.23],[y+.027,.337,.346,s*.23],[y+.064,.338,.35,s*.23]]);
}
export function kameez(parent,c,b){
  const top=group(parent,'kameez'),cloth=c.shirtColour,gold=c.trimColour;
  const flare=c.suit==='anarkali',short=c.suit==='patiala';
  const hem=flare?1.29:short?3.01:c.suit==='straight'?2.13:2.41;
  const w=flare?1.68:short?1.29:1.29,d=flare?1.41:short?.977:1.05;
  function pleat(p,u){
    const k=1-T.MathUtils.smoothstep(p[1],hem,4.61);
    const wave=k*((flare?.064:.035)*Math.cos(16*u)+.021*Math.sin(9*u));
    p[0]+=wave*Math.sin(u);p[2]+=wave*Math.cos(u);
    p[1]+=.042*k*Math.sin(6*u);
  }
  const skirt=loft(top,cloth,[[hem,w,d],[hem+.25,w-.021,d-.042],[3.58,1.193,.789],
    [4,1.164,.732],[4.71,1.045,.659],[5.17,1.105,.707,0,.047],[5.52,1.23,.774,0,.064],
    [5.84,1.27,.647],[6.04,1.111,.565],[6.22,.65,.46],[6.254,.408,.368]],pleat,96);
  const borders=[];
  for(const [h,height] of [[.008,.096],[.158,.031]]){
    borders.push(loft(top,gold,[[hem+h,w+.014,d+.018],[hem+h+height,w+.015,d+.014]],pleat,96));
  }
  if(flare||short){
    // Stitch a repeated diamond band into the hem so it deforms with the fabric.
    const band=loft(top,gold,[[hem+.203,w+.009,d+.006],[hem+.318,w+.009,d+.006]],
      (p,u)=>{
        p[1]=hem+.26+(p[1]-hem-.26)*(.12+.88*(1-Math.abs(Math.cos(u*(flare?27:20)))));
        pleat(p,u);
      },432);
    borders.push(band);
  }
  loft(top,c.skinColour,[[5.95,.404,.37],[6.31,.343,.339],[7.38,.422,.422]]);
  loft(top,shade(cloth,.79),[[6.083,.694,.557,0,.049],[6.229,.526,.471],[6.282,.374,.36]]);
  for(const s of [-1,1]){
    stroke(top,gold,[[s*.49,6.231,.325],[s*.315,6.096,.57],[s*.158,5.927,.647],[0,5.79,.752]],.038,.72);
    stroke(top,gold,[[s*.061,5.804,.752],[s*.066,5.54,.849],[s*.059,5.334,.829],[0,5.201,.775]],.02,.7);
    for(let i=0;i<4;i++){
      const x=s*(.137+.089*i),y=5.74+.084*i,z=[.769,.703,.646,.567][i];
      oval(top,gold,x,y,z,.034,.056,.03).rotation.z=-s*.62;
    }
  }
  for(let i=0;i<3;i++)oval(top,gold,0,5.66-i*.165,[.829,.851,.832][i],.035,.035,.023);
  fitVest(top,b);
  const layers=[skirt,...borders].map(part=>{
    const pos=part.geometry.attributes.position;
    return {pos,base:pos.array.slice(),part};
  });
  let previous;
  return stride=>{
    if(previous===stride)return;
    previous=stride;
    for(const {pos,base,part} of layers){
      for(let i=0;i<pos.count;i++){
        const x=base[3*i],y=base[3*i+1],z=base[3*i+2];
        const weight=Math.max(0,b.hip-y);
        pos.setZ(i,z+stride*weight*.255*Math.tanh(2.8*x));
        pos.setY(i,y+.033*weight*stride*stride);
      }
      pos.needsUpdate=true;part.geometry.computeVertexNormals();
    }
  };
}
