import {group,loft,oval,shade} from './geometry.js?v=3';
import {fitVest} from './builds.js?v=8';
import {sleeves} from './suits.js?v=8';

export function fittedTop(parent,c,b){
  const top=group(parent,'fitted top'),color=c.shirtColour,kurta=c.top==='kurta';
  const hem=kurta?2.58:3.88;
  const flare=kurta?1.33:1.217,depth=kurta?.946:.791;
  const shell=loft(top,color,[[hem,flare,depth],[hem+.09,flare-.004,depth],[4.18,1.16,.748],
    [4.78,1.14,.755],[5.46,1.236,.761],[5.81,1.324,.715],[6,1.274,.653],
    [6.17,.954,.545],[6.27,.501,.455],[6.28,.371,.36]],(p,a)=>{
      const w=Math.max(0,5-p[1])*.012*Math.sin(a*11+.47*p[1]);
      p[0]+=w*Math.sin(a);p[2]+=w*Math.cos(a);
    });
  shell.name='fitted shell';
  loft(top,c.skinColour,[[5.98,.445,.396],[6.36,.436,.436],[7.34,.534,.491]]).name='neck skin';
  const trim=shade(color,.68);
  loft(top,trim,[[6.145,.66,.55],[6.246,.572,.499],[kurta?6.41:6.29,.483,.475]]);
  if(kurta){
    loft(top,trim,[[5.36,.094,.032,0,.763],[5.71,.096,.035,0,.739],[6.02,.094,.03,0,.651],[6.21,.099,.034,0,.527]]);
    for(const [y,z] of [[5.48,.808],[5.75,.777],[6.02,.692]])oval(top,'#e7bd7e',0,y,z,.044,.044,.02);
  }
  fitVest(top,b);
  const pos=shell.geometry.attributes.position,base=pos.array.slice();
  // Pin the chest. Free the lower panels progressively below the waist.
  return stride=>{
    for(let i=0;i<pos.count;i++){
      const k=i*3,v=Math.max(0,(b.hip+.46-base[k+1])/b.legs);
      const swing=stride*v*v*(kurta?.102:.045);
      pos.setXYZ(i,base[k]+.14*swing,base[k+1]+.06*Math.abs(swing),base[k+2]+.66*swing*base[k]+(kurta?.048*v*v*Math.abs(stride)*base[k+2]:0));
    }
    pos.needsUpdate=true;
    shell.geometry.computeVertexNormals();
  };
}
export function topSleeve(parent,c,s){
  sleeves(parent,{...c,suit:c.top==='tee'?'patiala':'straight',trimColour:shade(c.shirtColour,.72)},s);
}
