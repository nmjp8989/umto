import {group,loft,oval,shade} from './geometry.js?v=3';
import {fitVest} from './builds.js?v=8';
import {sleeves} from './suits.js?v=8';

// Coordinates are relative to the unscaled shirt. fitVest fits the collar
// to the torso while the upper neck stays aligned with the jaw.
export function neckline(parent,c,vest=false){
  const rows=c.youth==='teen'?[
    [6.05,.45,.398],[6.22,.476,.417],[6.32,.408,.37,0,-.013],
    [6.48,.342,.332,0,-.045],[6.61,.351,.345,0,-.052],
    [6.8,.437,.405,0,-.051],[7.07,.493,.45,0,-.034]
  ]:[[vest?5.89:5.98,.445,.396],[6.36,.436,.436],[7.34,.534,.491]];
  const skin=loft(parent,c.skinColour,rows);
  if(!vest||c.youth==='teen')skin.name='neck skin';
}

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
  neckline(top,c);
  const trim=shade(color,.68);
  loft(top,trim,[[6.145,.66,.55],[6.246,.572,.499],[kurta?6.41:6.29,.483,.475]]);
  if(kurta){
    loft(top,trim,[[5.36,.094,.032,0,.763],[5.71,.096,.035,0,.739],[6.02,.094,.03,0,.651],[6.21,.099,.034,0,.527]]);
    for(const [y,z] of [[5.48,.808],[5.75,.777],[6.02,.692]])oval(top,'#e7bd7e',0,y,z,.044,.044,.02);
  }
  if(c.top==='jacket'||c.top==='suit'){
    const formal=c.top==='suit';
    loft(top,formal?'#fcf6ea':trim,[[4,.04,.035,0,.79],[5,.05,.045,0,.78],[5.45,.168,.044,0,.78],[5.96,.356,.045,0,.675],[6.23,.28,.06,0,.51]]);
    for(const s of [-1,1]){
      loft(top,shade(color,1.32),[[5.13,.016,.029,.04*s,.81],[5.69,.115,.053,.282*s,.751],[5.91,.176,.049,.438*s,.674],[6,.089,.049,.365*s,.652],[6.2,.126,.062,.444*s,.526]]);
    }
    if(formal)loft(top,'#91394c',[[5.42,.022,.03,0,.84],[5.6,.092,.034,0,.837],[6.02,.051,.032,0,.721],[6.15,.107,.045,0,.643]]);
    for(let i=0;i<3;i++)oval(top,'#d9b073',0,4.26+i*.31,.834,.046,.046,.027);
  }
  fitVest(top,b);
  const pos=shell.geometry.attributes.position,base=pos.array.slice();
  // Pin the chest. Free the lower panels progressively below the waist.
  return (stride,fit)=>{
    if(fit){fit.fit(pos,base,shell);return}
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
