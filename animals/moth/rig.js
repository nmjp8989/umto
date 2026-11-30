// Tasar-inspired moth: four patterned wings, foreshortening, tent-fold rest and feathery antennae.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),mix=(a,b,t)=>a+(b-a)*t;
const limbs=[{"id":"front-left","s":-1,"x":12,"y":-66,"kx":32,"ky":-61,"tx":39,"ty":-77,"fx":48,"fy":-78,"phase":0},{"id":"middle-left","s":-1,"x":15,"y":-56,"kx":36,"ky":-45,"tx":46,"ty":-29,"fx":55,"fy":-27,"phase":0.5},{"id":"hind-left","s":-1,"x":12,"y":-45,"kx":28,"ky":-23,"tx":35,"ty":3,"fx":44,"fy":7,"phase":0},{"id":"front-right","s":1,"x":12,"y":-66,"kx":32,"ky":-61,"tx":39,"ty":-77,"fx":48,"fy":-78,"phase":0.5},{"id":"middle-right","s":1,"x":15,"y":-56,"kx":36,"ky":-45,"tx":46,"ty":-29,"fx":55,"fy":-27,"phase":0},{"id":"hind-right","s":1,"x":12,"y":-45,"kx":28,"ky":-23,"tx":35,"ty":3,"fx":44,"fy":7,"phase":0.5}];
function leg(l,dy=0,lift=0,tuck=0,groom=0,bob=0){
 const s=l.s,front=l.id.startsWith('front'),x=l.x,y=l.y+bob;
 const a={x:mix(l.kx-2*lift,21,tuck),y:mix(l.ky+dy*.25+bob,l.y+10+bob,tuck)};
 const b={x:mix(l.tx-3*lift,23,tuck),y:mix(l.ty+dy*.65,l.y+20+bob,tuck)};
 const c={x:mix(l.fx-5*lift,16,tuck),y:mix(l.fy+dy,l.y+27+bob,tuck)};
 if(front){b.x=mix(b.x,17,groom);b.y=mix(b.y,-92,groom);c.x=mix(c.x,22,groom);c.y=mix(c.y,-105,groom);}
 const p=(a,b)=>xy(s*a,b);
 const femur='M'+p(x,y)+' Q'+p(mix(x,a.x,.46),mix(y,a.y,.3))+' '+p(a.x,a.y);
 const tibia='M'+p(a.x,a.y)+' Q'+p(mix(a.x,b.x,.52),mix(a.y,b.y,.35))+' '+p(b.x,b.y);
 const tarsus='M'+p(b.x,b.y)+' Q'+p(mix(b.x,c.x,.58),mix(b.y,c.y,.32))+' '+p(c.x,c.y);
 const claws='M'+p(c.x,c.y)+' q'+p(2,-2)+' '+p(4,-.5)+' M'+p(c.x,c.y)+' q'+p(2,1.2)+' '+p(3.1,2);
 const hairs=[.25,.45,.68,.84].map(t=>'M'+p(mix(a.x,b.x,t),mix(a.y,b.y,t))+' l'+p(2.4,-1.4)).join(' ');
 return {femur,tibia,tarsus,claws,hairs};
}
const set=(p,id,k,v)=>{const e=p[id];if(e&&e.getAttribute(k)!==String(v))e.setAttribute(k,String(v));};
const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>{const a=clamp(v);return a*a*(3-2*a);};
function mouth(p,a){a=clamp(a||0);set(p,'moth-mouth','opacity',Math.min(1,a*8));set(p,'moth-mouth','transform','translate(0 '+n(-.8*a)+') scale(1 '+n(1+.012*a)+')');set(p,'moth-mouth-line','d','M-5-82Q0 '+n(-78+2*a)+' 5-82');}
function landing(t){const u=((t/5200)%1+1)%1;if(u<.18){const q=ease(u/.18);return {air:q,height:35*q,fold:1-q};}if(u<.45)return {air:1,height:35+3*Math.sin((u-.18)/.27*Math.PI),fold:0};if(u<.82){const q=ease((u-.45)/.37);return {air:1-.66*q,height:35*(1-q),fold:.48*q};}const q=ease((u-.82)/.18);return {air:.34*(1-q),height:0,fold:.48+.52*q};}
function pose(p,mode,t,o={}){
 const still=!!o.still,land=mode==='land',fly=land||mode==='fly'||mode==='hover'||mode==='flutter',walk=mode==='walk'&&!still;
 const f=land?(still?{air:.45,height:8,fold:.4}:landing(t)):{air:fly?(still?1:ease(t/420)):0,height:0,fold:mode==='rest'?(still?1:ease(t/600)):0};
 const air=clamp(o.air??f.air),fold=clamp(o.fold??f.fold),phase=t/(mode==='flutter'?77:105),beat=fly&&!still?Math.sin(phase):0;
 const groom=mode==='groom'?(still?.85:ease((1-Math.cos(t/700))*.5)):0;
 const cycle=o.cycle??t/1100,bob=still?0:walk?-.45*Math.sin(cycle*Math.PI*4)**2:.26*Math.sin(t/780);
 set(p,'moth-body','transform','translate(0 '+n(bob)+')');
 set(p,'moth-upper-body','transform','translate(0 '+n(bob)+')');
 set(p,'moth-abdomen','transform','rotate('+n((still?0:Math.sin(t/630)*(air?2.5:1.3)))+' 0 -46)');
 for(const side of ['left','right']){
  const s=side==='left'?-1:1,offset=side==='left'?.09:-.09;
  for(const kind of ['hind','fore']){
   const hind=kind==='hind',a=phase+offset-(hind?.46:0);
   const b=fly&&!still?Math.sin(a):0;
   // A projected wingbeat changes visible wing area without reversing the drawing.
   const open=mix(hind?.87:.91,.54+.43*Math.cos(a),air);
   const width=Math.max(.14,open*(1-.53*fold));
   const angle=mix(hind?19:20,hind?7:1,air)+air*(hind?7:9)*b+fold*(hind?37:43)+(still?0:1.2*Math.sin(t/680));
   set(p,'moth-'+side+'-'+kind,'transform','translate('+xy(s*6,(hind?-55:-66)+bob)+') scale('+n(s*width)+' 1) rotate('+n(angle)+')');
  }
  set(p,'moth-antenna-'+side,'transform','rotate('+n(s*((still?0:Math.sin(t/270+offset)*2.2)+air*4+groom*8))+' '+s*8+' -98)');
 }
 for(const l of limbs){
  let dy=0,lift=0;if(walk){const q=g.UmtoMotion.stride(cycle+l.phase,.71,5,3);dy=-q.x;lift=q.lift;}
  const rub=groom*(still?1:.83+.17*Math.sin(t/110+(l.s>0?0:Math.PI)));
  const q=leg(l,dy,lift,air*.83,rub,bob),id='moth-leg-'+l.id;
  for(const k of ['femur','tibia','tarsus','claws','hairs'])set(p,id+'-'+k,'d',q[k]);
  for(const k of ['femur','tibia','tarsus'])set(p,id+'-'+k+'-edge','d',q[k]);
 }
 const blink=!still&&(t+1260)%4530>4360;set(p,'moth-eyes','opacity',blink?0:1);set(p,'moth-lids','opacity',blink?1:0);
 const voice=mode==='talk'?Math.pow(Math.max(0,.7*Math.sin(t/97)+.3*Math.sin(t/48)),1.1):0;
 mouth(p,o.opening??voice);return f;
}
function apply(p,r,m,t){const f=pose(p,m,t),a=f.air,fl=m==='flutter';const x=m==='fly'||fl?a*((fl?11:8)*Math.sin(t/520)+2*Math.sin(t/210)):m==='hover'?a*2.4*Math.sin(t/390):0;const y=m==='land'?-f.height:a*(-29+(fl?5:2.8)*Math.cos(t/380));r.setAttribute('transform','translate('+xy(x,y)+') rotate('+n(m==='fly'||fl?a*4*Math.cos(t/520):0)+' 0 -60)');}
g.UmtoMoth=Object.freeze({pose,mouth,landing,apply});if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.moth=apply;
})(globalThis);
