import * as T from './vendor/three.module.min.js';
import {group,loft,oval,stroke,shade} from './geometry.js?v=3';
import {fitVest} from './builds.js?v=8';

export function salwar(leg,c,s){
  const patiala=c.suit==='patiala',loose=patiala||c.suit==='salwar';
  const width=patiala?.587:loose?.493:c.suit==='straight'?.39:.3;
  const cloth=c.trouserColour;
  const pants=loft(leg,cloth,[[.29,.212,.25,s*.1],[.46,loose?.275:width,.31,s*.1],
    [.65,loose?width*.87:width,width*.92,s*.097],[.88,width,width,s*.086],
    [1.22,width*1.04,width*.99,s*.079],[1.84,width,width*1.07,s*.057,.03],
    [2.09,width*.99,width*1.09,s*.04,.065],[2.42,width,width,s*.03],
    [3.31,.505,.54],[3.81,.48,.52]],(p,u,t)=>{
      const fold=loose?(.049+.017*Math.sin(8*t))*Math.sin(11*u+3*t*s)+
        .023*Math.sin(35*t+2.2*Math.cos(u+s)):.012*Math.sin(8*u);
      const amt=fold*Math.min(1,t*7);
      const tucked=1-(patiala?.43:.24)*T.MathUtils.smoothstep(p[1],patiala?2.36:1.94,patiala?3.22:2.78);
      p[0]*=tucked;
      p[2]*=tucked;
      p[0]+=amt*Math.sin(u);p[2]+=amt*Math.cos(u);
    });
  return pants;
}
export function jutti(foot,c){
  if(c.hooked||c.top==='pocketKurta'){
    loft(foot,c.shoeColour,[[.06,.06,.08,0,.79],[.14,.155,.175,0,.815],
      [.25,.107,.09,0,.924],[.385,.047,.049,0,.913],[.43,.012,.01,0,.884]]);
  }
  loft(foot,shade(c.shoeColour,.56),[[.03,.312,.63,0,.195],[.073,.345,.674,0,.2],[.111,.33,.676,0,.21]]);
  loft(foot,c.shoeColour,[[.09,.341,.667,0,.21],[.19,.345,.675,0,.216],[.278,.311,.578,0,.171],[.325,.246,.36,0,.024]]);
  oval(foot,c.skinColour,0,.298,.04,.228,.159,.317);
  for(const s of [-1,1])stroke(foot,c.trimColour,[[0,.17,.918],[s*.09,.257,.773],[s*.198,.303,.555],[s*.29,.269,.33]],.025,.42);
  oval(foot,c.trimColour,0,.276,.71,.065,.05,.071);
}
export function sleeves(parent,c,s){
  const short=c.suit==='patiala',y=short?-.88:-1.78;
  const rows=[[y,.322,.326,s*.249,short?0:.124],[y+.09,.322,.327,s*.25,short?0:.105],[y+.17,.349,.364,s*.251,short?0:.083],...short?[]:[[-1.51,.334,.35,s*.237,.04],[-1.31,.34,.349,s*.235,-.027],[-1.22,.331,.336,s*.22,-.029],[-1.14,.345,.351,s*.208,-.029],[-.97,.316,.322,s*.18,-.034],[-.83,.323,.335,s*.17,-.017]],[-.42,.359,.391,s*.136],
    [-.08,.391,.421,s*.048],[.15,.339,.352,-s*.013],[.29,.221,.26,-s*.082],[.342,.07,.08,-s*.08]];
  loft(parent,c.shirtColour,rows);
  for(const h of [0,.138]){
    const z=short?0:.123-.21*h;
    loft(parent,c.trimColour,[[y+h-.014,.327+h*.171,.337+h*.164,s*.249,z],[y+h+.016,.33+h*.174,.34+h*.163,s*.249,z]]);
  }
}
export function kameez(parent,c,b){
  const top=group(parent,'kameez'),cloth=c.shirtColour,gold=c.trimColour;
  const flare=c.suit==='anarkali',short=c.suit==='patiala';
  const hem=flare?1.29:short?3.01:c.suit==='straight'?(c.clay?3.02:2.13):2.57;
  const w=flare?1.68:short?1.29:1.477,d=flare?1.41:short?.977:1.05;
  function pleat(p,u){
    const k=1-T.MathUtils.smoothstep(p[1],hem,4.61);
    const wave=k*((flare?.064:.035)*Math.cos(16*u)+.021*Math.sin(9*u));
    p[0]+=wave*Math.sin(u);p[2]+=wave*Math.cos(u);
    p[1]+=.042*k*Math.sin(6*u);
  }
  const skirt=loft(top,cloth,[[hem,w,d],[hem+.25,w-.021,d-.042],...flare?[[2.04,1.57,1.228],[2.56,1.445,1.067],[3.07,1.31,.922]]:[],[3.58,1.193,.789],
    [4,1.164,.732],[4.71,1.045,.659],[5.17,1.105,.707,0,.047],[5.52,1.23,.774,0,.064],
    [5.84,1.27,.647],[6.04,1.111,.565],[6.22,.65,.46],[6.254,.408,.368]],pleat,96);
  // Carry the embroidery on the rest surface through all skirt poses.
  const rest=skirt.geometry.attributes.position.clone();
  for(let i=0;i<rest.count;i++){
    const u=Math.atan2(rest.getX(i),rest.getZ(i));
    rest.setY(i,rest.getY(i)-hem-.042*Math.sin(6*u));
  }
  if(!c.clay)skirt.geometry.setAttribute('woven',rest);
  skirt.material.userData.thread=new T.Color(gold);
  const borders=[];
  for(const [h,height] of [[.008,.042],[.163,.025]]){
    borders.push(loft(top,gold,[[hem+h,w+.014,d+.018],[hem+h+height,w+.015,d+.014]],pleat,96));
  }
  if(short){
    // Stitch a repeated diamond band into the hem so it deforms with the fabric.
    const band=loft(top,gold,[[hem+.203,w+.009,d+.006],[hem+.318,w+.009,d+.006]],
      (p,u)=>{
        p[1]=hem+.26+(p[1]-hem-.26)*(.12+.88*(1-Math.abs(Math.cos(u*(flare?27:20)))));
        pleat(p,u);
      },432);
    borders.push(band);
  }
  const neck=loft(top,c.skinColour,[[5.94,.389,.37],[6.138,.572,.419],[6.269,.477,.385],
    [6.436,.333,.319],[6.684,.311,.292],[7.15,.345,.351]]);
  neck.name='neck skin';

  for(const s of [-1,1]){
    stroke(top,gold,[[s*.557,6.186,.365],[s*.391,6.08,.522],[s*.154,6.006,.591],[0,5.80,.744]],.021,.82);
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
  return (stride,fit)=>{
    if(fit){
      previous=undefined;
      const main=layers[0];
      fit.fit(main.pos,main.base,skirt);
      // Sew the trim to the deformed surface at its own angular resolution.
      for(const {pos,part,base} of layers.slice(1)){
        const n=pos.count/6;
        for(let i=0;i<pos.count;i++){
          const col=(i%n)*96/n,u=Math.floor(col),f=col-u;
          const a=u,b=(u+1)%96;
          const sample=(k,axis)=>main.pos.array[k*3+axis];
          const rest=(row)=>main.base[3*(a+96*row)+1]*(1-f)+main.base[3*(b+96*row)+1]*f;
          const y=base[i*3+1];
          let row=0;
          while(row<10&&rest(row+1)<y)row++;
          const v=T.MathUtils.clamp((y-rest(row))/Math.max(.001,rest(row+1)-rest(row)),0,1);
          for(let axis=0;axis<3;axis++){
            const at=r=>sample(a+r*96,axis)*(1-f)+sample(b+r*96,axis)*f;
            const normal=axis===0?Math.sin(col*Math.PI/48):axis===2?Math.cos(col*Math.PI/48):0;
            pos.array[i*3+axis]=at(row)*(1-v)+at(row+1)*v+.018*normal;
          }
        }
        pos.needsUpdate=true;part.geometry.computeVertexNormals();
      }
      return;
    }
    if(previous===stride)return;
    previous=stride;
    for(const {pos,base,part} of layers){
      for(let i=0;i<pos.count;i++){
        const x=base[3*i],y=base[3*i+1],z=base[3*i+2];
        const weight=Math.max(0,b.hip-y);
        pos.setX(i,x);
        pos.setZ(i,z+stride*weight*.255*Math.tanh(2.8*x));
        pos.setY(i,y+.033*weight*stride*stride);
      }
      pos.needsUpdate=true;part.geometry.computeVertexNormals();
    }
  };
}
