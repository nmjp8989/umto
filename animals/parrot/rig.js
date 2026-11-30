// Rose-ringed parakeet: articulated feather fans, long tail, neck ring and curved moving beak.
(function(g){'use strict';
const n=v=>+v.toFixed(2),xy=(x,y)=>n(x)+' '+n(y),clamp=v=>Math.max(0,Math.min(1,v)),mix=(a,b,t)=>a+(b-a)*t;
const legs=[{"id":"far","x":3,"y":-37,"fx":8,"fy":-5,"far":true,"phase":0.5},{"id":"near","x":-10,"y":-36,"fx":-7,"fy":0,"far":false,"phase":0}];
function wing(side,phase=0,flap=0,spread=1){
 const far=side==="far",root=far?[6,-87]:[-9,-82],sign=far?1:-1,len=far?.77:1;
 const angle=-.23-flap*.91,c=Math.cos(angle),s=Math.sin(angle);
 const p=(u,v)=>{const bend=Math.max(0,u-42)/75,x=u*len,y=v*(far?.75:1)+bend*bend*Math.sin(phase-.48)*flap*9;return xy(root[0]+sign*(c*x-s*y),root[1]+s*x+c*y);};
 const feathers=Array.from({length:9},(_,i)=>{const b=35+i*7.1,tip=62+i*8.8,by=19-i*2.3,ty=48-i*7.5;return {d:'M'+p(b,by)+' C'+p(b+8,by-6)+' '+p(tip-15,ty-5)+' '+p(tip,ty)+' Q'+p(tip+8,ty+4)+' '+p(tip+1,ty+8)+' C'+p(tip-12,ty+13)+' '+p(b-2,by+17)+' '+p(b-8,by+12)+'Z',shaft:'M'+p(b,by+5)+' Q'+p((b+tip)*.5,ty+3)+' '+p(tip-2,ty+4)};});
 return{feathers,cover:'M'+p(0,-7)+' C'+p(22,-21)+' '+p(48,-22)+' '+p(67,-16)+' Q'+p(83,-20)+' '+p(101,-8)+' Q'+p(92,5)+' '+p(76,9)+' C'+p(57,20)+' '+p(25,24)+' '+p(12,18)+' Q'+p(0,13)+' '+p(0,-7)+'Z',bars:Array.from({length:3},(_,i)=>'M'+p(9+i*10,1-i*5)+' Q'+p(31+i*10,20-i*5)+' '+p(59+i*10,6-i*5)).join(' '),light:'M'+p(4,-7)+' C'+p(24,-18)+' '+p(43,-17)+' '+p(68,-13)};
}
function foot(l,fx=l.fx,fy=l.fy,tuck=0){
 const k=l.far?.78:1,x=l.x,y=l.y,dx=fx-l.fx,kx=mix(x-4+dx*.48,x-9,tuck),ky=mix(y+13,fy-12,.5);
 const skin='M'+xy(x-5*k,y-6*k)+' Q'+xy(x-6*k,y+3*k)+' '+xy(kx-4*k,ky)+' L'+xy(fx-3*k,fy-7*k)+' Q'+xy(fx-10*k,fy-8*k)+' '+xy(fx-13*k,fy-3*k)+' Q'+xy(fx-14*k,fy)+' '+xy(fx-10*k,fy)+' L'+xy(fx-1*k,fy-3*k)+' L'+xy(fx+12*k,fy)+' Q'+xy(fx+15*k,fy-2*k)+' '+xy(fx+10*k,fy-5*k)+' L'+xy(fx+4*k,fy-8*k)+' L'+xy(kx+4*k,ky)+' Q'+xy(x+6*k,y+3*k)+' '+xy(x+5*k,y-6*k)+'Z';
 return{skin,scales:'M'+xy(kx-3*k,ky+2*k)+' L'+xy(kx+3*k,ky+2*k)+' M'+xy(fx-2*k,fy-11*k)+' L'+xy(fx+3*k,fy-11*k)+' M'+xy(fx-3*k,fy-7*k)+' L'+xy(fx+3*k,fy-7*k),claws:'M'+xy(fx+4*k,fy-3*k)+' Q'+xy(fx+14*k,fy-5*k)+' '+xy(fx+14*k,fy+1*k)+' L'+xy(fx+9*k,fy)+'Z M'+xy(fx-8*k,fy-3*k)+' Q'+xy(fx-14*k,fy-4*k)+' '+xy(fx-14*k,fy+1*k)+' L'+xy(fx-10*k,fy)+'Z'};
}
const set=(p,id,k,v)=>{const e=p[id];if(e&&e.getAttribute(k)!==String(v))e.setAttribute(k,String(v));};
const ease=v=>{v=clamp(v);return v*v*(3-2*v);};
function mouth(p,a){a=clamp(a||0);set(p,'parrot-lower-beak','transform','rotate('+n(a*18)+' 22 -11)');set(p,'parrot-mouth-cavity','opacity',clamp(a*7));}
function pose(p,mode,t,o={}){
 const still=!!o.still,airborne=['fly','glide','land'].includes(mode),walk=mode==='walk'&&!still,hop=mode==='hop'&&!still,land=mode==='land'?(still?1:ease(t/1050)):0,air=airborne?1-land:0;
 const cycle=o.cycle??t/(hop?650:1120),phase=t/480*6.283,flap=mode==='fly'||mode==='land'?(still?0:Math.sin(phase)*air):0;
 const rest=mode==='sleep'?(still?1:ease(t/1000)):0,feed=mode==='feed'?(still?1:ease(t/500)*(.85+.15*Math.sin(t/230))):0,preen=mode==='preen'?(still?.8:ease(t/550)*(.65+.35*Math.sin(t/340)**2)):0;
 const leap=hop?15*Math.sin(Math.PI*((cycle%1+1)%1))**2:0;
 const bob=rest*16+(still?0:air*(-24+3*Math.cos(phase)*Math.abs(flap)+1.3*Math.sin(t/810))-.65*(walk?Math.sin(cycle*6.283)**2:0)-leap);
 set(p,'parrot-assembly','transform','translate(0 '+n(bob)+')');
 for(const side of ['near','far']){const w=wing(side,phase,flap,air);set(p,'parrot-'+side+'-flight','display',air>.08?'inline':'none');for(let i=0;i<w.feathers.length;i++){set(p,'parrot-'+side+'-feather-'+i,'d',w.feathers[i].d);set(p,'parrot-'+side+'-shaft-'+i,'d',w.feathers[i].shaft);}for(const k of ['cover','bars','light'])set(p,'parrot-'+side+'-'+k,'d',w[k]);}
 set(p,'parrot-folded-wing','display',air>.08?'none':'inline');
 for(const l of legs){let fx=l.fx,fy=l.fy;if(walk){const z=g.UmtoMotion.stride(cycle+l.phase,.72,8,5);fx+=(o.direction??1)*z.x;fy-=z.lift;}if(hop)fy-=leap*.45;fx=mix(fx,l.x-8,air*.85);fy=mix(fy,l.y+8,air*.85);const q=foot(l,fx,fy-(air||hop?0:bob),air*.8);for(const k of ['skin','scales','claws'])set(p,'parrot-foot-'+l.id+'-'+k,'d',q[k]);}
 set(p,'parrot-tail','transform','rotate('+n((still?0:Math.sin(t/(air?250:650))*(air?4:1.6))+hop*leap*.27+rest*4)+' -30 -58)');
 const nod=still?0:Math.sin(t/580)*(mode==='talk'?2.5:.85);
 set(p,'parrot-head','transform','translate('+xy(14+feed*7-preen*9,-100+feed*15+rest*11+preen*4)+') rotate('+n(nod+feed*46-preen*76+rest*13)+' -13 6)');
 const blink=rest>.6||(!still&&(t+1050)%4100>3940);set(p,'parrot-eye','opacity',blink?0:1);set(p,'parrot-lid','opacity',blink?1:0);
 const voice=mode==='talk'?Math.pow(Math.max(0,.7*Math.sin(t/98)+.3*Math.sin(t/46)),1.1):mode==='call'?Math.max(0,Math.sin(t/175))**2:0;
 mouth(p,o.opening??Math.max(voice,feed*.35*Math.sin(t/125)**2,preen*.24*Math.sin(t/140)**2));
}
function apply(p,r,m,t){r.setAttribute('transform','translate(0 0)');pose(p,m,t);}
g.UmtoParrot=Object.freeze({pose,mouth,apply});if(g.UmtoAnimalRigs)g.UmtoAnimalRigs.parrot=apply;
})(globalThis);
