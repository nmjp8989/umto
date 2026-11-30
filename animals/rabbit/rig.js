// Rabbit: compact cottontail silhouette, supported paws, paired hopping cycle and folded rest.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),mix=(a,b,t)=>a+(b-a)*t;
const legs=[{"id":"hind-far","rear":true,"far":true,"x":-34,"y":-54,"rest":-25,"ground":-4,"phase":0.5},{"id":"fore-far","rear":false,"far":true,"x":24,"y":-46,"rest":40,"ground":-4,"phase":0.25},{"id":"hind-near","rear":true,"far":false,"x":-44,"y":-54,"rest":-37,"ground":0,"phase":0},{"id":"fore-near","rear":false,"far":false,"x":30,"y":-46,"rest":37,"ground":0,"phase":0.75}];
function limb(l,fx=l.rest,fy=l.ground,fold=0){
 const k=l.far?.79:1,x=l.x,y=l.y,dx=fx-l.rest;
 let skin,crease,shine,toes;
 if(l.rear){
 const kneeX=x+(13+dx*.34)*k,kneeY=mix(y+27*k,fy-20*k,.32)+fold*2*k;
 const toe=22*k,heel=15*k;
 // One closed contour: round haunch, tucked hock and elongated hind paw.
 skin='M'+xy(x-17*k,y-16*k)+' C'+xy(x+2*k,y-26*k)+' '+xy(x+30*k,y-19*k)+' '+xy(kneeX+11*k,kneeY-8*k)+
 ' Q'+xy(kneeX+9*k,kneeY+3*k)+' '+xy(fx-3*k,fy-12*k)+
 ' C'+xy(fx+7*k,fy-13*k)+' '+xy(fx+toe-2*k,fy-11*k)+' '+xy(fx+toe,fy-5*k)+
 ' Q'+xy(fx+toe+1*k,fy)+' '+xy(fx+toe-5*k,fy)+
 ' L'+xy(fx-heel,fy)+' Q'+xy(fx-heel-5*k,fy)+' '+xy(fx-heel-4*k,fy-6*k)+
 ' Q'+xy(fx-heel-4*k,fy-10*k)+' '+xy(fx-12*k,fy-16*k)+
 ' C'+xy(x-23*k,y+14*k)+' '+xy(x-30*k,y-1*k)+' '+xy(x-17*k,y-16*k)+'Z';
 crease='M'+xy(x+1*k,y-15*k)+' Q'+xy(kneeX+16*k,kneeY-16*k)+' '+xy(kneeX+3*k,kneeY-3*k);
 shine='M'+xy(fx-8*k,fy-8*k)+' Q'+xy(fx+7*k,fy-11*k)+' '+xy(fx+toe-4*k,fy-6*k);
 toes=[toe-5*k,toe-11*k].map(z=>'M'+xy(fx+z,fy-.5*k)+' Q'+xy(fx+z+1*k,fy-3*k)+' '+xy(fx+z-1*k,fy-5.3*k)).join(' ');
 }else{
 const a=x-5*k+dx*.32,ay=mix(y+18*k,fy-22*k,.43),toe=13*k;
 skin='M'+xy(x-10*k,y-8*k)+' Q'+xy(x+2*k,y-16*k)+' '+xy(x+11*k,y-8*k)+
 ' Q'+xy(a+8*k,ay-5*k)+' '+xy(a+7*k,ay+4*k)+
 ' Q'+xy(fx+3*k,fy-15*k)+' '+xy(fx+4*k,fy-10*k)+
 ' Q'+xy(fx+toe+3*k,fy-8*k)+' '+xy(fx+toe,fy-3*k)+
 ' Q'+xy(fx+toe-1*k,fy)+' '+xy(fx+toe-5*k,fy)+
 ' L'+xy(fx-8*k,fy)+' Q'+xy(fx-12*k,fy)+' '+xy(fx-12*k,fy-5*k)+
 ' Q'+xy(fx-11*k,fy-12*k)+' '+xy(fx-7*k,fy-13*k)+
 ' Q'+xy(a-8*k,ay+6*k)+' '+xy(a-8*k,ay-2*k)+
 ' Q'+xy(x-14*k,y+5*k)+' '+xy(x-10*k,y-8*k)+'Z';
 crease='M'+xy(a-5*k,ay-2*k)+' Q'+xy(a,ay+1*k)+' '+xy(a+4*k,ay-3*k);
 shine='M'+xy(fx-6*k,fy-7*k)+' Q'+xy(fx+4*k,fy-9*k)+' '+xy(fx+toe-3*k,fy-5*k);
 toes=[toe-5*k,toe-10*k].map(z=>'M'+xy(fx+z,fy-.4*k)+' Q'+xy(fx+z+1*k,fy-3*k)+' '+xy(fx+z-1*k,fy-5*k)).join(' ');
 }
 return {skin,crease,shine,toes};
}
const set=(p,id,k,v)=>{const e=p[id];if(e&&e.getAttribute(k)!==String(v))e.setAttribute(k,String(v));};
const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>{const a=clamp(v);return a*a*(3-2*a);};
// Phase, body crouch, suspension height, hind x, fore x, hind lift, fore lift.
// Forefeet land before the hindfeet come forward beneath the haunches.
const keys=[
 [0,3,0,-2,-2,0,0],[.14,5,0,4,-6,0,0],
 [.25,-3,0,-15,13,0,7],[.34,-2,10,-12,18,6,6],
 [.45,0,17,5,13,8,3],[.58,1,0,15,14,9,0],
 [.73,5,0,9,-4,0,0],[.88,4,0,-3,-3,0,0],[1,3,0,-2,-2,0,0]
];
function hopState(cycle,fast=false){
 const t=((cycle%1)+1)%1;let i=0;while(i<keys.length-2&&t>keys[i+1][0])i++;
 const a=keys[i],b=keys[i+1],u=ease((t-a[0])/(b[0]-a[0]));
 const [drop,air,hd,fd,hl,fl]=a.slice(1).map((v,j)=>mix(v,b[j+1],u));
 const k=fast?1.24:1;
 return {drop,air:air*k,hd:hd*k,fd:fd*k,hl:hl*k,fl:fl*k};
}
function mouth(p,a){
 a=clamp(a||0);const v=4.5*a;
 set(p,'rabbit-mouth-cavity','d','M30 15Q37 18 43 12Q45 '+n(20+v)+' 37 '+n(24+v)+' Q29 '+n(23+v)+' 30 15Z');
 set(p,'rabbit-mouth-cavity','opacity',Math.min(1,a*8));
 set(p,'rabbit-jaw','transform','rotate('+n(11*a)+' 27 18)');
 set(p,'rabbit-tooth','opacity',Math.max(0,(a-.19)*1.2));
}
function pose(p,mode,t,o={}){
 const still=!!o.still,hop=mode==='hop'||mode==='run',fast=mode==='run',walking=mode==='walk'&&!still;
 const cycle=o.cycle??t/(fast?505:hop?790:1290),phase=cycle*Math.PI*2;
 const h=hop&&!still?hopState(cycle,fast):{drop:0,air:0,hd:0,fd:0,hl:0,fl:0};
 const rest=clamp(o.rest??(mode==='sleep'?(still?1:ease((t-50)/1050)):0));
 const sit=mode==='sit'?(still?1:ease(t/750)):0;
 const nibble=mode==='nibble'?(still?1:.85+.15*Math.sin(t/470)):0;
 const dig=mode==='dig'&&!still;
 const bob=h.drop*(1-rest)+rest*11+sit*2+(still?0:walking?-.85*Math.sin(phase)**2:.23*Math.sin(t/770));
 // All connected skin and shared coat gradients move together; each leg
 // compensates for assembly translation so its paw retains the ground plane.
 set(p,'rabbit-assembly','transform','translate(0 '+n(bob)+')');
 for(const l of legs){
  let fx=l.rest+(l.rear?h.hd:h.fd)*(1-rest)+rest*(l.rear?7:10)+sit*(l.rear?3:-6),fy=l.ground-(l.rear?h.hl:h.fl)*(1-rest);
  if(walking){const s=g.UmtoMotion.stride(cycle+l.phase,.72,6.5,4.5);fx+=(o.direction??1)*s.x;fy-=s.lift;}
  if(dig&&!l.rear){const w=(t/480+(l.far?.5:0))%1;fx+=11*Math.cos(w*Math.PI*2);fy-=7*Math.max(0,Math.sin(w*Math.PI*2));}
  const q=limb(l,fx,fy-bob,rest),id='rabbit-'+l.id;
  for(const k of ['skin','crease','shine','toes'])set(p,id+'-'+k,'d',q[k]);
  if(!l.far)set(p,id+'-outline','d',q.skin);
 }
 const nod=still?0:hop?-3*h.air/17+Math.sin(phase)*2:walking?Math.sin(phase)*1.4:Math.sin(t/800)*.7;
 const hx=33+rest*7+nibble*4,hy=-77+rest*23-sit*6+nibble*10;
 set(p,'rabbit-head','transform','translate('+xy(hx,hy)+') rotate('+n(rest*12+nibble*19+nod)+' -8 4)');
 const ear=rest*(-68)+nibble*(-12)+(still?0:hop?-13-12*h.air/17+4*Math.sin(phase-.6):Math.sin(t/620)*1.9)*(1-rest);
 set(p,'rabbit-ear-near','transform','rotate('+n(-9+ear)+' -9 -24)');
 set(p,'rabbit-ear-far','transform','rotate('+n(8+ear*.87)+' 15 -22)');
 set(p,'rabbit-tail','transform','rotate('+n(still?0:(hop?Math.sin(phase-.6)*4:Math.sin(t/650)*1.3))+' -70 -65)');
 const blink=rest>.65||(!still&&(t+940)%3850>3690);
 set(p,'rabbit-eye','opacity',blink?0:1);set(p,'rabbit-lid','opacity',blink?1:0);
 const twitch=still?0:Math.sin(t/100)*.6+Math.sin(t/46)*.22;
 set(p,'rabbit-nose','transform','translate(0 '+n(twitch*(1-rest))+')');
 set(p,'rabbit-whiskers','transform','rotate('+n(twitch*(1-rest)*2)+' 32 10)');
 const voice=mode==='talk'?Math.pow(Math.max(0,.7*Math.sin(t/99)+.3*Math.sin(t/47)),1.15):nibble*.46*Math.sin(t/83)**2;
 mouth(p,o.opening??voice);
 return h;
}
function apply(p,r,m,t){const h=pose(p,m,t);r.setAttribute('transform','translate(0 '+n(-h.air)+')');}
g.UmtoRabbit=Object.freeze({pose,mouth,hopState,apply});if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.rabbit=apply;
})(globalThis);
