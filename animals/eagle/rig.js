// Bald eagle: shoulder-to-wrist wing deformation with separate feather fans.
(()=>{'use strict';
const n=v=>Number(v.toFixed(2));
const featherCount=9;
function wing(side,phase,glide){
 const far=side==='far',wave=glide?0:Math.sin(phase),lag=glide?0:Math.sin(phase-.48);
 const root=far?{x:6,y:-82}:{x:-9,y:-78};
 // Both wings remain attached at the shoulder. The far wing is shortened
 // by projection; the wrist and primaries lag behind the shoulder.
 const sign=far?1:-1,len=far?.77:1,angle=(far?-.55:-.48)-wave*.93;
 const c=Math.cos(angle),s=Math.sin(angle);
 const point=(u,v)=>{
  const bend=Math.max(0,u-68)/100;
  const x=u*len,y=v*(far?.72:1)+bend*bend*lag*17;
  return [root.x+sign*(c*x-s*y),root.y+s*x+c*y];
 };
 const p=(u,v)=>point(u,v).map(n).join(' ');
 const primaries=[];
 for(let i=0;i<featherCount;i++){
  const u=60+i*9,tip=106+i*7.4,y=56-i*8.2,base=18-i*2.8;
  const d='M'+p(u,base)+' C'+p(u+12,base-9)+' '+p(tip-14,y-9)+' '+p(tip,y)+' Q'+p(tip+7,y+8)+' '+p(tip-3,y+12)+' C'+p(tip-18,y+13)+' '+p(u-3,base+24)+' '+p(u-11,base+17)+' Z';
  primaries.push({d,shaft:'M'+p(u,base+7)+' Q'+p((u+tip)/2,y+1)+' '+p(tip-4,y+5)});
 }
 const cover='M'+p(0,-6)+' C'+p(28,-24)+' '+p(66,-26)+' '+p(92,-20)+' C'+p(110,-17)+' '+p(127,-15)+' '+p(134,-6)+' Q'+p(120,6)+' '+p(99,11)+' C'+p(76,18)+' '+p(48,30)+' '+p(26,29)+' Q'+p(4,20)+' '+p(0,-6)+' Z';
 const bars=[0,1,2].map(i=>'M'+p(13+i*13,5-i*7)+' Q'+p(49+i*13,22-i*7)+' '+p(83+i*13,7-i*7)).join(' ');
 const shine='M'+p(7,-7)+' C'+p(36,-19)+' '+p(68,-21)+' '+p(99,-15);
 return {primaries,cover,bars,shine};
}
function pose(mode,t){
 const airborne=mode==='fly'||mode==='glide',glide=mode==='glide',phase=t/820*Math.PI*2;
 const bob=airborne?-15+(glide?Math.sin(t/900)*1.5:Math.cos(phase)*3.2):Math.sin(t/650)*.48;
 return {airborne,bob,glide,near:wing('near',phase,glide),far:wing('far',phase,glide),blink:(t+760)%4100>3940,nod:Math.sin(t/540)*(airborne?1.1:.75),open:mode==='talk'?Math.max(0,Math.sin(t/98)):0,tail:airborne?Math.sin(phase-.6)*3:Math.sin(t/710)*.9};
}
function apply(parts,root,mode,t){
 const q=pose(mode,t),set=(id,k,v)=>{const el=parts[id];if(!el)throw Error('Eagle rig missing '+id);el.setAttribute(k,String(v));};
 for(const side of ['near','far']){
  set('eagle-'+side+'-flight','display',q.airborne?'inline':'none');
  const w=q[side];for(let i=0;i<w.primaries.length;i++){set('eagle-'+side+'-feather-'+i,'d',w.primaries[i].d);set('eagle-'+side+'-shaft-'+i,'d',w.primaries[i].shaft);}
  for(const k of ['cover','bars','shine'])set('eagle-'+side+'-'+k,'d',w[k]);
 }
 set('eagle-folded-wing','display',q.airborne?'none':'inline');
 set('eagle-body-motion','transform','translate(0 '+n(q.bob)+')');
 set('eagle-feet','transform',q.airborne?'translate(-5 -14) rotate(-24 -8 -33)':'');
 set('eagle-tail','transform','rotate('+n(q.tail)+' -42 -46)');
 set('eagle-head','transform','rotate('+n(q.nod)+' 27 -83)');
 set('eagle-eye','opacity',q.blink?0:1);set('eagle-lid','opacity',q.blink?1:0);
 set('eagle-lower-beak','transform','rotate('+n(q.open*15)+' 51 -82)');
}
window.UmtoAnimalRigs.eagle=apply;
window.UmtoEagleRig=Object.freeze({pose,apply});
})();
