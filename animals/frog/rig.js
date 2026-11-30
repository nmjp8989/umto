// Front-facing frog: continuous limbs, ground contact, crouch and hop.
(()=>{'use strict';
const n=x=>Number(x.toFixed(2)),p=(x,y)=>n(x)+' '+n(y),ease=u=>u*u*(3-2*u);
function pose(mode,t){
 const hopping=mode==='hop'||mode==='walk',q=((t%1160)+1160)%1160;
 let height=0,compression=0,air=false,reach=0;
 if(hopping){
  if(q<240)compression=5*ease(q/240);
  else if(q<330)compression=5*(1-ease((q-240)/90));
  else if(q<810){const u=(q-330)/480;air=true;height=(mode==='walk'?15:39)*Math.pow(Math.sin(Math.PI*u),1.35);reach=Math.sin(Math.PI*u);}
  else if(q<980)compression=4.5*Math.sin(Math.PI*(q-810)/170);
 }
 const bob=compression-height+(hopping?0:.45*Math.sin(t/510));
 const mouth=mode==='talk'?Math.pow(Math.max(0,Math.sin(t/99)),.85):0;
 const limbs=[-1,1].map(s=>{
  const x=v=>s*v,P=(a,b)=>p(x(a),b),hy=-27+bob,fy=air?-height+4*reach:0,spread=reach*12;
  // Thigh and folded shin form one silhouette; web remains registered.
  const hind='M'+P(29,hy-9)+' C'+P(42,hy-18)+' '+P(57+spread,hy-9)+' '+P(60+spread,hy+9)+' C'+P(64+spread,hy+23)+' '+P(52+spread,fy-4)+' '+P(48+spread,fy-4)+' Q'+P(40,fy-9)+' '+P(35,hy+10)+' Q'+P(27,hy+3)+' '+P(29,hy-9)+'Z';
  const web='M'+P(47+spread,fy-7)+' Q'+P(60+spread,fy-6)+' '+P(67+spread,fy-1)+' Q'+P(71+spread,fy+1)+' '+P(66+spread,fy+2)+' Q'+P(61+spread,fy+2)+' '+P(59+spread,fy+1)+' Q'+P(55+spread,fy+5)+' '+P(52+spread,fy+1)+' Q'+P(46+spread,fy+4)+' '+P(43+spread,fy)+' Q'+P(40+spread,fy-3)+' '+P(47+spread,fy-7)+'Z';
  const crease='M'+P(46+spread,hy-5)+' Q'+P(55+spread,hy+8)+' '+P(47+spread,fy-9);
  const fx=19+reach*8,frontY=fy+1;
  const arm='M'+P(17,-34+bob)+' Q'+P(27,-33+bob)+' '+P(fx+4,frontY-5)+' Q'+P(fx+3,frontY+1)+' '+P(fx-3,frontY)+' Q'+P(12,-20+bob)+' '+P(17,-34+bob)+'Z';
  const hand='M'+P(fx-4,frontY-5)+' Q'+P(fx-12,frontY-1)+' '+P(fx-10,frontY+1)+' Q'+P(fx-7,frontY+3)+' '+P(fx-3,frontY)+' Q'+P(fx,frontY+4)+' '+P(fx+3,frontY)+' Q'+P(fx+10,frontY+3)+' '+P(fx+11,frontY)+' Q'+P(fx+8,frontY-3)+' '+P(fx+4,frontY-5)+'Z';
  return {s,fy,hind,web,crease,arm,hand};
 });
 return {bob,height,air,compression,mouth,blink:(t+850)%4100>3945,limbs};
}
function apply(parts,root,mode,t){
 const q=pose(mode,t),set=(id,k,v)=>{const e=parts['frog-'+id];if(!e)throw Error('Frog missing '+id);e.setAttribute(k,String(v));};
 for(const l of q.limbs)for(const k of ['hind','web','crease','arm','hand'])set((l.s<0?'left':'right')+'-'+k,'d',l[k]);
 set('body','transform','translate(0 '+n(q.bob)+')');
 set('belly','transform','translate(0 '+n(q.mouth*.8)+') scale(1 '+n(1+q.mouth*.035)+')');
 set('eyes','opacity',q.blink?0:1);set('lids','opacity',q.blink?1:0);
 const a=q.mouth;set('mouth','d',a>.04?'M-26 -39 Q0 -29 26 -39 Q19 '+n(-28+12*a)+' 0 '+n(-28+14*a)+' Q-19 '+n(-28+12*a)+' -26 -39Z':'M-26 -39 Q0 -27 26 -39');
 set('mouth','fill',a>.04?'#553937':'none');set('tongue','opacity',a>.45?1:0);set('tongue','transform','translate(0 '+n(9*a)+')');
}
window.UmtoAnimalRigs.frog=apply;window.UmtoFrogRig={pose,apply};
})();
