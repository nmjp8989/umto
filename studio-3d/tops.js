import {khanda} from './badges.js';
import {group,loft,oval,shade,patch,stroke} from './geometry.js?v=3';
import {fitVest} from './builds.js?v=8';
import {sleeves} from './suits.js?v=26';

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
  const top=group(parent,'fitted top'),color=c.shirtColour,kurta=longTop(c);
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
  details(top,c,color,trim);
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
  sleeves(parent,{...c,suit:shortSleeve(c)?'patiala':'straight',trimColour:c.suit==='sports'?c.trouserColour:c.top==='polo'?c.headwearColour:shade(c.shirtColour,.72)},s);
}

export const longTop=c=>['kurta','pocketKurta','waistcoat'].includes(c.top);
export const shortSleeve=c=>c.suit==='sports'||c.suit==='daisy'||['tee','polo','pocketKurta'].includes(c.top)||(c.top==='belted'&&!c.story);

// Build decorations on the same rest surface as the shirt before fitting.
function details(top,c,color,trim){
  if(c.top==='polo'||c.suit==='sports'){
    const navy=c.suit==='sports'?c.trouserColour:c.headwearColour;
    if(c.top==='polo'){
      for(const s of [-1,1])loft(top,navy,[[5.85,.008,.02,s*.46,.655],[6.05,.19,.06,s*.37,.616],[6.29,.106,.044,s*.38,.381]]);
      for(const y of [5.66,5.87])oval(top,trim,0,y,.748,.043,.043,.036);
    }
    khanda(top,navy,.534,c.suit==='sports'?4.69:5.38,.743,.92);
  }
  if(c.story&&c.top==='kurta')patch(top,trim,.564,5.342,.665,.432,.5,.034,.06).rotation.y=.32;
  if(c.story&&c.top==='belted')stroke(top,'#64352b',[[.502,5.492,.735],[.502,5.768,.723]],.023,.92);
  if(c.suit==='daisy'){
    stroke(top,'#538344',[[0,4.24,.771],[.02,4.63,.773],[0,5.18,.778]],.038,.85);
    for(const s of [-1,1])oval(top,'#679443',s*.204,4.629,.75,.224,.075,.032).rotation.z=s*.635;
    for(let i=0;i<8;i++){
      const a=i*Math.PI/4,x=.262*Math.sin(a);
      oval(top,'#fff3d8',x,5.23+.262*Math.cos(a),.776-.24*x*x,.112,.203,.038).rotation.z=-a;
    }
    oval(top,'#ffb426',0,5.23,.82,.15,.15,.061);
  }
  if(c.top==='hoodie'){
    oval(top,trim,0,6.2,-.34,.97,.55,.53);
    loft(top,trim,[[3.854,1.16,.786],[3.94,1.223,.816],[4.05,1.207,.8]]);
    loft(top,shade(color,1.14),[[4.18,.768,.098,0,.703],[4.29,.743,.105,0,.694],
      [4.633,.543,.093,0,.709],[4.808,.452,.078,0,.711]]);
    for(const s of [-1,1]){
      stroke(top,color,[[0,5.87,.733],[s*.47,6.17,.514],[s*.813,6.35,-.13],[s*.64,6.46,-.45]],.16,.6);
      stroke(top,'#ff9e1f',[[s*.245,6.021,.728],[s*.281,5.68,.803],[s*.286,5.26,.82]],.026,1);
      oval(top,'#ff9e1f',s*.286,5.32,.82,.049,.051,.046);
    }
  }
  if(c.top==='waistcoat'){
    const grey=c.headwearColour;
    // Cut away the front opening, following the curve of the chest.
    const vest=loft(top,grey,[[3.74,1.294,.904],[4.24,1.237,.832],[4.78,1.215,.838],
      [5.48,1.319,.849],[5.86,1.38,.796],[6.07,1.24,.697],[6.26,.747,.56]],
      null,128);
    // Remap each ring onto a partial ellipse. Omit both caps and the
    // closing strip so the kurta remains visible between the lapels.
    const geometry=vest.geometry,positions=geometry.attributes.position,visible=[];
    for(let row=0;row<positions.count;row+=128){
      const w=positions.getX(row+32),d=positions.getZ(row);
      const t=row/(positions.count-128),gap=.49-.15*t;
      for(let j=0;j<128;j++){
        const a=gap+j*(2*Math.PI-2*gap)/127,k=row+j;
        positions.setXYZ(k,w*Math.sin(a),positions.getY(k)+.08*(1-t)**5*Math.cos(a),d*Math.cos(a));
        if(row&&j<127)visible.push(k-128,k-127,k,k,k-127,k+1);
      }
    }
    geometry.setIndex(visible);
    geometry.computeVertexNormals();
    vest.material.side=2;
    for(const [y,z] of [[4.09,.8],[4.56,.79],[5.03,.79],[5.5,.804]])
      oval(top,shade(grey,.65),-.562,y,z,.057,.057,.042);
  }
  if(['pocketKurta','belted'].includes(c.top)){
    for(const s of [-1,1])loft(top,color,[[5.818,.01,.024,s*.629,.62],
      [6.072,.189,.052,s*.447,.601],[6.284,.082,.037,s*.414,.32]]);
    patch(top,color,.558,5.327,.673,.457,.535,.044,.083).rotation.y=.32;
    if(c.top==='belted'){
      loft(top,'#3a3026',[[3.77,1.212,.794],[3.86,1.237,.817],[3.964,1.235,.813]]);
      patch(top,'#b8afa0',0,3.874,.817,.352,.21,.034);
      patch(top,'#47392f',0,3.874,.859,.254,.128,.012);
      for(let i=0;i<4;i++)oval(top,trim,0,4.34+i*.427,.767,.049,.049,.032);
    }
  }
}
