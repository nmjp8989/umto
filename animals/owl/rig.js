// Great horned owl: stable frontal head, feathered wings, folded flight
// surfaces, quiet perch breathing, and a progressive eyelid blink.
(()=>{'use strict';
const n=v=>Number(v.toFixed(2)),xy=(x,y)=>n(x)+' '+n(y);
function wing(side,t,glide){
 const s=side==='left'?-1:1,phase=t/1050*Math.PI*2;
 const a=glide?-.14:-.12-1.03*Math.sin(phase),lag=glide?0:Math.sin(phase-.55);
 const c=Math.cos(a),si=Math.sin(a),p=(u,v)=>{
  const bend=Math.max(0,u-65)/100,y=v+lag*bend*bend*16;
  return xy(s*(37+c*u-si*y),-76+si*u+c*y);
 };
 const feathers=[];
 // Inner secondaries and outer primaries progressively lengthen.
 for(let i=0;i<10;i++){
  const u=15+i*10,tip=u+35+i*2.25,v=12-i*1.45,down=52-i*4;
  feathers.push({d:'M'+p(u-6,v)+' C'+p(u+7,v-7)+' '+p(tip-11,down-10)+' '+p(tip,down)+' Q'+p(tip+5,down+6)+' '+p(tip-3,down+10)+' C'+p(tip-20,down+11)+' '+p(u-11,v+24)+' '+p(u-6,v)+' Z',
  line:'M'+p(u,v+5)+' Q'+p((u+tip)/2,down)+' '+p(tip-3,down+5),
  band:'M'+p(tip-22,down-8)+' Q'+p(tip-15,down-3)+' '+p(tip-17,down+6)});
 }
 return {feathers,cover:'M'+p(0,-8)+' C'+p(22,-27)+' '+p(54,-31)+' '+p(81,-24)+' Q'+p(110,-19)+' '+p(130,-9)+' Q'+p(117,5)+' '+p(88,10)+' C'+p(54,21)+' '+p(21,31)+' '+p(0,-8)+' Z',
 detail:'M'+p(10,-9)+' Q'+p(38,-22)+' '+p(66,-19)+' M'+p(20,4)+' Q'+p(48,-10)+' '+p(79,-7)+' M'+p(48,12)+' Q'+p(76,0)+' '+p(101,-4)};
}
function pose(mode,t){
 const flying=mode==='fly'||mode==='glide',glide=mode==='glide';
 const bob=flying?-19+(glide?.9*Math.sin(t/870):2.7*Math.cos(t/1050*Math.PI*2)):.55*Math.sin(t/640);
 const u=((t+620)%4200-4020)/180,blink=u<0||u>1?0:Math.sin(Math.PI*u)**2;
 return {flying,glide,bob,blink,tilt:Math.sin(t/760)*(flying?1.2:mode==='talk'?3:2),tuft:Math.sin(t/410)*1.4,beak:mode==='talk'?12*Math.sin(t/100)**2:0,tail:Math.sin(t/500)*(flying?3:.6),left:wing('left',t,glide),right:wing('right',t,glide)};
}
function apply(parts,root,mode,t){
 const p=pose(mode,t),set=(id,k,v)=>{const e=parts['owl-'+id];if(!e)throw Error('Missing owl '+id);UmtoMotion.attr(e,k,v);};
 set('body-motion','transform','translate(0 '+n(p.bob)+')');
 set('head','transform','rotate('+n(p.tilt)+' 0 -91)');
 set('tuft-left','transform','rotate('+n(p.tuft)+' -27 -125)');
 set('tuft-right','transform','rotate('+n(-p.tuft)+' 27 -125)');
 set('eyes','opacity',n(1-p.blink));set('lids','opacity',n(p.blink));
 set('lower-beak','transform','translate(0 '+n(p.beak*.28)+')');
 set('tail','transform','rotate('+n(p.tail)+' 0 -28)');
 set('feet','transform',p.flying?'translate(0 -25) scale(1 .7)':'translate(0 0) scale(1 1)');
 set('folded-wings','display',p.flying?'none':'inline');
 set('folded-wings','opacity',p.flying?0:1);
 for(const side of ['left','right']){
  const q=p[side];set(side+'-flight','display',p.flying?'inline':'none');set(side+'-flight','opacity',p.flying?1:0);
  for(let i=0;i<q.feathers.length;i++)for(const [k,key] of [['d','feather'],['line','shaft'],['band','band']])set(side+'-'+key+'-'+i,'d',q.feathers[i][k]);
  set(side+'-cover','d',q.cover);set(side+'-detail','d',q.detail);
 }
}
window.UmtoAnimalRigs.owl=apply;window.UmtoOwlRig=Object.freeze({pose,apply});
})();
